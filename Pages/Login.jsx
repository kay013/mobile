import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';

export default function Login({ navigation }) {
  async function handleLogin() {
    const res = await api.post('/login', {
      email: 'teste@email.com',
      password: '1234'
    });

    if (!res.data.error) {
      await AsyncStorage.setItem('user', JSON.stringify(res.data));
      navigation.replace('Home');
    }
  }

  return (
    <View style={{ flex:1, justifyContent:'center', padding:20 }}>
      <Text style={{ fontSize:32, color:'#e50914', fontWeight:'bold' }}>Cine+</Text>

      <TextInput placeholder="E-mail" style={{ backgroundColor:'#eee', marginTop:20, padding:10 }} />
      <TextInput placeholder="Senha" secureTextEntry style={{ backgroundColor:'#eee', marginTop:10, padding:10 }} />

      <TouchableOpacity onPress={handleLogin} style={{ backgroundColor:'#e50914', marginTop:20, padding:15 }}>
        <Text style={{ color:'#fff', textAlign:'center' }}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}
