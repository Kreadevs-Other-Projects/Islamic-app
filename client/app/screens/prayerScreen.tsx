import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import color from "@/constants/colors";
import { SafeAreaView } from "react-native-safe-area-context";

const prayers = [
  { id: "1", name: "Fajar", time: "05:30 AM" },
  { id: "2", name: "Dhuhr", time: "12:45 PM" },
  { id: "3", name: "Asr", time: "04:15 PM" },
  { id: "4", name: "Maghrib", time: "06:30 PM" },
  { id: "5", name: "Isha", time: "08:00 PM" },
];

const PrayerScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.background}>
      <View style={styles.upperContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/screens/mainScreen")}
        >
          <Ionicons name="arrow-back" size={24} color={color.primary} />
        </TouchableOpacity>
        {/* <Text style={styles.date}>01 Muharram, 1999</Text> */}
        <TouchableOpacity style={styles.notificationIcon}>
          <Ionicons
            name="notifications-outline"
            size={24}
            color={color.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>أوقات الصلاة</Text>
        <Text style={styles.currentPrayer}> Fajar</Text>
        {/* <Text style={styles.location}>Karachi</Text> */}
        <Text style={styles.prayerTime}>Start: 05:30 AM - End: 06:15 AM</Text>

        <FlatList
          data={prayers}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.prayerCard}>
              <View style={styles.prayerInfo}>
                <Text style={styles.prayerName}>{item.name}</Text>
                <Text style={styles.prayerTime}>{item.time}</Text>
              </View>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons
                  name="notifications-outline"
                  size={24}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
      <StatusBar animated />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    backgroundColor: color.white,
  },
  upperContainer: {
    alignItems: "center",
    justifyContent: "space-between",
    padding: 25,
    // backgroundColor: "rgba(0, 0, 0, 0.5)",
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 25,
    top: 30,
    // backgroundColor: color.primary,
    padding: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  // date: {
  //   fontSize: 14,
  //   color: color.primary,
  //   marginTop: 10,
  //   left: 90,
  //   top: 30,
  // },
  location: {
    fontSize: 16,
    color: color.primary,
    left: 90,
    top: 30,
    marginTop: 5,
  },
  currentPrayer: {
    fontSize: 20,
    fontWeight: "bold",
    color: color.primary,
    marginBottom: 5,
    textAlign: "center",
  },
  prayerTime: {
    fontSize: 16,
    color: color.primary,
    marginTop: 5,
    marginBottom: 5,
    textAlign: "center",
  },
  container: {
    flex: 1,
    padding: 20,
    position: "relative",
    marginTop: 5,
    // backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: color.primary,
    textAlign: "center",
    marginBottom: 10,
  },
  prayerCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: color.secondary,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  prayerInfo: {
    flexDirection: "column",
  },
  prayerName: {
    fontSize: 20,
    fontWeight: "bold",
    color: color.primary,
  },
  iconButton: {
    backgroundColor: color.primary,
    padding: 8,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationIcon: {
    // backgroundColor: color.white,
    padding: 8,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    // marginLeft: "50%",
    left: 140,
    top: 10,
  },
});

export default PrayerScreen;
