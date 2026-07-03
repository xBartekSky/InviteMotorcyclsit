import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StatusBar,
  Platform,
  StyleSheet,
  View,
  Text,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useNavigation } from "@react-navigation/native";
import CustomMarker from "../../components/CustomMarker";
import AnimatedMarker from "../../components/AnimatedMarker";
import { useLocation } from "../../context/LocationContext";
import MapService from "../../services/MapService";

const MapScreen = () => {
  const { location } = useLocation();
  const [otherRiders, setOtherRiders] = useState([]);
  const nav = useNavigation();

  useEffect(() => {
    let interval;

    const fetchRiders = async () => {
      try {
        const ridersData = await MapService.getNearbyRiders(100);
        setOtherRiders(ridersData);
      } catch (error) {
        console.error(error);
      }
    };

    if (location) {
      fetchRiders();

      interval = setInterval(fetchRiders, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [location]);

  const getMarkerColor = (status) => {
    if (status === "LOOKING_FOR_COMPANY") return "#4CAF50";
    return "#4285F4";
  };

  if (!location) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#FF5F36" />
        <Text style={styles.loadingText}>Locating you...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={false}
      >
        <AnimatedMarker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          markerColor="#FF5F36"
          title="To Ty"
        >
          
        </AnimatedMarker>

        {otherRiders.map((rider) => (
          <AnimatedMarker
            key={rider.userId}
            coordinate={{
              latitude: rider.latitude,
              longitude: rider.longitude,
            }}
            title={rider.nickname}
            markerColor={getMarkerColor(rider.status)}
            onPress={() =>
              nav.navigate("UserProfileScreen", { userId: rider.userId })
            }
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  map: { width: "100%", height: "100%" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, color: "gray" },
});

export default MapScreen;
