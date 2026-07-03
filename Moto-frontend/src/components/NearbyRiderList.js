import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

import MapService from "../services/MapService";
import InvitationService from "../services/InvitationService";
import { COLORS } from "../utils/Colors";

const NearbyRidersList = ({ userLocation }) => {
  const [riders, setRiders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRiders = async () => {
      if (!userLocation) return;

      try {
        const data = await MapService.getNearbyRiders(100);
        setRiders(data.slice(0, 4));
      } catch (error) {
        console.error("Failed to load riders for dashboard", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRiders();
  }, [userLocation]);

  const handleInvite = async (riderId, nickname) => {
    console.log(`Próbuję zaprosić ID: ${riderId}`);

    try {
      await InvitationService.sendInvitation(riderId);
      Alert.alert("Invitation Sent! 📨", `You invited ${nickname} to ride.`);
    } catch (error) {
      console.error("SZCZEGÓŁY BŁĘDU:", error);
      if (error.response) {
        console.log("Status HTTP:", error.response.status);
        console.log("Treść błędu z Backend:", error.response.data);
      }

      if (error.response && error.response.status === 400) {
        Alert.alert(
          "Hold on",
          `You have already invited ${nickname}. Wait for their response.`
        );
      } else {
        Alert.alert("Error", "Could not send invitation. Try again later.");
      }
    }
  };

  if (loading) {
    return <Text style={styles.loadingText}>Looking for riders...</Text>;
  }

  if (riders.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="planet-outline" size={40} color="gray" />
        <Text style={styles.emptyText}>No active riders nearby.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Active Now ({riders.length})</Text>

      {riders.map((rider) => (
        <View key={rider.userId} style={styles.itemContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {rider.nickname ? rider.nickname[0].toUpperCase() : "U"}
            </Text>

            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    rider.status === "LOOKING_FOR_COMPANY"
                      ? "#4CAF50"
                      : "#4285F4",
                },
              ]}
            />
          </View>

          {/* INFO */}
          <View style={styles.info}>
            <Text style={styles.nickname}>{rider.nickname}</Text>
            <Text style={styles.statusText}>
              {rider.status === "LOOKING_FOR_COMPANY"
                ? "Looking for group"
                : "Riding Solo"}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleInvite(rider.userId, rider.nickname)} // <--- Akcja
          >
            <Ionicons
              name="paper-plane-outline"
              size={24}
              color={COLORS.primary || "#FF5F36"}
            />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    width: "100%",
  },
  header: {
    color: "gray",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    textTransform: "uppercase",
  },
  loadingText: {
    color: "gray",
    textAlign: "center",
    marginTop: 20,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 20,
    opacity: 0.5,
  },
  emptyText: {
    color: "gray",
    marginTop: 5,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "#444",
  },
  avatarText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  nickname: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  statusText: {
    color: "gray",
    fontSize: 12,
    marginTop: 2,
  },
  actionButton: {
    padding: 10,
    // Opcjonalnie: lekkie tło dla przycisku
    // backgroundColor: 'rgba(255, 95, 54, 0.1)',
    // borderRadius: 8,
  },
});

export default NearbyRidersList;
