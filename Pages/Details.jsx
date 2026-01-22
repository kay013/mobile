import { View, Text, Image, TouchableOpacity } from 'react-native';


export default function Details({ route, navigation }) {
const { item } = route.params;


return (
<View style={{ padding:20 }}>
<Image source={{ uri:`http://SEU_IP:3000${item.thumb}` }} style={{ width:'100%', height:300 }} />
<Text style={{ fontSize:22, marginVertical:10 }}>{item.titulo}</Text>
<Text>Gênero: {item.genero}</Text>
<TouchableOpacity
onPress={() => navigation.navigate('Player', { item })}
style={{ backgroundColor:'#e50914', padding:15, marginTop:20 }}>
<Text style={{ color:'#fff', textAlign:'center' }}>▶ Assistir</Text>
</TouchableOpacity>
</View>
);
}