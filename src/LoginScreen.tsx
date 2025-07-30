import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }
    // TODO: Replace with real authentication logic
    onLogin(); // Call the prop to switch to dashboard
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Defect Tracker</Text>
      <View style={styles.card}>
        <Text style={styles.loginText}>Log in</Text>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f6f8' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 32, color: '#222' },
  card: { width: 320, padding: 24, backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', elevation: 4 },
  loginText: { fontSize: 24, fontWeight: '600', marginBottom: 24 },
  input: { width: '100%', height: 48, borderColor: '#ddd', borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, marginBottom: 16, backgroundColor: '#f7f7f7' },
  button: { width: '100%', height: 48, backgroundColor: '#2563eb', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  forgot: { color: '#2563eb', marginTop: 16, fontSize: 16 },
});

export default LoginScreen;
