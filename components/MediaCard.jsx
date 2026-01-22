import { Image, TouchableOpacity } from 'react-native';


export default function MediaCard({ item, navigation }) {
return (
<TouchableOpacity onPress={() => navigation.navigate('Details', { item })}>
<Image
source={{ uri: `http://SEU_IP:3000${item.thumb}` }}
style={{ width:120, height:180, margin:10, borderRadius:8 }}
/>
</TouchableOpacity>
);
}