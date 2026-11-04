// A splash screen for every app icon on Android, so the phone opens on the icon in use rather than
// the default one. Each is the icon's start picture (assets/theme-icons/<id>-start.png) on its ink,
// sized like expo-splash-screen's (imageWidth 200 on Android 12's 288dp canvas), as the style
// SplashTheme_<id>. The app picks one for the next launch with modules/splash-theme (Android 13+).

const { withAndroidStyles, withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const imageUtils = () =>
  require(require.resolve('@expo/image-utils', { paths: [path.dirname(require.resolve('expo-splash-screen/package.json'))] }));

const IMAGE_WIDTH = 200;
const CANVAS = 288;
const DENSITIES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

/** Every icon's id and ink, read from APP_ICONS in src/appIcons.ts (one entry per line). */
function icons(projectRoot) {
  const source = fs.readFileSync(path.join(projectRoot, 'src', 'appIcons.ts'), 'utf8');
  return [...source.matchAll(/^\s+(\w+): \{ plate: '#[0-9a-f]{6}', ink: '(#[0-9a-f]{6})'/gm)].map(([, id, ink]) => ({ id, ink }));
}

function withSplashImages(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const { projectRoot } = config.modRequest;
      const res = path.join(projectRoot, 'android', 'app', 'src', 'main', 'res');
      const { generateImageAsync, generateImageBackgroundAsync, compositeImagesAsync } = imageUtils();
      for (const { id } of icons(projectRoot)) {
        const src = path.join(projectRoot, 'assets', 'theme-icons', `${id}-start.png`);
        for (const [density, m] of Object.entries(DENSITIES)) {
          const size = IMAGE_WIDTH * m;
          const canvas = CANVAS * m;
          const background = await generateImageBackgroundAsync({ width: canvas, height: canvas, backgroundColor: 'transparent', resizeMode: 'cover' });
          const { source: foreground } = await generateImageAsync(
            { projectRoot, cacheType: 'themed-splash' },
            { src, resizeMode: 'contain', width: size, height: size },
          );
          const image = await compositeImagesAsync({ background, foreground, x: (canvas - size) / 2, y: (canvas - size) / 2 });
          const folder = path.join(res, `drawable-${density}`);
          await fs.promises.mkdir(folder, { recursive: true });
          await fs.promises.writeFile(path.join(folder, `splash_theme_${id}.png`), image);
        }
      }
      // Found only by name at run time, so the release build's resource shrinker must keep them.
      const raw = path.join(res, 'raw');
      await fs.promises.mkdir(raw, { recursive: true });
      await fs.promises.writeFile(
        path.join(raw, 'splash_theme_keep.xml'),
        `<?xml version="1.0" encoding="utf-8"?>\n<resources xmlns:tools="http://schemas.android.com/tools" tools:keep="@style/SplashTheme_*,@drawable/splash_theme_*" />\n`,
      );
      return config;
    },
  ]);
}

function withSplashStyles(config) {
  return withAndroidStyles(config, (config) => {
    const list = icons(config.modRequest.projectRoot);
    const names = new Set(list.map(({ id }) => `SplashTheme_${id}`));
    const styles = (config.modResults.resources.style ?? []).filter(({ $ }) => !names.has($.name));
    for (const { id, ink } of list) {
      styles.push({
        $: { name: `SplashTheme_${id}`, parent: 'Theme.App.SplashScreen' },
        item: [
          { $: { name: 'windowSplashScreenBackground' }, _: ink },
          { $: { name: 'windowSplashScreenAnimatedIcon' }, _: `@drawable/splash_theme_${id}` },
        ],
      });
    }
    config.modResults.resources.style = styles;
    return config;
  });
}

module.exports = (config) => withSplashStyles(withSplashImages(config));
