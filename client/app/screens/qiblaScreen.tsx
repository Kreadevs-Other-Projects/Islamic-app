import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, SafeAreaView, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';
import { Magnetometer } from 'expo-sensors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import color from '@/constants/colors';

const KAABA = {
  latitude: 21.4225,
  longitude: 39.8262,
};

const getQiblaAngle = (lat: number, lon: number): number => {
  const φ1 = lat * Math.PI / 180;
  const φ2 = KAABA.latitude * Math.PI / 180;
  const Δλ = (KAABA.longitude - lon) * Math.PI / 180;

  const x = Math.sin(Δλ);
  const y = Math.cos(φ1) * Math.tan(φ2) - Math.sin(φ1) * Math.cos(Δλ);

  let θ = Math.atan2(x, y);
  θ = θ * (180 / Math.PI);
  return (θ + 360) % 360;
};

export default function QiblaCompassScreen() {
  const [heading, setHeading] = useState<number>(0);
  const [qiblaAngle, setQiblaAngle] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access location was denied');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const angle = getQiblaAngle(location.coords.latitude, location.coords.longitude);
      setQiblaAngle(angle);
      setLoading(false);
    })();

    const subscription = Magnetometer.addListener((data) => {
      let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
      angle = (angle + 360) % 360;
      setHeading(angle);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  if (loading || qiblaAngle === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10 }}>Getting Qibla Direction...</Text>
      </View>
    );
  }

  const rotate = (qiblaAngle - heading + 360) % 360;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
  {/* Header */}
  <View style={styles.header}>
    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
      <Ionicons name="arrow-back" size={24} color="#fff" />
    </TouchableOpacity>

    <Text style={styles.headerTitle}>القبلة</Text>

    <View style={styles.tabContainer}>
      <TouchableOpacity style={styles.tabButton} onPress={() => router.push('/screens/qiblaScreen')}>
        <Text style={styles.tabText}> DIRECTION</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabButton} onPress={() => router.push('/screens/qiblaScreen')}>
        <Text style={styles.tabText}>       MAP</Text>
      </TouchableOpacity>
    </View>
  </View>

  {/* Compass Section */}
  {loading || qiblaAngle === null ? (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 10 }}>Getting Qibla Direction...</Text>
    </View>
  ) : (
    <View style={styles.container}>
      <Text style={styles.text}>Rotate to Face Qibla</Text>
      <Image
        source={require('../../assets/images/check3.jpeg')}
        style={[styles.image, { transform: [{ rotate: `${rotate}deg` }] }]}
      />
      <Text style={styles.subtext}>
        Qibla: {qiblaAngle.toFixed(2)}° | Heading: {heading.toFixed(2)}°
      </Text>
    </View>
  )}
</SafeAreaView>
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 35,
  },
  header: {
    backgroundColor: '#006e1f',
    width: '100%',
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 130,
  },
  
  headerTitle: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: -15,
  },
  
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    alignContent: 'center',
  },
  
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    marginHorizontal: 10,
  },
  
  tabText: {
    color: '#006e1f',
    fontWeight: '600',
    width: 80,
    height: 20,
    justifyContent: 'center'
  },  
  backButton: {
    position: "absolute",
    left: 20,
    top: 31,
    padding: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: color.primary,
    textAlign: "center",
    // marginBottom: 50,
    marginTop: 70,
  },
  image: {
    width: 250,
    height: 250,
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
  subtext: {
    marginTop: 20,
    fontSize: 16,
  },
});
