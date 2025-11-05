import React from 'react';
import { View, Text, Button } from 'react-native';

export default function AuthScreen({ navigation }: any) {
  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome to Emergent</Text>
      <Button title="Login" onPress={() => navigation.replace('Home')} />
    </View>
  );
}