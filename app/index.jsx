

import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Video } from 'expo-av';  // Import Video from expo-av

const Index = () => {
  const router = useRouter();  // Use the Expo Router to navigate
  const videoRef = useRef(null);  // Ref to handle the video player
  const [isVideoReady, setIsVideoReady] = useState(false);  // State to check if video is ready

  useEffect(() => {
    // Set a timeout to play the video after a slight delay
    setTimeout(() => {
      setIsVideoReady(true);  // Video is ready to play
      videoRef.current?.playAsync();  // Start the video
    }, 300);

    // Set a timer to navigate to the login screen after 8 seconds
    const timer = setTimeout(() => {
      router.replace("/login");  // Navigate to login screen
    }, 8000);  // 8 seconds after splash video starts

    // Cleanup the timer when the component is unmounted
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      {/* If the video is not ready, show a loading text */}
      {!isVideoReady ? (
        <Text style={styles.loadingText}>Loading Splash Screen...</Text>
      ) : (
        <Video
          ref={videoRef}
          source={require("../assets/splash.mp4")}  // Video file in assets folder
          style={styles.video}
          resizeMode="contain"  // Maintain aspect ratio of the video
          shouldPlay
          isLooping={false}
          useNativeControls={false}  // Disable native controls
          onError={(e) => console.log("Video error:", e)}  // Log any video loading errors
        />
      )}
    </View>
  );
};

// Styling for the splash screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",  // Black background for the splash screen
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  video: {
    width: "100%",
    height: "100%",
  },
});

export default Index;  // Default export for the Splash Screen component


