import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  StatusBar,
  TextInput,
} from "react-native";
import color from "@/constants/colors";
import Button from "@/components/buttonComp";
import React, { useState, useRef } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

const VerifyScreen = () => {
  const [verifyCode1, setVerifyCode1] = useState("");
  const [verifyCode2, setVerifyCode2] = useState("");
  const [verifyCode3, setVerifyCode3] = useState("");
  const [verifyCode4, setVerifyCode4] = useState("");
  const [verifyCode5, setVerifyCode5] = useState("");
  const [verifyCode6, setVerifyCode6] = useState("");

  const input2Ref = useRef<TextInput>(null);
  const input3Ref = useRef<TextInput>(null);
  const input4Ref = useRef<TextInput>(null);
  const input5Ref = useRef<TextInput>(null);
  const input6Ref = useRef<TextInput>(null);

  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();

  const handleVerify = async () => {
    const code = `${verifyCode1}${verifyCode2}${verifyCode3}${verifyCode4}${verifyCode5}${verifyCode6}`;
    console.log("Verification code entered:", code);

    try {
      const response = await fetch("http://localhost:3000/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp: code, email }), 
      });
      const data = await response.json();
      if (response.ok) {
        alert("Verification successful");
        router.push("/screens/loginScreen");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleResendOtp = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/resend-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        alert("OTP resent successfully. Check your email.");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Failed to resend OTP. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        style={styles.icon}
        name="checkmark-circle"
        size={38}
        color={color.primary}
      />
      <Text style={styles.heading}>Verification</Text>
      <View style={styles.row}>
        <TextInput
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode1}
          onChangeText={(text) => {
            setVerifyCode1(text);
            if (text.length === 1) input2Ref.current?.focus();
          }}
          style={styles.input}
        />
        <TextInput
          ref={input2Ref}
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode2}
          onChangeText={(text) => {
            setVerifyCode2(text);
            if (text.length === 1) input3Ref.current?.focus();
          }}
          style={styles.input}
        />
        <TextInput
          ref={input3Ref}
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode3}
          onChangeText={(text) => {
            setVerifyCode3(text);
            if (text.length === 1) input4Ref.current?.focus();
          }}
          style={styles.input}
        />
        <TextInput
          ref={input4Ref}
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode4}
          onChangeText={(text) => {
            setVerifyCode4(text);
            if (text.length === 1) input5Ref.current?.focus();
          }}
          style={styles.input}
        />
        <TextInput
          ref={input5Ref}
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode5}
          onChangeText={(text) => {
            setVerifyCode5(text);
            if (text.length === 1) input6Ref.current?.focus();
          }}
          style={styles.input}
        />
        <TextInput
          ref={input6Ref}
          maxLength={1}
          keyboardType="numeric"
          value={verifyCode6}
          onChangeText={setVerifyCode6}
          style={styles.input}
        />
      </View>

      <Text style={styles.txt}>
        One time verification code has been sent to your Email.
      </Text>
      <Text style={styles.txt}>
        Didn’t receive the code? Check your spam folder.
      </Text>
      <View style={styles.resendBtn}>
        <Pressable onPress={handleResendOtp}>
          <Text style={styles.resendText}>Resend</Text>
        </Pressable>
      </View>

      <Button style={styles.btn} title="Verify" onPress={handleVerify} />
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
    paddingHorizontal: 16,
  },
  icon: {
    marginTop: 32,
  },
  heading: {
    marginBottom: "10%",
    fontSize: 32,
    fontWeight: "700",
    color: color.text,
    fontFamily: "Lato",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%", // Adjusted for responsiveness
    marginBottom: 10,
  },
  input: {
    width: "13%", // Adjusted for 6 inputs
    marginBottom: 5,
    textAlign: "center",
    fontSize: 18,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: color.secondary,
  },
  txt: {
    marginBottom: 5,
    textAlign: "center",
    fontFamily: "Lato",
  },
  resendBtn: {
    marginBottom: 65,
  },
  resendText: {
    color: color.primary,
    fontFamily: "Lato",
  },
  btn: {
    marginBottom: 80,
  },
});

export default VerifyScreen;
