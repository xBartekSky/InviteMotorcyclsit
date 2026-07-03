import React, { createContext, useContext, useEffect, useState } from "react";
import * as Loc from "expo-location";
import LocationService from "../services/LocationService";

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let subscriber = null;

    (async () => {
      let { status } = await Loc.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setError("Brak dostępu do lokalizacji");
        return;
      }

      subscriber = await Loc.watchPositionAsync(
        {
          accuracy: Loc.Accuracy.BestForNavigation,

          timeInterval: 1000,

          distanceInterval: 1,
        },
        (loc) => {
          const { latitude, longitude } = loc.coords;
          setLocation(loc.coords);

          sendLocation(latitude, longitude);
        }
      );
    })();

    return () => {
      if (subscriber) subscriber.remove();
    };
  }, []);

  const sendLocation = async (lat, long) => {
    try {
      await LocationService.updateLocation(lat, long);
      console.log("Update loc: " + lat + " " + long);
    } catch (error) {
      console.log("Update loc error: " + error);
    }
  };

  return (
    <LocationContext.Provider value={{ location, error }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
