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

## Screenshots

| Home | Search preview | Category (FlatList) |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Search](docs/screenshots/search.png) | ![Stationery](docs/screenshots/stationery.png) |

| Empty category | Unknown category | Explore tab |
| --- | --- | --- |
| ![Empty](docs/screenshots/merch.png) | ![Not found](docs/screenshots/404.png) | ![Explore](docs/screenshots/explore.png) |

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)                      tab bar, no stack header
│   ├── Home      /             search + category grid
│   └── Explore   /explore      how the store works
└── category/[id]  /category/:id  pushed on top of the tabs, has a round back button

Home --tap category card--> router.push('/category/[id]', { id })
category/[id] --back button--> router.dismissTo('/') --> Home
category/999 --"Back to Home"--> router.replace('/')
```

## Folder structure

```
src/
  app/
    _layout.tsx          root Stack
    (tabs)/
      _layout.tsx        Home / Explore tabs
      index.tsx          Home screen
      explore.tsx        Explore screen
    category/
      [id].tsx           one dynamic screen for every category
  components/
    CategoryCard.tsx     reusable category tile
    ProductCard.tsx      reusable product card
  constants/
    theme.ts             colours (charcoal + one orange accent)
  data/
    categories.ts        Category type + 6 categories
    products.ts          Product type + 14 products
  utils/
    showAlert.ts         Alert on phone, browser alert on web
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // points to Category.id
  name: string;
  price: number;      // rupees, ₹ added in the UI
  quantity: string;   // pack size, e.g. "750 ml"
  image: string;
};
```

`categories.find(...)` is used for the category because the screen needs exactly one match.
`products.filter(...)` is used for products because a category can have many.

## Test scenarios

| # | Steps | Expected |
| --- | --- | --- |
| 1 | Open the app | Home shows header, location, search, hero and 6 category cards |
| 2 | Type " gel pens " in search | Clear button appears and "Searching for: gel pens" is shown |
| 3 | Press the clear button | Text and preview disappear |
| 4 | Tap each category | Correct title in the header and only that category's products |
| 5 | Check every category's products | No product appears in the wrong category (each `categoryId` matches) |
| 6 | Tap ADD on a product | Alert "Cart coming soon" with that product's name |
| 7 | Open Campus Merch | Valid category with 0 products shows "Nothing on the shelf yet" |
| 8 | Open `/category/999` | Different "Category not found" view, no crash |
| 9 | Press the round back button on a category | Returns to Home with tabs visible |
| 10 | Switch to Explore and back | Tabs work, Home search text is kept |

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

### Assignment 5 - FlatList catalog and final polish
- The category screen now uses a `FlatList` with `data`, `renderItem`, `keyExtractor={(item) => item.id}` and `numColumns={2}`
- `columnWrapperStyle` keeps two cards per row; the header (back button, title, info card) is the `ListHeaderComponent`
- `ListEmptyComponent` explains that a valid category (Campus Merch) has no products yet
- An unknown id still shows the separate "Category not found" view
- Screens use `SafeAreaView` so nothing sits under the notch or home bar
- README now has the navigation flow, folder tree, models, test scenarios and screenshots
