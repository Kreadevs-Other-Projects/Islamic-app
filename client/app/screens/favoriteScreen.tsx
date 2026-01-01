import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import color from "@/constants/colors";

type Dua = {
  id: string;
  title: string;
  content: string;
  meaningEnglish: string;
  meaningUrdu: string;
};

const FavoriteScreen = () => {
  const { favorites } = useLocalSearchParams<{ favorites: string }>();
  const parsedFavorites: Dua[] =
    typeof favorites === "string" ? JSON.parse(favorites) : [];

  const [favoritesList, setFavoritesList] = useState<Dua[]>(parsedFavorites);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDua, setSelectedDua] = useState<Dua | null>(null);

  const handleCardPress = (dua: Dua) => {
    setSelectedDua(dua);
    setModalVisible(true);
  };

  const handleDeleteFavorite = () => {
    if (selectedDua) {
      setFavoritesList((prevFavorites) =>
        prevFavorites.filter((item) => item.id !== selectedDua.id)
      );
      setModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={color.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Favorite Duas</Text>
        <View style={{ width: 24 }} />
      </View>

      {favoritesList.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No favorites added yet.</Text>
        </View>
      ) : (
        <FlatList
          data={favoritesList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => handleCardPress(item)}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardContent}>{item.content}</Text>
            </TouchableOpacity>
          )}
        />
      )}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedDua?.title}</Text>
            <Text style={styles.modalArabic}>{selectedDua?.content}</Text>
            <Text style={styles.modalMeaning}>
              English: {selectedDua?.meaningEnglish}
            </Text>
            <Text style={styles.modalMeaning}>
              Urdu: {selectedDua?.meaningUrdu}
            </Text>
            <View style={styles.buttonRow}>
              <Pressable
                style={styles.deleteButton}
                onPress={handleDeleteFavorite}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </Pressable>
              <Pressable
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
    borderRadius: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: color.primary,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: color.primary,
    marginBottom: 6,
  },
  cardContent: {
    fontSize: 16,
    color: "#555",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#aaa",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: color.primary,
    marginBottom: 10,
  },
  modalArabic: {
    fontSize: 20,
    color: "#333",
    textAlign: "center",
    marginBottom: 10,
  },
  modalMeaning: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: color.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 10,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: color.lightgray,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 10,
  },
  closeButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
});
