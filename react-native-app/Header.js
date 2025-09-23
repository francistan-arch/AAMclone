// In a file named 'Header.js'

import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // Make sure you have this package

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.searchBar}>
        <Icon name="search-outline" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          placeholder="Search flights, hotels, activities..."
          placeholderTextColor="#888"
          style={styles.searchInput}
        />
      </View>
      <TouchableOpacity style={styles.iconButton}>
        <Icon name="qr-code-outline" size={24} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconButton}>
        <Icon name="notifications-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#D92B2F', // AirAsia's characteristic red color
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    // On iOS, you might want to use a SafeAreaView or add padding for the status bar
    paddingTop: 45,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    height: 40,
    paddingLeft: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  iconButton: {
    marginLeft: 15,
  },
});

export default Header;
