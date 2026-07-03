import React from "react";
import { Text, View } from "react-native";

import { COLORS } from "../utils/Colors";

const CountInformation = ({ count, name }) => {
  return (
    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
        {count}
      </Text>
      <Text style={{ fontSize: 16, color: COLORS.textDark }}>{name}</Text>
    </View>
  );
};

export default CountInformation;
