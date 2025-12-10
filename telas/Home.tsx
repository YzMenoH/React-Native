// In App.js in a new project
import * as ImagePicker from "expo-image-picker"
import { useState } from "react";
import { StyleSheet, Text,View, TouchableOpacity, Image, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";



export default function Home() {
  const logoP =  require("../assets/perfil.png");
  const navigation = useNavigation();

  const [status, setStatus] = useState<string>('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");


  async function abrirCamera(){
      try{
        setStatus("pedindo permissão");

        const {status} = await ImagePicker.requestCameraPermissionsAsync();

        if(status !== 'granted'){
          setStatus("Permissão Negada!")
        }

        setStatus("Abrindo a Camera...")

        const result =await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality:1
        })

        if(result.canceled){
           setStatus("Camera Fechada.")
        }else{
          const foto = result.assets[0];
          setImageUri(foto.uri);
          setStatus("Imagem Capturada")

        }

      }catch(erro){
        setStatus("erro ao abrir");
      }
  }


  return (
    <View style={styles.container}>
         <View style={styles.fotoP}>
    {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.logo} />
    ) : (
        <Image source={logoP} style={styles.logo} />
    )}
    </View>

      <TouchableOpacity style={styles.btn} onPress = {abrirCamera}>
        <Text style={styles.txtBtn}>Tirar Foto</Text>
      </TouchableOpacity>

      <Text style={styles.status}>{status}</Text>

     

<TextInput 
    style={styles.input}
    placeholder="Digite seu nome"
    placeholderTextColor="#666"
    value={nome}
    onChangeText={setNome}
/>

<TextInput 
    style={styles.input}
    placeholder="Digite seu email"
    placeholderTextColor="#666"
    value={email}
    onChangeText={setEmail}
/>




      <TouchableOpacity style={styles.btn2}    onPress={() =>(navigation as any).navigate("Perfil", {foto: imageUri, nome: nome, email: email
        })}>
            <Text style={styles.txtBtn2}>Ver Perfil</Text>
      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

container:{
  flex:1,
  alignItems:"center",
  justifyContent:"center"
},

titulo:{
color:"black",
 fontWeight:"bold",
 textAlign:"center",
 fontSize:40,

},

btn:{
 backgroundColor:"#333333",
 width:"32%",
 height:35,
 borderRadius:30,
 marginTop:10,
 alignItems:"center",
 justifyContent:"center",
 boxShadow: '0px 4px 5px #ffe100ff', 

},

txtBtn:{
 color:"white",
 fontWeight:"bold",
 textAlign:"center",
 fontSize:20,
},

btn2:{
 backgroundColor:"#333333",
 width:"50%",
 height:45,
 borderRadius:45,
 marginTop:10,
 alignItems:"center",
 justifyContent:"center",
 boxShadow: '0px 4px 5px #ffe100ff', 

},

txtBtn2:{
 color:"white",
 fontWeight:"bold",
 textAlign:"center",
 fontSize:28,
},

status:{
  fontWeight:'bold',
  marginTop:20,
  fontSize:20,
},

imagem:{
  width:200,
  height:200,
},

fotoP:{
  alignItems:'center',
  justifyContent:'center',
  width:150,
  height:150,
  backgroundColor:"white",
  borderRadius:75, 
  marginBottom:20,
  borderWidth: 4,
  borderColor: 'black',
  overflow:'hidden',
  boxShadow: '0px 4px 6px #ffe100ff', 

},

logo:{
  width:150,
  height:150,
  marginTop:20
},

input:{
  width: "80%",
  height: 45,
  backgroundColor: "#f0f0f0",
  borderRadius: 10,
  paddingHorizontal: 15,
  fontSize: 18,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: "#ccc",
},

})