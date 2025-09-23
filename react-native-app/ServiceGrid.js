// In a file named 'ServicesGrid.js'

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// Note: Using a different icon set for more variety.
// You might need to install `react-native-vector-icons/MaterialCommunityIcons`
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// --- Data for the services grid ---
const servicesData = [
  { name: 'Flights', icon: 'airplane' },
  { name: 'Hotels', icon: 'bed' },
  { name: 'Rides', icon: 'car-hatchback' },
  { name: 'Food', icon: 'food-fork-drink' },
  { name: 'Superapp', icon: 'apps-box' },
  { name: 'Insurance', icon: 'shield-check-outline' },
  { name: 'Rewards', icon: 'gift-outline' },
  { name: 'Shop', icon: 'shopping-outline' },
];

// --- Renders a single icon and label ---
const ServiceItem = ({ item }) => (
  <TouchableOpacity
    style={styles.itemContainer}
    onPress={() => console.log(`Navigate to ${item.name}`)}
  >
    <View style={styles.iconCircle}>
      <Icon name={item.icon} size={30} color="#D92B2F" />
    </View>
    <Text style={styles.itemText}>{item.name}</Text>
  </TouchableOpacity>
);

// --- The main grid component ---
const ServicesGrid = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={servicesData}
        renderItem={({ item }) => <ServiceItem item={item} />}
        keyExtractor={(item) => item.name}
        numColumns={4}
        scrollEnabled={false} // To let the parent ScrollView handle scrolling
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    marginHorizontal: 15,
    marginTop: -10, // To slightly overlap with the greeting component if desired
    paddingTop: 20,
  },
  itemContainer: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 20,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6', // Light grey background for the icon
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemText: {
    fontSize: 12,
    color: '#4B5563', // A muted text color
    textAlign: 'center',
  },
});

export default ServicesGrid;
