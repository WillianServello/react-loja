import { Stack } from "expo-router";
import { useWindowDimensions, View } from "react-native";
import Navbar from "../app/Partials/_Navbar";
import Sidebar from "../app/Partials/_Sidebar";
import { CartProvider } from "../context/CardContext";


export default function Layout() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <CartProvider>
      <View style={{ flex: 1, backgroundColor: "#8f9691" }}>
        <Navbar />

        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />

        {!isMobile && <Sidebar />}
      </View>
    </CartProvider>
  );
}