
import { View, Text, TextInput, TouchableOpacity, Animated, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import axios from "axios";
import { Ionicons } from '@expo/vector-icons';  // Eye icon from Ionicons
import { LinearGradient } from 'expo-linear-gradient'; // Gradient background for the signup screen

const API = "http://10.147.204.251:8000"; // Your API endpoint using the local IP address

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");  // New state for email
  const [phoneNumber, setPhoneNumber] = useState("");  // New state for phone number
  const [focusedInput, setFocusedInput] = useState(null); // Track which input is focused
  const [showPassword, setShowPassword] = useState(false); // Toggle password visibility

  const signup = async () => {
    if (!username || !password || !email || !phoneNumber) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      await axios.post(
        `${API}/signup`,
        { username, password, email, phone_number: phoneNumber }, // Sending email and phone number
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("Account created!");
      router.replace("/login");
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.detail || "Signup failed");
    }
  };

  return (
    <LinearGradient
      colors={['#d8833d', '#221b56']} // Gradient colors (same as login page)
      style={styles.container} // Full screen gradient background
    >
      <Animated.View
        style={[styles.formContainer]}
      >
        <Text style={styles.heading}>Create Account</Text>

        <TextInput
          placeholder="Username"
          autoCapitalize="none"
          style={[styles.input, focusedInput === 'username' && styles.inputFocused]} // Apply border highlighting on focus
          onFocus={() => setFocusedInput('username')}
          onBlur={() => setFocusedInput(null)}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Email"
          keyboardType="email-address"  // Email input type
          autoCapitalize="none"
          style={[styles.input, focusedInput === 'email' && styles.inputFocused]} // Apply border highlighting on focus
          onFocus={() => setFocusedInput('email')}
          onBlur={() => setFocusedInput(null)}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Phone Number"
          keyboardType="phone-pad"  // Phone number input type
          style={[styles.input, focusedInput === 'phoneNumber' && styles.inputFocused]} // Apply border highlighting on focus
          onFocus={() => setFocusedInput('phoneNumber')}
          onBlur={() => setFocusedInput(null)}
          onChangeText={setPhoneNumber}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            secureTextEntry={!showPassword} // Toggle between hiding and showing password
            style={[styles.input, focusedInput === 'password' && styles.inputFocused]} // Apply border highlighting on focus
            onFocus={() => setFocusedInput('password')}
            onBlur={() => setFocusedInput(null)}
            onChangeText={setPassword}
          />
          <TouchableOpacity 
            style={styles.eyeIcon} 
            onPress={() => setShowPassword(!showPassword)}  // Toggle password visibility
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={24}
              color="#6b6b6b"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.btn} onPress={signup}>
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.signupText}>Already have an account? Log in</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',  // Center all elements vertically
    alignItems: 'center',  // Center all elements horizontally
  },
  formContainer: {
    width: '85%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',  // Semi-transparent background for the form
    borderRadius: 30,  // Rounded corners for the form
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // Add shadow for better visual appearance
    borderWidth: 1, // Border around the form
    borderColor: '#ccc', // Light gray border
    overflow: 'hidden',  // Ensures no content spills out of the shape
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E3B55',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 65,  // Increased input height
    borderRadius: 30,  // Rounded edges for inputs
    backgroundColor: 'rgba(255, 255, 255, 0.8)',  // Slightly transparent background
    marginVertical: 15,
    paddingLeft: 20,
    fontSize: 16,
    borderWidth: 1, // Border around input fields
    borderColor: '#ccc', // Default border color
  },
  inputFocused: {
    borderColor: '#FF6F00', // Highlight the border in orange when focused
  },
  passwordContainer: {
    width: '100%',
    position: 'relative',  // Position the eye icon inside the password input container
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -12 }],  // Center the eye icon vertically
  },
  btn: {
    width: '100%',
    height: 65,  // Increased button height
    borderRadius: 30,  // Rounded corners for button
    backgroundColor: '#FF6F00', // Orange button
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupText: {
    color: '#2E3B55',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 15,
  },
});
