import React from "react";
import { Text, StyleSheet } from "react-native";

export const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return <Text style={styles.error}>{message}</Text>;
};

const styles = StyleSheet.create({
  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 5,
  },
});
