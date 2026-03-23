import { Stack } from "expo-router";
import { useWindowDimensions, View } from "react-native";
import Navbar from "../Partials/_Navbar";
import Sidebar from "../Partials/_Sidebar";


export default function Layout() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={{ flex: 1, backgroundColor: "#8f9691" }}>
      <Navbar />

      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />

      {/* 👇 Só a sidebar desaparece */}
      {!isMobile && <Sidebar />}
    </View>
  );
}