// In a file named 'PromoCarousel.js'

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window'); // Get screen width for responsive design

// --- Mock Data for the Carousel ---
// Replace these with your actual data and image URLs
const promoData = [
  { id: '1', title: 'Exclusive Flight Deals', description: 'Fly to your dream destination for less.', image: `https://picsum.photos/seed/promo1/800/600` },
  { id: '2', title: 'Luxury Hotel Stays', description: 'Enjoy 5-star comfort at a fraction of the price.', image: `https://picsum.photos/seed/promo2/800/600` },
  { id: '3', title: 'Last Minute Getaways', description: 'Spontaneous trips have never been cheaper.', image: `https://picsum.photos/seed/promo3/800/600` },
];

// --- Renders a single promotional card ---
const PromoItem = ({ item }) => (
  <TouchableOpacity style={styles.itemContainer} onPress={() => alert(`Promo ${item.id} pressed!`)}>
    <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={styles.imageStyle}>
      <View style={styles.textOverlay}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </ImageBackground>
  </TouchableOpacity>
);

// --- The main carousel component ---
const PromoCarousel = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.carouselTitle}>Promotions</Text>
      <FlatList
        data={promoData}
        renderItem={({ item }) => <PromoItem item={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        snapToInterval={width * 0.8 + 16} // Card width + right margin
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 20,
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  itemContainer: {
    width: width * 0.8,
    height: width * 0.45,
    marginRight: 16,
    borderRadius: 12,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Android shadow
    elevation: 5,
    backgroundColor: '#fff', // Important for elevation to work on Android
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: 12,
  },
  textOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
  },
});

export default PromoCarousel;
