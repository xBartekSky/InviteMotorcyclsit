import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  Image,
  Platform,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

import InvitationService from "../../services/InvitationService";
import axiosClient from "../../services/AxiosClient";
import { COLORS } from "../../utils/Colors";
import MotorcycleBox from "../../components/MotorcycleBox";

const UserProfileScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userId } = route.params;

  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sendingInvite, setSendingInvite] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      console.log("PROFIL: Próbuję pobrać usera o ID:", userId);

      if (!userId) {
        console.error("BŁĄD: userId jest undefined lub null!");
        Alert.alert("Błąd", "Błędne ID użytkownika.");
        navigation.goBack();
        return;
      }
      try {
        const response = await axiosClient.get(`/users/${userId}`);
        setUserProfile(response.data);
      } catch (error) {
        Alert.alert("Error", "Could not load user profile.");
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [userId]);

  const handleSendInvite = async () => {
    const targetId = userProfile?.id || userProfile?.email;
    if (!targetId) return;

    setSendingInvite(true);
    try {
      await InvitationService.sendInvitation(targetId);
      Alert.alert(
        "Success",
        `Invitation sent to ${userProfile.nickname || userProfile.name}!`
      );
    } catch (error) {
      if (error.response && error.response.status === 400) {
        Alert.alert("Info", `You have already invited this user.`);
      } else {
        Alert.alert("Error", "Could not send invitation.");
      }
    } finally {
      setSendingInvite(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#FF5F36" />
      </View>
    );
  }

  if (!userProfile) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rider Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            {/* ZMIANA: Logika wyświetlania zdjęcia lub ikony */}
            {userProfile.avatar ? (
              <Image
                source={{
                  uri: `data:image/jpeg;base64,${userProfile.avatar}`,
                }}
                style={styles.avatarImage}
              />
            ) : (
              <FontAwesome5 name="user-astronaut" size={50} color="#FF5F36" />
            )}
          </View>

          <Text style={styles.nickname}>
            {userProfile.nickname || "Unknown Rider"}
          </Text>
          <Text style={styles.fullname}>
            {userProfile.name} {userProfile.surname}
          </Text>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  userProfile.ridingStatus === "ONLINE"
                    ? "rgba(76, 175, 80, 0.2)"
                    : "rgba(100,100,100,0.2)",
              },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    userProfile.ridingStatus === "ONLINE" ? "#4CAF50" : "gray",
                },
              ]}
            />
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    userProfile.ridingStatus === "ONLINE" ? "#4CAF50" : "gray",
                },
              ]}
            >
              {userProfile.ridingStatus || "OFFLINE"}
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{userProfile.totalTrips || 0}</Text>
            <Text style={styles.statLabel}>Total Trips</Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {userProfile.totalKilometers?.toFixed(1) || 0}
            </Text>
            <Text style={styles.statLabel}>Kilometers</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Garage</Text>

          {userProfile.motorcycles && userProfile.motorcycles.length > 0 ? (
            userProfile.motorcycles.map((moto) => (
              <MotorcycleBox key={moto.id} motoData={moto} />
            ))
          ) : (
            <Text style={styles.emptyText}>No motorcycles added.</Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.inviteButton, sendingInvite && { opacity: 0.7 }]}
          onPress={handleSendInvite}
          disabled={sendingInvite}
        >
          {sendingInvite ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons
                name="paper-plane"
                size={20}
                color="white"
                style={{ marginRight: 10 }}
              />
              <Text style={styles.inviteText}>INVITE TO RIDE</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContent: { justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: COLORS.card,
  },
  headerTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  scrollContent: { paddingBottom: 120 },
  profileHeader: { alignItems: "center", marginTop: 20 },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FF5F36",
    marginBottom: 15,
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },
  nickname: { color: "white", fontSize: 24, fontWeight: "bold" },
  fullname: { color: "gray", fontSize: 16, marginTop: 5 },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 15,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  statusText: { fontSize: 12, fontWeight: "bold" },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#1E1E1E",
    margin: 20,
    borderRadius: 15,
    padding: 20,
    justifyContent: "space-around",
    alignItems: "center",
  },
  statBox: { alignItems: "center" },
  statValue: { color: "#FF5F36", fontSize: 20, fontWeight: "bold" },
  statLabel: { color: "gray", fontSize: 12, marginTop: 5 },
  verticalLine: { width: 1, height: 30, backgroundColor: "#333" },
  section: { paddingHorizontal: 20 },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  emptyText: {
    color: "gray",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 10,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#121212",
    borderTopWidth: 1,
    borderTopColor: "#333",
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
  },
  inviteButton: {
    backgroundColor: "#FF5F36",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    borderRadius: 15,
    elevation: 5,
  },
  inviteText: { color: "white", fontWeight: "bold", fontSize: 16 },
});

export default UserProfileScreen;
