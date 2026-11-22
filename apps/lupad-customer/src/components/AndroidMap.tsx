import { Button, StyleSheet } from "react-native";
import { GoogleMaps } from "expo-maps";
import {
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useState } from "react";
import { scheduleOnRN } from "react-native-worklets";

export function AndroidMap() {
  const myLocation = { latitude: 14.71004, longitude: 121.053291 };
  const newLocation = { latitude: 14.710862, longitude: 121.053201 };
  const animated = useSharedValue(myLocation);
  const [markerCoords, setMarkerCoords] = useState(myLocation);

  useAnimatedReaction(
    () => animated.value,
    (coords) => scheduleOnRN(setMarkerCoords, coords),
  );

  const handlePress = () => {
    animated.value = withTiming(newLocation, { duration: 1000 });
  };

  return (
    <>
      <GoogleMaps.View
        cameraPosition={{
          coordinates: myLocation,
          zoom: 16.5,
        }}
        contentPadding={{ top: 50, start: 10, end: 10, bottom: 20 }}
        markers={[{ id: "me", coordinates: markerCoords }]}
        style={styles.map}
        uiSettings={{
          mapToolbarEnabled: false,
          myLocationButtonEnabled: true,
          zoomControlsEnabled: false,
        }}
      />
      <Button onPress={handlePress} title="Click me" />
    </>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
