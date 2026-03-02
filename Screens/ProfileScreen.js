import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const { user, logout } = useAuth(); // Grabbing logout from context
  const navigation = useNavigation();

  const identifier = user?.identifier || 'Guest';
  const role = user?.role || 'User';

  const handleLogout = () => {
    if (logout) {
      logout(); // 1. Clear Global State
      navigation.replace('Login'); // 2. Reset Navigation Stack
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: `https://ui-avatars.com/api/?name=${identifier}&background=2E7D32&color=fff` }} 
            style={styles.avatar} 
          />
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{role}</Text>
          </View>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.label}>Account Identifier</Text>
          <Text style={styles.value}>{identifier}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
  avatarContainer: { marginBottom: 30, alignItems: 'center' },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#2E7D32' },
  roleBadge: { marginTop: -15, backgroundColor: '#2E7D32', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  roleText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  profileInfo: { width: '100%', alignItems: 'center', marginTop: 10 },
  label: { fontSize: 14, color: '#888', marginBottom: 5 },
  value: { fontSize: 18, fontWeight: '500', color: '#333' },
  logoutButton: { marginTop: 50, padding: 10 },
  logoutText: { color: '#d9534f', fontSize: 16, fontWeight: 'bold' },
});