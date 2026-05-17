import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeScreen from '../screens/HomeScreen';
import LocationScreen from '../screens/LocationScreen';
import PlacesStackNavigator from './PlacesStackNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../constants/theme';

const Tab = createBottomTabNavigator();

function tabIcon(routeName, focused, color, size) {
  const icons = {
    Home: focused ? 'home' : 'home-outline',
    PlacesTab: focused ? 'map' : 'map-outline',
    Location: focused ? 'navigate' : 'navigate-outline',
    Profile: focused ? 'person' : 'person-outline',
  };

  return <Ionicons name={icons[routeName]} size={size} color={color} />;
}

export default function RootNavigator() {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 12);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => tabIcon(route.name, focused, color, size),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 58 + bottomInset,
          paddingBottom: bottomInset,
          paddingTop: 8,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontWeight: '800' },
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '900' },
        headerShadowVisible: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Tab.Screen
        name="PlacesTab"
        component={PlacesStackNavigator}
        options={{ title: 'Destinos', headerShown: false }}
      />
      <Tab.Screen name="Location" component={LocationScreen} options={{ title: 'GPS' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}
