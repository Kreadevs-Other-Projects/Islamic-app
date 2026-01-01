import { View, Text, StyleSheet, SafeAreaView, Image } from "react-native";
import color from "@/constants/colors";
import Button from "@/components/buttonComp";
import Input from "@/components/input";
import { useState } from "react";
import { router, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import AntDesign from "@expo/vector-icons/AntDesign";

const ProfileScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const route = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <AntDesign
        style={styles.icon}
        name="user"
        size={38}
        color={color.primary}
      />
      <Text style={styles.heading}>Profile</Text>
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
        placeholderColor={color.secondary}
        keyboardType="email-address"
        placeholderTextColor={color.lightgray}
        value={email}
        onChangeText={setEmail}
        style={styles.Input}
      />
      <Input
        placeholder="Phone"
        placeholderTextColor={color.lightgray}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.Input}
      />
      <Input
        placeholder="Date of Birth"
        placeholderTextColor={color.lightgray}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.Input}
      />
      <Button
        style={styles.btn}
        title="Continue"
        onPress={() => {
          router.push("/screens/mainScreen");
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
    // marginBottom: 28,
    backgroundColor: color.background,
  },
  icon: {
    marginTop: 32,
  },
  heading: {
    // marginTop: "40%",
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
  Input: {
    width: "80%",
    marginBottom: 20,
    fontFamily: "Lato",

    backgroundColor: color.secondary,
  },
  btn: {
    marginBottom: 80,
  },
});
export default ProfileScreen;