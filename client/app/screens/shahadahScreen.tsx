import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ShahadahScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الشهادة</Text>
      </View>

      {/* Cards */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.arabicText}>
            أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ،
            {'\n'}
            وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ
          </Text>
          <Text style={styles.romanText}>
            Ash-hadu Al-laaa Ilaaha Illa-Illaahu Wahdahoo
            Laa Shareeka Lahoo Wa-Ash-hadu Anna
            Muhammadan Abduhoo Wa Rasooluhu
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.boldText}>I bear witness!</Text>
          <Text style={styles.translation}>
            That no-one is worthy of worship but Allah, the One alone, without partner,
            and I bear witness that Muhammad is His servant and Messenger.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#006e1f',
    width: '100%',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 15,
    top: 42,
    padding: 10,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardContainer: {
    padding: 20,
    gap: 20,
    marginTop: 90,
  },
  card: {
    backgroundColor: '#3b3b3b',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
  },
  arabicText: {
    fontSize: 20,
    textAlign: 'right',
    color: '#fff',
    marginBottom: 30,
    lineHeight: 35,
    fontFamily: 'sans-serif',
  },
  romanText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'left',
    lineHeight: 28,
  },
  boldText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 12,
  },
  translation: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 24,
  },
});