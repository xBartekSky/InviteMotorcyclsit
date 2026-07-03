import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const LinkItem = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.linkItem} onPress={onPress}>
      <Text style={styles.linkText}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color="gray" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  linkItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  linkText: { color: "white", fontSize: 16 },
});

export default LinkItem;
