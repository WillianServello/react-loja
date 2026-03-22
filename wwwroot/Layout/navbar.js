import { StyleSheet } from "react-native";

export const navbar = StyleSheet.create({
    navbarConteiner: {
        justifyContent: "center",
        padding: 20,
        backgroundColor: "black",
        height: 90,
        width: "100%"
    },
    textPattern: {
        position: "absolute",
        fontFamily: "Arial",
        color: "white",
        zIndex: 2,
    },
    conteinerEmoji:{
        marginLeft: "auto",
        textAlign: "center"
    },
    iconeCart:{
        fontSize: 30,
    }
})