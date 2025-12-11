// Perfil.tsx
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";


export default function Perfil() {
  const logoPadrao = require("../assets/perfil.png");
const navigation = useNavigation();
  

  const route = useRoute();
  const { foto, nome, email } = route.params as {
    foto: string | null;
    nome: string;
    email: string;
  };

  return (
    <View style={styles.container}>

      <View style={styles.foto}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.logoPadrao} />
        ) : (
          <Image source={logoPadrao} style={styles.logoPadrao} />
        )}
      </View>

      <Text style={styles.info}>Nome: {nome}</Text>
      <Text style={styles.info}>E-mail: {email}</Text>

            <TouchableOpacity style={styles.btn2} onPress={()=>navigation.navigate('Home' as never)}   >
                  <Text style={styles.txtBtn2}>Voltar</Text>
            </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
container:{
  flex:1,
  alignItems:"center",
  justifyContent:"center",
  backgroundColor: '#272727ff'
},

foto:{
  alignItems:'center',
  justifyContent:'center',
  width:250,
  height:250,
  marginBottom:20,
  overflow:'hidden',
  borderRadius: 50
},

logoPadrao:{
  width:150,
  height:150,
  marginTop:20
},

info:{
  fontSize:20,
  textAlign: "left",
  color: '#fff',
  marginTop:10
},

btn2:{
 backgroundColor:"#6f2fd4ff",
 width:"auto",
 height:"auto",
 borderRadius:20,
 padding:10,
 marginTop:10,
 alignItems:"center",
 paddingHorizontal: 80,
 justifyContent:"center",

},

txtBtn2:{
 color:"white",
 fontWeight:"bold",
 textAlign:"center",
 fontSize:20,
},

});