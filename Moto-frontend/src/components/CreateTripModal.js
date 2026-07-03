import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
} from "react-native";

const CreateTripModal = ({ visible, onClose, onSubmit }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [startPoint, setStartPoint] = useState("");
  const [endPoint, setEndPoint] = useState("");

  const handleSubmit = () => {
    if (!name || !startPoint || !endPoint) {
      Alert.alert("Błąd", "Podaj nazwę, miejsce startu i cel.");
      return;
    }

 
    onSubmit(name, desc, startPoint, endPoint);


    setName("");
    setDesc("");
    setStartPoint("");
    setEndPoint("");
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Zaplanuj trasę</Text>

          <TextInput
            placeholder="Nazwa wypadu"
            placeholderTextColor="#666"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <TextInput
              placeholder="Start (Miasto)"
              placeholderTextColor="#666"
              style={[styles.input, { width: "48%" }]}
              value={startPoint}
              onChangeText={setStartPoint}
            />
            <TextInput
              placeholder="Cel (Miasto)"
              placeholderTextColor="#666"
              style={[styles.input, { width: "48%" }]}
              value={endPoint}
              onChangeText={setEndPoint}
            />
          </View>

          <TextInput
            placeholder="Opis (opcjonalnie)"
            placeholderTextColor="#666"
            style={styles.input}
            value={desc}
            onChangeText={setDesc}
          />

          <TouchableOpacity style={styles.createButton} onPress={handleSubmit}>
            <Text style={styles.createText}>UTWÓRZ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
            style={{ marginTop: 15, padding: 10 }}
          >
            <Text style={{ color: "gray" }}>Anuluj</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#1E1E1E",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#2C2C2C",
    color: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  createButton: {
    width: "100%",
    backgroundColor: "#FF5F36",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  createText: { color: "white", fontWeight: "bold" },
});

export default CreateTripModal;
