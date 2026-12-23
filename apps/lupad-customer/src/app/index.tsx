import MapView, { LatLng } from "react-native-maps";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimatedMarker } from "@/components/AnimatedMarker";

const START: LatLng = { latitude: 12.06851, longitude: 124.594051 };
const NEW_LOCATION: LatLng = { latitude: 12.068767, longitude: 124.59351 };

export default function Index() {
  const insets = useSafeAreaInsets();
  const { width, height } = Dimensions.get("window");
  const latitudeDelta = 0.005;
  const longitudeDelta = latitudeDelta * (width / height);

  const [region] = useState({ ...START, latitudeDelta, longitudeDelta });

  // Changing this makes the marker glide to the new coordinate
  const [markerCoordinate, setMarkerCoordinate] = useState<LatLng>(START);
  const atNewLocation = markerCoordinate === NEW_LOCATION;

  const onPress = () => {
    setMarkerCoordinate(atNewLocation ? START : NEW_LOCATION);
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} provider="google" region={region}>
        <AnimatedMarker coordinate={markerCoordinate} />
      </MapView>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          { bottom: insets.bottom + 24 },
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>
          {atNewLocation ? "Glide back" : "Glide to new location"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  button: {
    position: "absolute",
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: "#208AEF",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
