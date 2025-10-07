// Princy Jaiswal //
import { Stack } from 'expo-router';
// Imported Stack from expo-router for navigation between screens.

export default function RootLayout() { // Root layout component for the app
return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> {/* Stack screen for the tab layout 
      with header hidden */}
    </Stack>
  );
}
