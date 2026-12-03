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
