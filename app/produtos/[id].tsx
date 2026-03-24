import { CartContext } from '@/context/CardContext';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocalSearchParams } from "expo-router";
import React, { useContext } from "react";
import { Image, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { produtos } from "../../data/produtos";
import { idpages } from "../../wwwroot/css/Pattern/idpage";
import { pages } from "../../wwwroot/css/Pattern/pages";


export default function Produto() {
  const { width } = useWindowDimensions(); 
  const isMobile = width < 768;
  const params = useLocalSearchParams(); //jair du mal
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
 
  const { addToCart } = useContext(CartContext);  //jair du mal
  const produto = produtos.find(p => p.id === id);

 
  if (!produto) {
    return <Text>Produto não encontrado</Text>;
  }

  return (
    <View style={[pages.Pages, { marginLeft: isMobile ? 0 : 120 }]}>

      <View style={pages.conteinerText}>
        <Text style={[pages.textoPages, isMobile ? { marginLeft: 20 } : { marginLeft: 10 },
        isMobile ? { fontSize: 20 } : {}
        ]}>
          Detalhes
        </Text>
      </View>

      <View style={[pages.conteinerPages, isMobile ? { alignItems: "center" } : {}]}>
        <View style={idpages.conteinerIdPages}>
          <View >
            <Image
              source={produto.imagem}
              style={[isMobile ? { width: 110 } : { width: 150 },
              isMobile ? { height: 110 } : { height: 150 },
              ]}
            />
          </View>

          <View style={idpages.conteinerInfo}>

            <Text style={idpages.titulo}>{produto.nome}</Text>
            <Text style={idpages.textoDescricao}>BY: {produto.by}</Text>
            <Text style={idpages.textoDescricao}>Style: {produto.estilo}</Text>

            <View style={{ flexDirection: "row", gap: 20 }}>
              <Text style={{ ...idpages.textoDescricao, }}>Type: {produto.formato}</Text>
              <Text style={{ ...idpages.textoDescricao, }}>BPM: {produto.bpm}</Text>
            </View>

          </View>


        </View>
        <TouchableOpacity onPress={() => {
            addToCart(produto);
          }}
          style={[idpages.containerAdicionar, isMobile ? {  } : {alignSelf: "flex-start" }]}>

          <View style={{ alignItems: "center" }}>
            <MaterialIcons style={{backgroundColor: "#3eb963", padding: 5, borderRadius: 5}} name="add-shopping-cart" size={24} color="black" />
            <Text>Adicionar Carrinho</Text>
          </View>

        </TouchableOpacity>
      </View>
    </View>
  );
}