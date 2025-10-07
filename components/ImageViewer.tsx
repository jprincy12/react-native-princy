//Princy Jaiswal //
import { Image } from 'expo-image'; // Code for importing Image component from Expo
import { ImageSourcePropType, StyleSheet } from 'react-native'; // Code for importing types and StyleSheet

type Props = {
  imgSource: ImageSourcePropType; // Props type for the image source
};

export default function ImageViewer({ imgSource }: Props) {
  return <Image source={imgSource} style={styles.image} />; 
  // Display the image passed via props with defined styling
}

const styles = StyleSheet.create({ // Code for creating style for image
  image: {
    width: 320, 
    height: 440,
    borderRadius: 18,
  },
});
