import { Text, StyleSheet, Platform } from "react-native";
import { AppleMaps, GoogleMaps } from 'expo-maps';

export default function Index() {
  if (Platform.OS === 'ios') {
    return <AppleMaps.View style={styles.map} />;
  } else if (Platform.OS === 'android') {
    return <GoogleMaps.View style={styles.map} />;
  } else {
    return <Text>Maps are only available on Android and iOS</Text>;
  }
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
