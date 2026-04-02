// import DashboardWrapper from "../components/DashboardWrapper";
// import React from "react";
// import { View, StyleSheet, Linking } from "react-native";
// import MapView, { Marker } from "react-native-maps";
// import { cityData } from "../data/cityData";
// import { MaterialIcons } from "@expo/vector-icons";

// export default function HeritageMap() {

//   const markers = [];

//   // Dynamic data extraction
//   Object.keys(cityData).forEach((city) => {

//     cityData[city].places?.forEach((place) => {
//       markers.push({ ...place, city, type: "place" });
//     });

//     cityData[city].foods?.forEach((food) => {
//       markers.push({ ...food, city, type: "food" });
//     });

//     cityData[city].hotels?.forEach((hotel) => {
//       markers.push({ ...hotel, city, type: "hotel" });
//     });

//   });

//   const openGoogleMaps = (lat, lon) => {
//     const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
//     Linking.openURL(url);
//   };

//   const getIcon = (type) => {

//     if (type === "place")
//       return <MaterialIcons name="place" size={32} color="red" />;

//     if (type === "food")
//       return <MaterialIcons name="restaurant" size={32} color="green" />;

//     if (type === "hotel")
//       return <MaterialIcons name="hotel" size={32} color="blue" />;

//   };

//   return (
//     <DashboardWrapper>

//       <View style={styles.container}>

//         <MapView
//           style={styles.map}
//           initialRegion={{
//             latitude: 22.5937,
//             longitude: 78.9629,
//             latitudeDelta: 12,
//             longitudeDelta: 12,
//           }}
//         >

//           {markers.map((marker, index) => (

//             <Marker
//               key={index}
//               coordinate={{
//                 latitude: marker.lat,
//                 longitude: marker.lon,
//               }}
//               title={marker.name}
//               description={marker.city}
//               onPress={() => openGoogleMaps(marker.lat, marker.lon)}
//             >
//               {getIcon(marker.type)}
//             </Marker>

//           ))}

//         </MapView>

//       </View>

//     </DashboardWrapper>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//   },

//   map: {
//     flex: 1,
//   },

// });

import DashboardWrapper from "../components/DashboardWrapper";
import React from "react";
import { View, StyleSheet, Linking } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { cityData } from "../data/cityData";
import { MaterialIcons } from "@expo/vector-icons";

export default function HeritageMap() {

  // Collect markers
  const markers = [];

  Object.keys(cityData).forEach((city) => {

    cityData[city].places?.forEach((place) => {
      if (place.lat != null && place.lon != null) {
        markers.push({ ...place, city, type: "place" });
      }
    });

    cityData[city].foods?.forEach((food) => {
      if (food.lat != null && food.lon != null) {
        markers.push({ ...food, city, type: "food" });
      }
    });

    cityData[city].hotels?.forEach((hotel) => {
      if (hotel.lat != null && hotel.lon != null) {
        markers.push({ ...hotel, city, type: "hotel" });
      }
    });

  });

  const openGoogleMaps = (lat, lon) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    Linking.openURL(url);
  };

  const getIcon = (type) => {
    if (type === "place") return <MaterialIcons name="place" size={32} color="red" />;
    if (type === "food") return <MaterialIcons name="restaurant" size={32} color="green" />;
    if (type === "hotel") return <MaterialIcons name="hotel" size={32} color="blue" />;
    return null;
  };

  return (
    <DashboardWrapper>
      <View style={styles.container}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 22.5937,
            longitude: 78.9629,
            latitudeDelta: 12,
            longitudeDelta: 12,
          }}
        >
          {markers.map((marker, index) => (
            <Marker
              key={index}
              coordinate={{
                latitude: Number(marker.lat),
                longitude: Number(marker.lon),
              }}
              title={marker.name}
              description={marker.city}
              onPress={() => openGoogleMaps(marker.lat, marker.lon)}
            >
              {getIcon(marker.type)}
            </Marker>
          ))}
        </MapView>
      </View>
    </DashboardWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});