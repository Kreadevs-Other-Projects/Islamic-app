import { router, useRouter } from "expo-router";
import { View, Text, StyleSheet, SafeAreaView, Image } from "react-native";
import Button from "@/components/buttonComp";
import color from "@/constants/colors";
import { StatusBar } from "expo-status-bar";

const HomeScreen = () => {
  const handleHome = () => {
    console.log("Get Started button pressed");
  };
  const route = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <Image
          style={styles.image}
          source={require("../assets/images/onboarding.jpg")}
        />
        <View />
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Best Islamic app</Text>
        <Text style={styles.subtitle}>
          Discover the best Islamic resources and stay connected with your
          faith.
        </Text>
        <Button
          style={styles.btn}
          title="Get Started"
          onPress={() => {
            router.push("/screens/registerScreen");
            handleHome();
          }}
        />
        <StatusBar hidden />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  image: {
    width: "100%",
    height: "60%",
    
  },
  content: {
    position: "absolute",
    bottom: 0,
    alignItems: "center",
    width: "100%",
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: "48%", 
    backgroundColor: color.white,
  },
  heading: {
    color: color.primary,
    textAlign: "center",
    fontSize: 35, 
    fontWeight: "bold",
    marginBottom: 2,
    marginTop: 60,
    fontFamily: "Lato",
  },
  subtitle: {
    color: color.lightgray,
    textAlign: "center",
    fontSize: 16,
    marginBottom: 20,
    marginTop: 10,
    fontFamily: "Lato",
  },
  btn: {
    marginTop: 25, 
    marginBottom: 35,
  },
});

export default HomeScreen;
