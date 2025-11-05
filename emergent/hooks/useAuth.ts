import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store'; // fallback for Expo/native
import AsyncStorage from '@react-native-async-storage/async-storage'; // fallback for web

const TOKEN_KEY = 'emergent_token';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const loadToken = async () => {
      const stored = Platform.OS === 'web'
        ? await AsyncStorage.getItem(TOKEN_KEY)
        : await SecureStore.getItemAsync(TOKEN_KEY);
      setToken(stored);
    };
    loadToken();
  }, []);

  const login = async (newToken: string) => {
    setToken(newToken);
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(TOKEN_KEY, newToken);
    } else {
      await SecureStore.setItemAsync(TOKEN_KEY, newToken);
    }
  };

  const logout = async () => {
    setToken(null);
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(TOKEN_KEY);
    } else {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
  };

  return {
    token,
    isLoggedIn: !!token,
    login,
    logout,
  };
}