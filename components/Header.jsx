// import { StyleSheet, Text, View } from "react-native";

// export default function Header() {
//   return (
//     <View style={styles.header}>
//       <Text style={styles.title}>Bharat Explorer</Text>
//       <Text style={styles.subtitle}>Discover Incredible India 🇮🇳</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: "#1b0f0a",
//     padding: 16,
//     paddingTop: 40,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "800",
//     color: "#ffb703",
//     textAlign: "center",
//   },

//   subtitle: {
//     fontSize: 12,
//     color: "#bbb",
//     marginTop: 2,
//     textAlign: "center",
//   },
// });


import { StyleSheet, Text, View, Image } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Bharat Explorer</Text>
      <Image
        source={require("../assets/logo.jpeg")} // adjust the path if needed
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.subtitle}>Discover Incredible India 🇮🇳</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#1b0f0a",
    padding: 16,
    paddingTop: 40,
    position: "relative", // needed for absolute positioning of logo
    alignItems: "center", // centers the title and subtitle
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffb703",
    textAlign: "center",
  },
  logo: {
    width: 50, // increased size
    height: 50,
    position: "absolute",
    top: 40, // align with paddingTop
    right: 16, // align with header padding
  },
  subtitle: {
    fontSize: 12,
    color: "#bbb",
    marginTop: 2,
    textAlign: "center",
  },
});