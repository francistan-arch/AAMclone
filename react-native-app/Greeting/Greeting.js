// In a file named 'Greeting.js'

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Greeting = () => {
  // The onPress handler is a placeholder. You would replace this with your
  // navigation logic to go to the login screen.
  const handleLoginPress = () => {
    console.log('Navigate to Login/Sign up screen');
    // Example: navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greetingText}>Hi, Guest!</Text>
      <TouchableOpacity style={styles.button} onPress={handleLoginPress}>
        <Text style={styles.buttonText}>Login/Sign up</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    // You might want to add a shadow or border depending on the exact look
  },
  greetingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  button: {
    backgroundColor: '#D92B2F', // AirAsia red
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Greeting;
