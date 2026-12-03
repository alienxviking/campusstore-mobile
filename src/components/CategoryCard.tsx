import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { Category } from '@/data/categories';
import { products } from '@/data/products';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  // How many products belong to this category
  const itemCount = products.filter((product) => product.categoryId === category.id).length;

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Image source={{ uri: category.image }} style={styles.image} />

      <View style={styles.bottomRow}>
        <View style={styles.textBox}>
          <Text style={styles.name} numberOfLines={1}>
            {category.name}
          </Text>
          <Text style={styles.count}>{itemCount} items</Text>
        </View>
        <View style={styles.arrow}>
          <Ionicons name="arrow-forward" size={14} color="#fff" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 12,
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPressed: {
    borderColor: colors.orange,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: 110,
    borderRadius: 14,
    // shown if the photo fails to load
    backgroundColor: colors.cardLight,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    paddingTop: 10,
  },
  textBox: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  count: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  arrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orange,
  },
});
