import { View, Text, ScrollView } from 'react-native';
import MediaCard from './MediaCard';


export default function MediaRow({ title, data, navigation }) {
return (
<View style={{ marginVertical:10 }}>
<Text style={{ color:'#fff', fontSize:18, marginLeft:10 }}>{title}</Text>
<ScrollView horizontal>
{data.map(item => (
<MediaCard key={item.id} item={item} navigation={navigation} />
))}
</ScrollView>
</View>
);
}