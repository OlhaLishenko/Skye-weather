import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomePage from "../../screens/HomePage";
import InitScreen from "../../screens/InitScreen";
import FavoriteCities from "../../screens/weather/FavoriteCities/FavoriteCitiesContainer";
import ForecastContainer from "../../screens/weather/Forecast/ForecastContainer";
import MapLocation from "../../screens/weather/MapLocation/MapLocationPage";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name='Init' component={InitScreen} />
      <Stack.Screen name='Home' component={HomePage} />
      <Stack.Screen name='Forecast' component={ForecastContainer} />
      <Stack.Screen name='MapLocation' component={MapLocation} />
      <Stack.Screen name='FavoriteCities' component={FavoriteCities} />
    </Stack.Navigator>
  );
}
