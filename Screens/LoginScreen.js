import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [role, setRole] = useState('Student'); 
  const [identifier, setIdentifier] = useState('');

  const handleLogin = () => {
    if (role === 'Student' && !identifier.toLowerCase().endsWith('@unbc.ca')) {
      Alert.alert('Validation Error', 'Students must use @unbc.ca email');
      return;
    }
    if (role === 'Landlord' && (isNaN(identifier) || identifier.length < 10)) {
      Alert.alert('Validation Error', 'Enter a valid 10-digit phone number');
      return;
    }
    login(identifier, role);
    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Roomie</Text>
      <View style={styles.tabContainer}>
        {['Student', 'Landlord'].map((r) => (
          <TouchableOpacity key={r} style={[styles.tab, role === r && styles.activeTab]} onPress={() => setRole(r)}>
            <Text style={role === r ? styles.activeTabText : styles.tabText}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput 
        style={styles.input} 
        placeholder={role === 'Student' ? "user@unbc.ca" : "Phone Number"} 
        value={identifier} 
        onChangeText={setIdentifier} 
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#2E7D32', textAlign: 'center', marginBottom: 40 },
  tabContainer: { flexDirection: 'row', backgroundColor: '#f0f0f0', borderRadius: 10, padding: 5, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  activeTab: { backgroundColor: '#2E7D32' },
  tabText: { color: '#666', fontWeight: 'bold' },
  activeTabText: { color: '#fff', fontWeight: 'bold' },
  input: { height: 55, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 15, marginBottom: 20 },
  button: { backgroundColor: '#2E7D32', height: 55, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});