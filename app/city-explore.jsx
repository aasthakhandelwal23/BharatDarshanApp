// import { useState, useEffect } from "react";
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   TouchableOpacity,
//   Linking,
//   Alert,
// } from "react-native";
// import { useRoute, useNavigation } from "@react-navigation/native";
// import { Ionicons } from "@expo/vector-icons";

// import Background from "../components/Background";
// import DashboardWrapper from "../components/DashboardWrapper";
// import Footer from "../components/Footer";

// import { cityData } from "../data/cityData";

// const BACKEND_URL = "http://10.147.204.251:8000";
// const USER_ID = 1;

// export default function CityExplore() {
//   const route = useRoute();
//   const navigation = useNavigation();
//   const { city, state, image } = route.params;

//   const [activeTab, setActiveTab] = useState("places");
//   const [averageRatings, setAverageRatings] = useState({ places: {}, foods: {} });
//   const [userRatings, setUserRatings] = useState({ places: {}, foods: {} });

//   const data = cityData[city];

//   const fetchRatings = async () => {
//     try {
//       const res = await fetch(`${BACKEND_URL}/ratings/${city}?user_id=${USER_ID}`);
//       const data = await res.json();
//       setAverageRatings(data.average || { places: {}, foods: {} });
//       setUserRatings(data.user || { places: {}, foods: {} });
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchRatings();
//   }, [city]);

//   const openMap = (lat, lon) =>
//     Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`);

//   const submitRating = async (type, name, value) => {
//     try {
//       await fetch(`${BACKEND_URL}/rate`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ city, type, name, rating: value, user_id: USER_ID }),
//       });
//       setUserRatings((prev) => ({ ...prev, [type]: { ...prev[type], [name]: value } }));
//       fetchRatings();
//     } catch (err) {
//       console.log(err);
//       Alert.alert("Error", "Failed to submit rating");
//     }
//   };

//   const renderUserStars = (type, name) => {
//     const rating = userRatings[type]?.[name] || 0;
//     return [1, 2, 3, 4, 5].map((star) => (
//       <TouchableOpacity key={star} onPress={() => submitRating(type, name, star)}>
//         <Text style={[styles.star, rating >= star && styles.activeStar]}>⭐</Text>
//       </TouchableOpacity>
//     ));
//   };

//   const renderRow = (item, type) => (
//     <View key={item.name} style={styles.placeRow}>
//       <View style={{ flex: 1 }}>
//         <Text style={styles.placeName}>{item.name}</Text>
//         <Text style={styles.avgText}>{averageRatings[type]?.[item.name]?.toFixed(1) || 0} ⭐</Text>
//         <View style={[styles.ratingBox, { marginTop: 4 }]}>{renderUserStars(type, item.name)}</View>
//       </View>

//       <TouchableOpacity style={styles.mapButton} onPress={() => openMap(item.lat, item.lon)}>
//         <Text style={styles.mapText}>📍 Trace</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   return (
//     <Background>
//       <DashboardWrapper showMenuToggle={false}>
//         {/* Header */}
//         <View style={styles.customHeader}>
//           <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//             <Ionicons name="arrow-back" size={28} color="#ffb703" />
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>Bharat Explorer</Text>

//           <Image
//             source={require("../assets/logo.jpeg")}
//             style={styles.headerLogo}
//             resizeMode="contain"
//           />
//         </View>

//         {/* Main Scrollable Content */}
//         <ScrollView contentContainerStyle={styles.container}>
//           <Image source={image} style={styles.image} />
//           <Text style={styles.city}>{city}</Text>
//           <Text style={styles.state}>{state}</Text>

//           {/* Tabs */}
//           <View style={styles.tabs}>
//             <TouchableOpacity
//               style={[styles.tab, activeTab === "places" && styles.activeTab]}
//               onPress={() => setActiveTab("places")}
//             >
//               <Text style={[styles.tabText, activeTab === "places" && styles.activeText]}>
//                 🗺️ Places
//               </Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.tab, activeTab === "food" && styles.activeTab]}
//               onPress={() => setActiveTab("food")}
//             >
//               <Text style={[styles.tabText, activeTab === "food" && styles.activeText]}>
//                 🍛 Food
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {activeTab === "places" && (
//             <View style={styles.section}>
//               <Text style={styles.sectionTitle}>Top Places to Visit</Text>
//               {data.places.map((place) => renderRow(place, "places"))}
//             </View>
//           )}

//           {activeTab === "food" && (
//             <View style={styles.section}>
//               <Text style={styles.sectionTitle}>Famous Eating Places</Text>
//               {data.foods.map((food) => renderRow(food, "foods"))}
//             </View>
//           )}

//           <Footer />
//         </ScrollView>
//       </DashboardWrapper>
//     </Background>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 16,
//     paddingTop: 160, // ensures all content starts below the header
//     backgroundColor: "#1f1f1f",
//   },
//   image: {
//     width: "100%",
//     height: 220, // keep full image size
//     borderRadius: 12,
//     marginBottom: 14,
//     resizeMode: "cover",
//   },
//   city: { fontSize: 28, fontWeight: "800", color: "#ffb703" },
//   state: { fontSize: 14, color: "#aaa", marginBottom: 16 },
//   tabs: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
//   tab: { backgroundColor: "#121212", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
//   activeTab: { backgroundColor: "#ff7a00" },
//   tabText: { fontSize: 12, color: "#ccc", fontWeight: "600" },
//   activeText: { color: "#000" },
//   section: { backgroundColor: "#121212", borderRadius: 10, padding: 14, marginBottom: 14 },
//   sectionTitle: { fontSize: 18, fontWeight: "700", color: "#fff", marginBottom: 10 },
//   placeRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     backgroundColor: "#1f1f1f",
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   placeName: { color: "#fff", fontWeight: "600", marginBottom: 2 },
//   ratingBox: { flexDirection: "row", alignItems: "center" },
//   avgText: { color: "#ffb703", fontWeight: "600", marginBottom: 2 },
//   star: { fontSize: 20, marginRight: 4, color: "#555" },
//   activeStar: { color: "#ffb703" },
//   mapButton: { backgroundColor: "#ff7a00", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
//   mapText: { fontSize: 12, fontWeight: "700", color: "#000" },
//   customHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingTop: 40,
//     paddingHorizontal: 16,
//     backgroundColor: "#1b0f0a",
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     height: 120,
//     zIndex: 10,
//   },
//   backButton: {
//     position: "absolute",
//     left: 16,
//     top: 40,
//     zIndex: 20,
//   },
//   headerTitle: {
//     fontSize: 22,
//     fontWeight: "800",
//     color: "#ffb703",
//     textAlign: "center",
//   },
//   headerLogo: {
//     width: 50,
//     height: 50,
//     position: "absolute",
//     right: 16,
//     top: 40,
//   },
// });

import { useState, useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import Background from "../components/Background";
import DashboardWrapper from "../components/DashboardWrapper";
import Footer from "../components/Footer";

import { cityData } from "../data/cityData";

const BACKEND_URL = "http://10.147.204.251:8000";
const USER_ID = 1;

export default function CityExplore() {
  const route = useRoute();
  const navigation = useNavigation();
  const { city, state, image } = route.params;

  const [activeTab, setActiveTab] = useState("places");
  const [averageRatings, setAverageRatings] = useState({ places: {}, foods: {} });
  const [userRatings, setUserRatings] = useState({ places: {}, foods: {} });

  const data = cityData[city];

  const fetchRatings = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/ratings/${city}?user_id=${USER_ID}`);
      const data = await res.json();
      setAverageRatings(data.average || { places: {}, foods: {} });
      setUserRatings(data.user || { places: {}, foods: {} });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRatings();
  }, [city]);

  const openMap = (lat, lon) =>
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`);

  const submitRating = async (type, name, value) => {
    try {
      await fetch(`${BACKEND_URL}/rate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, type, name, rating: value, user_id: USER_ID }),
      });
      setUserRatings((prev) => ({ ...prev, [type]: { ...prev[type], [name]: value } }));
      fetchRatings();
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to submit rating");
    }
  };

  const renderUserStars = (type, name) => {
    const rating = userRatings[type]?.[name] || 0;
    return [1, 2, 3, 4, 5].map((star) => (
      <TouchableOpacity key={star} onPress={() => submitRating(type, name, star)}>
        <Text style={[styles.star, rating >= star && styles.activeStar]}>⭐</Text>
      </TouchableOpacity>
    ));
  };

  const renderRow = (item, type) => (
    <View key={item.name} style={styles.placeRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.placeName}>{item.name}</Text>
        <Text style={styles.avgText}>{averageRatings[type]?.[item.name]?.toFixed(1) || 0} ⭐</Text>
        <View style={[styles.ratingBox, { marginTop: 4 }]}>{renderUserStars(type, item.name)}</View>
      </View>

      <TouchableOpacity style={styles.mapButton} onPress={() => openMap(item.lat, item.lon)}>
        <Text style={styles.mapText}>📍 Trace</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <Background>
      <DashboardWrapper showMenuToggle={false}>
        {/* Header like original, back arrow instead of menu toggle */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#ffb703" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bharat Explorer</Text>
          <Image
            source={require("../assets/logo.jpeg")}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>

        <ScrollView contentContainerStyle={styles.container}>
          <Image source={image} style={styles.image} />
          <Text style={styles.city}>{city}</Text>
          <Text style={styles.state}>{state}</Text>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === "places" && styles.activeTab]}
              onPress={() => setActiveTab("places")}
            >
              <Text style={[styles.tabText, activeTab === "places" && styles.activeText]}>
                🗺️ Places
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === "food" && styles.activeTab]}
              onPress={() => setActiveTab("food")}
            >
              <Text style={[styles.tabText, activeTab === "food" && styles.activeText]}>
                🍛 Food
              </Text>
            </TouchableOpacity>
          </View>

          {activeTab === "places" && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Top Places to Visit</Text>
              {data.places.map((place) => renderRow(place, "places"))}
            </View>
          )}

          {activeTab === "food" && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Famous Eating Places</Text>
              {data.foods.map((food) => renderRow(food, "foods"))}
            </View>
          )}

          <Footer />
        </ScrollView>
      </DashboardWrapper>
    </Background>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#1b0f0a",
    paddingTop: 40,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 16,
    top: 40,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffb703",
    textAlign: "center",
  },
  headerLogo: {
    width: 50,
    height: 50,
    position: "absolute",
    right: 16,
    top: 40,
  },
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: "#1f1f1f",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 14,
    resizeMode: "cover",
  },
  city: { fontSize: 28, fontWeight: "800", color: "#ffb703" },
  state: { fontSize: 14, color: "#aaa", marginBottom: 16 },
  tabs: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  tab: { backgroundColor: "#121212", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  activeTab: { backgroundColor: "#ff7a00" },
  tabText: { fontSize: 12, color: "#ccc", fontWeight: "600" },
  activeText: { color: "#000" },
  section: { backgroundColor: "#121212", borderRadius: 10, padding: 14, marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#fff", marginBottom: 10 },
  placeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1f1f1f",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  placeName: { color: "#fff", fontWeight: "600", marginBottom: 2 },
  ratingBox: { flexDirection: "row", alignItems: "center" },
  avgText: { color: "#ffb703", fontWeight: "600", marginBottom: 2 },
  star: { fontSize: 20, marginRight: 4, color: "#555" },
  activeStar: { color: "#ffb703" },
  mapButton: { backgroundColor: "#ff7a00", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  mapText: { fontSize: 12, fontWeight: "700", color: "#000" },
});