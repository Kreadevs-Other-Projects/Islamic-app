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
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import color from "@/constants/colors";
import namesData from "@/constants/names.json";
import Card from "@/components/card";

const AllahNamesScreen = () => {
  const [search, setSearch] = useState("");
  const [filteredNames, setFilteredNames] = useState(namesData);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedName, setSelectedName] = useState<{
    name: string;
    meaning: string;
    transliteration: string;
    number: number;
  } | null>(null); 
  const router = useRouter();

  const handleSearch = (text: string): void => {
    setSearch(text);
    if (text === "") {
      setFilteredNames(namesData);
    } else {
      const newData = namesData.filter((item) =>
        item.meaning.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredNames(newData);
    }
  };

  const handleCardPress = (item: any) => {
    setSelectedName(item);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/screens/mainScreen")}
      >
        <Ionicons name="arrow-back" size={24} color={color.primary} />
      </TouchableOpacity>

      <Text style={styles.title}>أسماء الله الحسنى</Text>

      <TextInput
        style={styles.searchBar}
        placeholder="Search by translation..."
        placeholderTextColor="#aaa"
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filteredNames}
        keyExtractor={(item) => item.number.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <Card
            icon="book-outline"
            title={`${item.name}`}
            onPress={() => handleCardPress(item)}
          />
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
            <Text style={styles.modalTitle}>{selectedName?.name}</Text>
            <Text style={styles.modalMeaning}>{selectedName?.meaning}</Text>
            <Text style={styles.modalTransliteration}>
              {selectedName?.transliteration}
            </Text>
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

export default AllahNamesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
  },
  backButton: {
    position: "absolute",
    left: 25,
    top: 50,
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
    marginTop: 70,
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
  },
  row: {
    justifyContent: "space-between", 
    marginBottom: 10,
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
  modalMeaning: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 10,
  },
  modalTransliteration: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: color.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
