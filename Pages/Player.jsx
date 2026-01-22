import { View } from 'react-native';
import { Video } from 'expo-av';


export default function Player({ route }) {
const { item } = route.params;


return (
<View style={{ flex:1, backgroundColor:'#000' }}>
<Video
source={{ uri:`http://SEU_IP:3000${item.video}` }}
useNativeControls
resizeMode="contain"
style={{ flex:1 }}
/>
</View>
);
}