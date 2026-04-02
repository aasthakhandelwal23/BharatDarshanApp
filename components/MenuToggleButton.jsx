import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const FEATURES = [
  // {
  //   title: "Culture News",
  //   sub: "Festival & heritage updates",
  //   route: "/culture-news",
  // },
  
  {
    title: "Bharat Darshan",
    sub: "Folk tales & traditions",
    route: "/bharat-darshan",
  },
  
  {
    title: "Trip Planner",
    sub: "Estimate your journey",
    route: "/trip-planner",
  },
  {
    title: "Heritage Map",
    sub: "Find monuments near you",
    route: "/heritage-map",
  },
  {
    title: "Desi Games",
    sub: "Cultural quiz & matching",
    route: "/desi-games",
  },
  {
    title: "Art Gallery",
    sub: "Dance & craft media bank",
    route: "/art-gallery",
  },
  // {
  //   title: "Culture Vault",
  //   sub: "Saved favorites & scores",
  //   route: "/culture-vault",
  // },
];

const MenuToggleButton = ({ isOpen, onToggle }) => {
  const router = useRouter();

  return (
    <>
      {/* MENU BUTTON */}
      <TouchableOpacity style={styles.menuBtn} onPress={onToggle}>
        <Ionicons
          name={isOpen ? "close" : "menu"}
          size={22}
          color="#fff"
        />
      </TouchableOpacity>

      {/* OVERLAY MENU */}
      {isOpen && (
        <View style={styles.overlay}>
          {/* BACKDROP */}
          <Pressable style={styles.backdrop} onPress={onToggle} />

          {/* FEATURE PANEL */}
          <View style={styles.featurePanel}>
            <Text style={styles.panelTitle}>
              BHARAT EXPLORER FEATURES
            </Text>

            {FEATURES.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.featureItem}
                onPress={() => {
                  onToggle();
                  router.push(item.route);
                }}
              >
                <Text style={styles.featureTitle}>{item.title}</Text>
                <Text style={styles.featureSub}>{item.sub}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </>
  );
};

export default MenuToggleButton;

const styles = StyleSheet.create({
  menuBtn: {
    backgroundColor: "#5a3416",
    padding: 10,
    borderRadius: 22,
    position: "absolute",
    top: 40,
    left: 16,
    zIndex: 200,
    elevation: 10,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 150,
    elevation: 8,
  },

  backdrop: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  featurePanel: {
    position: "absolute",
    top: 60,
    left: 16,
    right: 16,
    backgroundColor: "#140c05",
    borderRadius: 22,
    padding: 18,
  },

  panelTitle: {
    color: "#d4a373",
    fontSize: 12,
    marginBottom: 14,
    letterSpacing: 1,
    textAlign: "center",
  },

  featureItem: {
    backgroundColor: "#1f1208",
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
  },

  featureTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  featureSub: {
    color: "#c7b7a3",
    fontSize: 15,
    marginTop: 4,
  },
});
