import { StyleSheet } from "react-native";

export const sidebar = StyleSheet.create({
    sidebarConteiner: { 
        position: "absolute",
        left: 0,
        top: 0,        
        bottom: 0,     
        width: 100,
        padding: 20,
        backgroundImage: 'linear-gradient(to top, #d5ebdc, #a2ada4)',
        zIndex: 20,   
        elevation: 10, 
    },

    conteinerItens:{
        justifyContent: "center",
        margin: 0,
    },

    conteinerLinks:{
        marginTop: 20
    },
    
    buttonOpen:{
    },

    itens:{
        padding: 10,
        borderRadius: 5,
        borderWidth: 0.5,        
        borderColor: "#ccc",
        flexDirection: "row",
        alignItems: "center"       
    },
    
    itensMenu: {
        marginTop: 10,
    }
})

