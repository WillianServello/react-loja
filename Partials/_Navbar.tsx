import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Text, useWindowDimensions, View } from "react-native";
import { navbar } from "../wwwroot/css/Layout/navbar";
export default function Navbar() {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;

    return (
    <View style={navbar.navbarConteiner}>
        
        <View style={[navbar.conteinerEmoji, isMobile ? {marginTop: 22} : {}]}>
                <MaterialCommunityIcons style={navbar.iconeCart} name="cart-outline" size={24} color="white" />
                <Text style={navbar.textPattern}> 
                    
                </Text>
            </View>
    </View>
    );
  }