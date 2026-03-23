import { StyleSheet } from "react-native";

export const idpages = StyleSheet.create({
    titulo: {
        width: 200,
        flexWrap: "wrap",
        fontSize: 18,
        fontFamily: "roboto",
        fontWeight: "bold"
    },
    textoDescricao: {
        fontSize: 14,
        fontFamily: "roboto"
    },

    conteinerIdPages: {
        backgroundColor: "white",
        padding: 5,
        borderRadius: 5,
        gap: 10,
        flexDirection: "row",
        flexWrap: "wrap"
    },
    conteinerInfo: {
        backgroundColor: "lightgrey",
        flex: 1,
        gap: 5,
        borderTopWidth: 0.5,
        borderLeftWidth: 0.5,
        borderColor: "#c9c9c9",
        borderRadius: 5,
        padding: 10,
    },
    containerAdicionar: {
        marginTop: 10,
        backgroundColor: "white",
        padding: 10,
        borderRadius: 5,
    }

});