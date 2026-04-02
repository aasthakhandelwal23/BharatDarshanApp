import { StyleSheet, Text, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.title}>In Bharat Explorer</Text>
      <Text style={styles.subtitle}>
        Explore the rich culture and heritage of Incredible India
      </Text>
      <Text style={styles.copy}>© 2026 Bharat Explorer. All rights reserved.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#0b1d2a",
    paddingVertical: 20,
    alignItems: "center",
    marginTop: 20,
  },

  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  subtitle: {
    color: "#aaa",
    fontSize: 12,
    marginTop: 4,
  },

  copy: {
    color: "#666",
    fontSize: 10,
    marginTop: 4,
  },
});
