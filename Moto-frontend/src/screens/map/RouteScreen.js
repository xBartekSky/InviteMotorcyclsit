import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import * as Location from "expo-location";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { COLORS } from "../../utils/Colors";

const GOOGLE_MAPS_APIKEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_APIKEY;

const RouteScreen = ({ route, navigation }) => {
  const { targetLat, targetLon, targetNickname } = route.params;
  const [myLocation, setMyLocation] = useState(null);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const mapRef = useRef(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      let location = await Location.getCurrentPositionAsync({});
      setMyLocation(location.coords);
    })();
  }, []);

  if (!myLocation) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ color: "white", marginTop: 10 }}>
          Calculating route...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: myLocation.latitude,
          longitude: myLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={myLocation} title="Ty">
          <View style={styles.myMarker} />
        </Marker>

        <Marker
          coordinate={{ latitude: targetLat, longitude: targetLon }}
          title={targetNickname}
        >
          <View style={styles.targetMarker}>
            <FontAwesome5 name="flag-checkered" size={20} color="white" />
          </View>
        </Marker>

        <MapViewDirections
          origin={myLocation}
          destination={{ latitude: targetLat, longitude: targetLon }}
          apikey={GOOGLE_MAPS_APIKEY}
          lineDashPattern={[0]}
          strokeWidth={5}
          strokeColor={COLORS.primary || "#FF5F36"}
          optimizeWaypoints={true}
          onReady={(result) => {
            setDistance(result.distance);
            setDuration(result.duration);
            mapRef.current.fitToCoordinates(result.coordinates, {
              edgePadding: { top: 50, right: 50, bottom: 200, left: 50 },
            });
          }}
          onError={(errorMessage) => {
            console.log("Błąd trasy:", errorMessage);
          }}
        />
      </MapView>

      <View style={styles.infoPanel}>
        <View>
          <Text style={styles.infoTitle}>Navigating to {targetNickname}</Text>
          <Text style={styles.infoStats}>
            {distance.toFixed(1)} km • {Math.ceil(duration)} min
          </Text>
        </View>

        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
  },
  myMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#4285F4",
    borderWidth: 3,
    borderColor: "white",
  },
  targetMarker: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary || "#FF5F36",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "white",
  },
  infoPanel: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#1E1E1E",
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  infoTitle: {
    color: "gray",
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  infoStats: { color: "white", fontSize: 22, fontWeight: "bold", marginTop: 5 },
  closeBtn: {
    backgroundColor: "#333",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default RouteScreen;
