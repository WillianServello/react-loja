import { Stack } from "expo-router";
import { View } from "react-native";
import Navbar from "../Partials/_Navbar";


export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <Navbar />
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}
