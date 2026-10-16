// Capture mode: the 3D body on its own, playing a scripted shot list, for recording marketing
// clips from the web build. Development only: production builds never turn it on. See the README.

import { useLocalSearchParams } from 'expo-router';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Platform } from 'react-native';
import { face } from '../components/anatomy/cameraCommands';
import type { CameraShot, ViewerMode } from '../components/anatomy/parts';
import type { MuscleLayer } from '../components/body/MuscleLayer';
import type { OrganLayer } from '../components/body/OrganLayer';
import { isShotListName, SHOT_LISTS, type CaptureStep, type ShotList, type ShotListName } from './shots';

export interface CaptureSettings {
  /** The shot list to play, or null to leave the body still, to turn and zoom by hand. */
  shots: ShotListName | null;
  /** Behind the body: 'transparent', a CSS color, or null for the theme's background. */
  backdrop: string | null;
  /** The layer's panel shows (ui=sheet or ui=all). */
  sheet: boolean;
  /** The buttons over the body show (ui=all). */
  buttons: boolean;
  /** How long after the body loads the shot list starts, in ms. */
  delay: number;
}

/** A hex color with or without its #, since a # in a URL has to be written %23. */
const HEX = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/**
 * Capture mode's settings from the body screen's URL, like `/body?capture=chest-to-heart&bg=00ff00`.
 * Null unless the app runs in development on the web with `capture` in the URL.
 */
export function useCaptureSettings(): CaptureSettings | null {
  const { capture, bg, ui, delay } = useLocalSearchParams<{ capture?: string; bg?: string; ui?: string; delay?: string }>();
  return useMemo(() => {
    if (!__DEV__ || Platform.OS !== 'web' || capture === undefined) return null;
    if (capture && !isShotListName(capture)) {
      console.warn(`[capture] No shot list called "${capture}". There are: ${Object.keys(SHOT_LISTS).join(', ')}.`);
    }
    const backdrop = !bg ? null : HEX.test(bg) ? `#${bg.replace('#', '')}` : bg;
    const wait = Number(delay);
    return {
      shots: capture && isShotListName(capture) ? capture : null,
      backdrop,
      sheet: ui === 'sheet' || ui === 'all',
      buttons: ui === 'all',
      delay: Number.isFinite(wait) && delay ? wait : 2000,
    };
  }, [capture, bg, ui, delay]);
}

/** What the body screen gives the player to work with: its layers, and the screen's own actions. */
export interface CaptureStage {
  muscles: MuscleLayer;
  organs: OrganLayer;
  switchLayer: (mode: ViewerMode) => void;
  /** The whole body with nothing picked on any layer, on the layer that's showing. */
  home: () => void;
  /** Straight back to the start: the muscles layer, the whole body, nothing picked, the panel down. */
  restart: () => void;
  setSheet: (open: boolean) => void;
  go: (shot: CameraShot) => void;
  /** The flight time for the camera commands that follow, in ms. */
  setFly: (ms: number) => void;
}

function runStep(stage: CaptureStage, step: CaptureStep) {
  switch (step.do) {
    case 'home':
      return stage.home();
    case 'layer':
      return stage.switchLayer(step.layer);
    case 'group':
      return stage.muscles.openGroup(step.group);
    case 'muscle':
      return stage.muscles.toggleMuscle(step.muscle);
    case 'peel':
      return stage.muscles.viewer.onPeel(step.depth);
    case 'area':
      return stage.organs.openArea(step.area);
    case 'part':
      return stage.organs.togglePart(step.part);
    case 'face':
      return stage.go(face(step.facing));
    case 'orbit':
      return stage.go({ to: 'turn', azimuth: step.azimuth });
    case 'sheet':
      return stage.setSheet(step.open);
    case 'wait':
      return;
  }
}

/** Time for the jump back to the start to land before the first step. */
const SETTLE = 400;

declare global {
  interface Window {
    /** Capture mode's controls, for the browser console. */
    capture?: { play: (name?: string) => void; stop: () => void; lists: string[] };
  }
}

/**
 * Plays the shot list once the body has loaded (after `delay`), and again on Space or Enter;
 * Escape stops it. In the browser console, `capture.play('peel-abs')` plays any list. Each step
 * is logged with its time from the start, to line captions up in the edit.
 */
export function useCapturePlayer(settings: CaptureSettings | null, ready: boolean, stage: CaptureStage) {
  const latest = useRef(stage);
  useLayoutEffect(() => {
    latest.current = stage;
  });

  // Only the body on the page: no cursor, and for a transparent backdrop, no background on anything
  // behind the body's canvas, up to the page itself (the navigator paints its screens in the theme's).
  const transparent = settings?.backdrop === 'transparent';
  const active = settings !== null;
  useEffect(() => {
    if (!active || !ready) return;
    const undo: (() => void)[] = [];
    const set = (element: HTMLElement, property: 'cursor' | 'backgroundColor', value: string) => {
      const before = element.style[property];
      element.style[property] = value;
      undo.push(() => {
        element.style[property] = before;
      });
    };
    set(document.body, 'cursor', 'none');
    if (transparent) {
      for (let element = document.querySelector('canvas')?.parentElement; element; element = element.parentElement) {
        set(element, 'backgroundColor', 'transparent');
      }
    }
    return () => undo.reverse().forEach((restore) => restore());
  }, [active, ready, transparent]);

  const shots = settings?.shots ?? null;
  const delay = settings?.delay ?? 0;
  useEffect(() => {
    if (!active || !ready) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const stop = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
    };
    const play = (name: string | null = shots) => {
      stop();
      latest.current.setFly(1);
      latest.current.restart();
      if (!name) return;
      if (!isShotListName(name)) {
        console.warn(`[capture] No shot list called "${name}". There are: ${Object.keys(SHOT_LISTS).join(', ')}.`);
        return;
      }
      const list: ShotList = SHOT_LISTS[name];
      console.info(`[capture] ${name}: ${list.title}`);
      let at = SETTLE;
      for (const step of list.steps) {
        const start = at;
        timers.push(
          setTimeout(() => {
            console.info(`[capture] ${((start - SETTLE) / 1000).toFixed(2)}s`, JSON.stringify(step));
            latest.current.setFly(step.fly ?? list.fly);
            runStep(latest.current, step);
          }, start),
        );
        at += step.hold ?? list.hold;
      }
      const end = at;
      timers.push(setTimeout(() => console.info(`[capture] ${((end - SETTLE) / 1000).toFixed(2)}s end`), end));
    };

    timers.push(setTimeout(() => play(), delay));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        play();
      } else if (event.key === 'Escape') {
        stop();
      }
    };
    window.addEventListener('keydown', onKey);
    window.capture = { play: (name) => play(name ?? shots), stop, lists: Object.keys(SHOT_LISTS) };
    return () => {
      stop();
      window.removeEventListener('keydown', onKey);
      delete window.capture;
    };
  }, [active, ready, shots, delay]);
}

/** The largest 9:16 frame that fits the window, for framing the clip as it will be posted. */
export function fitPortrait(width: number, height: number) {
  const fitWidth = Math.min(width, (height * 9) / 16);
  return { width: Math.round(fitWidth), height: Math.round((fitWidth * 16) / 9) };
}
