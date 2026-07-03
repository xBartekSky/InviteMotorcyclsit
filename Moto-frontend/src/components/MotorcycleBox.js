import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { COLORS } from "../utils/Colors";
import { useNavigation } from "@react-navigation/native";
import MotorcycleService from "../services/MotorcycleService";
import { useUser } from "../context/UserContext";

const MotorcycleBox = ({ motoData }) => {
  const nav = useNavigation();
  const { refreshMotorcycleList } = useUser();

  const {
    id,
    brand,
    model,
    productionYear,
    plateNumber,
    capacity,
    isActive,
    active,
  } = motoData;

  const isReallyActive = isActive !== undefined ? isActive : active;

  const handleChangeActive = async () => {
    try {
      await MotorcycleService.setActiveMotorcycle(id);
      await refreshMotorcycleList();
    } catch (error) {
      console.log("Active change error");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.motorcycleContainer}>
        <View style={styles.iconBox}>
          <FontAwesome5 name="motorcycle" size={24} color={COLORS.primary} />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.motoName}>
              {brand} {model}
            </Text>
            <TouchableOpacity>
              <Ionicons name="pencil" size={18} color="lightgray" />
            </TouchableOpacity>
          </View>

          <Text style={styles.detailsText}>
            {productionYear} • {capacity} cm3
          </Text>
          <Text style={styles.detailsText}>License: {plateNumber}</Text>

          <View style={styles.actionRow}>
            {isReallyActive ? (
              <View style={styles.activeBadge}>
                <Ionicons name="checkmark-circle" size={16} color="green" />
                <Text style={styles.activeText}>Active</Text>
              </View>
            ) : (
              <TouchableOpacity
                onPress={handleChangeActive}
                style={styles.inactiveBadge}
              >
                <Ionicons name="radio-button-off" size={16} color="#EA4335" />
                <Text style={styles.inactiveText}>Set as Primary</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  motorcycleContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    width: "100%",
  },
  iconBox: {
    width: 55,
    height: 55,
    backgroundColor: "lightgray",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  detailsContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  motoName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  detailsText: {
    fontSize: 13,
    color: "lightgray",
    marginBottom: 2,
  },
  actionRow: {
    marginTop: 10,
    alignSelf: "flex-start",
  },

  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 255, 0, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "green",
  },
  activeText: {
    color: "green",
    fontWeight: "bold",
    fontSize: 12,
    marginLeft: 5,
  },

  inactiveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(234, 67, 53, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#EA4335",
  },
  inactiveText: {
    color: "#EA4335",
    fontWeight: "bold",
    fontSize: 12,
    marginLeft: 5,
  },
});

export default MotorcycleBox;
