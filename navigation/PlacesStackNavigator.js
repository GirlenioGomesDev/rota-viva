import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddDestinationScreen from '../screens/AddDestinationScreen';
import DetailScreen from '../screens/DetailScreen';
import ListScreen from '../screens/ListScreen';
import { colors } from '../constants/theme';

const Stack = createNativeStackNavigator();

export default function PlacesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '900' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: 'Destinos' }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params?.destination?.name || 'Detalhes' })}
      />
      <Stack.Screen
        name="AddDestination"
        component={AddDestinationScreen}
        options={{ title: 'Nova rota' }}
      />
    </Stack.Navigator>
  );
}
