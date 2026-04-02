
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import Background from "../components/Background";
import DashboardWrapper from "../components/DashboardWrapper";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { cityData } from "../data/cityData";

export default function TripPlanner() {

  const [city, setCity] = useState("Agra");
  const [people, setPeople] = useState("2");
  const [days, setDays] = useState("2");
  const [budget, setBudget] = useState("medium");
  const [result, setResult] = useState(null);

  const cities = Object.keys(cityData);

  const generateTrip = () => {

    const data = cityData[city];

    const numPeople = parseInt(people) || 1;
    const numDays = parseInt(days) || 1;

    // SELECT BASED ON BUDGET
    const selectedHotel = data.hotels.find(h => h.budget === budget);
    const selectedFood = data.foods.find(f => f.budget === budget);

    // CALCULATIONS
    const hotelCost = selectedHotel.pricePerNight * numDays;

    const foodCost =
      selectedFood.avgCostPerPerson * numPeople * numDays;

    const travelCost =
      data.travelPerDay * numDays;

    const entryCost =
      data.places.reduce(
        (sum, place) => sum + (place.entryFee * numPeople),
        0
      );

    const total =
      hotelCost + foodCost + travelCost + entryCost;

    setResult({
      total,
      places: data.places,
      foods: [selectedFood],
      hotels: [selectedHotel],
      breakdown: {
        hotelCost,
        foodCost,
        travelCost,
        entryCost
      }
    });
  };

  return (

    <Background>
      <DashboardWrapper>

        <Header />

        <ScrollView contentContainerStyle={styles.container}>

          <Text style={styles.title}>🧳 Trip Planner</Text>

          {/* CITY DROPDOWN */}
          <View style={styles.section}>
            <Text style={styles.label}>Select City</Text>

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={city}
                onValueChange={(itemValue) => setCity(itemValue)}
                dropdownIconColor="#fff"
                style={styles.picker}
              >
                {cities.map((c, index) => (
                  <Picker.Item key={index} label={c} value={c} />
                ))}
              </Picker>
            </View>
          </View>

          {/* PEOPLE */}
          <View style={styles.section}>
            <Text style={styles.label}>Number of People</Text>

            <TextInput
              style={styles.input}
              value={people}
              keyboardType="numeric"
              onChangeText={setPeople}
            />
          </View>

          {/* DAYS */}
          <View style={styles.section}>
            <Text style={styles.label}>Trip Duration (Days)</Text>

            <TextInput
              style={styles.input}
              value={days}
              keyboardType="numeric"
              onChangeText={setDays}
            />
          </View>

          {/* BUDGET */}
          <View style={styles.section}>
            <Text style={styles.label}>Select Budget</Text>

            <View style={styles.row}>
              {["low", "medium", "luxury"].map(b => (
                <TouchableOpacity
                  key={b}
                  style={[
                    styles.budgetBtn,
                    budget === b && styles.activeBtn
                  ]}
                  onPress={() => setBudget(b)}
                >
                  <Text style={styles.btnText}>{b}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* GENERATE BUTTON */}
          <TouchableOpacity
            style={styles.generate}
            onPress={generateTrip}
          >
            <Text style={styles.generateText}>
              Generate Trip Plan
            </Text>
          </TouchableOpacity>

          {/* RESULT */}
          {result && (

            <View style={styles.section}>

              <Text style={styles.resultTitle}>
                Estimated Budget
              </Text>

              <Text style={styles.money}>
                ₹ {result.total}
              </Text>

              {/* BREAKDOWN */}
              <Text style={styles.item}>
                🏨 Stay: ₹ {result.breakdown.hotelCost}
              </Text>

              <Text style={styles.item}>
                🍛 Food: ₹ {result.breakdown.foodCost}
              </Text>

              <Text style={styles.item}>
                🚗 Travel: ₹ {result.breakdown.travelCost}
              </Text>

              <Text style={styles.item}>
                🎟 Entry Fees: ₹ {result.breakdown.entryCost}
              </Text>

              {/* HOTELS */}
              <Text style={styles.resultTitle}>
                Recommended Hotel
              </Text>

              {result.hotels.map((h, i) => (
                <Text key={i} style={styles.item}>
                  🏨 {h.name}
                </Text>
              ))}

              {/* PLACES */}
              <Text style={styles.resultTitle}>
                Places to Visit
              </Text>

              {result.places.map((p, i) => (
                <Text key={i} style={styles.item}>
                  🗺 {p.name}
                </Text>
              ))}

              {/* FOOD */}
              <Text style={styles.resultTitle}>
                Restaurant
              </Text>

              {result.foods.map((f, i) => (
                <Text key={i} style={styles.item}>
                  🍛 {f.name}
                </Text>
              ))}

            </View>

          )}

          <Footer />

        </ScrollView>

      </DashboardWrapper>
    </Background>

  );

}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: "#1f1f1f"
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#ffb703",
    marginBottom: 16
  },

  section: {
    backgroundColor: "#121212",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12
  },

  label: {
    color: "#aaa",
    marginBottom: 8
  },

  input: {
    backgroundColor: "#1f1f1f",
    color: "#fff",
    padding: 10,
    borderRadius: 8
  },

  row: {
    flexDirection: "row"
  },

  pickerContainer: {
    backgroundColor: "#1f1f1f",
    borderRadius: 8,
    overflow: "hidden"
  },

  picker: {
    color: "#fff"
  },

  budgetBtn: {
    backgroundColor: "#1f1f1f",
    padding: 10,
    borderRadius: 8,
    marginRight: 10
  },

  activeBtn: {
    backgroundColor: "#ff7a00"
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
    textTransform: "capitalize"
  },

  generate: {
    backgroundColor: "#ff7a00",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14
  },

  generateText: {
    fontWeight: "800",
    color: "#000"
  },

  resultTitle: {
    color: "#ffb703",
    fontWeight: "700",
    marginTop: 10
  },

  money: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8
  },

  item: {
    color: "#ddd",
    marginTop: 4
  }

});