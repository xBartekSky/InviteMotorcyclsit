import React, { useEffect, useState, useRef } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import InvitationService from "../services/InvitationService";
import { COLORS } from "./Colors";

const { width } = Dimensions.get("window");

const InvitationListener = () => {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);
  const [currentInvite, setCurrentInvite] = useState(null);
  const [processing, setProcessing] = useState(false);

  const displayedInvitesRef = useRef(new Set());

  useEffect(() => {
    const checkForInvites = async () => {
      if (modalVisible) return;

      try {
        const invites = await InvitationService.checkPending();

        if (invites.length > 0) {
          const invite = invites[0];

          if (!displayedInvitesRef.current.has(invite.invitationId)) {
            setCurrentInvite(invite);
            setModalVisible(true);
            displayedInvitesRef.current.add(invite.invitationId);
          }
        }
      } catch (error) {}
    };

    const interval = setInterval(checkForInvites, 5000);
    return () => clearInterval(interval);
  }, [modalVisible]);

  const handleAccept = async () => {
    if (!currentInvite) return;
    setProcessing(true);

    try {
      await InvitationService.acceptInvitation(currentInvite.invitationId);
      setModalVisible(false);

      if (currentInvite.senderLat && currentInvite.senderLon) {
        navigation.navigate("RouteScreen", {
          targetLat: currentInvite.senderLat,
          targetLon: currentInvite.senderLon,
          targetNickname: currentInvite.senderNickname,
        });
      } else {
        Alert.alert("Info", "Accepted, but unknown location.");
      }
    } catch (error) {
      console.log("Error accepting:", error);
    } finally {
      setProcessing(false);
      setCurrentInvite(null);
    }
  };

  const handleDecline = async () => {
    if (!currentInvite) return;
    setProcessing(true);
    try {
      await InvitationService.declineInvitation(currentInvite.invitationId);
    } catch (error) {
      console.log("Error declining:", error);
    } finally {
      setModalVisible(false);
      setProcessing(false);
      setCurrentInvite(null);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {}}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name="motorcycle" size={32} color="#fff" />
          </View>

          <Text style={styles.title}>Ride Request!</Text>

          <Text style={styles.message}>
            <Text style={styles.nickname}>{currentInvite?.senderNickname}</Text>{" "}
            wants to ride with you.
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.declineButton]}
              onPress={handleDecline}
              disabled={processing}
            >
              <Text style={styles.declineText}>No thanks</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.acceptButton]}
              onPress={handleAccept}
              disabled={processing}
            >
              {processing ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <>
                  <Text style={styles.acceptText}>Let's Ride</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="white"
                    style={{ marginLeft: 5 }}
                  />
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: width * 0.85,
    backgroundColor: "#1E1E1E",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#333",
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.primary || "#FF5F36",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    marginTop: -50,
    borderWidth: 4,
    borderColor: "#1E1E1E",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: "#ccc",
    textAlign: "center",
    marginBottom: 25,
  },
  nickname: {
    fontWeight: "bold",
    color: COLORS.primary || "#FF5F36",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  declineButton: {
    backgroundColor: "#2C2C2C",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#444",
  },
  acceptButton: {
    backgroundColor: COLORS.primary || "#FF5F36",
    marginLeft: 10,
  },
  declineText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  acceptText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default InvitationListener;
