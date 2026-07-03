import React, { useEffect, useRef } from "react";
import { Platform, Easing } from "react-native";
import { Marker, AnimatedRegion } from "react-native-maps";
import CustomMarker from "./CustomMarker";

const AnimatedMarker = ({ coordinate, title, onPress, markerColor }) => {
  const animatedCoordinate = useRef(
    new AnimatedRegion({
      latitude: Number(coordinate.latitude),
      longitude: Number(coordinate.longitude),
      latitudeDelta: 0,
      longitudeDelta: 0,
    }),
  ).current;

  // Dodajemy stan pomocniczy dla stabilności renderowania na niektórych wersjach
  const [shouldTrack, setShouldTrack] = React.useState(true);

  useEffect(() => {
    const newLat = Number(coordinate.latitude);
    const newLng = Number(coordinate.longitude);

    if (!isNaN(newLat) && !isNaN(newLng)) {
      // Włączamy śledzenie zmian widoku przed animacją
      setShouldTrack(true);

      animatedCoordinate
        .timing({
          latitude: newLat,
          longitude: newLng,
          duration: 1200, // Krócej niż interwał (1000ms)
          easing: Easing.linear,
          useNativeDriver: false, // Wymagane dla AnimatedRegion
        })
        .start(() => {
          // Opcjonalnie wyłączamy po animacji, by oszczędzać CPU, 
          // ale przy częstych aktualizacjach lepiej trzymać true.
          // setShouldTrack(false); 
        });
    }
  }, [coordinate]);

  return (
    <Marker.Animated
      coordinate={animatedCoordinate}
      title={title}
      onPress={onPress}
      anchor={{ x: 0.5, y: 0.5 }}
      // KLUCZOWE: zmusza mapę do przerysowywania markera podczas ruchu
      tracksViewChanges={shouldTrack} 
    >
      <CustomMarker markerColor={markerColor} />
    </Marker.Animated>
  );
};

export default AnimatedMarker;
