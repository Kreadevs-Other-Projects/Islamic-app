import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import Card from "@/components/card";
import { Ionicons } from "@expo/vector-icons";
import color from "@/constants/colors";
import { useRouter } from "expo-router";

type DataItem = {
  id: string;
  title: string;
  icon: string;
  route?: "/" | "/screens/prayerScreen" | "/screens/allahNamesScreen" | "/screens/qiblaScreen" | "/screens/profileScreen" | "/screens/duaScreen" | "/screens/hadeesScreen" | "/screens/counterScreen" | "/screens/shahadahScreen";
};
const data: DataItem[] = [
  {
    id: "1",
    title: "Prayer Time",
    icon: "time-outline",
    route: "/screens/prayerScreen",
  },
  {
    id: "2",
    title: "Qibla Direction",
    icon: "compass",
    route: "/screens/qiblaScreen",
  },
  {
    id: "3",
    title: "Allah Names",
    icon: "book",
    route: "/screens/allahNamesScreen",
  },
  {
    id: "4",
    title: "Hadees",
    icon: "leaf",
    route: "/screens/hadeesScreen",
  },
  {
    id: "5",
    title: "Duas",
    icon: "heart-outline",
    route: "/screens/duaScreen",
  },
  {
    id: "6",
    title: "Shahadah",
    icon: "hand-left-outline",
    route: "/screens/shahadahScreen",
  },
  {
    id: "7",
    title: "Tasbeeh",
    icon: "finger-print",
    route: "/screens/counterScreen",
  },
  {
    id: "8",
    title: "more",
    icon: "ellipsis-horizontal-outline",
    route: undefined,
  },
];

const MainScreen = () => {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={20} color={color.primary} />
          <Text style={styles.locationText}>Karachi, Pakistan</Text>
          <TouchableOpacity>
            <Ionicons
              name="settings-outline"
              size={20}
              color={color.primary}
              onPress={() => router.push("/screens/profileScreen")}
              // style={styles.settingIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.header}>
          <Text style={styles.prayerTime}>
            04:45 PM <Text style={styles.currentPrayer}>ASAR</Text>
          </Text>
          <Text style={styles.date}>Tuesday, 21 May</Text>
          <Text style={styles.islamicDate}>16 Ramadan 1440 AH</Text>
        </View>
        <View></View>
        <FlatList
          data={data}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              title={item.title}
              icon={item.icon}
              onPress={() => {
                if (item.route) {
                  router.push(`${item.route}`);
                } else {
                  alert("Feature coming soon!");
                }
              }}
            />
          )}
          contentContainerStyle={styles.cardContainer}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    // backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  header: {
    width: "100%",
    paddingVertical: 30,
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // marginRight: 30,
    marginBottom: 10,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  locationText: {
    color: color.primary,
    fontSize: 16,
    marginRight: 150,
  },
  // settingIcon: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   marginLeft: 10,
  //   marginBottom: 10,
  // },
  prayerTime: {
    fontSize: 32,
    fontWeight: "bold",
    color: color.primary,
    marginTop: 10,
  },
  currentPrayer: {
    fontSize: 16,
    fontWeight: "500",
    color: color.primary,
    marginLeft: 0,
  },
  date: {
    color: color.primary,
    fontSize: 18,
  },
  islamicDate: {
    color: color.primary,
    fontSize: 16,
  },
  cardContainer: {
    padding: 10,
  },
});

export default MainScreen;
