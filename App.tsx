import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert } from 'react-native';
import HomePage from './src/screens/home-page';

export default function App() {

  const handlePress = () => {
    Alert.alert('Button Pressed', 'Welcome to your app!');
  };

  return (
    <>
      <HomePage 
        username="Kiyo" 
        onPressButton={handlePress} 
      />
      <StatusBar style="light" />
    </>
  );
}