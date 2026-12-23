import { useEffect, useState } from "react";
import { LatLng, Marker, MapMarkerProps } from "react-native-maps";
import Animated, {
  Easing,
  EasingFunction,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const ReanimatedMarker = Animated.createAnimatedComponent(Marker);

type AnimatedMarkerProps = MapMarkerProps & {
  /** Glide duration in ms when `coordinate` changes. */
  duration?: number;
  easing?: EasingFunction;
};

/**
 * A map marker that glides to its new position whenever `coordinate` changes,
 * instead of jumping. The animation runs on the UI thread.
 */
export function AnimatedMarker({
  coordinate,
  duration = 1000,
  easing = Easing.inOut(Easing.cubic),
  ...markerProps
}: AnimatedMarkerProps) {
  // The native marker's starting position; never changes, so re-renders
  // don't snap the marker back while it's being animated.
  const [initialCoordinate] = useState<LatLng>(coordinate);

  const lat = useSharedValue(coordinate.latitude);
  const lng = useSharedValue(coordinate.longitude);

  const animatedProps = useAnimatedProps(() => ({
    coordinate: { latitude: lat.value, longitude: lng.value },
  }));

  // Depend on the numbers, not the object, so a new object with the same
  // coordinate doesn't restart the animation.
  const { latitude, longitude } = coordinate;

  useEffect(() => {
    const config = { duration, easing };
    lat.value = withTiming(latitude, config);
    lng.value = withTiming(longitude, config);
  }, [latitude, longitude]);

  return (
    <ReanimatedMarker
      {...markerProps}
      coordinate={initialCoordinate}
      animatedProps={animatedProps}
    />
  );
}
