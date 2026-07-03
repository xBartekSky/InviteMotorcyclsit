import React, { useState } from "react";
import { Text, StyleSheet, View, Image, Pressable, Alert } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AuthService from "../../services/AuthService";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../utils/Colors";
import useFormErrors from "../../hooks/useFormErrors";
import { ErrorMessage } from "../../components/ErrorMessage";
import InputField from "../../components/InputField";

// Regex wyciągnięty na zewnątrz dla wydajności 
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const RegisterScreen = () => {
  const { errors, setFieldError, clearAllErrors } = useFormErrors();

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigation();

  const handleRegister = async () => {
    
    clearAllErrors();

 
    const cleanName = name.trim();
    const cleanSurname = surname.trim();
    const cleanNickname = nickname.trim();
    const cleanEmail = email.trim();
    

  
    const validationErrors = {};

  


    if (!cleanName) validationErrors.name = "Name is required";
    if (!cleanSurname) validationErrors.surname = "Surname is required";

   
    if (!cleanNickname) {
      validationErrors.nickname = "Nickname is required";
    } else if (cleanNickname.length < 3) {
      validationErrors.nickname = "Nickname must be at least 3 characters";
    }


    if (!cleanEmail) {
      validationErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(cleanEmail)) {
      validationErrors.email = "Invalid email format (e.g. user@domain.com)";
    }

   
    if (!password) {
      validationErrors.password = "Password is required";
    } else if (password.length < 8) {
      validationErrors.password = "Password must be at least 8 characters";
    }

    
    if (Object.keys(validationErrors).length > 0) {
      Object.entries(validationErrors).forEach(([key, value]) => {
        setFieldError(key, value);
      });
      return; 
    }

    setLoading(true);

    try {
     
      const [emailTaken, nicknameTaken] = await Promise.all([
        AuthService.checkEmailExists(cleanEmail),
        AuthService.checkNicknameExists(cleanNickname),
      ]);

      if (emailTaken) {
        setFieldError("email", "Email is already taken");
        setLoading(false);
        return;
      }

      if (nicknameTaken) {
        setFieldError("nickname", "Nickname is already taken");
        setLoading(false);
        return;
      }

    
      await AuthService.register(
        cleanName,
        cleanEmail,
        password,
        cleanNickname,
        cleanSurname
      );

      Alert.alert("Success", "Account created successfully");
      nav.navigate("Login");
    } catch (error) {
      Alert.alert("Error", error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ backgroundColor: COLORS.background }}
      contentContainerStyle={styles.container}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={30}
    >
      {/* IMAGE */}
      <View style={styles.middleSection}>
        <Image
          source={require("../../../assets/WelcomeIcon2.png")}
          style={styles.image}
        />
      </View>

      {/* FORM */}
      <View style={styles.bottomSection}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>
          Please sign up to continue using our app.
        </Text>

        <InputField
          label="Name"
          icon="person-outline"
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />
        <ErrorMessage message={errors.name} />

        <InputField
          label="Surname"
          icon="person-outline"
          placeholder="Your surname"
          value={surname}
          onChangeText={setSurname}
        />
        <ErrorMessage message={errors.surname} />

        <InputField
          label="Nickname"
          icon="happy-outline"
          placeholder="Your nickname"
          value={nickname}
          onChangeText={setNickname}
        />
        <ErrorMessage message={errors.nickname} />

        <InputField
          label="Email"
          icon="mail-outline"
          placeholder="Your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <ErrorMessage message={errors.email} />

        <InputField
          label="Password"
          icon="lock-closed-outline"
          placeholder="Create password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <ErrorMessage message={errors.password} />

        <Pressable
          onPress={handleRegister}
          disabled={loading}
          style={({ pressed }) => [
            styles.button,
            pressed && { backgroundColor: "#FF5F40" },
            loading && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.buttonTitle}>
            {loading ? "Checking..." : "Sign up"}
          </Text>
        </Pressable>

        <Text style={styles.desc} onPress={() => nav.navigate("Login")}>
          Do you have an account? <Text style={styles.link}>Log In</Text>
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    paddingBottom: 40,
  },
  middleSection: {
    height: 160,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomSection: {
    width: "100%",
    paddingHorizontal: 20,
  },
  image: {
    width: 220,
    height: "100%",
    resizeMode: "contain",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FF5F36",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "white",
    marginBottom: 20,
  },
  button: {
    marginTop: 25,
    backgroundColor: "#FF5F36",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
  },
  buttonTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center",
  },
  desc: {
    marginTop: 20,
    fontSize: 14,
    color: "white",
    textAlign: "center",
  },
  link: {
    fontWeight: "bold",
    color: "#FF5F36",
  },
});
