import { StyleSheet, Text, View } from "react-native";
import DashboardWrapper from "../components/DashboardWrapper";

export default function Dashboard() {
  return (
    <DashboardWrapper>
      <View style={styles.center}>
        <Text style={styles.greeting}>Hi mm,</Text>
        <Text style={styles.title}>
          Welcome to <Text style={styles.highlight}>Bharat</Text>!!
        </Text>
        <Text style={styles.tagline}>
          Explore stories, culture & timeless traditions
        </Text>
      </View>
    </DashboardWrapper>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  greeting: {
    fontSize: 22,
    color: "#f4a261",
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "800",
  },

  highlight: {
    color: "#ffb703",
  },

  tagline: {
    marginTop: 12,
    color: "#c7b7a3",
    textAlign: "center",
  },
});
