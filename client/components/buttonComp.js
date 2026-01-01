
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import color from "@/constants/colors";

const ButtonComp = ({ title, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.btn, style]} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};
export default ButtonComp;

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 15,
    paddingHorizontal: "32%",
    borderRadius: 8,
    backgroundColor: color.primary,
  },
  text: {
    color: color.white,
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Lato",
  },
});