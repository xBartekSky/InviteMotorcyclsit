import React, { useState } from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "../../context/UserContext";
import useFormErrors from "../../hooks/useFormErrors";
import { ErrorMessage } from "../../components/ErrorMessage";
import { COLORS } from "../../utils/Colors";
import InputField from "../../components/InputField";

export const LoginScreen = () => {
  const nav = useNavigation();
  const { login, loading } = useUser();
  const { errors, setFieldError, clearAllErrors } = useFormErrors();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    clearAllErrors();
    if (!email) setFieldError("email", "Email is required");
    if (!password) setFieldError("password", "Password is required");
    if (Object.keys(errors).length > 0) return;

    try {
      await login(email, password);
      nav.navigate("Home");
    } catch {
      setFieldError("email", "Incorrect email or password");
    }
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={20}
    >
      <View style={styles.middleSection}>
        <Image
          source={require("../../../assets/WelcomeIcon2.png")}
          style={styles.image}
        />
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.title}>Log In</Text>
        <Text style={styles.subtitle}>Log in to get acces to app.</Text>
        <InputField
          label="Email"
          value={email}
          placeholder="Email"
          icon="person-outline"
          onChangeText={setEmail}
        />
        <ErrorMessage message={errors.email} />

        <InputField
          label="Password"
          value={password}
          placeholder="Password"
          icon="lock-closed-outline"
          onChangeText={setPassword}
          secureTextEntry
        />
        <ErrorMessage message={errors.password} />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonTitle}>
            {loading ? "Logging in..." : "Log In"}
          </Text>
        </Pressable>

        <Text style={styles.desc}>
          Don’t have an account?{" "}
          <Text style={styles.link} onPress={() => nav.navigate("Register")}>
            Sign up
          </Text>
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    paddingBottom: 40,
  },
  middleSection: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: 220, height: "100%", resizeMode: "contain" },
  bottomSection: { width: "100%", padding: 20 },
  title: {
    textAlign: "center",
    fontSize: 30,
    color: "#FF5F36",
    fontWeight: "bold",
  },
  subtitle: {
    color: COLORS.textDark,
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FF5F36",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    marginTop: 20,
  },
  buttonTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  desc: { color: "white", marginTop: 20, textAlign: "center" },
  link: { color: "#FF5F36", fontWeight: "bold" },
});
