import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';
import { showAlert } from '@/utils/showAlert';

export default function CategoryScreen() {
  // Read the id from the URL, e.g. /category/snacks -> "snacks"
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find() gives back one matching category, or undefined if the id is wrong
  const category = categories.find((item) => item.id === id);

  // filter() gives back every product whose categoryId matches this screen's id
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    showAlert('Cart coming soon', `${product.name} can be added once the cart is ready.`);
  }

  // 1) The id does not match any category -> "Category not found"
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <View style={styles.bigIcon}>
            <Ionicons name="help" size={40} color={colors.orange} />
          </View>
          <Text style={styles.messageTitle}>Category not found</Text>
          <Text style={styles.messageText}>
            There is no category with the id &quot;{id}&quot;. It may have been removed.
          </Text>
          <Pressable
            onPress={() => router.replace('/')}
            accessibilityRole="button"
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // 2) The category exists -> show its products in a 2-column FlatList
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <Pressable
              onPress={() => router.dismissTo('/')}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Ionicons name="chevron-back" size={22} color={colors.text} />
            </Pressable>

            <Text style={styles.label}>Category</Text>
            <Text style={styles.title}>{category.name}</Text>

            {/* Small info card about this category */}
            <View style={styles.infoCard}>
              <Image source={{ uri: category.image }} style={styles.infoImage} />
              <View style={styles.flexOne}>
                <Text style={styles.smallText}>Pick up at</Text>
                <Text style={styles.infoPlace}>Block C counter</Text>
              </View>
              <View style={styles.countPill}>
                <Text style={styles.countText}>{categoryProducts.length} items</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Available Items</Text>
          </View>
        }
        ListEmptyComponent={
          // 3) The category exists but has no products yet
          <View style={styles.emptyBox}>
            <Ionicons name="file-tray-outline" size={32} color={colors.orange} />
            <Text style={styles.emptyTitle}>Nothing on the shelf yet</Text>
            <Text style={styles.messageText}>
              {category.name} is a real category, but the store has not stocked any items in it
              yet. Check back after the next delivery.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  flexOne: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  smallText: {
    color: colors.muted,
    fontSize: 12,
  },

  // Header
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    color: colors.orange,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 22,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
    padding: 12,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.cardLight,
  },
  infoPlace: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  countPill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: colors.orangeSoft,
  },
  countText: {
    color: colors.orange,
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 26,
    marginBottom: 12,
  },

  // Empty category
  emptyBox: {
    alignItems: 'center',
    padding: 28,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 10,
  },

  // Category not found
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  bigIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.orangeSoft,
  },
  messageTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 18,
  },
  messageText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 6,
  },
  button: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
    backgroundColor: colors.orange,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
