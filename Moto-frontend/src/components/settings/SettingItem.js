// src/components/settings/SettingItem.js
import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../utils/Colors";

const SettingItem = ({ icon, title, value, onValueChange }) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.itemLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.itemText}>{title}</Text>
      </View>
      <Switch
        trackColor={{ false: "#767577", true: COLORS.primary }}
        thumbColor={value ? "#fff" : "#f4f3f4"}
        onValueChange={onValueChange}
        value={value}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  itemLeft: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 8,
    backgroundColor: "rgba(255, 95, 54, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  itemText: { color: "white", fontSize: 16 },
});

export default SettingItem;
