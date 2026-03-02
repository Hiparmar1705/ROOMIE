import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailScreen({ route }) {
  const { room } = route.params;

  const openMap = () => {
    // Open in Google Maps (Standard SDD Discovery feature)
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(room.title + " Prince George")}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: room.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.price}>{room.price}</Text>
        <Text style={styles.title}>{room.title}</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.desc}>Beautiful student housing near UNBC. Includes high-speed internet and utilities.</Text>
        </View>

        <TouchableOpacity style={styles.mapButton} onPress={openMap}>
          <Ionicons name="location" size={20} color="#fff" />
          <Text style={styles.mapButtonText}>View on Map</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact Landlord</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 250 },
  content: { padding: 20 },
  price: { fontSize: 28, fontWeight: 'bold', color: '#2E7D32' },
  title: { fontSize: 22, fontWeight: '600', marginVertical: 10 },
  section: { marginVertical: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  desc: { fontSize: 16, color: '#555', lineHeight: 24 },
  mapButton: { flexDirection: 'row', backgroundColor: '#4285F4', padding: 15, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  mapButtonText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 },
  contactButton: { backgroundColor: '#2E7D32', padding: 15, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  contactButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});