import { useNavigation } from "@react-navigation/native";
import React, { Component } from "react";
import { Text, StyleSheet, View, Image, Button, Pressable } from "react-native";
import { COLORS } from "../../utils/Colors";

export const WelcomeScreen = () => {
  const nav = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.topSection}></View>
      <View style={styles.middleSection}>
        <Image
          source={require("../../../assets/WelcomeIcon2.png")}
          style={styles.image}
        />
      </View>
      <View style={styles.bottomSection}>
        <Text style={styles.title}>Welcome To</Text>
        <Text style={styles.subtitle}>
          Create an account and join thousands of users{" "}
        </Text>

        <Pressable
          onPress={() => nav.navigate("Register")}
          style={({ pressed }) => [
            styles.button,
            pressed ? { backgroundColor: "#FF5F40" } : null,
          ]}
        >
          <Text style={styles.buttonTitle}>Get started</Text>
        </Pressable>
        <Text style={styles.desc}>
          Do you have an account? <Text style={styles.link}>Log In</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    width: "100%",
  },
  topSection: {
    flex: 0.5,
  },
  middleSection: {
    flex: 2,

    justifyContent: "center",
    alignItems: "center",
  },
  bottomSection: {
    flex: 2,
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FF5F36",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    width: "75%",
    color: "white",
  },
  button: {
    marginTop: 50,
    backgroundColor: "#FF5F36",
    width: "85%",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
  },
  buttonTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center",
    alignSelf: "center",
  },
  desc: {
    fontSize: 14,
    marginTop: 20,
    color: "white",
  },
  link: {
    fontWeight: "bold",
  },
});
