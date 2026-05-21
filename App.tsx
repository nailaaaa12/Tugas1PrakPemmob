import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Text,
  ScrollView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (nama.trim() && password.trim()) {
      Alert.alert('Login Berhasil', `Selamat datang ${nama}`);
    } else {
      Alert.alert('Error', 'Harap isi Nama dan Password');
    }
  };

  return (
    <LinearGradient
      colors={['#fdeef2', '#fce4ec', '#f8d8e8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#fdeef2" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.contentWrapper}>
          <Text style={styles.title}>🌸 React Native Login UI</Text>
          <Text style={styles.subtitle}>Selamat datang kembali</Text>

          <Card>
            <CustomInput
              label="Nama"
              placeholder="Masukkan nama lengkap"
              value={nama}
              onChangeText={setNama}
            />

            <CustomInput
              label="Password"
              placeholder="Masukkan password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <CustomButton title="Login" onPress={handleLogin} />

            <View style={styles.buttonRow}>
              <CustomButton
                title="Register"
                variant="secondary"
                onPress={() => Alert.alert('Menu Register', 'Fitur registrasi akan segera hadir!')}
              />

              <CustomButton
                title="Delete"
                variant="danger"
                onPress={() => {
                  setNama('');
                  setPassword('');
                  Alert.alert('Data Dihapus', 'Semua field telah dibersihkan');
                }}
              />
            </View>
          </Card>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
    color: '#c44569',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#e8a2b6',
    marginBottom: 30,
    fontWeight: '400',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 12,
  },
});