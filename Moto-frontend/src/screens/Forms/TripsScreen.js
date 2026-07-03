import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import TripService from "../../services/TripService";
import TripCard from "../../components/TripCard";
import CreateTripModal from "../../components/CreateTripModal";

const TripsScreen = () => {
  const navigation = useNavigation();
  const [trips, setTrips] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchTrips = async () => {
    try {
      const data = await TripService.getAllTrips();
      setTrips(data);
    } catch (error) {
      console.log("Błąd:", error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTrips();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleCreateTrip = async (name, desc, startPoint, endPoint) => {
    try {
      await TripService.createTrip(name, desc, startPoint, endPoint);
      setModalVisible(false);
      Alert.alert("Sukces", "Wycieczka utworzona!");
      fetchTrips();
    } catch (error) {
      Alert.alert("Błąd", "Nie udało się utworzyć wycieczki.");
    }
  };

  const handleJoin = async (tripId) => {
    try {
      await TripService.joinTrip(tripId);
      Alert.alert("Sukces", "Dołączyłeś do ekipy!");
      fetchTrips();
    } catch (error) {
      Alert.alert("Info", "Już jesteś uczestnikiem lub wystąpił błąd.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Find Company</Text>

      <FlatList
        data={trips}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ paddingBottom: 80 }}
        ListEmptyComponent={
          <Text style={{ color: "gray", textAlign: "center", marginTop: 50 }}>
            Brak wycieczek. Dodaj pierwszą!
          </Text>
        }
       
        renderItem={({ item }) => (
          <TripCard
            trip={item}
            onJoin={() => handleJoin(item.id)}
            onShowMap={() =>
              navigation.navigate("TripMapScreen", {
                startPoint: item.startPoint,
                endPoint: item.endPoint,
                tripName: item.name,
                participants: item.participants,
              })
            }
          />
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>

      <CreateTripModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleCreateTrip}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
    marginTop: 10,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FF5F36",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});

export default TripsScreen;
