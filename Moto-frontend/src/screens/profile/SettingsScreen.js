import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../../utils/Colors";
import { useUser } from "../../context/UserContext";
import UserService from "../../services/UserService";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import StatusButton from "../../components/settings/StatusButton";
import SettingItem from "../../components/settings/SettingItem";
import LinkItem from "../../components/settings/LinkItem";

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { user, setUser } = useUser();

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const [ridingStatus, setRidingStatus] = useState(
    user?.ridingStatus || "OFFLINE"
  );

  const [locationShare, setLocationShare] = useState(
    user?.ridingStatus !== "OFFLINE"
  );

  useEffect(() => {
    const fetchFreshUserData = async () => {
      try {
        const freshUser = await UserService.getUserProfile();
        if (freshUser && freshUser.ridingStatus) {
          setRidingStatus(freshUser.ridingStatus);
          setLocationShare(freshUser.ridingStatus !== "OFFLINE");
          if (setUser) setUser(freshUser);
        }
      } catch (error) {
        console.log("Error fetching profile:", error);
      }
    };
    fetchFreshUserData();
  }, []);

  const changeStatusLogic = async (newStatus) => {
    setRidingStatus(newStatus);
    setLocationShare(newStatus !== "OFFLINE");

    if (user && setUser) {
      setUser({ ...user, ridingStatus: newStatus });
    }

    try {
      await UserService.updateRidingStatus(newStatus);
    } catch (error) {
      console.log("Error updating status:", error);
    }
  };

  const handleLocationSwitchToggle = (value) => {
    if (value === false) {
      changeStatusLogic("OFFLINE");
    } else {
      changeStatusLogic("RIDING_SOLO");
    }
  };

  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={20}
      contentContainerStyle={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Riding Status</Text>
        <View style={styles.statusContainer}>
          <StatusButton
            statusKey="OFFLINE"
            currentStatus={ridingStatus}
            label="Offline"
            icon="eye-off-outline"
            onPress={() => changeStatusLogic("OFFLINE")}
          />
          <StatusButton
            statusKey="RIDING_SOLO"
            currentStatus={ridingStatus}
            label="Solo"
            icon="motorcycle"
            iconLib="FontAwesome5"
            onPress={() => changeStatusLogic("RIDING_SOLO")}
          />
          <StatusButton
            statusKey="LOOKING_FOR_COMPANY"
            currentStatus={ridingStatus}
            label="Group"
            icon="people-outline"
            onPress={() => changeStatusLogic("LOOKING_FOR_COMPANY")}
          />
        </View>

        <Text style={styles.sectionTitle}>General</Text>
        <SettingItem
          icon="notifications-outline"
          title="Push Notifications"
          value={notifications}
          onValueChange={setNotifications}
        />

        <SettingItem
          icon="location-outline"
          title="Share Location"
          value={locationShare}
          onValueChange={handleLocationSwitchToggle}
        />

        <Text style={styles.sectionTitle}>Appearance</Text>
        <SettingItem
          icon="moon-outline"
          title="Dark Mode"
          value={darkMode}
          onValueChange={setDarkMode}
        />

        <Text style={styles.sectionTitle}>About</Text>
        <LinkItem title="Privacy Policy" onPress={() => {}} />
        <LinkItem title="Terms of Service" onPress={() => {}} />
        <Text style={styles.versionText}>App Version 1.0.0</Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 40,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "white" },
  content: { padding: 20 },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  statusContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    padding: 5,
    borderRadius: 12,
    marginBottom: 10,
    justifyContent: "space-between",
  },
  versionText: {
    color: "gray",
    textAlign: "center",
    marginTop: 40,
    fontSize: 12,
  },
});

export default SettingsScreen;
