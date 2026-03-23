import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import { Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { pages } from "../wwwroot/css/Pattern/pages";

export default function Index() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[ pages.Pages,{ marginLeft: isMobile ? 0 : 120 }]}>

      <View style={pages.conteinerText}>
        <Text style={[pages.textoPages, isMobile ? {marginLeft: 50} : {marginLeft: 10},
                                        isMobile ? {fontSize: 20} : {}              
        ]}>
          Home
        </Text>
      </View>


      <View style={pages.conteinerPages}>
        <View style={[
          pages.conteinerCard,
          isMobile ? pages.column : pages.row,
        ]}>

         <TouchableOpacity onPress={() => router.push("/pages/venda")}>
          <View style={[pages.card,isMobile ? pages.cardMobile : pages.cardWeb]} > 
          
              <Entypo name="shopping-bag" size={32} color="black" />
                              
              <Text style={{ color: "black", fontSize: 20, fontFamily: "roboto" }}>Venda</Text>
            
          </View>
        </TouchableOpacity>

       
        

        </View>
      </View>
    </View>
  );
}
