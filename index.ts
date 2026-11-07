// The app's entry: the background tasks first, so the phone finds them when it starts the app's
// code without its screens (a water reminder's button), then Expo Router as usual.
import './src/notificationTasks';
import 'expo-router/entry';
