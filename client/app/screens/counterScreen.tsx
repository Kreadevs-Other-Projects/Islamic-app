import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tasbeeh Counter</Text>
      </View>

      {/* Counter */}
     <View style={styles.counterContainer}>
        <Text style={styles.subtitle}>Tap to count your Tasbeeh</Text>

        <Text style={styles.count}>{count}</Text>

        <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
          <Ionicons name="finger-print" size={28} color="#fff" />
          <Text style={styles.buttonText}>Tap</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={() => setCount(0)}>
          <Ionicons name="refresh" size={20} color="#333" />
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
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
    top: 45,
    padding: 10,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  counterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f4f3',
  },
  
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
    fontStyle: 'italic',
  },
  
  counterBox: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  
  count: {
    fontSize: 100,
    fontWeight: 'bold',
    color: '#006e1f',
    marginBottom: 30,
    textShadowColor: '#aad3ba',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
  },
  
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#006e1f',
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginBottom: 15,
  },
  
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 10,
  },
  
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  
  resetText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 5,
  },
});