import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { Product } from '@/data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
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
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 14,
    // shown if the photo fails to load
    backgroundColor: colors.cardLight,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
    minHeight: 38, // room for 2 lines so every card lines up
    marginTop: 10,
    marginHorizontal: 4,
  },
  quantity: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
    marginHorizontal: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 4,
  },
  price: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  addButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.orange,
  },
  addPressed: {
    opacity: 0.8,
  },
  addText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
