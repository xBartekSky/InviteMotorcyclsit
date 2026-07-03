import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProfileImage from "./ProfileImage";
import Title from "./Title";
import { COLORS } from "../utils/Colors";
import { useUser } from "../context/UserContext";
import * as ImagePicker from "expo-image-picker";

const Profile = ({ nickname, totalRides, joinYear }) => {
  const { user, uploadAvatar } = useUser();

  const handleUploadAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.granted === false) {
      Alert.alert("Permission denied, You must allow access to photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      uploadImage(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri) => {
    try {
      await uploadAvatar(uri);
      Alert.alert("Upload successfull");
    } catch (error) {
      console.log("Szczegóły błędu:", error);
      if (error.response) {
        console.log("Odpowiedź serwera:", error.response.data);
        console.log("Status:", error.response.status);
        Alert.alert("Błąd serwera", JSON.stringify(error.response.data));
      } else {
        Alert.alert("Błąd", error.message);
      }
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.profileImageWrapper}>
        <ProfileImage borderCol="white" size={80} />

        <View style={styles.cameraIcon}>
          <TouchableOpacity
            style={styles.cameraIcon}
            onPress={handleUploadAvatar}
          ></TouchableOpacity>
          <Ionicons name="camera" size={14} color={COLORS.primary} />
        </View>
      </View>

      <View style={styles.profileDetails}>
        <Title text={nickname} color="white" size={22} />

        <Text style={styles.subtitle}>Ride since {joinYear}</Text>

        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}> 4.9 ({totalRides} rides)</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    height: 120,
    padding: 20,
  },
  profileImageWrapper: {
    marginRight: 20,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "white",
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  profileDetails: {
    flex: 1, 
    justifyContent: "center",
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 5,
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 5,
  },
});

export default Profile;
