import { requireOptionalNativeModule } from 'expo';

interface SplashThemeModule {
  setTheme(id: string): Promise<boolean>;
}

// Missing in Expo Go, on the web and on iOS, where the splash screen stays the default one.
const native = requireOptionalNativeModule<SplashThemeModule>('SplashTheme');

/** Shows the splash screen of the icon `id` the next time the app opens (Android 13 and up). */
export function setSplashTheme(id: string): void {
  native?.setTheme(id).catch(() => {});
}
