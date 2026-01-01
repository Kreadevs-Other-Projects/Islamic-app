import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons"; 
import color from "@/constants/colors";

const Card = ({ title, icon, onPress }) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Ionicons name={icon} size={30} color={color.primary} />
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: color.secondary,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    width: "45%", 
    height: 120,
    margin: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    color: color.primary,
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
});

export default Card;
