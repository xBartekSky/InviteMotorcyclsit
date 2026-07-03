import { createContext, useContext, useEffect, useState } from "react";
import AuthService from "../services/AuthService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UserService from "../services/UserService";
import MotorcycleService from "../services/MotorcycleService";
import axiosClient from "../services/AxiosClient";
import { useNavigation } from "@react-navigation/native";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [motorcycles, setMotorcycles] = useState([]);

  const login = async (email, password) => {
    setLoading(true);

    try {
      const data = await AuthService.login(email, password);
      const token = data.token;

      if (token) {
        await AsyncStorage.setItem("token", token);

        const userProfile = await UserService.getUserProfile();

        setUser(userProfile);

        return true;
      }
    } catch (error) {
      console.log("Login error: " + error);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  const refreshUserData = async () => {
    try {
      const response = await axiosClient.get("/users/me");

      setUser(response.data);

      if (response.data.motorcycles) {
        setMotorcycles(response.data.motorcycles);
      }
    } catch (error) {
      console.error("User data refresh error:", error);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");

    setUser(null);
  };

  const uploadAvatar = async (imageUri) => {
    try {
      await UserService.uploadAvatar(imageUri);

      const updatedProfile = await UserService.getUserProfile();

      setUser(updatedProfile);
      return true;
    } catch (error) {
      console.log("Upload error " + error);
      throw error;
    }
  };

  const refreshMotorcycleList = async () => {
    if (!user?.email) return;
    try {
      const data = await MotorcycleService.getUserMotorcycles();
      setMotorcycles(data);
    } catch (error) {
      console.log("Motorcycle refresh - Error" + error);
    }
  };

  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        try {
          const userProfile = await UserService.getUserProfile();
          setUser(userProfile);
        } catch (error) {
          console.log("Token wygasł");
          logout();
          throw error;
        }
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    if (user) {
      refreshMotorcycleList();
    } else {
      setMotorcycles([]);
    }
  }, [user]);

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        uploadAvatar,
        motorcycles,
        refreshMotorcycleList,
        refreshUserData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
