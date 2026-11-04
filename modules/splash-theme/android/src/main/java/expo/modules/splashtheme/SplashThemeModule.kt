package expo.modules.splashtheme

import android.annotation.SuppressLint
import android.os.Build
import expo.modules.kotlin.functions.Queues
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Picks the splash screen the phone shows the next time the app opens: one per app icon, made by
 * plugins/withThemedSplash.js as the styles SplashTheme_<id>. Android 13 and up keep the choice
 * between launches; older phones always show the default one.
 */
class SplashThemeModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("SplashTheme")

    AsyncFunction("setTheme") { id: String ->
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return@AsyncFunction false
      val activity = appContext.currentActivity ?: return@AsyncFunction false
      @SuppressLint("DiscouragedApi")
      val style = activity.resources.getIdentifier("SplashTheme_$id", "style", activity.packageName)
      if (style == 0) return@AsyncFunction false
      activity.splashScreen.setSplashScreenTheme(style)
      true
    }.runOnQueue(Queues.MAIN)
  }
}
