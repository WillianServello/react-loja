import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { produtos } from "../../data/produtos";
import { pages } from "../../wwwroot/css/Pattern/pages";

export default function Venda() {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;

    const router = useRouter();
    return (

        <View style={[pages.Pages, { marginLeft: isMobile ? 0 : 120 }]}>

            <View style={pages.conteinerText}>
                <Text style={[pages.textoPages, isMobile ? { marginLeft: 50 } : { marginLeft: 10 },
                isMobile ? { fontSize: 20 } : {}
                ]}>
                    Venda
                </Text>
            </View>

            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={pages.conteinerPages}>
                    <View style={[
                        pages.conteinerCard,
                        isMobile ? pages.column : pages.row,
                    ]}>

                        {produtos.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={pages.vendaBorda}
                                onPress={() => router.push(`/produtos/${item.id}`)}
                            >
                                <View style={[
                                    pages.card,
                                    isMobile ? pages.cardMobile : pages.cardWeb
                                ]}>

                                    <Image
                                        source={item.imagem}
                                        style={{ width: 150, height: 150, borderRadius: 5}}
                                    />

                                    <Text style={{ color: "black" }}>
                                        {item.nome}
                                    </Text>

                                    <Text style={{ color: "black" }}>
                                        R$ {item.preco}
                                    </Text>

                                </View>
                            </TouchableOpacity>
                        ))}

                    </View>
                </View>
            </ScrollView>
        </View>

    );
}
