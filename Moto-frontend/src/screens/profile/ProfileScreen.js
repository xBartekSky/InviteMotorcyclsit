import React from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  StatusBar,
  Platform,
  Text,
} from "react-native";
import { COLORS } from "../../utils/Colors";
import Profile from "../../components/Profile";
import { useUser } from "../../context/UserContext";
import CountInformation from "../../components/CountInformation";
import MotorcycleBox from "../../components/MotorcycleBox";
import MenuListItem from "../../components/MenuListItem";
import Title from "../../components/Title";
import Button from "../../components/Button";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const { user, motorcycles, logout } = useUser();
  const nav = useNavigation();
  if (!user) {
    return null;
  }
  return (
    <ScrollView style={styles.container}>
      <Profile nickname={user.nickname} totalRides={user?.totalTrips}></Profile>
      <View style={styles.infoBox}>
        <CountInformation
          count={user?.totalTrips}
          name="Total Rides"
        ></CountInformation>
        <CountInformation
          count={user?.totalKilometers}
          name="Total Kilometers"
        ></CountInformation>
        <CountInformation
          count={user?.totalTrips}
          name="Friends"
        ></CountInformation>
      </View>
      <View style={styles.motorcycleContainer}>
        <View style={styles.motorcycleHeader}>
          <Title text="My Motorcycles"></Title>
          <Button
            text="+ Add Bike"
            onPress={() => nav.navigate("AddMotorcycle")}
          ></Button>
        </View>
        {motorcycles.length > 0 ? (
          motorcycles.map((moto) => (
            <MotorcycleBox key={moto.id} motoData={moto} />
          ))
        ) : (
          <Text>No motorcycles yet.</Text>
        )}
      </View>
      <View style={styles.optionsContainer}>
        <MenuListItem
          iconName="person"
          iconColor="#4285F4"
          iconBgColor="#E8F0FE"
          title="Personal Information"
          subtitle="Update your details"
          onPress={() => nav.navigate("PersonalData")}
        />
        <MenuListItem
          iconName="settings"
          iconColor="#5F6368"
          iconBgColor="#F1F3F4"
          title="Settings"
          subtitle="Preferences and notifications"
          onPress={() => nav.navigate("Settings")}
        />
        <MenuListItem
          iconName="log-out"
          iconColor="#EA4335"
          iconBgColor="#FCE8E6"
          title="Log Out"
          subtitle="Log out of your account"
          onPress={() => {
            logout();
            nav.navigate("Welcome");
          }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    width: "100%",

    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  infoBox: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    padding: 15,
  },
  motorcycleContainer: {
    marginTop: 50,
    padding: 15,
  },
  optionsContainer: {
    width: "100%",
    height: "100%",
    padding: 15,
  },
  motorcycleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default ProfileScreen;
