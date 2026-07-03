// src/components/settings/StatusButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { COLORS } from "../../utils/Colors";

const StatusButton = ({
  statusKey,
  currentStatus,
  label,
  icon,
  iconLib = "Ionicons",
  onPress,
}) => {
  const isActive = currentStatus === statusKey;

  return (
    <TouchableOpacity
      style={[styles.statusBtn, isActive && styles.statusBtnActive]}
      onPress={onPress}
    >
      {iconLib === "Ionicons" ? (
        <Ionicons name={icon} size={18} color={isActive ? "white" : "gray"} />
      ) : (
        <FontAwesome5
          name={icon}
          size={16}
          color={isActive ? "white" : "gray"}
        />
      )}
      <Text
        style={[styles.statusBtnText, isActive && styles.statusBtnTextActive]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  statusBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  statusBtnActive: {
    backgroundColor: COLORS.primary,
  },
  statusBtnText: {
    color: "gray",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 6,
  },
  statusBtnTextActive: {
    color: "white",
  },
});

export default StatusButton;
