// In a file named 'HomeScreen.js'

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

// --- Component Imports ---
// You will need to create these files in the same directory,
// or adjust the import path. I will provide the code for these next.
import Header from './Header';
import Greeting from './Greeting';
import ServicesGrid from './ServicesGrid';
import PromoCarousel from './PromoCarousel';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      {/* The top header with the search bar */}
      <Header />

      {/* The rest of the content is scrollable */}
      <ScrollView style={styles.scrollView}>
        <Greeting />
        <ServicesGrid />
        <PromoCarousel />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // A light grey background, you can adjust this
  },
  scrollView: {
    flex: 1,
  },
});

export default HomeScreen;
