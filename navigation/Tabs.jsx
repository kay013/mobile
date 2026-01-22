import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Pages/Home';
import History from '../Pages/History';
import Profile from '../Pages/Profile';


const Tab = createBottomTabNavigator();


export default function Tabs() {
return (
<Tab.Navigator screenOptions={{ headerShown:false }}>
<Tab.Screen name="Home" component={Home} />
<Tab.Screen name="Histórico" component={History} />
<Tab.Screen name="Perfil" component={Profile} />
</Tab.Navigator>
);
}