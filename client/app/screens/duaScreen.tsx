import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  TextInput,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import color from "@/constants/colors";
import duasData from "@/constants/dua.json";

type Dua = (typeof duasData)[0];

const DuaScreen = () => {
  const [search, setSearch] = useState("");
  const [filteredDuas, setFilteredDuas] = useState(duasData);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDua, setSelectedDua] = useState<(typeof duasData)[0] | null>(
    null
  );
  const [favorites, setFavorites] = useState<Dua[]>([]);
  const router = useRouter();

  const handleSearch = (text: string): void => {
    setSearch(text);
    if (text === "") {
      setFilteredDuas(duasData);
    } else {
      const newData = duasData.filter((item) =>
        item.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredDuas(newData);
    }
  };

  const handleCardPress = (item: any) => {
    setSelectedDua(item);
    setModalVisible(true);
  };
  const addToFavorites = (dua: any) => {
    setFavorites((prevFavorites) => [...prevFavorites, dua]);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/screens/mainScreen")}
        >
          <Ionicons name="arrow-back" size={24} color={color.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteIcon}
          onPress={() =>
            router.push({
              pathname: "/screens/favoriteScreen",
              params: { favorites: JSON.stringify(favorites) },
            })
          }
        >
          <Ionicons name="heart-outline" size={24} color={color.primary} />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>دعاء وذكر</Text>

      <TextInput
        style={styles.searchBar}
        placeholder="Search for a Dua..."
        placeholderTextColor="#aaa"
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filteredDuas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handleCardPress(item)}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardContent}>{item.content}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.cardContainer}
      />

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
            <Pressable
              style={styles.favoriteButton}
              onPress={() => addToFavorites(selectedDua)}
            >
              <Text style={styles.favoriteButtonText}>Add to Favorites</Text>
            </Pressable>
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default DuaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    paddingHorizontal: 20,
  },
  backButton: {
    // position: "absolute",
    // left: 10,
    right: 10,
    top: 20,
    padding: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteIcon: {
    left: 10,
    top: 20,
    padding: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: color.primary,
    textAlign: "center",
    marginBottom: 20,
    marginTop: 50,
  },
  searchBar: {
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
    fontSize: 16,
    color: "#333",
  },
  cardContainer: {
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: color.secondary,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: color.primary,
    marginBottom: 5,
  },
  cardContent: {
    fontSize: 16,
    color: "#333",
    lineHeight: 22,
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
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
  favoriteButton: {
    backgroundColor: color.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 10,
  },
  favoriteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  closeButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
});
