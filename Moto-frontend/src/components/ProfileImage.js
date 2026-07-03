import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { COLORS } from "../utils/Colors";
import { useUser } from "../context/UserContext";
import { Ionicons } from "@expo/vector-icons";
const ProfileImage = ({ borderCol, size }) => {
  const { user } = useUser();

  const avatarSource = user?.avatarBase64
    ? { uri: `data:image/jpeg;base64,${user.avatarBase64}` }
    : null;

  return (
    <View
      style={[
        styles.profileImage,
        {
          borderColor: borderCol ? borderCol : COLORS.primary,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      {avatarSource ? (
        <Image
          source={avatarSource}
          style={{ width: size - 3, height: size - 3, borderRadius: size / 2 }}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  profileImage: {
    borderWidth: 3,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",

    // backgroundColor: "red",
  },
});

export default ProfileImage;
