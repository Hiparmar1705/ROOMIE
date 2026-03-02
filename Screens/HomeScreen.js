import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DATA } from '../data/mockProperties';

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');

  // Search/Discovery Logic
  const filteredRooms = DATA.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.price.includes(search)
  );

  const renderRoom = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Details', { room: item })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.type}>{item.type || 'Shared Room'}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find a Room</Text>
        <TextInput 
          style={styles.searchBar}
          placeholder="Search by location or price..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredRooms}
        keyExtractor={item => item.id}
        renderItem={renderRoom}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={<Text style={styles.emptyText}>No matches found.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { padding: 20, backgroundColor: '#fff' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  searchBar: { height: 45, backgroundColor: '#f1f1f1', borderRadius: 10, paddingHorizontal: 15 },
  card: { backgroundColor: '#fff', borderRadius: 15, marginBottom: 20, elevation: 3, overflow: 'hidden' },
  image: { width: '100%', height: 180 },
  info: { padding: 15 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#2E7D32' },
  title: { fontSize: 16, color: '#333', marginTop: 5 },
  type: { fontSize: 14, color: '#888', marginTop: 3 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999' }
});