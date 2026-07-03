import React from "react";
import { StyleSheet, View, StatusBar, Platform, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import ProfileImage from "./ProfileImage";

import { COLORS } from "../utils/Colors";
const Header = ({ nickname }) => {
  return (
    <View style={styles.header}>
      <View style={styles.profile}>
        <ProfileImage size={50}></ProfileImage>
        <View style={styles.profileInformation}>
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Hey, {nickname}
          </Text>
          <Text style={{ color: "lightgray" }}>Ready to ride?</Text>
        </View>
      </View>
      <View style={styles.notification}>
        <Ionicons name="notifications-outline" size={36} color="white" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 120,
    backgroundColor: COLORS.card,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    display: "flex",
    flexDirection: "row",
    shadowColor: "#131522",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,

    elevation: 10,
  },
  profile: {
    width: "80%",
    flexDirection: "row",
    paddingLeft: 20,
  },
  profileInformation: {
    width: "40%",

    paddingLeft: 10,
    justifyContent: "center",
  },
  notification: {
    paddingRight: 20,
    width: "20%",
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
});
export default Header;
