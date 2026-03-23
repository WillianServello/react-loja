import { StyleSheet } from "react-native";

export const pages = StyleSheet.create({
    Pages: {
        flex: 1,
        marginTop: 10,
        marginLeft: 120,
    },
    conteinerText: {
        marginLeft: 10,
        marginBottom: -2
    },
    textoPages: {
        fontSize: 16,
        color: "black",
        fontFamily: "roboto"
    },
    conteinerPages: {
        flex: 1,

        backgroundColor: "#b0b6ad",
        borderTopLeftRadius: 5,
        padding: 20
    },
    conteinerCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
    },

    column: {
        flexDirection: "column"
    },
    row: {
        flexDirection: "row"
    },
   cardMobile: {
    width: 200
    },
    cardWeb: {
        width: 200
    },
    card: {
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center",
        aspectRatio: 1,
        backgroundColor: "#fff",
        borderRadius: 5,
        elevation: 5, // Android
        shadowColor: "#000", // iOS
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },

    vendaBorda:{
        borderRadius: 10, 
        borderWidth: 1, 
        borderColor: "#E0E0E0", 
        padding: 10, 
    }
})

