import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputField from "../../components/InputField";
import { COLORS } from "../../utils/Colors";
import MotorcycleService from "../../services/MotorcycleService";
import { useUser } from "../../context/UserContext";

const AddMotorcycleScreen = () => {
  const navigation = useNavigation();
  const { refreshMotorcycleList } = useUser();
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [capacity, setCapacity] = useState("");
  const [year, setYear] = useState("");
  const [plate, setPlate] = useState("");

  const [imageUri, setImageUri] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);

  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setImageBase64(result.assets[0].base64);
    }
  };

  const handleSubmit = async () => {
    if (!brand || !model || !year || !plate) {
      Alert.alert("Błąd", "Uzupełnij wymagane pola!");
      return;
    }

    setLoading(true);

    try {
      const motorcycleData = {
        brand: brand,
        model: model,
        capacity: parseInt(capacity) || 0,
        productionYear: parseInt(year),
        plateNumber: plate,
        imageBase64: imageBase64,
      };

      await MotorcycleService.addMotorcycle(motorcycleData);

      await refreshMotorcycleList();

      Alert.alert("Sukces", "Motocykl dodany!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.log(error);
      Alert.alert("Błąd", "Nie udało się dodać motocykla.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Bike</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
            {imageUri ? (
              <>
                <Image source={{ uri: imageUri }} style={styles.bikeImage} />
                <View style={styles.editIconBadge}>
                  <Ionicons name="pencil" size={16} color="white" />
                </View>
              </>
            ) : (
              <View style={styles.placeholderContainer}>
                <View style={styles.iconCircle}>
                  <FontAwesome5
                    name="camera"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.addPhotoText}>Tap to add photo</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.form}>
            <InputField
              label="Brand"
              icon="pricetag-outline"
              placeholder="Yamaha"
              value={brand}
              onChangeText={setBrand}
            />

            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <InputField
                  label="Model"
                  icon="hardware-chip-outline"
                  placeholder="R1"
                  value={model}
                  onChangeText={setModel}
                />
              </View>
              <View style={{ flex: 1 }}>
                <InputField
                  label="Capacity"
                  icon="speedometer-outline"
                  placeholder="999 cm3"
                  keyboardType="numeric"
                  value={capacity}
                  onChangeText={setCapacity}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <InputField
                  label="Year"
                  icon="calendar-outline"
                  placeholder="2023"
                  keyboardType="numeric"
                  value={year}
                  onChangeText={setYear}
                />
              </View>
              <View style={{ flex: 1 }}>
                <InputField
                  label="License Plate"
                  icon="card-outline"
                  placeholder="WA 1234"
                  value={plate}
                  onChangeText={setPlate}
                />
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? "Saving..." : "Add Motorcycle"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 50,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.textDark || "#1A1A1A",
  },
  backButton: {
    padding: 5,
  },
  imagePicker: {
    width: "100%",
    height: 200,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    marginBottom: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },
  bikeImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  placeholderContainer: {
    alignItems: "center",
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "lightgray",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  addPhotoText: {
    color: COLORS.textGrey || "#888",
    fontWeight: "500",
  },
  editIconBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 20,
  },
  form: {
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  submitButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AddMotorcycleScreen;
