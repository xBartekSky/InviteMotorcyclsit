import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { WelcomeScreen } from "./src/screens/auth/WelcomeScreen";
import { RegisterScreen } from "./src/screens/auth/RegisterScreen";
import { LoginScreen } from "./src/screens/auth/LoginScreen";
import DashboardScreen from "./src/screens/home/DashboardScreen";
import MapScreen from "./src/screens/map/MapScreen";
import { LocationProvider } from "./src/context/LocationContext";
import { UserProvider } from "./src/context/UserContext";
import AppNavigator from "./src/navigation/AppNavigator";
import InvitationListener from "./src/utils/InvitationListener";

const Nav = createNativeStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <LocationProvider>
        <NavigationContainer>
          <InvitationListener />
          <AppNavigator />
        </NavigationContainer>
      </LocationProvider>
    </UserProvider>
  );
}
