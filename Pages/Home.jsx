import { ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import MediaRow from '../components/MediaRow';


export default function Home({ navigation }) {
const [media, setMedia] = useState(null);


useEffect(() => {
api.get('/media').then(res => setMedia(res.data));
}, []);


if (!media) return null;


return (
<ScrollView style={{ backgroundColor:'#000' }}>
<MediaRow title="Filmes" data={media.filmes} navigation={navigation} />
<MediaRow title="Séries" data={media.series} navigation={navigation} />
<MediaRow title="Animes" data={media.animes} navigation={navigation} />
</ScrollView>
);
}