# Plan: collectible cards and per-theme app icons

Written 2026-10-18 for a fresh Claude Code session. **Nothing in this file is built yet.**
Owner: infrs. App: **Body Atlas: Train & Nutrition** (package `com.infrs.bodyatlas`), currently in Google Play closed testing.

**How to start:** read this whole file, then `AGENTS.md`, `PRODUCT.md` and `DESIGN.md`. Work in the order of section 7. Ask the owner before changing anything under "Decided" in section 2.

Kickoff message to paste into the new session:

> Read PLAN-cards-and-theme-icons.md in full (it is in the project root), then AGENTS.md, PRODUCT.md and DESIGN.md. Start with Phase 1. Ask me about the open questions in section 2 before you build anything that depends on them.

---

## 1. Context you need

**The app.** Expo SDK 57, React Native 0.86, Expo Router (routes in `src/app/`, typed routes on), TypeScript. Free, no accounts, no server, fully offline: all data is bundled. Small bits of state are saved on the phone with `createStore` in `src/storage.ts` (AsyncStorage). Android ships first; iOS comes later.

**Money.** Only rewarded videos (AdMob) plus optional one-time purchases. Code is in `src/support/`:
- `ads.ts`: `useRewardedVideo(onReward)` loads one rewarded ad at a time and loads the next when one closes. `onReward` runs when the user earned the reward (watched to the end). No cap, no cooldown. Ads need a native build: in Expo Go and on the web the status is `unavailable`.
- `store.ts`: `SupportState` (`videosWatched`, `themeId`, `gold`, `diamond`, `tipsUsd`, `orders`, `creditName`) and `perksOf()`.
- `config.ts`: real rewarded ad unit (used only when `!__DEV__`), product ids, `CREDITS_EMAIL`.
- `purchases.ts`: Google Play Billing through `expo-iap`.

**Themes** (`src/theme.ts`, `THEMES`, unlocked by total videos watched): Light (free), Blue 1, Dark 3 (+ Automatic, which follows the phone), White 5, Forest 7, Rose 9, Sunset 11, Ocean 13, Sakura 15, Neon Black 17, Mocha 19, Aurora 21, Black 23. A Gold ($5) or Diamond ($10) supporter badge unlocks all themes and removes share prompts; Diamond also puts a name in the credits. Tips ($1 to $20 presets) add up to those rewards.

**The screen you will change:** `src/app/themes.tsx` ("Themes & badges"). It has a Themes list, a `VideoCard` (the "Watch a video" button, progress bar and a `__DEV__`-only "count a video" fallback), supporter badges, the tip jar, and restore purchases. The video reward handler is the small function `rewardVideo()` at the top of that file.

**Product rules** (`PRODUCT.md`, `DESIGN.md`):
- The core is free and ungated. No feature that answers "which exercise / what to eat / which foods have this nutrient" may be locked behind a video or purchase.
- Education, not medical advice. Never diagnose or promise outcomes.
- Offline and account-free.
- The look is an anatomy atlas: plate paper, ink, serif type, hairlines. Use `usePalette()`; every new surface must work in every theme, light and dark.
- Scientific names of muscles, bones, organs, aches and exercises stay in English by default (there is a language-menu option to show them translated: `tn()`).

**Repo rules** (`AGENTS.md`): install packages with `npx expo install <pkg>`; check Expo docs before touching Expo or React Native APIs (index: https://docs.expo.dev/llms.txt); never hand-edit `android/` or `ios/` (they are generated); run lint and typecheck before saying you are done.

**Translations.** Seven languages: English plus ar, de, es, fr, ja, pt (`src/i18n/<lang>/`). English text is its own key: `t('Saved')`. Every new `t()` text needs all six translations in each `ui.ts`; `npm run check:translations` lists what is missing and exits non-zero. Counted nouns use `count(n, 'video')` and the `Noun` type in `src/i18n/index.ts`. Big translated data (exercise steps) is lazy-loaded per language: see `src/i18n/exerciseText.ts` and copy that pattern. Arabic is right-to-left: use start/end, `dirIcon()`, `directionProps()` and the helpers in `src/i18n/index.ts`, and read how existing screens do it.

**Environment gotchas** (also in the project's memory notes):
- Windows. In PowerShell, `Set-Location 'R:\projects\fitness assistant'` before any `npm` / `npx`, because a Bash `cd` can leak into it. The path has a space.
- The owner's phone connects to the Expo dev server on **8081**. Run your own preview server only through `.claude/launch.json`, name `claude-test` (port 8099). Never use 8081.
- The owner tests in Expo Go. Ads, purchases and alternate app icons do **not** work in Expo Go.
- A build from the `preview` or `production` EAS profile uses the **real** rewarded ad unit. Tapping your own real ads can get the AdMob account banned. For anything involving ads use the `development` profile (test ads).
- A hidden browser pane can show stale layout; take a screenshot to force a frame before judging (see memory note).
- The working tree may hold other people's uncommitted changes (other sessions, the owner). Never revert or reformat what you did not write; stage only your own files, and commit only when the owner asks.

---

## 2. Decisions

### Decided by the owner (do not change without asking)

1. The app gets a **card collection**. Cards are earned by watching rewarded videos.
2. Card content is **new, useful facts and tips** about muscles, organs, bones, aches and pains, and nutrients. It is **not** a repeat of what the app already says.
3. **Every card belongs to a category.** The collection list lives in the **Themes & badges** panel.
4. In the collection list, **cards the player has not found do not show their title.** Found cards show theirs.
5. Each theme gets its **own app icon**, switchable at runtime (section 4).

### Proposed by the previous session, not yet confirmed (ask, then proceed)

- Six categories, about 150 cards at launch (3.2).
- Three kinds of card: fact, tip, myth-or-fact (3.2).
- **One free card per day**, no video, so the tips never feel locked away.
- The player **picks a category** before a video, with "Surprise me" as the default.
- **Every video does both**: +1 toward the next theme *and* 1 new card.
- Theme-matched icon is an **opt-in switch, default off**.
- Alternate icons are **flat** (the default icon's ring and "A" in theme colours on a solid background).
- Unfound cards also hide their **kind and any preview**, not only the title (the owner said "titles"; this is the previous session's extension to keep the surprise).
- The Themes & badges panel shows a **summary** of the collection and opens the **full list on its own screen**, because the panel is already long. If the owner wants the full list inline on the panel, put it there instead.

### Open questions for the owner

- Does the owner accept the policy risk of hidden titles (3.6)? Default is hidden, as asked, with a one-line switch (`SHOW_LOCKED_TITLES`) to reverse it.
- Does the owner want collection progress on the home-screen tile for Themes & badges (like "5 of 12 themes unlocked")?

---

## 3. Card collection

### 3.1 What the player experiences

1. On Themes & badges the player sees the video card. It now offers category chips (Surprise me, Muscles, Bones and joints, Organs, Aches and pains, Nutrients, Training and recovery) and says exactly what a video gives.
2. They tap **Watch a video**, finish it, and a card flips over: category, kind, title, a short body, an optional link to the related page in the app.
3. A **Collection** section on the same screen shows progress per category and opens the full list.
4. Once a day the player can open **today's free card** without a video.
5. After every card is found, the offer says so and new cards arrive with app updates.

### 3.2 Categories, kinds and sizes

| Category id | Shown as | Launch cards |
|---|---|---|
| `muscles` | Muscles | 25 |
| `bones` | Bones and joints | 25 |
| `organs` | Organs | 25 |
| `pains` | Aches and pains | 25 |
| `nutrients` | Nutrients | 30 |
| `training` | Training and recovery | 20 |

Kinds: `fact` (something surprising), `tip` (something to do), `myth` (a common belief checked). Aim for roughly 35% facts, 40% tips, 25% myths. Ship a first batch of about 30 for the owner to approve, then grow to 150 over later updates; add 20 to 30 per update afterwards.

### 3.3 Data model

English source of truth in `src/data/cards.ts`. It must import nothing from React Native so scripts can import it (same rule as `src/i18n/*/ui.ts`).

```ts
export type CardCategory = 'muscles' | 'bones' | 'organs' | 'pains' | 'nutrients' | 'training';
export type CardKind = 'fact' | 'tip' | 'myth';

export interface CardDef {
  /** Permanent. Format `<category>-<nnn>`, e.g. 'muscles-004'. Never reuse, never renumber. */
  id: string;
  category: CardCategory;
  kind: CardKind;
  /** English, up to 36 characters. */
  title: string;
  /** English, up to 200 characters and 30 words. */
  body: string;
  /** Who backs the claim, shown small on the card, e.g. 'NHS' or 'NIH Office of Dietary Supplements'. */
  source: string;
  /** Optional link to a page in the app. Only targets with a route today. */
  related?: { to: 'nutrient'; key: string } | { to: 'food'; id: string } | { to: 'exercise'; id: string };
  /** Set instead of deleting a card that must go; hidden everywhere and not counted. */
  retired?: true;
}

export const CARDS: readonly CardDef[] = [ /* append only, never reorder */ ];
```

- The collection **number** of a card is its position among non-retired cards of its category, so **only append new cards at the end of the list** and numbers stay stable across updates.
- `related`: `/foods/nutrient/[key]`, `/foods/item/[id]` and `/exercises/[id]` exist. `/body` takes no parameters today, so muscle, organ and bone links cannot point at a part; leave them out unless you add a `part` parameter to `src/app/body.tsx` (out of scope unless trivial).

Translations: `src/i18n/<lang>/cards.json`, keyed by card id: `{ "muscles-004": { "t": "title", "b": "body" } }`. Load lazily with a `src/i18n/cardText.ts` copied from `exerciseText.ts` (a `LOADERS` map, one `require` per language, fall back to English when missing). Category names, kind labels and all screen text go through `t()` in the six `ui.ts` files.

### 3.4 Persistence

New store in `src/collection.ts`, same pattern as `src/saved.ts` and `src/profile.ts`:

```ts
interface CollectionState {
  owned: string[];            // card ids, in the order found
  seen: string[];             // owned ids the player has opened (for the "New" dot)
  lastFreeDay: string | null; // 'YYYY-MM-DD' in the phone's local time
}
const store = createStore<CollectionState>('collection-v1', { owned: [], seen: [], lastFreeDay: null });
```

- Call `loadCollection()` next to `loadSupport()` in `src/app/_layout.tsx` and wait for it with the other stores before the first screen.
- Ignore owned ids that no longer exist in `CARDS` (a retired or removed card must not break counts).
- `grantCard` must read and write in **one** `update()` call so two quick grants can never give the same card twice.
- Progress lives only on the phone. Clearing app data erases it (the same as `videosWatched` today). Do not promise that it is backed up.
- No new data leaves the device. Update the privacy policy (3.10).

### 3.5 Drawing rules

Pure function in `src/data/cardDraw.ts` (no React Native imports, so a plain Node script can test it):

```ts
drawCard(ownedIds: readonly string[], category: CardCategory | 'any', random: () => number = Math.random): string | null
```

- Pool = non-retired cards not owned, in the chosen category (or all categories for `'any'`). Uniform choice from the pool. Return `null` when the pool is empty.
- **Never a duplicate**, so a video is never wasted.
- If the chosen category is complete, disable its chip and say so.
- The free daily card uses `'any'`.

### 3.6 Ads: copy and policy (read carefully)

Source: AdMob policy for ad units that offer rewards, https://support.google.com/admob/answer/7313578 (checked 2026-10-18; re-read it before shipping). In plain words:

- Before **every** video, say clearly what the player must do and what they get. If a fixed number of videos is needed, say so (themes already do).
- The player opts in to each video by tapping. They can dismiss it. Declining must not hurt normal use.
- Text and icons around the offer may **describe the reward**, and must not go beyond that to push the player toward watching. Nothing like "support us", "help keep the app free" or "the developer needs this" on or beside the button. (Saying on the Credits or About screen that ads fund the app is plain information and is probably fine, but that is a judgment call: keep it well away from the video button.)
- Rewards must be non-cash and usable only inside the app. Cards qualify.
- For **random rewards**: disclose the chance **before** the video, make details of **all possible rewards** easy to find, say if getting nothing is possible, and the chance must be above 0.

How the cards meet that:
- A completed video gives **exactly one** new card, so the chance of a card is 100% (which card is random). Say it in plain words next to the button.
- Add a **"How cards work"** sheet, linked from the video card, built from `CARDS` so it is always right: the categories with their card counts, the kinds with their counts, "every video gives one card you do not have yet, picked at random from the category you choose", "a card is given only after you watch the whole video", "cards you have not found stay hidden until you find them".
- **Risk to tell the owner:** hiding titles of unfound cards (decision 4) means the individual possible rewards are not listed, only the categories and counts. Google may read "all possible rewards easy to find" more strictly than that. Do not hide the risk and do not quietly drop the owner's choice: implement `export const SHOW_LOCKED_TITLES = false;` in `src/support/config.ts`. If AdMob or Play ever objects, flipping it to `true` shows titles of unfound cards (still not their text). Mention this in your final report.
- Gold and Diamond supporters still get cards from videos if they watch (the offer simply never disappears for them while cards remain).
- The free daily card involves **no ad** and the UI must not imply an ad is needed for it.

Button copy (English; finalize with the design pass, then translate):
- Themes still locked: `Watch a video: +1 toward {theme} and 1 new card`
- All themes unlocked: `Watch a video: get 1 new card`
- Line under it: `Every video gives you one card you don't have yet, picked at random from the category you choose.`
- Link: `How cards work`
- All cards found: `You've found every card. New cards arrive with updates.` (hide the video card if no theme is left either)

Reward timing: grant in the existing `onReward` callback (it fires once per completed ad), and show the reveal when the user is back in the app after the ad closes. The `__DEV__ && status === 'unavailable'` fallback ("Development only: count a video") must call the same handler so the whole flow is testable in Expo Go and on the web.

### 3.7 Screens (shape these with the `impeccable` skill; PRODUCT.md and DESIGN.md already exist)

**A. Video card (existing, in `themes.tsx`).** Add the category chips, the dual-reward copy, the one-line disclosure and the "How cards work" link. Keep the progress bar for the next theme. Today the card is rendered only while a theme is left to unlock (`next` is defined); render it while a theme **or** a card is left, so Gold and Diamond supporters (who have every theme) can still watch for cards.

**B. Collection section (new, same screen, below Themes).** A summary only, so the long screen does not get longer:

```
Collection · 37 of 150                    [ Today's free card ]
Muscles                9 of 25   ▓▓▓░░░░░
Bones and joints       6 of 25   ▓▓░░░░░░
Organs                 5 of 25   ▓▓░░░░░░
Aches and pains        4 of 25   ▓░░░░░░░
Nutrients              8 of 30   ▓▓▓░░░░░
Training and recovery  5 of 20   ▓▓░░░░░░
                                  Open the collection  ›
```

**C. Collection screen (new route `src/app/collection.tsx`, registered in `src/app/_layout.tsx` with `bar('anatomy', t('Collection'))`).** A category switcher (chips or the existing `Segmented`/`SegmentedRail`) and a list of slots in collection-number order:

```
No. 1   [fact]  Title of a found card              ›
No. 2   🔒  Not found yet
No. 3   🔒  Not found yet
No. 4   [tip]   Title of a found card              ›
```

- **A locked slot shows only its number, a lock and "Not found yet": no title (decided), and no kind or preview (proposed).** Found slots show kind icon and title; tapping opens the card.
- A "New" dot on found cards not yet opened (`seen`).
- Screen-reader labels: "Muscles, card 4, not found yet"; found cards read their title.

**D. Card view (modal or bottom sheet).** Category and kind, the title in the display serif, the body, the small source line, and "Related" link if present. Share button: text plus the Play link (reuse the link-building in `src/components/SharePrompt.tsx`).

**E. Reveal.** The card back (an atlas plate pattern) flips to the face with Reanimated (v4 is installed). Respect reduced motion (plain fade). Buttons: Done, View collection, Share.

Design notes: use the existing palette tokens (`exercise` crimson, `food` green, `anatomy` sepia) plus icons to tell categories apart, e.g. MaterialCommunityIcons `arm-flex` (muscles), `bone` (bones), `heart-pulse` (organs), `bandage` (pains), `food-apple` (nutrients), `run` (training); confirm the glyph names exist before using them. An atlas idea worth testing: number the slots like plates ("Plate 14"). Check Arabic, Japanese and German for long text, large system font sizes, and every theme including Black and Neon Black.

### 3.8 Strings to add (all seven languages)

UI strings are examples; finalize wording in the design pass. Add the noun `card` to the `Noun` union and to `NOUNS` in all six `ui.ts` (Arabic needs one/two/few/many/other forms; see how `video` is done).

`Collection`, `Collection · {n} of {total}`, `Today's free card`, `Next free card tomorrow`, `Surprise me`, `How cards work`, `Not found yet`, `New`, the three kind labels, the six category names, the button copy in 3.6, and the card-complete messages.

### 3.9 Content: the real work

**Rule 1: new, not repeated.** The app is already dense with text. For example, it already says that the gluteus maximus is the largest muscle, that the adult skeleton has 206 bones with about a tenth replaced each year, that vitamin C helps you absorb iron from plants and tea or coffee get in the way, that soleus works most with bent knees, and that bed rest slows recovery from back strains. Cards written from memory will often repeat these. Corpus to check against: `MUSCLE_ABOUT`, `GROUP_ABOUT`, `REGION_ABOUT` (`src/data/muscleInfo.ts`), `ORGAN_INFO`, `SKELETON_ABOUT` (`organInfo.ts`), every nutrient's `about`, `tips`, `facts`, `avoidWith` (`nutrients.ts`), `pains.ts`, and the exercise `steps`/`tips` in `exercises.json`.

Build `scripts/check-cards.ts` (run with `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/check-cards.ts`, like the other scripts, and add an npm script `check:cards`). It should: validate the schema and unique ids; enforce length limits (title 36, body 200 characters and 30 words); require `source`; flag banned words (cure, detox, miracle, guarantee, boost your immunity, lose weight fast, and the like); and **flag any card whose wording overlaps the corpus** (for example, overlap of five-word runs or high word-set similarity). A human still reads every flagged card.

**Rule 2: accurate and conservative.** Only claims backed by a major health body (NHS, NIH Office of Dietary Supplements, WHO, AAOS, ACSM) or a systematic review. Use "usually", "often", "tends to" where evidence is about averages. No absolute claims. Cite the backer in `source`. Collect the sources in the About/Credits panel (`src/components/CreditsPanel.tsx`).

**Rule 3: do not write.** Dosing, supplements, diets, fasting, detoxes; weight-loss promises; disease claims; diagnosing; drug interactions; advice for pregnancy or children; and **anything safety-critical such as warning signs or when to see a doctor** (that stays free in the pains screens). Cards are nice-to-know extras, never something a person must watch an ad to learn.

**Style.** Plain words, no emoji, one idea per card, title up to 36 characters, body up to 30 words.

**Angles that are unlikely to overlap** (ideas, not texts):
- Muscles: how muscles adapt, why a hard set burns but next-day soreness is different, tempo and range of motion, rest between sets.
- Bones and joints: how bone adapts to load, when bone mass peaks, why joints like regular movement, skeleton curiosities (verify each).
- Organs: how organs repair or renew themselves, everyday things organs do that surprise people.
- Aches and pains: how pain works (pain is not the same as damage), common myths, desk-break habits.
- Nutrients: food science across nutrients (cooking, storing, freezing, pairing), label reading, myths. Check against the existing nutrient tips first.
- Training and recovery: sleep, progression, warm-up myths, rest days, consistency.

**Six sample cards** (written 2026-10-18 from memory; a grep found none of these topics in the app's text; the writing session must still source and double-check each):

| Category | Kind | Title | Body |
|---|---|---|---|
| Training and recovery | myth | Crunches don't burn belly fat | Your body takes fat from all over, not from the muscle you're working. Crunches build the muscle under the fat; fat loss depends on your overall energy balance. |
| Muscles | fact | The burn isn't why you're sore | The burn in a hard set fades within minutes. Next-day soreness is a separate effect of unfamiliar or lengthening work, and lactic acid isn't the cause. |
| Bones and joints | fact | Bone mass peaks in your late twenties | You build bone fastest through childhood and the teens, and total bone mass peaks around the late twenties. After that, the goal is to keep it. |
| Aches and pains | myth | Cracking knuckles and arthritis | Studies comparing people who crack their knuckles with those who don't have found no higher rate of hand arthritis. The pop is thought to be gas in the joint fluid. |
| Nutrients | tip | Frozen vegetables often match fresh | Vegetables are usually frozen soon after picking, so frozen ones often hold as many vitamins as fresh ones that spent days in transit and on shelves. |
| Organs | fact | The liver can regrow | The liver can regenerate after part of it is removed, which is why a living donor can give a portion to someone who needs a transplant. |

**Process.**
1. Draft a batch of 30 in English in `src/data/cards.ts`.
2. Run `check:cards`.
3. The owner reads the English and approves or edits.
4. Translate into ar, de, es, fr, ja, pt (`cards.json`), following how the existing `content.ts` files treat scientific names. Run `npm run check:translations`.
5. Have a native speaker skim Arabic and Japanese, at least a sample.
6. Repeat for 60, 90, 120, 150.

Extend `scripts/check-translations.ts` (and `scripts/lib/translatable.ts` if it needs the data) to report cards missing in any language.

### 3.10 Files to add and change

Add: `src/data/cards.ts`, `src/data/cardDraw.ts`, `src/collection.ts`, `src/i18n/cardText.ts`, `src/i18n/<lang>/cards.json` (x6), `src/components/cards/*` (card face, reveal, collection summary, category icon), `src/app/collection.tsx`, `scripts/check-cards.ts`.

Change: `src/app/themes.tsx` (video card, `rewardVideo`, Collection section), `src/app/_layout.tsx` (load the store, register the route), `src/support/config.ts` (`SHOW_LOCKED_TITLES`), `src/i18n/index.ts` (`Noun`), the six `ui.ts`, `scripts/check-translations.ts`, `package.json` scripts, `src/components/CreditsPanel.tsx` (sources), `app.json` `version` for the release.

Also update the **privacy policy** in the separate repo `infrs/infrs.github.io` (`privacy.html`, served at https://infrs.github.io/privacy.html): its "Information stored on your device" list should add the cards the player has collected (and, if shipped, the app-icon choice). No change to the Play Data safety form is needed: nothing new leaves the phone. Ask the owner before pushing.

### 3.11 Acceptance for the card system

- A fresh install shows "0 of N". The development fallback (and a real video in a dev build) grants exactly one new card and still counts toward the next theme.
- A card is never granted twice; with all cards found the offer changes and nothing crashes.
- Locked slots show no title, kind or preview anywhere (list, accessibility labels, "How cards work").
- The free daily card works once per local day and involves no ad.
- State survives killing and reopening the app; ids not in `CARDS` are ignored.
- Works in all themes, in Arabic (right-to-left), in Japanese and German with long text.
- `npx tsc --noEmit`, `npm run typecheck`, `npx expo lint`, `npm run check:translations`, `npm run check:cards` all pass.

---

## 4. Per-theme app icons

### 4.1 What

**Built 2026-10-25, waiting for a phone test (4.6).** The icon in use (`iconInUse` in `src/appIcons.ts`: the one picked with a theme's Icon button on the Themes screen, else the default, Light's) goes on the phone's home screen and on the start screen. Changing theme never changes the icon, only its colours and background (owner's call, 2026-10-25). The opt-in switch proposed earlier (default off) was not built: the owner asked for the icon to follow the themes on the next build. If testing shows launchers dropping or moving the shortcut too often, add the switch: on Android, changing the icon makes the launcher refresh, and some launchers briefly close the app, move the shortcut or drop it.

The start screen follows the icon on every phone (owner's call, 2026-10-25): the native splash is built in with the default icon (crimson), so `src/components/StartScreen.tsx` takes over from it as soon as JavaScript runs, with the icon in use's plate on its ink, the same size and place, for at least 0.7 s and until the app is loaded, then fades out. Other icons therefore show a moment of crimson first.

### 4.2 How it works

Android switches icons by enabling one `activity-alias` in the manifest and disabling the others. Do not do that by hand. Use the third-party package **`expo-alternate-app-icons`** (https://github.com/pchalupa/expo-alternate-app-icons, latest version 8.0.0, last updated Feb 2026, supports Android and iOS, peer `expo >= 53`). Expo's own docs list no module for this. From its README:

- Add the package to `plugins` in `app.json` with a list of icons. Each icon has a `name` (converted to PascalCase), an `ios` path (a single PNG, or `{ light, dark, tinted }`), and for Android `{ foregroundImage, backgroundColor }`.
- Runtime: `supportsAlternateIcons` (boolean), `setAlternateAppIcon(name | null)`, `getAppIconName()`, `resetAppIcon()`.
- Icons are 1024x1024 PNG. The config plugin needs a native rebuild: **Expo Go cannot run it**; use a development build or an EAS build.
- Its docs show only a foreground image and a background colour per Android icon, so the alternate icons probably will not get Android 13 "themed icon" (monochrome) variants; the default icon keeps its own.

Checked 2026-10-25: installed 8.0.0; `npx expo prebuild --platform android --no-install` in a scratch copy gave `.MainActivity` as the one enabled launcher entry and twelve disabled aliases (`.MainActivityBlue` …), each with its own adaptive icon and `iconBackground<Name>` colour. Its Android module enables the new alias and disables the running one with `DONT_KILL_APP`. Its JavaScript entry throws without the native module (Expo Go), so the app reaches the module through `requireOptionalNativeModule` instead (`src/phoneIcon.ts`).

### 4.3 Icon set

The default icon is a figure flexing on an open book in the atlas crimson `#9E1B32`, on a white plate inside a crimson edge (owner's pick, 2026-10-25). `npm run app-icon` (`scripts/build-app-icon.ts`) builds it from `assets/store/icon-art.webp`. The earlier gold "A" in a ring on black is kept in `assets/store/gold-a/`, with its renders `assets/store/icon-source.webp` and `icon-alt-ring-only.webp`. The default stays for the Light and Automatic themes. Twelve alternates, which are recolours of the same plate and drawing:

| Theme id | Icon name | Notes |
|---|---|---|
| blue | Blue | |
| dark | Dark | Automatic uses the default icon |
| white | White | ink ring on white |
| forest | Forest | |
| rose | Rose | |
| sunset | Sunset | |
| ocean | Ocean | |
| sakura | Sakura | |
| neon | Neon | the theme is called "Neon Black" |
| mocha | Mocha | |
| aurora | Aurora | |
| black | Black | light ring on black |

### 4.4 Making the artwork (script, not by hand)

Done: `npm run app-icon` (`scripts/build-app-icon.ts`, using `sharp`, a transitive dependency) writes, per theme, `assets/theme-icons/<id>-foreground.png` and `<id>.png` (the alternate icons), `<id>-tile.png` (the Themes screen) and `<id>-start.png` (the start screen).
- The drawing is lifted off its paper as ink coverage (from the green channel), so it can be laid down in any colour.
- The foreground is a round plate of radius 34dp (of the 108dp layer) with the drawing inside 33.2dp; the background layer is the ink colour. Launchers cut the background to their own shape, which gives the icon its coloured edge on every shape. A drawn ring can't follow the launcher's shape, so don't add one.
- Colours: each theme's `plate` (its page colour) and `ink` (its accent) in `APP_ICONS`, `src/appIcons.ts`, which the script reads. It fails if those ids differ from `THEMES`, if app.json's default icon and splash colours aren't Light's ink, or if app.json's alternate icon list doesn't match. It warns under 3:1 ink on plate.

The contact sheet was shown to the owner on 2026-10-25.

### 4.5 Config and runtime

As built: app.json lists the twelve alternates under `expo-alternate-app-icons` (name = theme id in PascalCase, Android background = the theme's ink). `usePhoneIcon` in `src/phoneIcon.ts`, called from `src/app/_layout.tsx` once the saved choice is loaded, sets the icon in use only if it differs from `getAppIconName()`: on Android when the app goes to the background (swapping the running launcher entry can close the app), on iOS straight away. Light and Automatic map to the default icon; errors are swallowed and retried the next time.

### 4.6 Test matrix (needs a real phone: this environment has no adb or emulator)

Build with `npx eas-cli@latest build -p android --profile development` (installs as an APK, uses test ads) and run `npx expo start --dev-client`. Check on at least two launchers (for example a Pixel or stock launcher and a Samsung phone):
- switching works and the drawer shows **one** icon, never two;
- the home-screen shortcut stays where it was (or the behaviour is acceptable and documented);
- the app is not left in a broken state if the launcher closes it;
- resetting to default works;
- the choice survives installing a newer build over the old one.

### 4.7 Risks

One-maintainer package; phone-maker launchers behave differently; the chosen icon adds about 1 to 2 MB in total if the art stays flat. The switch being off by default limits the blast radius.

---

## 5. Optional, not requested: ranks

An endless ladder from `videosWatched` (Student, Apprentice at 10, Resident at 25, Specialist at 50, Surgeon at 100, Professor at 200, Dean at 400, then a star for every 100 more) shown as a small badge and progress bar on Themes & badges, so a reason to watch exists after all cards are found. Derived data, no migration. Do not build it unless the owner asks. Call it ranks or titles; the word "supporter" stays only on the purchased badges.

---

## 6. Release notes for whoever ships it

- Ship each phase as a normal update: bump `version` in `app.json` (EAS auto-increments the version code), `npx eas-cli@latest build -p android --profile production`, upload the `.aab` to the testing or production track.
- Work on a branch and merge when a phase is done; keep `main` releasable.
- Listing screenshots may later show the Collection screen (the owner takes real screenshots from the app).

---

## 7. Order of work

1. **Phase 0 (short).** Read the files above, ask the owner the open questions and get a yes on the proposed items.
2. **Phase 1: card system.** Sections 3.3 to 3.8 plus 30 owner-approved sample cards: data, store, draw function, Themes screen changes, Collection screen, card view, reveal, free daily card, strings in all seven languages, `check:cards`. Verify with 3.11.
3. **Phase 2: content.** Grow to about 150 cards in approved batches with translations, sources in Credits, privacy-policy update.
4. **Phase 3: release** through a normal update.
5. **Phase 4: themed icons** (section 4): package check first, art with owner approval, wiring, device test, release.
6. **Phase 5: ranks**, only if asked.

Size: the card code is about a day of work; content is the long part (about 150 cards in seven languages is roughly 1,000 short texts); icons are about half a day plus testing on phones.

## 8. Definition of done

Typecheck, lint, `check:translations` and `check:cards` pass; the owner has seen the screens in at least the light, dark and Arabic modes; locked cards leak nothing; the ad button copy matches 3.6 and contains no "support us" wording; `SHOW_LOCKED_TITLES` exists and is off; the final report lists what was verified, what could not be (ads, real-phone icon behaviour) and every decision the owner still has to make.
