// Princy Jaiswal //
import { Link, Stack } from 'expo-router';
// Imported Link and Stack from expo-router for navigation and screen management.
import { StyleSheet, View } from 'react-native';
// Imported StyleSheet and View from react-native for styling and layout.

export default function NotFoundScreen() { // Here is the function code for Not Found screen component
  return ( // Returning a fragment with a Stack.Screen and a View
    <> {/* Fragment to group multiple elements */}
      <Stack.Screen options={{ title: 'Oops! Not Found' }} /> {/* Stack screen with title "Oops! Not Found" */}
      <View style={styles.container}> {/* Container view styled using styles.container */}
        <Link href="/(tabs)/index" style={styles.button}> {/* Link to navigate back to the home screen */}
          Go back to Home screen!
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({ // Creating a StyleSheet for styling components
  container: { // Style for the container view
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
