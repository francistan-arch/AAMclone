// In a file named 'PlaceholderScreen.js'
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// This is a generic screen for tabs that we aren't building out yet.
const PlaceholderScreen = ({ route }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{route.name} Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4B5563',
  },
});

export default PlaceholderScreen;
