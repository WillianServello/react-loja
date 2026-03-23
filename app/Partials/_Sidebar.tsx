import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { sidebar } from "../../wwwroot/css/Layout/sidebar";

export default function Sidebar() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const { width } = useWindowDimensions();
    const isMobile = width < 768;
    if (isMobile) return null;
    return (
        <View style={[
            sidebar.sidebarConteiner,
            { width: open ? 250 : 100 }
        ]}>
            <View style={sidebar.conteinerItens}>
                <View style={[sidebar.buttonOpen, { alignItems: open ? "flex-end" : "center" }]}>
                    <Text>
                        <TouchableOpacity onPress={() => setOpen(!open)}>
                            <FontAwesome6 name="align-justify" size={24} color="white" />
                        </TouchableOpacity>
                    </Text>
                </View>

                <View style={sidebar.conteinerLinks}>
                    <TouchableOpacity onPress={() => router.push("/")}>
                        <View
                            style={[sidebar.itens, {justifyContent: open ? "flex-start" : "center"}]}>
                            <Ionicons name="home" size={24} color="white" />
                            {open && <Text style={{ color: "white", marginLeft: 10, fontSize: 18, fontFamily: "roboto" }}>Home</Text>}
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={sidebar.itensMenu} onPress={() => router.push("/pages/venda")}>
                        <View
                            style={[sidebar.itens, {justifyContent: open ? "flex-start" : "center"}]}>
                            <Entypo name="shopping-bag" size={24} color="white" />
                            
                            {open && <Text style={{ color: "white", marginLeft: 10, fontSize: 18, fontFamily: "roboto" }}>Venda</Text>}
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
