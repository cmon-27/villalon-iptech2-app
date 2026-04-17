import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

type HomePageProps = {
  username: string;
  onPressButton: () => void;
};

const HomePage: React.FC<HomePageProps> = ({ username, onPressButton }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>{username}</Text>

      <TouchableOpacity style={styles.button} onPress={onPressButton}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: '#0A192F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: width * 0.08, // responsive
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: width * 0.05,
    color: '#64FFDA',
    marginVertical: 10,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#64FFDA',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#0A192F',
  },
});