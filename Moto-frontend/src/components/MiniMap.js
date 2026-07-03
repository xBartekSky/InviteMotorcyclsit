import React, { memo } from "react";
import { StyleSheet } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import CustomMarker from "./CustomMarker";

const MiniMap = ({ location }) => {
  if (!location) return null;

  return (
    <MapView
      style={styles.map}
      provider={PROVIDER_GOOGLE}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      scrollEnabled={false}
      zoomEnabled={false}
      rotateEnabled={false}
      pitchEnabled={false}
      liteMode={false}
      showsMyLocationButton={false}
      toolbarEnabled={false}
    >
      <Marker coordinate={location}>
        <CustomMarker markerColor="#FF5F36"></CustomMarker>
      </Marker>
    </MapView>
  );
};

export default memo(MiniMap);

const styles = StyleSheet.create({
  map: { width: "100%", height: "100%" },
});
