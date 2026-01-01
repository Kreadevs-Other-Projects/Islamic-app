import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import color from "@/constants/colors";
import Button from "@/components/buttonComp";
import Input from "@/components/input";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import Checkbox from "expo-checkbox";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    console.log("Login Successfully");
    router.push("/screens/profileScreen");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        style={styles.icon}
        name="checkbox"
        size={38}
        color={color.primary}
      />

      <Text style={styles.heading}>Login</Text>
      <Input
        placeholder="Email"
        placeholderColor={color.secondary}
        keyboardType="email-address"
        placeholderTextColor={color.lightgray}
        value={email}
        onChangeText={setEmail}
        style={styles.eInput}
      />
      <Input
        placeholder="Password"
        placeholderTextColor={color.lightgray}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.passInput}
      />

      <View style={styles.rememberContainer}>
        <Checkbox
          value={rememberMe}
          color={rememberMe ? color.primary : undefined}
          onValueChange={setRememberMe}
        />
        <Text style={styles.rememberText}>Remember Me</Text>
      </View>

      <Button
        style={styles.btn}
        title="Login"
        onPress={() => {
          router.push("/screens/mainScreen");
          handleLogin;
        }}
      />
      <StatusBar hidden />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: color.background,
  },
  icon: {
    marginTop: 32,
  },
  heading: {
    marginBottom: "10%",
    fontSize: 32,
    fontWeight: "700",
    fontFamily: "Lato",
    color: color.text,
  },
  eInput: {
    width: "80%",
    marginBottom: 20,
    fontFamily: "Lato",
    backgroundColor: color.secondary,
  },
  passInput: {
    width: "80%",
    marginBottom: 20,
    fontFamily: "Lato",
    backgroundColor: color.secondary,
  },
  btn: {
    marginBottom: 80,
  },
  rememberContainer: {
    width: "80%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 20,
    marginLeft: 6,
  },

  rememberText: {
    marginLeft: 10,
    fontSize: 16,
    color: color.text,
  },
});

export default LoginScreen;