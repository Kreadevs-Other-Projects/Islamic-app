import * as SplashScreen from "expo-splash-screen";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import "react-native-reanimated";

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [loaded] = useFonts({
    Lato: require("../assets/fonts/Lato-Bold.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="index"
        options={{title: "Home" }}
      />
      <Stack.Screen
        name="RegisterScreen"
        options={{
        title: "Register",
        }}
      />
      <Stack.Screen
        name="VerifyScreen"
        options={{
        title: "Verification",
        }}
      />
      <Stack.Screen
        name="loginScreen"
        options={{
        title: "Login",
        }}
      />
      <Stack.Screen
        name="profileScreen"
        options={{
        title: "Profile",
        }}
      />
      <Stack.Screen
        name="hadeesScreen"
        options={{
        title: "Hadees",
        }}
      /><Stack.Screen
      name="qiblaScreen"
      options={{
      title: "Qibla Direction",
      }}
    />
      <StatusBar style="auto" />
    </Stack>
  );
};

export default RootLayout;
