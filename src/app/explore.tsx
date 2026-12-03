import Ionicons from '@expo/vector-icons/Ionicons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Explore</Text>
        <Text style={styles.title}>
          How <Text style={styles.orangeText}>CampusStore</Text> Works
        </Text>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons name="grid-outline" size={20} color="#fff" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.stepNumber}>Step 1</Text>
            <Text style={styles.cardTitle}>Browse by category</Text>
            <Text style={styles.cardBody}>
              Pick a category on Home to see everything the store keeps in that section.
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons name="pricetags-outline" size={20} color="#fff" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.stepNumber}>Step 2</Text>
            <Text style={styles.cardTitle}>Check price and pack size</Text>
            <Text style={styles.cardBody}>
              Every item shows its price in rupees and how much you get in one pack.
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons name="walk-outline" size={20} color="#fff" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.stepNumber}>Step 3</Text>
            <Text style={styles.cardTitle}>Pick it up at Block C</Text>
            <Text style={styles.cardBody}>
              The store is on the ground floor of Block C and stays open from 8 AM to 11 PM.
            </Text>
          </View>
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
    gap: 12,
  },
  label: {
    color: colors.orange,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  orangeText: {
    color: colors.orange,
  },
  card: {
    flexDirection: 'row',
    gap: 14,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orange,
  },
  cardText: {
    flex: 1,
  },
  stepNumber: {
    color: colors.muted,
    fontSize: 12,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  cardBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
});
