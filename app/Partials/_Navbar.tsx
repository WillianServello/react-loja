import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from 'expo-router';
import { useWindowDimensions, View } from "react-native";
import { navbar } from "../../wwwroot/css/Layout/navbar";
export default function Navbar() {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;
    const router = useRouter();
    return (
    <View style={navbar.navbarConteiner}>
        
        <View  style={[{ alignItems: "center", flexDirection: "row" }, isMobile ? {marginTop: 22} : {}]}>


            
            <View >
                     <Ionicons onPress={() => router.push("/")} style={navbar.iconeCart} name="home"  color="white" />
            </View>
            
            <View style={navbar.conteinerEmoji}>
                <MaterialCommunityIcons onPress={() => router.push("/pages/carrinho")} style={navbar.iconeCart} name="cart-outline"  color="white" />
            </View>

        </View>
    </View>
    );
  }