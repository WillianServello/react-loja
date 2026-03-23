import { StyleSheet } from "react-native";

export const navbar = StyleSheet.create({
    navbarConteiner: {
        justifyContent: "center",
        padding: 20,
        backgroundImage: 'linear-gradient(to right, #e4f1e8, #b2c0b6)',
        height: 100,
        
        width: "100%",
    },
    textPattern: {
        position: "absolute",
        fontFamily: "Arial",
        color: "white",
        zIndex: 2,
    },
    conteinerEmoji:{
        marginLeft: "auto",
       
    },

    iconeCart:{
        fontSize: 30,
    }
})