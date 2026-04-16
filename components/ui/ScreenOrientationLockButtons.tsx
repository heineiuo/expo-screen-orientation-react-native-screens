import { lockAsync, OrientationLock } from "expo-screen-orientation";
import { Button, View } from "react-native";

export function OrientationLockButtons() {
  function lockPortaitUp() {
    lockAsync(OrientationLock.PORTRAIT_UP).catch(console.error);
  }

  function lockLandscapeLeft() {
    lockAsync(OrientationLock.LANDSCAPE_LEFT).catch(console.error);
  }
  function lockLandscapeRight() {
    lockAsync(OrientationLock.LANDSCAPE_RIGHT).catch(console.error);
  }

  return (
    <View style={{ gap: 5 }}>
      <Button onPress={lockPortaitUp} title="PORTAIT_UP"></Button>
      <Button onPress={lockLandscapeLeft} title="LANDSCAPE_LEFT"></Button>
      <Button onPress={lockLandscapeRight} title="LANDSCAPE_RIGHT"></Button>
    </View>
  );
}
