import { CartContext } from "@/context/CardContext";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useContext, useEffect, useRef, useState } from "react";
import { Image, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { carrinho } from "../../wwwroot/css/Pattern/carrinho";
import { pages } from "../../wwwroot/css/Pattern/pages";

export default function Carrinho() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const { cart, total } = useContext(CartContext);

  const lastAdded = useRef<any>(null); //jair du mal
  const [last, setLast] = useState<any>(null);
  useEffect(() => {
    if (cart.length > 0) {
      const ultimo = cart[cart.length - 1];
      lastAdded.current = ultimo; 
      setLast(ultimo);            
    }
  }, [cart]);

  return (
    <View style={[pages.Pages, { marginLeft: isMobile ? 0 : 120 }]}>
      <View style={pages.conteinerText}>
        <Text style={[pages.textoPages, isMobile ? { marginLeft: 20 } : { marginLeft: 10 },
        isMobile ? { fontSize: 20 } : {}
        ]}>
          Carrinho
        </Text>
      </View>

      <View style={pages.conteinerPages}>
        <ScrollView>

          <Text style={carrinho.textoCarrinho}>Ultimo Adicionado</Text>
          
          <View style={carrinho.ultimoAdicionado}>

            {last?.imagem && (
              <Image
                source={last.imagem}
                style={{ width: 40, height: 40, borderRadius: 5 }}
              />
            )}

            <Text style={{ color: "black" }}>
              {last?.nome || "Adicione Produtos"} - {last?.by|| ""}
            </Text>

          </View>
          
          <Text style={carrinho.textoCarrinho}>Lista do Carrinho</Text>
            {cart.length === 0 ? (
              <View style={carrinho.ultimoAdicionado}>
                <MaterialIcons name="remove-shopping-cart" size={24} color="black" />
                <Text >- Carrinho vazio - </Text>
              </View>
              
            ) : (
              cart.map((item: any, index: any) => (
                <View key={index} style={carrinho.ultimoAdicionado}>

                  <Image
                    source={item.imagem}
                    style={{ width: 80, height: 80, borderRadius: 5 }}
                  />

                  <View >
                    <Text style={{ color: "black" }}>
                      {item.nome} - {item.by}
                    </Text>

                    <Text style={{ color: "black" }}>
                      R$ {item.preco}
                    </Text>
                  </View>

                </View>
              ))
            )}

          <View>
            <Text style={carrinho.ultimoAdicionado}>
              Total: R$ {total}
            </Text>
          </View>

        </ScrollView>
      </View>
    </View>

  );
}