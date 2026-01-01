import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import color from "@/constants/colors";
import Button from "@/components/buttonComp";
import Input from "@/components/input";
import { useState } from "react";
import { router, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";

const RegisterScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      const response = await fetch("http://localhost:3000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstname,
          lastname,
          email,
          password,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("OTP sent. Check your email.");
        router.push("/screens/verifyScreen");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        style={styles.icon}
        name="checkbox"
        size={38}
        color={color.primary}
      />
      <Text style={styles.heading}>Register</Text>

      <View style={styles.row}>
        <Input
          placeholder="First Name"
          keyboardType="default"
          placeholderTextColor={color.lightgray}
          value={firstname}
          onChangeText={setFirstname}
          style={styles.fnInput}
        />
        <Input
          placeholder="Last Name"
          keyboardType="default"
          placeholderTextColor={color.lightgray}
          value={lastname}
          onChangeText={setLastname}
          style={styles.lnInput}
        />
      </View>

      <Input
        placeholder="Email"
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
      <Input
        placeholder="Confirm Password"
        placeholderTextColor={color.lightgray}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.passInput}
      />
      <Button
        style={styles.btn}
        title="Register"
        onPress={handleRegister}
        // onPress={() => {
        //   router.push("/screens/verifyScreen");
        // }}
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
  },
  fnInput: {
    width: "48%",
    marginBottom: 20,
    fontFamily: "Lato",
    backgroundColor: color.secondary,
  },
  lnInput: {
    width: "48%",
    marginBottom: 20,
    fontFamily: "Lato",
    backgroundColor: color.secondary,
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
});

export default RegisterScreen;
