import React, { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import Header from "../../components/Header";
import InfromationBox from "../../components/InfromationBox";
import { useLocation } from "../../context/LocationContext";
import MiniMap from "../../components/MiniMap";
import Title from "../../components/Title";
import Button from "../../components/Button";
import { useUser } from "../../context/UserContext";
import NearbyRidersList from "../../components/NearbyRiderList";
import { COLORS } from "../../utils/Colors";

const DashboardScreen = () => {
  const { location } = useLocation();
  const [initialLocation, setInitialLocation] = useState(null);
  const nav = useNavigation();

  const { user, motorcycles } = useUser();

  useEffect(() => {
    if (location && !initialLocation) {
      setInitialLocation(location);
    }
  }, [location]);

  return (
    <ScrollView style={styles.container}>
      <Header nickname={user?.nickname || "Rider"} />

      <View style={styles.content}>
        <View style={styles.basicInfo}>
          <InfromationBox
            iconName="motorcycle"
            count={motorcycles.length}
            text="Motorcycles"
          />
          <InfromationBox
            iconName="people-arrows"
            count={user?.totalTrips || 0}
            text="Trips"
          />
          <InfromationBox
            iconName="route"
            count={user?.totalKilometers || 0}
            text="Kilometers"
          />
        </View>

        <View style={{ marginBottom: 25 }}>
          <Title text="Community & Events" />
          <TouchableOpacity
            style={styles.tripBanner}
            onPress={() => nav.navigate("TripsScreen")}
          >
            <View style={styles.bannerIcon}>
              <Ionicons name="map-outline" size={32} color="white" />
            </View>
            <View style={styles.bannerTextContainer}>
              <Text style={styles.bannerTitle}>Find or Create a Ride</Text>
              <Text style={styles.bannerSub}>
                Join group trips in your area
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.minimapContainer}>
          <View style={styles.mapTitle}>
            <Title text="Riders Near You" />
            <Text onPress={() => nav.navigate("Map")} style={styles.linkText}>
              Find All
            </Text>
          </View>

          <Pressable
            onPress={() => nav.navigate("Map")}
            style={styles.mapContainer}
          >
            <MiniMap location={location} />
            <View style={styles.mapOverlay} pointerEvents="none" />
          </Pressable>

          <NearbyRidersList userLocation={location} />

          <Button
            text="Open Full Map"
            iconName="map"
            showIcon={true}
            style={{ marginTop: 25, marginBottom: 50 }}
            onPress={() => nav.navigate("Map")}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    width: "100%",
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  basicInfo: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 10,
  },
  minimapContainer: {
    width: "100%",
    marginTop: 10,
  },
  mapContainer: {
    marginTop: 15,
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#333",
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
  mapTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  linkText: {
    color: "#FF5F36",
    fontSize: 16,
    fontWeight: "bold",
  },
  tripBanner: {
    backgroundColor: "#1E1E1E",
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  bannerIcon: {
    backgroundColor: "#FF5F36",
    padding: 10,
    borderRadius: 10,
    marginRight: 15,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  bannerSub: {
    color: "#888",
    fontSize: 12,
    marginTop: 2,
  },
});

export default DashboardScreen;
