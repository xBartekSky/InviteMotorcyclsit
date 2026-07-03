import React from "react";
import { StyleSheet, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
const CustomMarker = ({ markerColor }) => {
  return (
    <View style={[styles.customMarker, { backgroundColor: markerColor }]}>
      <FontAwesome5 name="motorcycle" size={20} color="white" />
    </View>
  );
};

const styles = StyleSheet.create({
  customMarker: {
    width: 30,
    height: 30,

    borderRadius: 25,
    backgroundColor: "#FF5F36",
    justifyContent: "center",
    alignItems: "center",
  },
});
export default CustomMarker;
