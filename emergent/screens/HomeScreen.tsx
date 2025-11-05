import React from 'react';
import { Text } from 'react-native';
import Layout from '../components/Layout';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <Layout title="Emergent Home">
      <Button title="Go to Dashboard" onPress={() => navigation.navigate('Dashboard')} />
      <Button title="Explore Modules" onPress={() => navigation.navigate('ModuleGallery')} />
    </Layout>
  );
}

