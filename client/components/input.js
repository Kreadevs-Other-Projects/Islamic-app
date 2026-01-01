
import React from "react";
import { TextInput, StyleSheet } from "react-native";
import color from "../constants/colors";

const Input = ({ style, ...props }) => {
  return (
    <TextInput
      placeholderTextColor={color.darkgray}
      style={[styles.input, style]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: color.white,
    paddingHorizontal: 14,
    paddingVertical: 15,
    borderRadius: 10,
    color: color.black,
    marginVertical: 2,
    fontSize: 14,
  },
});

export default Input;

