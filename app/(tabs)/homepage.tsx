import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.shopName}>Brew Haven</Text>
        <Text style={styles.tagline}>Fresh Coffee, Cozy Moments</Text>
      </View>

      {/* Search Input */}
      <TextInput
        style={styles.input}
        placeholder="Search coffee..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Promo Section */}
      <View style={styles.promoBox}>
        <Text style={styles.promoText}>☕ Buy 1 Get 1 Latte Today!</Text>
      </View>

      {/* Menu Categories */}
      <View style={styles.section}>
        <Text style={styles.title}>Menu Categories</Text>
        <Text style={styles.item}>Espresso</Text>
        <Text style={styles.item}>Latte</Text>
        <Text style={styles.item}>Cappuccino</Text>
        <Text style={styles.item}>Frappé</Text>
      </View>

      {/* Contact Info */}
      <View style={styles.section}>
        <Text style={styles.title}>Contact Information</Text>
        <Text style={styles.item}>📍 Main Street, City Center</Text>
        <Text style={styles.item}>📞 0912-345-6789</Text>
        <Text style={styles.item}>🕒 Open: 8:00 AM - 10:00 PM</Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert("Order", "Your coffee order is ready!")}
      >
        <Text style={styles.buttonText}>Order Now</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button2}
        onPress={() => Alert.alert("Reservation", "Table reserved successfully!")}
      >
        <Text style={styles.buttonText}>Reserve Table</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button3}
        onPress={() => Alert.alert("Promo", "Today's promo applied!")}
      >
        <Text style={styles.buttonText}>Claim Promo</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f1e3',
    padding: 20,
  },

  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },

  shopName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#6f4e37',
  },

  tagline: {
    fontSize: 16,
    color: '#8b6f47',
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#d2b48c',
  },

  promoBox: {
    backgroundColor: '#6f4e37',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  promoText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6f4e37',
    marginBottom: 10,
  },

  item: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },

  button: {
    backgroundColor: '#8b4513',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  button2: {
    backgroundColor: '#a0522d',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  button3: {
    backgroundColor: '#c68c53',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});