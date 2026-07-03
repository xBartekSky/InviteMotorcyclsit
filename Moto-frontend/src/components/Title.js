import React from "react";
import { Text } from "react-native";

const Title = ({ text }) => {
  return (
    <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
      {text}
    </Text>
  );
};

export default Title;
