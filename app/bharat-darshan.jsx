
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import Background from "../components/Background";
import DashboardWrapper from "../components/DashboardWrapper";
import Footer from "../components/Footer";
import Header from "../components/Header";

import { cityData } from "../data/cityData"; // for dynamic counts

const cities = [
  { title: "Agra", state: "Uttar Pradesh", image: require("../assets/agra.png") },
  { title: "Jaipur", state: "Rajasthan", image: require("../assets/jaipur.png") },
  { title: "Mumbai", state: "Maharashtra", image: require("../assets/mumbai.png") },
  { title: "Delhi", state: "Delhi NCR", image: require("../assets/delhi.png") },
  { title: "Hyderabad", state: "Telangana", image: require("../assets/hyderabad.png") },
  { title: "Amritsar", state: "Punjab", image: require("../assets/amritsar.png") },
];

export default function BharatDarshan() {
  const [search, setSearch] = useState("");

  const filtered = cities.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Background>
      <DashboardWrapper>
        <Header />

        <ScrollView contentContainerStyle={styles.container}>
          {/* Search */}
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search cities, states, or attractions..."
            placeholderTextColor="#aaa"
            style={styles.search}
          />

          <Text style={styles.heading}>All Cities</Text>

          <View style={styles.grid}>
            {filtered.map((item) => (
              <CityCard
                key={item.title}
                title={item.title}
                state={item.state}
                image={item.image}
              />
            ))}
          </View>

          <Footer />
        </ScrollView>
      </DashboardWrapper>
    </Background>
  );
}

function CityCard({ title, state, image }) {
  const handleExplore = () => {
    router.push({
      pathname: "/city-explore",
      params: { city: title, state: state, image: image },
    });
  };

  // Dynamic counts
  const placesCount = cityData[title]?.places?.length || 0;
  const foodsCount = cityData[title]?.foods?.length || 0;

  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <View style={styles.cardContent}>
        <Text style={styles.city}>{title}</Text>
        <Text style={styles.state}>{state}</Text>

        <View style={styles.statsRow}>
          <Stat num={placesCount} label="Places" />
          <Stat num={foodsCount} label="Foods" />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleExplore}>
          <Text style={styles.buttonText}>Explore {title} →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Stat({ num, label }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statNum}>{num}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 14, paddingBottom: 30, backgroundColor: "#1f1f1f" },
  search: { backgroundColor: "#121212", borderRadius: 10, padding: 12, color: "#fff", marginBottom: 16 },
  heading: { fontSize: 22, fontWeight: "800", color: "#ffb703", marginBottom: 14 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#121212", borderRadius: 14, marginBottom: 16, overflow: "hidden" },
  image: { width: "100%", height: 120, resizeMode: "cover" },
  cardContent: { padding: 12 },
  city: { fontSize: 16, fontWeight: "700", color: "#fff" },
  state: { fontSize: 12, color: "#aaa", marginBottom: 10 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  statBox: { backgroundColor: "#1f1f1f", borderRadius: 6, paddingVertical: 6, width: "45%", alignItems: "center" },
  statNum: { fontWeight: "800", color: "#ffb703" },
  statLabel: { fontSize: 10, color: "#bbb" },
  button: { backgroundColor: "#ff7a00", paddingVertical: 9, borderRadius: 6, alignItems: "center" },
  buttonText: { color: "#000", fontWeight: "800", fontSize: 12 },
});