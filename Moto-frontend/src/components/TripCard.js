import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../context/UserContext";

const TripCard = ({ trip, onJoin, onShowMap }) => {
  const { user } = useUser();

  const isJoined = trip.participants?.some((p) => {
    const participantId = p.id || p.userId;
    const myId = user?.id || user?.userId;
    return participantId == myId;
  });

  console.log(
    "DEBUG: Moje ID:",
    user?.id,
    " | Uczestnicy:",
    trip.participants.map((p) => p.id)
  );
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.tripName}>{trip.name}</Text>
          <Text style={styles.date}>
            {new Date(trip.tripDate).toLocaleDateString()} •{" "}
            {new Date(trip.tripDate).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>UPCOMING</Text>
        </View>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.routeRow}>
          <Ionicons name="navigate-circle" size={20} color="#4CAF50" />
          <Text style={styles.routeText}>{trip.startPoint}</Text>
        </View>

        <View style={styles.verticalLine} />

        <View style={styles.routeRow}>
          <Ionicons name="location" size={20} color="#FF5F36" />
          <Text style={styles.routeText}>{trip.endPoint || "Cel podróży"}</Text>
        </View>
      </View>

      {trip.description ? (
        <Text style={styles.description}>"{trip.description}"</Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.participants}>
          <Ionicons name="people" size={16} />{" "}
          {trip.participants ? trip.participants.length : 1} Riders
        </Text>

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={[
              styles.joinButton,
              { backgroundColor: "#333", marginRight: 10 },
            ]}
            onPress={onShowMap}
          >
            <Ionicons name="map" size={16} color="white" />
          </TouchableOpacity>

          {isJoined ? (
            <View style={[styles.joinButton, styles.joinedButton]}>
              <Ionicons
                name="checkmark"
                size={16}
                color="white"
                style={{ marginRight: 5 }}
              />
              <Text style={styles.joinText}>Joined</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.joinButton} onPress={onJoin}>
              <Text style={styles.joinText}>Join</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E1E1E",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  tripName: { color: "white", fontSize: 18, fontWeight: "bold" },
  date: { color: "#AAA", fontSize: 12, marginTop: 2 },
  badge: {
    backgroundColor: "#333",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    justifyContent: "center",
  },
  badgeText: { color: "#4CAF50", fontSize: 10, fontWeight: "bold" },
  routeContainer: { marginBottom: 15 },
  routeRow: { flexDirection: "row", alignItems: "center" },
  routeText: { color: "#DDD", marginLeft: 10, fontSize: 15 },
  verticalLine: {
    marginLeft: 9,
    height: 15,
    borderLeftWidth: 1,
    borderLeftColor: "gray",
  },
  description: {
    color: "#888",
    fontSize: 14,
    marginBottom: 15,
    fontStyle: "italic",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#333",
    paddingTop: 10,
  },
  participants: { color: "white", fontWeight: "bold" },
  joinButton: {
    backgroundColor: "#FF5F36",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  joinedButton: {
    backgroundColor: "#4CAF50",
    opacity: 0.8,
  },
  joinText: { color: "white", fontWeight: "bold", fontSize: 12 },
});

export default TripCard;
