// Builds the website's muscle and nutrient pages (infrs.github.io) from the app's own data, so the
// site says what the app says. Each page answers one question people search for ("best exercises
// for the upper chest", "foods high in magnesium") and points to the app.
//
//   npm run site:build -- <path to a checkout of infrs/infrs.github.io>
//
// Writes muscles/, nutrients/, ex/ (exercise pictures), sitemap.xml, robots.txt and llms.txt into
// that folder, and puts the Muscles and Nutrients links in the menu of its other pages. Commit
// and push the site repo yourself.

import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { TOP_PICKS_BY_GROUP, TOP_PICKS_BY_MUSCLE } from '../../src/data/exerciseRanking.ts';
import { GROUP_ABOUT, MUSCLE_ABOUT } from '../../src/data/muscleInfo.ts';
import { MUSCLE_GROUP_BY_MUSCLE, MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../../src/data/muscles.ts';
import { NUTRIENTS, type NutrientDef } from '../../src/data/nutrients.ts';
import type { ExerciseRow, ExercisesFile, FoodsFile } from '../../src/data/types.ts';
import { anatomyFigure, equipmentFigure, foodFigure, journalFigure } from './plates.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const OUT = process.argv[2];
if (!OUT || !existsSync(join(OUT, 'index.html'))) {
  throw new Error('Pass the path to a checkout of infrs/infrs.github.io (the folder with index.html).');
}

const SITE = 'https://infrs.github.io';
const PLAY = 'https://play.google.com/store/apps/details?id=com.infrs.bodyatlas';
const playLink = (campaign: string) => `${PLAY}&amp;referrer=utm_source%3Dwebsite%26utm_medium%3Dsite%26utm_campaign%3D${campaign}`;
const EMAIL = 'temporaldreams0@gmail.com';
const TODAY = new Date().toISOString().slice(0, 10);

const exercisesFile = JSON.parse(readFileSync(join(ROOT, 'src/data/exercises.json'), 'utf8')) as ExercisesFile;
const foodsFile = JSON.parse(readFileSync(join(ROOT, 'src/data/foods.json'), 'utf8')) as FoodsFile;
const EXERCISES = exercisesFile.exercises;
const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));
const PICTURES = join(ROOT, 'assets/exercise-pictures');

// ---------------------------------------------------------------------------------------------
// Small helpers

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s: string) =>
  s
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) && !/^(Vitamin|Omega)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

function round(n: number): string {
  if (n >= 100) return String(Math.round(n));
  if (n >= 10) return n.toFixed(1).replace(/\.0$/, '');
  if (n >= 1) return n.toFixed(2).replace(/\.?0+$/, '');
  return n.toPrecision(2).replace(/\.?0+$/, '');
}

const andList = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

const pages: { path: string; priority: string }[] = [];

function write(path: string, html: string, priority = '0.7') {
  const file = join(OUT, path);
  mkdirSync(join(file, '..'), { recursive: true });
  writeFileSync(file, html);
  pages.push({ path, priority });
}

const NAV = `<nav>
        <a href="/muscles/">Muscles</a>
        <a href="/exercises/">Exercises</a>
        <a href="/nutrients/">Nutrients</a>
        <a href="/foods/">Foods</a>
        <a href="/press.html">Press</a>
      </nav>`;

interface PageOpts {
  path: string;
  title: string;
  description: string;
  crumbs: { name: string; path: string }[];
  body: string;
  jsonLd?: object[];
}

function page({ path, title, description, crumbs, body, jsonLd = [] }: PageOpts): string {
  const url = `${SITE}/${path.replace(/index\.html$/, '')}`;
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}/${c.path}` })),
  };
  const ld = [breadcrumb, ...jsonLd].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ');
  const trail = crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<span>${esc(c.name)}</span>` : `<a href="/${c.path}">${esc(c.name)}</a>`))
    .join(' <span aria-hidden="true">/</span> ');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/press/img/feature-graphic.jpg">
  <link rel="icon" href="/press/img/icon-192.png">
  <link rel="preload" href="/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  ${ld}
</head>
<body class="${/^(nutrients|foods)\//.test(path) ? 'sec-food' : 'sec-exercise'}">
  <header class="site">
    <div class="wrap">
      <a class="brand" href="/">Body Atlas</a>
      ${NAV}
    </div>
  </header>

  <main class="wrap">
    <p class="crumbs">${trail}</p>
${body}
  </main>

  <footer>
    <div class="wrap">
      <p>General fitness and nutrition information, not medical advice. Talk to a doctor before big changes to your training or diet.</p>
      &copy; 2026 infrs &middot; <a href="/">Home</a> &middot; <a href="/privacy.html">Privacy</a> &middot; <a href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  </footer>
</body>
</html>
`;
}

function appCta(what: string, campaign: string): string {
  return `
    <aside class="cta">
      <p><strong>See it on a 3D body.</strong> ${what} Body Atlas is free, with no account, and works offline.</p>
      <a class="badge" href="${playLink(campaign)}">Get Body Atlas on Google Play</a>
    </aside>`;
}

// ---------------------------------------------------------------------------------------------
// Exercises

const LEVEL_ORDER = { beginner: 0, intermediate: 1, expert: 2 } as const;
const STRENGTH = new Set(['strength', 'powerlifting']);
const usedPictures = new Set<string>();

/** Hand-picked best first, then strength moves that especially target the muscle(s), up to `max`. */
function bestExercises(picks: readonly string[], fits: (e: ExerciseRow) => boolean, max = 8, fallback?: (e: ExerciseRow) => boolean): ExerciseRow[] {
  const out: ExerciseRow[] = [];
  for (const id of picks) {
    const e = EXERCISE_BY_ID.get(id);
    if (e && !out.includes(e)) out.push(e);
  }
  const byLevel = (a: ExerciseRow, b: ExerciseRow) =>
    (a.source === 'wger' ? 1 : 0) - (b.source === 'wger' ? 1 : 0) || LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.name.localeCompare(b.name);
  // Strength moves that target it first, then any move that targets it (stretches, wger), then the fallback.
  for (const test of [(e: ExerciseRow) => STRENGTH.has(e.category) && fits(e), fits, ...(fallback ? [(e: ExerciseRow) => STRENGTH.has(e.category) && fallback(e)] : [])]) {
    if (out.length >= max) break;
    out.push(...EXERCISES.filter((e) => !out.includes(e) && test(e)).sort(byLevel).slice(0, max - out.length));
  }
  return out.slice(0, max);
}

const EQUIPMENT_LABEL: Record<string, string> = {
  none: 'No equipment',
  'body only': 'Body weight',
  'e-z curl bar': 'EZ bar',
  'foam roll': 'Foam roller',
  'exercise ball': 'Exercise ball',
  'medicine ball': 'Medicine ball',
};
const equipmentText = (e: ExerciseRow) => {
  const s = EQUIPMENT_LABEL[e.equipment] ?? e.equipment;
  return s[0].toUpperCase() + s.slice(1);
};

function exerciseCards(list: ExerciseRow[]): string {
  return `
    <ol class="exercises">
${list
  .map((e) => {
    const start = `${e.id}-start.webp`;
    const end = `${e.id}-end.webp`;
    const has = existsSync(join(PICTURES, start)) && existsSync(join(PICTURES, end));
    if (has) {
      usedPictures.add(start);
      usedPictures.add(end);
    }
    const pics = has
      ? `<div class="pics"><img src="/ex/${encodeURIComponent(start)}" width="240" height="240" loading="lazy" alt="${esc(e.name)}, start position"><img src="/ex/${encodeURIComponent(end)}" width="240" height="240" loading="lazy" alt="${esc(e.name)}, end position"></div>`
      : '';
    const name = EXERCISE_PAGES.has(e.id) ? `<a href="/${exercisePath(e)}">${esc(e.name)}</a>` : esc(e.name);
    return `      <li>${pics}<div><strong>${name}</strong><span class="meta">${esc(equipmentText(e))} &middot; ${e.level}${e.mechanic ? ` &middot; ${e.mechanic}` : ''}</span></div></li>`;
  })
  .join('\n')}
    </ol>`;
}

function itemListLd(name: string, items: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: items.length,
    itemListElement: items.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n })),
  };
}

// ---------------------------------------------------------------------------------------------
// Exercise pages: one for every exercise in the app.

const exercisePath = (e: ExerciseRow) =>
  `exercises/${e.name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}.html`;
const EXERCISE_PAGE_LIST = EXERCISES;
const EXERCISE_PAGES = new Set(EXERCISE_PAGE_LIST.map((e) => e.id));

// ---------------------------------------------------------------------------------------------
// Muscle pages

rmSync(join(OUT, 'muscles'), { recursive: true, force: true });
const groupPath = (id: string) => `muscles/${slug(id)}.html`;
const musclePath = (id: string) => `muscles/${slug(id)}.html`;

for (const group of MUSCLE_GROUP_INFO) {
  const subs = SUB_MUSCLES.filter((s) => s.group === group.id);
  const list = bestExercises(TOP_PICKS_BY_GROUP[group.id], (e) => e.primary.includes(group.muscle));
  const name = group.label.toLowerCase();
  const title = `Best ${name} exercises, and what the ${name} muscles do | Body Atlas`;
  const top3 = list.slice(0, 3).map((e) => e.name);
  const description = `The best exercises for the ${name}: ${top3.join(', ')} and more, with start and end pictures. Plus the ${subs.length} muscles that make up the ${name} and what each does.`;
  const body = `
    <h1>Best ${esc(name)} exercises</h1>
    <p class="lede">${esc(andList(top3))} are among the best exercises for the ${esc(name)}. Below are the top picks with start and end pictures, and the muscles that make up the ${esc(name)}.</p>

    <h2>What the ${esc(name)} muscles do</h2>
    <p>${esc(GROUP_ABOUT[group.id])}</p>

    <h2>Top ${list.length} exercises for the ${esc(name)}</h2>
    <p class="meta">Best first. The muscles being worked are shown in red; helper muscles in pale red.</p>
${exerciseCards(list)}
${appCta(`Tap the ${esc(name)} in Body Atlas to see every exercise for them, filter by your equipment and level, and get step-by-step instructions.`, 'muscle-pages')}

    <h2>Muscles of the ${esc(name)}</h2>
    <ul class="links">
${subs.map((s) => `      <li><a href="/${musclePath(s.id)}">${esc(s.label)}</a><span class="meta">${esc(s.detail)}</span></li>`).join('\n')}
    </ul>
`;
  write(
    groupPath(group.id),
    page({
      path: groupPath(group.id),
      title,
      description,
      crumbs: [
        { name: 'Body Atlas', path: '' },
        { name: 'Muscles', path: 'muscles/' },
        { name: group.label, path: groupPath(group.id) },
      ],
      body,
      jsonLd: [itemListLd(`Best ${name} exercises`, list.map((e) => e.name))],
    }),
    '0.8',
  );

  for (const sub of subs) {
    const picks = TOP_PICKS_BY_MUSCLE[sub.id as keyof typeof TOP_PICKS_BY_MUSCLE] ?? TOP_PICKS_BY_GROUP[group.id];
    const subList = bestExercises(picks, (e) => (e.focus as string[]).includes(sub.id), 6, (e) => e.primary.includes(group.muscle));
    const subTop = subList.slice(0, 3).map((e) => e.name);
    const others = subs.filter((s) => s.id !== sub.id);
    const subBody = `
    <h1>${esc(sub.label)}: what it does and how to train it</h1>
    <p class="lede">${esc(sub.detail)}. The best exercises for it include ${esc(andList(subTop))}.</p>

    <h2>What it does</h2>
    <p>${esc(MUSCLE_ABOUT[sub.id as keyof typeof MUSCLE_ABOUT])}</p>

    <h2>Best exercises for the ${esc(lowerFirst(sub.label))}</h2>
${exerciseCards(subList)}
${appCta(`Tap the ${esc(lowerFirst(sub.label))} on the 3D body in Body Atlas to see it highlighted and get every exercise that targets it.`, 'muscle-pages')}

    <h2>Other ${esc(name)} muscles</h2>
    <ul class="links">
      <li><a href="/${groupPath(group.id)}">All ${esc(name)} exercises</a></li>
${others.map((s) => `      <li><a href="/${musclePath(s.id)}">${esc(s.label)}</a></li>`).join('\n')}
    </ul>
`;
    write(
      musclePath(sub.id),
      page({
        path: musclePath(sub.id),
        title: `${sub.label}: what it does and the best exercises | Body Atlas`,
        description: `${sub.detail}. What the ${lowerFirst(sub.label)} does, and the best exercises for it: ${subTop.join(', ')}.`,
        crumbs: [
          { name: 'Body Atlas', path: '' },
          { name: 'Muscles', path: 'muscles/' },
          { name: group.label, path: groupPath(group.id) },
          { name: sub.label, path: musclePath(sub.id) },
        ],
        body: subBody,
        jsonLd: [itemListLd(`Best exercises for the ${lowerFirst(sub.label)}`, subList.map((e) => e.name))],
      }),
    );
  }
}

write(
  'muscles/index.html',
  page({
    path: 'muscles/index.html',
    title: 'Exercises for every muscle | Body Atlas',
    description: 'Pick a muscle to see what it does and the best exercises for it, with start and end pictures. 17 muscle groups and the muscles within them.',
    crumbs: [
      { name: 'Body Atlas', path: '' },
      { name: 'Muscles', path: 'muscles/' },
    ],
    body: `
    <h1>Exercises for every muscle</h1>
    <p class="lede">Pick a muscle group to see what it does and the best exercises for it, or go straight to a single muscle.</p>

    <ul class="areas">
${MUSCLE_GROUP_INFO.map((g) => {
  const count = EXERCISES.filter((e) => e.primary.includes(g.muscle)).length;
  const subs = SUB_MUSCLES.filter((s) => s.group === g.id).length;
  return `      <li><a href="/${groupPath(g.id)}"><span class="area-text"><span class="area-name">${esc(g.label)}</span><span class="area-stat">${count} exercises</span><span class="area-sub">${subs} ${subs === 1 ? 'muscle' : 'muscles'}</span></span><img src="/img/areas/${slug(g.id)}.webp" width="720" height="600" loading="lazy" alt="The ${esc(g.label.toLowerCase())} highlighted on a 3D body"></a></li>`;
}).join('\n')}
    </ul>

    <h2>Every muscle</h2>
${MUSCLE_GROUP_INFO.map(
  (g) => `
    <h3><a href="/${groupPath(g.id)}">${esc(g.label)}</a></h3>
    <p class="meta">${SUB_MUSCLES.filter((s) => s.group === g.id)
      .map((s) => `<a href="/${musclePath(s.id)}">${esc(s.label)}</a>`)
      .join(' &middot; ')}</p>`,
).join('')}
${appCta('Tap any muscle on a 3D body to see what it does and every exercise for it.', 'muscle-pages')}
`,
  }),
  '0.9',
);

// ---------------------------------------------------------------------------------------------
// Nutrient pages

rmSync(join(OUT, 'nutrients'), { recursive: true, force: true });
const SECTIONS = ['vitamin', 'mineral', 'macro', 'carbs', 'essentialFat'] as const;
const SECTION_TITLE: Record<(typeof SECTIONS)[number], string> = {
  vitamin: 'Vitamins',
  mineral: 'Minerals',
  macro: 'Macronutrients',
  carbs: 'Carbohydrates and fiber',
  essentialFat: 'Fats',
};
const nutrientIndex = new Map(foodsFile.nutrients.map((k, i) => [k, i]));
const FOODS = foodsFile.foods.filter((f) => f.group !== 'meals');
const foodPath = (f: { name: string }) =>
  `foods/${f.name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}.html`;
const PLANT = new Set(['vegan']);
const NUTRIENT_SLUG: Record<string, string> = { omega3: 'omega-3-epa-dha', omega3Ala: 'omega-3-ala', omega6: 'omega-6', vitaminB12: 'vitamin-b12', vitaminB6: 'vitamin-b6' };
const nutrientPath = (n: NutrientDef) => `nutrients/${NUTRIENT_SLUG[n.key] ?? slug(n.key)}.html`;
const listedNutrients = NUTRIENTS.filter(
  (n) => n.listed && (SECTIONS as readonly string[]).includes(n.listed) && nutrientIndex.has(n.key) && !n.limit,
);

/** "Vitamin B1 (Thiamin)" → "vitamin B1 (thiamin)"; "Magnesium" → "magnesium". */
const inSentence = (n: NutrientDef) => n.name.replace(/^Vitamin/, 'vitamin').replace(/\(([A-Z])/, (_, c) => `(${c.toLowerCase()}`).replace(/^([A-Z])([a-z])/, (_, a, b) => a.toLowerCase() + b);

function ranked(n: NutrientDef, vegan: boolean) {
  const i = nutrientIndex.get(n.key)!;
  return FOODS.filter((f) => !vegan || PLANT.has(f.diet))
    .map((f) => ({ f, amount: ((f.v[i] ?? 0) * f.serving[1]) / 100 }))
    .filter((r) => r.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

function foodTable(n: NutrientDef, rows: ReturnType<typeof ranked>): string {
  return `
    <div class="table-wrap"><table class="foods">
      <thead><tr><th>#</th><th>Food</th><th>Serving</th><th>${esc(n.unit)}</th>${n.dv ? '<th>% DV</th>' : ''}</tr></thead>
      <tbody>
${rows
  .map(
    ({ f, amount }, i) =>
      `        <tr><td>${i + 1}</td><td><a href="/${foodPath(f)}">${esc(f.name)}</a></td><td>${esc(f.serving[0])}${/^[\d.]+\s*g$/.test(f.serving[0]) ? '' : ` (${f.serving[1]} g)`}</td><td>${round(amount)}</td>${n.dv ? `<td>${Math.round((amount / n.dv) * 100)}%</td>` : ''}</tr>`,
  )
  .join('\n')}
      </tbody>
    </table></div>`;
}

for (const n of listedNutrients) {
  const all = ranked(n, false).slice(0, 15);
  const plants = ranked(n, true).slice(0, 8);
  const plantsDiffer = plants.length >= 3 && plants.some((p) => !all.slice(0, 8).some((a) => a.f.id === p.f.id));
  const what = inSentence(n);
  // Three different foods for the sentence: "pumpkin seeds (roasted, salted)" after "pumpkin seeds" adds nothing.
  const top3: string[] = [];
  for (const { f } of all) {
    const base = f.name.replace(/\s*\(.*$/, '').toLowerCase();
    if (!top3.some((t) => t.replace(/\s*\(.*$/, '') === base)) top3.push(f.name.toLowerCase());
    if (top3.length === 3) break;
  }
  const dvLine = n.dv
    ? `The Daily Value is <strong>${n.dv} ${esc(n.unit)}</strong> a day for adults.`
    : n.dailyNote
      ? esc(n.dailyNote)
      : '';
  const ulLine = n.ul ? ` The safe upper limit for adults is ${n.ul} ${esc(n.unit)} a day${n.ulCounts === 'supplements' ? ' from supplements and fortified foods' : ''}.` : '';
  const body = `
    <h1>Foods high in ${esc(what)}</h1>
    <p class="lede">${esc(n.summary)} The richest common sources per serving are ${esc(andList(top3))}.${n.dv ? ` ${dvLine}` : ''}</p>

    <h2>Top ${all.length} foods by ${esc(what)} per serving</h2>
    <p class="meta">Ranked by a typical serving, not per 100 g, so a spice you eat a pinch of doesn't top the list. ${n.dv ? '% DV is the share of the Daily Value.' : ''} Data: USDA FoodData Central.${n.estimated ? ` ${esc(n.estimated)}` : ''}</p>
${foodTable(n, all)}
${
  plantsDiffer
    ? `
    <h2>Best plant sources (vegan)</h2>
${foodTable(n, plants)}`
    : ''
}
${appCta(`Body Atlas ranks ${all.length > 10 ? 'hundreds of' : ''} foods for ${esc(what)}, filters them by diet and budget, and shows which organs and bones rely on it.`, 'nutrient-pages')}

    <h2>What ${esc(what)} does</h2>
    <p>${esc(n.about)}</p>

    <h2>How much you need</h2>
    <p>${dvLine}${ulLine}</p>

    <h2>Tips</h2>
    <ul>
${n.tips.map((t) => `      <li>${esc(t)}</li>`).join('\n')}
    </ul>
${
  n.avoidWith?.length
    ? `
    <h2>What blocks it</h2>
    <ul>
${n.avoidWith.map((a) => `      <li><strong>${esc(a.what)}:</strong> ${esc(a.why)}</li>`).join('\n')}
    </ul>`
    : ''
}

    <h2>Good to know</h2>
    <ul>
${n.facts.map((t) => `      <li>${esc(t)}</li>`).join('\n')}
    </ul>

    <h2>Other nutrients</h2>
    <p class="meta">${listedNutrients
      .filter((o) => o.listed === n.listed && o.key !== n.key)
      .map((o) => `<a href="/${nutrientPath(o)}">${esc(o.name)}</a>`)
      .join(' &middot; ')} &middot; <a href="/nutrients/">All nutrients</a></p>
`;
  write(
    nutrientPath(n),
    page({
      path: nutrientPath(n),
      title: `Foods high in ${what}: top ${all.length} by serving | Body Atlas`,
      description: `The foods highest in ${what} per serving: ${top3.join(', ')} and more, with % Daily Value. What ${what} does, how much you need and tips to absorb it.`,
      crumbs: [
        { name: 'Body Atlas', path: '' },
        { name: 'Nutrients', path: 'nutrients/' },
        { name: n.name, path: nutrientPath(n) },
      ],
      body,
      jsonLd: [itemListLd(`Foods high in ${what}`, all.map((r) => r.f.name))],
    }),
    '0.8',
  );
}

write(
  'nutrients/index.html',
  page({
    path: 'nutrients/index.html',
    title: 'Foods high in every vitamin and mineral | Body Atlas',
    description: 'Pick a vitamin, mineral or other nutrient to see the foods richest in it per serving, what it does and how much you need.',
    crumbs: [
      { name: 'Body Atlas', path: '' },
      { name: 'Nutrients', path: 'nutrients/' },
    ],
    body: `
    <h1>Foods high in every nutrient</h1>
    <p class="lede">Pick a nutrient to see the foods richest in it per serving, what it does in your body and how much you need each day.</p>
${SECTIONS.map(
  (s) => `
    <h2>${SECTION_TITLE[s]}</h2>
    <ul class="links">
${listedNutrients
  .filter((n) => n.listed === s)
  .map((n) => `      <li><a href="/${nutrientPath(n)}">${esc(n.name)}</a><span class="meta">${esc(n.summary)}</span></li>`)
  .join('\n')}
    </ul>`,
).join('')}
${appCta('Tap an organ or bone on the 3D body to see the nutrients it relies on and the foods that have them.', 'nutrient-pages')}
`,
  }),
  '0.9',
);

// ---------------------------------------------------------------------------------------------
// Food pages (set out like the app's food screen)

rmSync(join(OUT, 'foods'), { recursive: true, force: true });

/** A chip, as the app's: a label and an optional detail line under it. */
const chip = (href: string, label: string, detail = '', plain = false) =>
  `<li${plain ? ' class="plain"' : ''}><a href="${href}">${esc(label)}</a>${detail ? `<span>${esc(detail)}</span>` : ''}</li>`;

/** As src/data/format.ts, which can't be loaded here (it reads the app's language). */
const FOOD_GROUP_LABEL: Record<string, string> = {
  vegetables: 'Vegetables',
  fruits: 'Fruits',
  legumes: 'Beans & legumes',
  nutsSeeds: 'Nuts & seeds',
  grains: 'Grains',
  dairyEggs: 'Dairy & eggs',
  meat: 'Meat',
  poultry: 'Poultry',
  seafood: 'Fish & seafood',
  herbsSpices: 'Herbs & spices',
  fatsOils: 'Fats & oils',
  snacksSweets: 'Snacks & sweets',
  drinks: 'Drinks',
  condiments: 'Sauces & condiments',
  meals: 'Meals & fast food',
  other: 'Other',
};
const DIET_LABEL: Record<string, string> = { vegan: 'Vegan', vegetarian: 'Vegetarian', pescatarian: 'Pescatarian', omnivore: 'Contains meat' };

const NUTRIENT_BY_KEY = new Map(NUTRIENTS.map((n) => [n.key, n]));
const FOOD_SECTIONS: [string, string[]][] = [
  ['Macronutrients', ['protein', 'carbs', 'fiber', 'sugars', 'fat']],
  ['Vitamins', NUTRIENTS.filter((n) => n.listed === 'vitamin' && !n.limit).map((n) => n.key)],
  ['Minerals', [...NUTRIENTS.filter((n) => n.listed === 'mineral' && !n.limit).map((n) => n.key), 'sodium']],
  ['Fats', ['saturatedFat', 'monounsaturatedFat', 'polyunsaturatedFat', 'omega3Ala', 'omega3', 'omega6', 'transFat', 'cholesterol']],
  ['Essential amino acids', NUTRIENTS.filter((n) => n.listed === 'essentialAmino').map((n) => n.key)],
  ['Other', ['caffeine', 'water']],
];
/** Where each food ranks per serving among the best sources on each nutrient's page (top 15). */
const TOP_RANK = new Map<string, Map<number, number>>(
  listedNutrients.map((n) => [n.key, new Map(ranked(n, false).slice(0, 15).map((r, i) => [r.f.id, i + 1]))]),
);
const amountText = (x: number, unit: string) => `${round(x)} ${unit}`;
const servingText = (f: (typeof foodsFile.foods)[number]) =>
  `${f.serving[0]}${/^[\d.]+\s*g$/.test(f.serving[0]) ? '' : ` (${f.serving[1]} g)`}`;

/** Share of the Daily Value in a serving, for nutrients that have one; key to amount. */
function foodFacts(f: (typeof foodsFile.foods)[number]) {
  const per = (key: string) => {
    const i = nutrientIndex.get(key as never);
    const v = i === undefined ? null : f.v[i];
    return v === null || v === undefined ? null : { per100: v, serving: (v * f.serving[1]) / 100 };
  };
  const rich = listedNutrients
    .filter((n) => n.dv)
    .map((n) => ({ n, share: ((per(n.key)?.serving ?? 0) / n.dv!) * 100 }))
    .filter((r) => r.share >= 10)
    .sort((a, b) => b.share - a.share);
  return { per, rich };
}

const factsById = new Map(foodsFile.foods.map((f) => [f.id, foodFacts(f)]));

for (const f of foodsFile.foods) {
  const path = foodPath(f);
  const { per, rich } = factsById.get(f.id)!;
  const high = rich.filter((r) => r.share >= 20);
  const good = rich.filter((r) => r.share < 20);
  const kcalServing = f.kcal === null ? null : Math.round((f.kcal * f.serving[1]) / 100);
  const ranks = listedNutrients
    .map((n) => ({ n, rank: TOP_RANK.get(n.key)!.get(f.id) }))
    .filter((r): r is { n: NutrientDef; rank: number } => r.rank !== undefined)
    .sort((a, b) => a.rank - b.rank);

  const sections = FOOD_SECTIONS.map(([title, keys]) => {
    const rows = keys
      .map((key) => ({ n: NUTRIENT_BY_KEY.get(key as never), a: per(key) }))
      .filter((r): r is { n: NutrientDef; a: { per100: number; serving: number } } => !!r.n && !!r.a && (r.a.per100 > 0 || title === 'Macronutrients'));
    if (rows.length === 0) return '';
    return `
    <h2>${title}</h2>
    <div class="nutrition">
${rows
  .map(({ n, a }) => {
    const share = n.dv ? (a.serving / n.dv) * 100 : null;
    const listed = listedNutrients.includes(n);
    const name = listed ? `<a href="/${nutrientPath(n)}">${esc(n.name)}</a>` : esc(n.name);
    const sub = n.key === 'fiber' || n.key === 'sugars' ? ' sub' : '';
    return `      <div class="row${sub}${n.limit ? ' limit' : ''}"><span class="n">${name}</span><span class="amt">${amountText(a.serving, n.unit)}<small>${amountText(a.per100, n.unit)} per 100 g</small></span><span class="dv">${share === null ? '' : share > 0 && share < 1 ? '&lt;1%' : `${Math.round(share)}%`}</span>${share === null ? '' : `<i class="bar"><b style="width:${Math.min(100, share).toFixed(1)}%"></b></i>`}</div>`;
  })
  .join('\n')}
    </div>`;
  }).join('\n');

  // Foods from the same group that are rich in the same things.
  const richKeys = new Set(rich.map((r) => r.n.key));
  const similar = foodsFile.foods
    .filter((o) => o !== f && o.group === f.group)
    .map((o) => ({ o, shared: factsById.get(o.id)!.rich.filter((r) => richKeys.has(r.n.key)).length }))
    .sort((a, b) => b.shared - a.shared || a.o.name.localeCompare(b.o.name))
    .slice(0, 8)
    .map((r) => r.o);

  const highNames = high.slice(0, 4).map((r) => inSentence(r.n));
  const lede = `${kcalServing !== null ? `${kcalServing} kcal in ${servingText(f).replace(/^(\d)/, '$1')}. ` : ''}${
    highNames.length ? `A serving is high in ${andList(highNames)}.` : rich.length ? `A serving is a good source of ${andList(rich.slice(0, 3).map((r) => inSentence(r.n)))}.` : ''
  }`;
  const chips = (list: typeof rich, plain: boolean) =>
    list.map((r) => `      ${chip(`/${nutrientPath(r.n)}`, r.n.name, `${Math.round(r.share)}% of the Daily Value`, plain)}`).join('\n');

  const body = `
    <h1 class="headline">${esc(f.name)}</h1>
    <p class="meta tags">${esc(FOOD_GROUP_LABEL[f.group])} &middot; ${esc(DIET_LABEL[f.diet])}</p>
    ${lede ? `<p class="lede">${esc(lede)}</p>` : ''}

    <div class="serving-panel">
      <strong>One serving: ${esc(servingText(f))}</strong>
      <span>${kcalServing !== null ? `${kcalServing} kcal per serving &middot; ${f.kcal} kcal per 100 g` : 'Energy not listed'}</span>
    </div>
${
  high.length
    ? `
    <h2>High in</h2>
    <p class="meta">20% or more of the Daily Value in one serving.</p>
    <ul class="chips food-chips">
${chips(high, false)}
    </ul>`
    : ''
}${
  good.length
    ? `
    <h2>A good source of</h2>
    <p class="meta">10 to 19% of the Daily Value in one serving.</p>
    <ul class="chips food-chips">
${chips(good, true)}
    </ul>`
    : ''
}${
  ranks.length
    ? `
    <p class="ranks">${ranks
      .slice(0, 4)
      .map((r) => `Number ${r.rank} of the <a href="/${nutrientPath(r.n)}">foods highest in ${esc(inSentence(r.n))}</a> per serving.`)
      .join(' ')}</p>`
    : ''
}

    <p class="meta">Per serving, with the % of the standard Daily Value for adults. ${f.recipe ? 'Worked out from a typical recipe made of USDA foods, as USDA has no figures for the dish itself.' : `Data: <a href="https://fdc.nal.usda.gov/food-details/${f.id}/nutrients">USDA FoodData Central</a>.`}</p>
${sections}
${appCta(`Body Atlas shows which organs and bones the nutrients in ${esc(f.name.replace(/\s*\(.*$/, '').toLowerCase())} feed, lets you log it, and adds up your day against your own needs.`, 'food-pages')}
${
  similar.length
    ? `
    <h2>More ${esc(FOOD_GROUP_LABEL[f.group].toLowerCase())}</h2>
    <ul class="links">
${similar.map((o) => `      <li><a href="/${foodPath(o)}">${esc(o.name)}</a><span class="meta">${o.kcal === null ? '' : `${Math.round((o.kcal * o.serving[1]) / 100)} kcal per serving`}</span></li>`).join('\n')}
      <li><a href="/foods/#${slug(f.group)}">All ${esc(FOOD_GROUP_LABEL[f.group].toLowerCase())}</a></li>
    </ul>`
    : ''
}
`;
  const desc = `Nutrition facts for ${f.name.toLowerCase()}: ${kcalServing !== null ? `${kcalServing} kcal per serving (${servingText(f)}), ` : ''}${
    rich.length ? `rich in ${rich.slice(0, 4).map((r) => inSentence(r.n)).join(', ')}, ` : ''
  }with every vitamin and mineral and its % Daily Value.`;
  write(
    path,
    page({
      path,
      title: `${f.name}: nutrition facts, vitamins and minerals | Body Atlas`,
      description: desc,
      crumbs: [
        { name: 'Body Atlas', path: '' },
        { name: 'Foods', path: 'foods/' },
        { name: f.name, path },
      ],
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'NutritionInformation',
          name: f.name,
          servingSize: servingText(f),
          ...(kcalServing !== null ? { calories: `${kcalServing} kcal` } : {}),
          ...Object.fromEntries(
            (
              [
                ['proteinContent', 'protein'],
                ['carbohydrateContent', 'carbs'],
                ['fatContent', 'fat'],
                ['fiberContent', 'fiber'],
                ['sugarContent', 'sugars'],
                ['saturatedFatContent', 'saturatedFat'],
                ['sodiumContent', 'sodium'],
                ['cholesterolContent', 'cholesterol'],
              ] as const
            )
              .map(([field, key]) => [field, per(key), NUTRIENT_BY_KEY.get(key as never)?.unit] as const)
              .filter(([, a]) => a)
              .map(([field, a, unit]) => [field, `${round(a!.serving)} ${unit}`]),
          ),
        },
      ],
    }),
    f.group === 'meals' ? '0.5' : '0.7',
  );
}

const FOOD_GROUP_ORDER = Object.keys(FOOD_GROUP_LABEL).filter((g) => foodsFile.foods.some((f) => f.group === g));
write(
  'foods/index.html',
  page({
    path: 'foods/index.html',
    title: 'Nutrition facts for every food: vitamins, minerals and calories | Body Atlas',
    description: `Nutrition facts for ${foodsFile.foods.length} foods: calories per serving and every vitamin and mineral with its % Daily Value. Data from USDA FoodData Central.`,
    crumbs: [
      { name: 'Body Atlas', path: '' },
      { name: 'Foods', path: 'foods/' },
    ],
    body: `
    <h1>Foods</h1>
    <p class="lede">All ${foodsFile.foods.length} foods in Body Atlas: calories per serving, and every vitamin and mineral with its share of the Daily Value.</p>

    <ul class="chips jump">
${FOOD_GROUP_ORDER.map((g) => `      <li class="plain"><a href="#${slug(g)}">${esc(FOOD_GROUP_LABEL[g])}</a></li>`).join('\n')}
    </ul>
${FOOD_GROUP_ORDER.map((g) => {
  const list = foodsFile.foods.filter((f) => f.group === g).sort((a, b) => a.name.localeCompare(b.name));
  return `
    <h2 id="${slug(g)}">${esc(FOOD_GROUP_LABEL[g])} <span class="count">${list.length}</span></h2>
    <ul class="links">
${list
  .map((f) => {
    const top = factsById.get(f.id)!.rich[0];
    const kcal = f.kcal === null ? '' : `${Math.round((f.kcal * f.serving[1]) / 100)} kcal per serving`;
    return `      <li><a href="/${foodPath(f)}">${esc(f.name)}</a><span class="meta">${kcal}${top ? `${kcal ? ' &middot; ' : ''}${top.share >= 20 ? 'high in' : 'a good source of'} ${esc(inSentence(top.n))}` : ''}</span></li>`;
  })
  .join('\n')}
    </ul>`;
}).join('\n')}
    <p class="meta">Looking for a nutrient instead? <a href="/nutrients/">Foods high in every nutrient</a>.</p>
${appCta('Body Atlas lets you log what you eat and adds up every vitamin and mineral against your own needs.', 'food-pages')}
`,
  }),
  '0.8',
);

// ---------------------------------------------------------------------------------------------
// Exercise pages (set out like the app's exercise screen)

rmSync(join(OUT, 'exercises'), { recursive: true, force: true });

const CATEGORY_LABEL: Record<string, string> = { strength: 'Strength', powerlifting: 'Powerlifting', stretching: 'Stretch', cardio: 'Cardio', plyometrics: 'Plyometrics', strongman: 'Strongman', 'olympic weightlifting': 'Olympic weightlifting' };
const MECHANIC_LABEL = { compound: 'Compound (several joints)', isolation: 'Isolation (one joint)' } as const;
const FORCE_LABEL = { push: 'Push', pull: 'Pull', static: 'Hold' } as const;

/** Each group's top picks, for the "more exercises" links at the foot of an exercise page. */
const bestByGroup = new Map<string, ExerciseRow[]>();
const groupBest = (group: (typeof MUSCLE_GROUP_INFO)[number]) => {
  let list = bestByGroup.get(group.id);
  if (!list) bestByGroup.set(group.id, (list = bestExercises(TOP_PICKS_BY_GROUP[group.id], (o) => o.primary.includes(group.muscle))));
  return list;
};

for (const e of EXERCISE_PAGE_LIST) {
  const path = exercisePath(e);
  const group = MUSCLE_GROUP_BY_MUSCLE[e.primary[0]];
  const focus = SUB_MUSCLES.filter((s) => (e.focus as string[]).includes(s.id));
  const start = `${e.id}-start.webp`;
  const end = `${e.id}-end.webp`;
  const hasPics = existsSync(join(PICTURES, start)) && existsSync(join(PICTURES, end));
  if (hasPics) {
    usedPictures.add(start);
    usedPictures.add(end);
  }
  const facts: [string, string][] = [
    ['Equipment', equipmentText(e)],
    ['Level', e.level[0].toUpperCase() + e.level.slice(1)],
    ['Type', CATEGORY_LABEL[e.category] ?? e.category],
    ...(e.mechanic ? [['Movement', MECHANIC_LABEL[e.mechanic]] as [string, string]] : []),
    ...(e.force ? [['Force', FORCE_LABEL[e.force]] as [string, string]] : []),
  ];
  const others = groupBest(group).filter((o) => o !== e).slice(0, 7);
  const body = `
    <h1 class="headline">${esc(e.name)}</h1>

    <dl class="spec">
${facts.map(([k, v]) => `      <div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
    </dl>
${
  hasPics
    ? `
    <figure class="poses">
      <div class="pics"><img src="/ex/${encodeURIComponent(start)}" width="240" height="240" alt="${esc(e.name)}, start position"><img src="/ex/${encodeURIComponent(end)}" width="240" height="240" alt="${esc(e.name)}, end position"></div>
      <figcaption>Start and end. The muscles being worked are shown in red; helper muscles in pale red.</figcaption>
    </figure>`
    : ''
}
${
  focus.length
    ? `
    <h2>Especially targets</h2>
    <ul class="chips">
${focus.map((s) => `      ${chip(`/${musclePath(s.id)}`, s.label, s.detail)}`).join('\n')}
    </ul>`
    : ''
}

    <h2>Main muscles</h2>
    <ul class="chips">
${e.primary.map((m) => `      ${chip(`/${groupPath(MUSCLE_GROUP_BY_MUSCLE[m].id)}`, MUSCLE_GROUP_BY_MUSCLE[m].label)}`).join('\n')}
    </ul>
${
  e.secondary.length
    ? `
    <h2>Also works</h2>
    <ul class="chips">
${e.secondary.map((m) => `      ${chip(`/${groupPath(MUSCLE_GROUP_BY_MUSCLE[m].id)}`, MUSCLE_GROUP_BY_MUSCLE[m].label, '', true)}`).join('\n')}
    </ul>`
    : ''
}

    <h2>How to do it</h2>
    <ol class="steps">
${e.steps.map((step) => `      <li>${esc(step)}</li>`).join('\n')}
    </ol>
${e.tips?.length ? `\n    <div class="note">\n${e.tips.map((t) => `      <p>${esc(t)}</p>`).join('\n')}\n    </div>` : ''}${e.author ? `\n    <p class="meta">Instructions by ${esc(e.author)}${e.license ? `, ${esc(e.license)}` : ''}, from wger.</p>` : ''}
${appCta(`Body Atlas shows ${esc(e.name)} with the muscles it works lit up on a 3D body, and lets you log your sets and see your progress.`, 'exercise-pages')}

    <h2>More ${esc(group.label.toLowerCase())} exercises</h2>
    <ul class="links">
      <li><a href="/${groupPath(group.id)}">All the best ${esc(group.label.toLowerCase())} exercises</a></li>
${others.map((o) => `      <li><a href="/${exercisePath(o)}">${esc(o.name)}</a><span class="meta">${esc(equipmentText(o))} &middot; ${o.level}</span></li>`).join('\n')}
    </ul>
`;
  write(
    path,
    page({
      path,
      title: `${e.name}: how to do it and muscles worked | Body Atlas`,
      description: `How to do ${e.name}, step by step, with start and end pictures. Works the ${e.primary.map((m) => MUSCLE_GROUP_BY_MUSCLE[m].label.toLowerCase()).join(' and ')}${e.secondary.length ? `, and also the ${e.secondary.map((m) => MUSCLE_GROUP_BY_MUSCLE[m].label.toLowerCase()).join(', ')}` : ''}.`,
      crumbs: [
        { name: 'Body Atlas', path: '' },
        { name: 'Exercises', path: 'exercises/' },
        { name: e.name, path },
      ],
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: `How to do ${e.name}`,
          ...(hasPics ? { image: `${SITE}/ex/${encodeURIComponent(start)}` } : {}),
          step: e.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
        },
      ],
    }),
  );
}

write(
  'exercises/index.html',
  page({
    path: 'exercises/index.html',
    title: 'Exercises: how to do them and the muscles they work | Body Atlas',
    description: 'Step-by-step exercise guides with start and end pictures and the muscles each one works.',
    crumbs: [
      { name: 'Body Atlas', path: '' },
      { name: 'Exercises', path: 'exercises/' },
    ],
    body: `
    <h1>Exercises</h1>
    <p class="lede">All ${EXERCISES.length} exercises in Body Atlas, by the muscle group they work most: how to do each one, step by step, with start and end pictures.</p>

    <ul class="chips jump">
${MUSCLE_GROUP_INFO.map((g) => `      <li class="plain"><a href="#${slug(g.id)}">${esc(g.label)}</a></li>`).join('\n')}
    </ul>
${MUSCLE_GROUP_INFO.map((g) => {
  const list = EXERCISES.filter((x) => MUSCLE_GROUP_BY_MUSCLE[x.primary[0]].id === g.id).sort((a, b) => a.name.localeCompare(b.name));
  return `
    <h2 id="${slug(g.id)}">${esc(g.label)} <span class="count">${list.length}</span></h2>
    <p class="meta"><a href="/${groupPath(g.id)}">The best ${esc(g.label.toLowerCase())} exercises</a>, with pictures.</p>
    <ul class="links">
${list.map((x) => `      <li><a href="/${exercisePath(x)}">${esc(x.name)}</a><span class="meta">${esc(equipmentText(x))} &middot; ${x.level}</span></li>`).join('\n')}
    </ul>`;
}).join('\n')}
${appCta(`Body Atlas has all ${EXERCISES.length} exercises, each with the muscles it works lit up on a 3D body.`, 'exercise-pages')}
`,
  }),
  '0.8',
);

// ---------------------------------------------------------------------------------------------
// Home: the plates and their key, between markers in the hand-written index.html.

{
  const groups = MUSCLE_GROUP_INFO.length;
  const muscles = SUB_MUSCLES.length;
  const plates = [
    { cls: '', name: 'Body Anatomy', href: '/muscles/', figure: anatomyFigure(), text: 'Rotate and zoom a 3D anatomy model and tap the part you care about: muscles, organs or bones. Pick from the body, not a list.', stat: `${muscles} muscles &middot; ${groups} muscle groups` },
    { cls: 'k-exercise', name: 'Exercises', href: '/exercises/', figure: equipmentFigure(), text: 'Pick a muscle group, then the exact muscle, and get the best exercises for it, with start and end pictures and how to do each one.', stat: `${EXERCISES.length} exercises` },
    { cls: 'k-food', name: 'Nutrients &amp; Foods', href: '/nutrients/', figure: foodFigure(), text: 'Pick a vitamin or mineral your body needs and see the foods richest in it per serving, and which organs and bones rely on it.', stat: `${listedNutrients.length} nutrients &middot; ${foodsFile.foods.length} foods` },
    { cls: 'k-sepia', name: 'Plan &amp; Journal', href: playLink('home-plates'), figure: journalFigure(), text: 'A weekly training plan made from your goal and equipment, and a journal for workouts, cardio, food and water. It all stays on your phone.', stat: 'Free &middot; no account' },
  ];
  const roman = ['I', 'II', 'III', 'IV'];
  const block = `<!-- plates: written by scripts/site/build-site.ts -->
    <p class="caption">Plates</p>
    <ul class="plates">
${plates
  .map(
    (p, i) => `      <li class="plate ${p.cls}" style="--i:${i}">
        <a href="${p.href}">
          <span class="figure">${p.figure}</span>
          <span class="plate-name"><i>${roman[i]}</i>${p.name}</span>
        </a>
      </li>`,
  )
  .join('\n')}
    </ul>

    <p class="caption">Key to the plates</p>
    <ol class="key">
${plates
  .map(
    (p) => `      <li class="${p.cls}">
        <h3>${p.name}</h3>
        <p>${p.text}</p>
        <p class="k-foot"><a href="${p.href}">${p.stat}</a><span class="arrow" aria-hidden="true">&rarr;</span></p>
      </li>`,
  )
  .join('\n')}
    </ol>
    <!-- /plates -->`;
  const indexPath = join(OUT, 'index.html');
  const html = readFileSync(indexPath, 'utf8');
  if (!/<!-- plates[\s\S]*?<!-- \/plates -->/.test(html)) throw new Error('index.html has no <!-- plates --> … <!-- /plates --> markers');
  writeFileSync(indexPath, html.replace(/<!-- plates[\s\S]*?<!-- \/plates -->/, () => block));

  mkdirSync(join(OUT, 'img/plates'), { recursive: true });
  for (const layer of ['muscles', 'organs', 'bones']) copyFileSync(join(ROOT, 'assets/home-plates', `${layer}.webp`), join(OUT, 'img/plates', `${layer}.webp`));
  rmSync(join(OUT, 'img/areas'), { recursive: true, force: true });
  mkdirSync(join(OUT, 'img/areas'), { recursive: true });
  for (const g of MUSCLE_GROUP_INFO) copyFileSync(join(ROOT, 'assets/muscle-groups', `${g.id}.webp`), join(OUT, 'img/areas', `${slug(g.id)}.webp`));
}

// ---------------------------------------------------------------------------------------------
// Exercise pictures, menus, sitemap, robots.txt, llms.txt

rmSync(join(OUT, 'ex'), { recursive: true, force: true });
mkdirSync(join(OUT, 'ex'));
for (const file of usedPictures) copyFileSync(join(PICTURES, file), join(OUT, 'ex', file));

// The hand-written pages keep their own menus; add the two new sections in front.
for (const file of ['index.html', 'press.html', 'privacy.html']) {
  const path = join(OUT, file);
  const html = readFileSync(path, 'utf8');
  if (html.includes('href="/muscles/"')) continue;
  writeFileSync(path, html.replace(/<nav>\s*/, (m) => `${m}<a href="/muscles/">Muscles</a>\n        <a href="/nutrients/">Nutrients</a>\n        `));
}

const all = [{ path: '', priority: '1.0' }, { path: 'press.html', priority: '0.5' }, { path: 'privacy.html', priority: '0.2' }, ...pages];
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `  <url><loc>${SITE}/${p.path.replace(/index\.html$/, '')}</loc><lastmod>${TODAY}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`,
);

writeFileSync(
  join(OUT, 'robots.txt'),
  `# Everyone, including AI search and assistants, is welcome to read this site.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`,
);

const groupLines = MUSCLE_GROUP_INFO.map((g) => `- [Best ${g.label.toLowerCase()} exercises](${SITE}/${groupPath(g.id)})`).join('\n');
const nutrientLines = listedNutrients.map((n) => `- [Foods high in ${inSentence(n)}](${SITE}/${nutrientPath(n)})`).join('\n');
writeFileSync(
  join(OUT, 'llms.txt'),
  `# Body Atlas: Train & Nutrition

> A free Android app with a 3D model of the human body. Tap a muscle to see what it does and the best exercises for it (1,200+ exercises with start and end pictures); tap an organ or bone to see the nutrients it relies on and the foods richest in them (USDA FoodData Central data, ranked per serving). It also makes weekly training plans and has a journal for workouts, cardio, food and water. No subscription, no account, works offline, data stays on the phone, 7 languages (English, Arabic, Spanish, Portuguese, French, German, Japanese). Made by one developer, infrs.

- Google Play: ${PLAY}
- Press kit: ${SITE}/press.html
- Privacy policy: ${SITE}/privacy.html

## Exercises by muscle

- [All muscles](${SITE}/muscles/)
- [All ${EXERCISES.length} exercises, how to do each](${SITE}/exercises/)
- [Nutrition facts for all ${foodsFile.foods.length} foods](${SITE}/foods/)
${groupLines}

## Foods by nutrient

- [All nutrients](${SITE}/nutrients/)
${nutrientLines}
`,
);

console.log(`${pages.length} pages, ${usedPictures.size} exercise pictures, written to ${OUT}`);
