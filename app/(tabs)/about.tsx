// Princy Jaiswal //
import { StyleSheet, Text, View } from 'react-native';
// Imported StyleSheet, Text and View from react-native.

export default function AboutScreen() {
  return (
    <View style={styles.container}> 
      {/* Container view with background and centered content */}
      <Text style={styles.text}>About screen</Text> 
      {/* Displays "About screen" text in white */}
    </View>
  );
}

const styles = StyleSheet.create({ // Creating a StyleSheet for styling components
  container: { // Style for the container view
    flex: 1, 
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff', 
  },
});


