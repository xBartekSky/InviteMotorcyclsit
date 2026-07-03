import { Platform } from "react-native";
import axiosClient from "./AxiosClient";

const getUserProfile = async () => {
  try {
    const response = await axiosClient.get("/users/me");

    return response.data;
  } catch (error) {
    throw error;
  }
};
const updateRidingStatus = async (status) => {
  try {
    await axiosClient.patch(`/users/status?status=${status}`);
    return true;
  } catch (error) {
    console.log("Błąd zmiany statusu", error);
    return false;
  }
};

const uploadAvatar = async (imageUri) => {
  try {
    let uri = imageUri;
    if (Platform.OS === "android" && !uri.startsWith("file://")) {
      uri = "file://" + uri;
    }
    const formData = new FormData();

    formData.append("image", {
      uri: imageUri,
      name: "avatar.jpg",
      type: "image/jpeg",
    });

    const response = await axiosClient.post("/users/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      transformRequest: (data, headers) => {
        return formData; 
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

export default { getUserProfile, uploadAvatar, updateRidingStatus };
