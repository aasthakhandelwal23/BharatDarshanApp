import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />      {/* splash */}
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="heritage-map" />
      <Stack.Screen name="bharat-darshan" />
      <Stack.Screen name="city-explore" />   {/* NEW SCREEN */}
      <Stack.Screen name="desi-games" />
      <Stack.Screen name="trip-planner" />
      <Stack.Screen name="art-gallery" />
    </Stack>
  );
}