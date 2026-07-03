import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { FontAwesome5 } from "@expo/vector-icons";
import { COLORS } from "../utils/Colors";
const InfromationBox = ({ iconName, text, count }) => {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <FontAwesome5 name={iconName} size={26} color="#FF5F36" />
      </View>
      <View style={styles.count}>
        <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
          {count}
        </Text>
      </View>
      <View style={styles.title}>
        <Text style={{ color: "gray", fontSize: 16 }}>{text}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    padding: 5,
    justifyContent: "center",
    backgroundColor: COLORS.card,
    borderRadius: 15,
    shadowColor: "orange",
    shadowColor: "#131522",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,

    elevation: 10,
  },

  title: {
    alignItems: "center",
  },
  icon: {
    alignItems: "center",
  },
  count: {
    alignItems: "center",
  },
});

export default InfromationBox;
