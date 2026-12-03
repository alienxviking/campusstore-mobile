# CampusStore

A campus-essentials browsing app built with Expo, React Native and Expo Router.
Students can look through stationery, snacks, study gear, bottles and room essentials
sold at the Block C campus store. It is a browsing app only, there is no checkout.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.

## Milestones

### Assignment 1 - Static home shell
- Home screen in a dark theme with one orange accent (colours live in `src/constants/theme.ts`)
- Header row (`flexDirection: 'row'`) with the logo, app name, campus location and a bell button
- Tagline "Ready for your next class" and a big title with one orange phrase (nested `Text`)
- Search `TextInput` with a placeholder (not connected to state yet)
- Three store status tiles in a row and a pickup counter card
- `ScrollView` with the "Shop by Category" title and intro text
- Floating rounded tab bar for Home / Explore; Explore explains how the store works
- All styles in `StyleSheet.create`; removed the Expo template demo files

### Assignment 2 - Interactive home + data-driven categories
- Search is now a controlled `TextInput` (`searchQuery` with `useState`, `value` + `onChangeText`)
- An orange clear (✕) button shows only when the box has text
- "Searching for: ..." preview shows when the trimmed text is not empty (no filtering yet)
- `src/data/categories.ts` exports the `Category` type and 6 campus categories
- `src/components/CategoryCard.tsx` is a reusable card that takes `category` and an `onPress` callback
- Home renders the cards with `categories.map` in a 2-column `flexWrap` grid
- Tapping a card shows an alert with that category's name. `src/utils/showAlert.ts` uses the browser alert on web because `Alert.alert` does nothing there
- The first status tile now shows `categories.length`
- Explore steps now come from a typed array rendered with `map`

### Assignment 3 - Category navigation
- Root `src/app/_layout.tsx` is now a `Stack`; the Home / Explore tabs moved to `src/app/(tabs)/_layout.tsx`
- One dynamic screen, `src/app/category/[id].tsx`, handles every category
- Home calls `router.push({ pathname: '/category/[id]', params: { id } })` instead of showing an alert
- The category screen reads `id` with `useLocalSearchParams` and looks it up with `categories.find`
- `Stack.Screen` title is set with `category?.name ?? 'Category'`
- The screen has its own header: a round back button (`router.dismissTo('/')`), a small orange label and the category name
- "Products coming next" placeholder card
- An unknown id such as `/category/999` shows a "Category not found" screen with a button back to Home

### Assignment 4 - Product data and reusable cards
- `src/data/products.ts` exports the `Product` type and 14 campus products across 5 categories
- Each product's `categoryId` matches a real `Category.id`; `price` is a number and the ₹ sign is added in the UI
- `src/components/ProductCard.tsx` takes `product` and a typed `onAdd(product)` callback and shows the image, name (max 2 lines), pack size, price and an orange ADD button
- The category screen uses `products.filter(p => p.categoryId === id)` and renders the cards with `ScrollView` + `map`
- The info card shows how many items the category has, and each category card on Home shows its item count
- The second status tile on Home now shows `products.length`
- ADD shows a "Cart coming soon" alert with that product's name (no cart state)
- Unknown category ids still show "Category not found"
