import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { colors } from '@/constants/theme';
import { categories, Category } from '@/data/categories';
import { products } from '@/data/products';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Open the one dynamic category screen, passing the tapped category's id
  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header: logo + location on the left, bell button on the right */}
        <View style={styles.headerRow}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Ionicons name="cube-outline" size={22} color={colors.orange} />
            </View>
            <View>
              <Text style={styles.smallText}>CampusStore</Text>
              <Text style={styles.locationText}>Block C, North Campus</Text>
            </View>
          </View>
          <View style={styles.roundButton}>
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
          </View>
        </View>

        {/* Big title with one orange word, like a poster */}
        <Text style={styles.tagline}>Ready for your next class</Text>
        <Text style={styles.title}>
          Campus Essentials, <Text style={styles.orangeText}>One Walk Away</Text>
        </Text>

        {/* Controlled search box: the text always comes from searchQuery */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              style={styles.clearButton}>
              <Ionicons name="close" size={16} color="#fff" />
            </Pressable>
          )}
        </View>

        {searchQuery.trim() !== '' && (
          <Text style={styles.searchPreview}>
            Searching for: <Text style={styles.orangeText}>{searchQuery.trim()}</Text>
          </Text>
        )}

        {/* Store status: three small tiles in a row */}
        <Text style={styles.sectionTitle}>Store Status</Text>
        <View style={styles.statRow}>
          <View style={styles.statTile}>
            <View style={styles.statIcon}>
              <Ionicons name="grid-outline" size={16} color={colors.orange} />
            </View>
            <Text style={styles.statValue}>{categories.length}</Text>
            <Text style={styles.statLabel}>Categories</Text>
          </View>
          <View style={styles.statTile}>
            <View style={styles.statIcon}>
              <Ionicons name="pricetags-outline" size={16} color={colors.orange} />
            </View>
            <Text style={styles.statValue}>{products.length}</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
          <View style={styles.statTile}>
            <View style={styles.statIcon}>
              <Ionicons name="time-outline" size={16} color={colors.orange} />
            </View>
            <Text style={styles.statValue}>11 PM</Text>
            <Text style={styles.statLabel}>Closes at</Text>
          </View>
        </View>

        {/* Pickup counter card */}
        <View style={styles.pickupCard}>
          <View style={styles.pickupRow}>
            <View style={styles.pickupIcon}>
              <Ionicons name="location" size={18} color="#fff" />
            </View>
            <View style={styles.flexOne}>
              <Text style={styles.smallText}>Pickup counter</Text>
              <Text style={styles.pickupPlace}>Block C, Ground Floor</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.pickupRow}>
            <Text style={[styles.smallText, styles.flexOne]}>Open today</Text>
            <Text style={styles.pickupTime}>8:00 AM – 11:00 PM</Text>
          </View>
        </View>

        {/* Category section */}
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Stationery for lectures, snacks for late-night labs, bottles for the walk to class and
          little things that make a hostel room feel like home.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 120, // space for the floating tab bar
  },
  flexOne: {
    flex: 1,
  },
  orangeText: {
    color: colors.orange,
  },
  smallText: {
    color: colors.muted,
    fontSize: 12,
  },

  // Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orangeSoft,
  },
  locationText: {
    color: colors.orange,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // Title
  tagline: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 28,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 40,
    letterSpacing: -0.5,
    marginTop: 6,
  },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    paddingLeft: 16,
    paddingRight: 8,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: colors.text,
    fontSize: 15,
    outlineWidth: 0, // hides the browser focus ring on web
  },
  clearButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orange,
  },
  searchPreview: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 10,
    marginLeft: 16,
  },

  // Sections
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 28,
    marginBottom: 12,
  },
  sectionIntro: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: -4,
    marginBottom: 14,
  },

  // Stat tiles
  statRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orangeSoft,
  },
  statValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },
  statLabel: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 2,
  },

  // Pickup card
  pickupCard: {
    marginTop: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pickupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pickupIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orange,
  },
  pickupPlace: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 14,
    backgroundColor: colors.border,
  },
  pickupTime: {
    color: colors.orange,
    fontSize: 14,
    fontWeight: '600',
  },

  // Category grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
