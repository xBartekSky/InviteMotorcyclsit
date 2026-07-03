import React, { useRef } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import CustomMarker from "../../components/CustomMarker";

const GOOGLE_MAPS_APIKEY = "AIzaSyAX1LoVwq5gQKTE2J-rkNysU1r1Xfgi1nw";

const TripMapScreen = () => {
  const route = useRoute();
  const mapRef = useRef(null);
  const nav = useNavigation();

  const { startPoint, endPoint, tripName, participants } = route.params;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => nav.goBack()}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>{tripName}</Text>
        <Text style={styles.subtitle}>
          {participants ? participants.length : 0} Riders
        </Text>
      </View>

      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 52.0693,
          longitude: 19.4803,
          latitudeDelta: 5,
          longitudeDelta: 5,
        }}
      >
        <MapViewDirections
          origin={startPoint}
          destination={endPoint}
          apikey={GOOGLE_MAPS_APIKEY}
          strokeWidth={4}
          strokeColor="#FF5F36"
          onReady={(result) => {
            mapRef.current.fitToCoordinates(result.coordinates, {
              edgePadding: { right: 50, bottom: 50, left: 50, top: 100 },
            });
          }}
          onError={(errorMessage) => {
            console.log("Błąd trasy:", errorMessage);
          }}
        />

        {participants &&
          participants.map((user) => {
            if (
              user.location &&
              user.location.latitude &&
              user.location.longitude
            ) {
              return (
                <Marker
                  key={user.id}
                  coordinate={{
                    latitude: user.location.latitude,
                    longitude: user.location.longitude,
                  }}
                  title={user.nickname || user.name}
                  onPress={() =>
                    nav.navigate("UserProfileScreen", { userId: user.id })
                  }
                >
                  <CustomMarker markerColor="#FF5F36" />
                </Marker>
              );
            }
            return null;
          })}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: "100%", height: "100%" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 25,
    elevation: 5,
  },
  header: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    zIndex: 9,
    alignItems: "center",
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  subtitle: {
    color: "#FF5F36",
    fontSize: 12,
    fontWeight: "bold",
  },
});

export default TripMapScreen;
