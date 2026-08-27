export const CUSTOMER_CATEGORIES = [
  { id: 'all', label: 'All Items (Home)', icon: 'Sparkles', badge: 'Home' },
  { id: 'mains', label: 'Main Entrees', icon: 'Flame', badge: 'Hot' },
  { id: 'starters', label: 'Appetizers & Starters', icon: 'Utensils', badge: null },
  { id: 'sides', label: 'Sides & Fries', icon: 'Soup', badge: 'Crispy' },
  { id: 'drinks', label: 'Beverages & Drinks', icon: 'Coffee', badge: 'Chilled' },
  { id: 'desserts', label: 'Desserts & Sweets', icon: 'CakeSlice', badge: 'Sweet' },
];

export const MEAL_UPGRADE_OPTIONS = [
  { id: 'solo', name: 'Single Item Only', price: 0, desc: 'A la carte item without combo side or drink' },
  { id: 'medium_combo', name: 'Combo Meal (+Side & Drink)', price: 3.50, desc: 'Includes Side Dish & Choice of Beverage' },
  { id: 'large_combo', name: 'Upsized Meal (+Large Side & Drink)', price: 4.80, desc: 'Includes Large Side & Upsized Beverage' },
];

export const CUSTOMIZATION_ADDONS = [
  { id: 'extra_cheese', name: 'Extra Cheddar Cheese', price: 1.00 },
  { id: 'extra_bacon', name: 'Crispy Bacon Strips', price: 1.50 },
  { id: 'extra_sauce', name: 'Signature House Sauce', price: 0.60 },
  { id: 'grilled_onions', name: 'Caramelized Grilled Onions', price: 0.75 },
  { id: 'extra_patty', name: 'Extra Patty', price: 3.00 },
];

export const REMOVAL_OPTIONS = [
  { id: 'no_onions', name: 'No Onions' },
  { id: 'no_pickles', name: 'No Pickles' },
  { id: 'no_sauce', name: 'No Sauce / Plain' },
  { id: 'no_ice', name: 'No Ice' },
  { id: 'less_salt', name: 'Less Salt' },
];

export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit / Debit Card', icon: 'CreditCard', subtitle: 'Tap, Chip or Swipe' },
  { id: 'ewallet', name: 'Digital E-Wallet / QR', icon: 'QrCode', subtitle: 'GCash, Maya, Apple Pay, Google Pay' },
  { id: 'counter', name: 'Pay at Counter', icon: 'Banknote', subtitle: 'Pay when your ticket number is called' },
];
