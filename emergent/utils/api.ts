import { Platform } from 'react-native';
import { useAuth } from '../hooks/useAuth';

const BASE_URL = 'https://api.emergent.sh'; // replace with your actual backend

export async function apiFetch(path: string, options: RequestInit = {}) {
  const { token } = useAuth();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API error ${response.status}: ${errorText}`);
    }

    return await response.json();
  } catch (err) {
    console.error('API fetch failed:', err);
    throw err;
  }
}