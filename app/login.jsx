
import { Ionicons } from '@expo/vector-icons';
import axios from "axios";
import { LinearGradient } from 'expo-linear-gradient'; // Gradient background for the login screen
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// Corrected API endpoint with your local IP address
const API = "http://10.147.204.251:8000"; // Correct API endpoint

export default function Login() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [focusedInput, setFocusedInput] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Animating the opacity for the fade-in effect
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // Login function that handles user authentication
  const login = async () => {
    try {
      await axios.post(
        `${API}/login`,
        { username, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      router.replace("/bharat-darshan");  // Navigate to dashboard after successful login
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.detail || "Invalid credentials");
    }
  };

  return (
    <LinearGradient
      colors={['#d8833d', '#221b56']} // Gradient colors (from the image: orange to blue)
      style={styles.container} // Full screen gradient background
    >
      <Animated.View
        style={[
          styles.formContainer,
          { opacity: fadeAnim } // Apply fade effect
        ]}
      >
        <Text style={styles.heading}>Bharat Explorer 🇮🇳</Text>

        <TextInput
          placeholder="Username"
          autoCapitalize="none"
          style={[
            styles.input,
            focusedInput === 'username' && styles.inputFocused, // Apply border highlighting on focus
          ]}
          onFocus={() => setFocusedInput('username')}
          onBlur={() => setFocusedInput(null)}
          onChangeText={setUsername}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            secureTextEntry={!showPassword} // Toggle between hiding and showing password
            style={[
              styles.input,
              focusedInput === 'password' && styles.inputFocused, // Apply border highlighting on focus
            ]}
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

        <TouchableOpacity style={styles.btn} onPress={login}>
          <Text style={styles.btnText}>Continue the Journey</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.signupText}>Create an account</Text>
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
    width: '80%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',  // Semi-transparent background for the form
    borderTopLeftRadius: 40,  // Rounded top-left corner
    borderTopRightRadius: 40,  // Rounded top-right corner
    borderBottomLeftRadius: 10,  // Slightly less rounded bottom-left corner
    borderBottomRightRadius: 10,  // Slightly less rounded bottom-right corner
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // Add shadow for better visual appearance
    borderWidth: 1, // Border around the form
    borderColor: '#ccc', // Light gray border
    overflow: 'hidden',  // Ensures no content spills out of the shape
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2E3B55',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 55,
    borderRadius: 25,  // Rounded edges for inputs
    backgroundColor: '#eee',
    marginVertical: 15,
    paddingLeft: 20,
    fontSize: 16,
    borderWidth: 1, // Border around input fields
    borderColor: '#ccc', // Default border color
  },
  inputFocused: {
    borderColor: '#FF6F00', // Highlight the border in orange when focused
  },
  btn: {
    width: '100%',
    height: 55,
    borderRadius: 25,  // Rounded corners for button
    backgroundColor: '#FF6F00', // Orange button
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signupText: {
    color: '#2E3B55',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 15,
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
});
