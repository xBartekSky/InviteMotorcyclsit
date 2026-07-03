import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DashboardScreen from "../screens/home/DashboardScreen";
import MapScreen from "../screens/map/MapScreen";
import { WelcomeScreen } from "../screens/auth/WelcomeScreen";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ProfileScreen from "../screens/profile/ProfileScreen";
import AddMotorcycleScreen from "../screens/Forms/AddMotorcycleScreen";
import PersonalDataScreen from "../screens/profile/PersonalDataScreen";
import SettingsScreen from "../screens/profile/SettingsScreen";
import RouteScreen from "../screens/map/RouteScreen";
import TripsScreen from "../screens/Forms/TripsScreen";
import TripMapScreen from "../screens/map/TripMapScreen";
import { COLORS } from "../utils/Colors";
import UserProfileScreen from "../screens/profile/UserProfileScreen";
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AppTabs = () => {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopWidth: 0,

          paddingBottom: 10,
          paddingTop: 10,
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
        },
        tabBarActiveTintColor: "#FF5F36",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Dashboard") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Map") {
            iconName = focused ? "map" : "map-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="AddMotorcycle" component={AddMotorcycleScreen} />
      <Stack.Screen name="PersonalData" component={PersonalDataScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="RouteScreen" component={RouteScreen} />
      <Stack.Screen name="TripsScreen" component={TripsScreen} />
      <Stack.Screen name="UserProfileScreen" component={UserProfileScreen} />
      <Stack.Screen name="TripMapScreen" component={TripMapScreen} />
      {/* Po zalogowaniu  */}
      <Stack.Screen name="Home" component={AppTabs} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
