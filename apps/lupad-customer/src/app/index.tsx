import { Text, Platform } from "react-native";
import { AndroidMap } from "@/components/AndroidMap";
import { IosMap } from "@/components/IosMap";

export default function Index() {
  if (Platform.OS === "ios") {
    return <IosMap />;
  } else if (Platform.OS === "android") {
    return <AndroidMap />;
  } else {
    return <Text>Maps are only available on Android and iOS</Text>;
  }
}
