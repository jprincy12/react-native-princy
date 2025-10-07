//Princy Jaiswal//
import { StyleSheet, View } from 'react-native';
// Importing components for View and StyleSheet

import Button from '@/components/Button';
// Importing reusable Button component
import ImageViewer from '@/components/ImageViewer';
// Importing reusable ImageViewer component

const PlaceholderImage = require("../../assets/images/background-image.png"); 
// Importing a local placeholder image

export default function Index() {
  return (
    <View style={styles.container}> {/* Main container with dark background and centered content */}
      <View style={styles.imageContainer}> {/* Container for displaying the image */}
        <ImageViewer imgSource={PlaceholderImage} /> {/* Display placeholder image using ImageViewer */}
      </View>
    <View style={styles.footerContainer}> {/* Container for the buttons at the bottom */}
    <Button theme="primary" label="Choose a photo" /> {/* Primary styled button with icon */}
    <Button label="Use this photo" /> {/* Default styled button */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#25292e', 
    alignItems: 'center', 
  },
  imageContainer: {
    flex: 1, 
    paddingTop: 28, 
  },
  footerContainer: {
    flex: 1 / 3, 
    alignItems: 'center', 
  },
});
