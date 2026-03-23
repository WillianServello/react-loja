import { useLocalSearchParams } from "expo-router";
import { Image, Text, useWindowDimensions, View } from "react-native";
import { produtos } from "../../data/produtos";
import { pages } from "../../wwwroot/css/Pattern/pages";

export default function Produto() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const params = useLocalSearchParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return <Text>Produto não encontrado</Text>;
  }

  return (
    <View style={[pages.Pages, { marginLeft: isMobile ? 0 : 120 }]}>

      <View style={pages.conteinerText}>
        <Text style={[pages.textoPages, isMobile ? { marginLeft: 12 } : { marginLeft: 10 },
        isMobile ? { fontSize: 20 } : {}
        ]}>
          Detalhes
        </Text>
      </View>

    <View style={pages.conteinerPages}>
      <View style={{ gap: 10, flexDirection: "row"}}>
          <Image
            source={produto.imagem}
            style={{ width: 150, height: 150 }}
          />
          <View>
            <Text>{produto.nome}</Text>
            <Text>Style: {produto.estilo}</Text>

            <View style={{flexDirection: "row", gap: 20}}>
              <Text>Type: {produto.formato}</Text>
              <Text>BPM: {produto.bpm}</Text>
            </View>
            
          </View>
            
          
        </View>
      </View>
    </View>
  );
}