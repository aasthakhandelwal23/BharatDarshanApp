import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";

export default function Background({ children, style }) {
  return (
    <LinearGradient
      colors={['#d8833d', '#221b56']} // ORANGE → PURPLE (gallery style)
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
