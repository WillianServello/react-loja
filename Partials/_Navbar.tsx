import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Text, View } from "react-native";
import { navbar } from "../wwwroot/Layout/navbar";
export default function Navbar() {
    return (
    <View style={navbar.navbarConteiner}>
        <View style={navbar.conteinerEmoji}>
                <MaterialCommunityIcons style={navbar.iconeCart} name="cart-outline" size={24} color="white" />
                <Text style={navbar.textPattern}> 
                    
                </Text>
            </View>
    </View>
    );
  }