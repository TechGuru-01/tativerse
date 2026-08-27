export const ORDER_STATUSES = {
  RECEIVED: 'received',
  COOKING: 'cooking',
  SERVED: 'served',
  PAID: 'paid',
  CANCELLED: 'cancelled',
};

export const ORDER_TYPES = {
  DINE_IN: 'dine_in',
  TAKEOUT: 'takeout',
  DELIVERY: 'delivery',
};

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  ONLINE: 'online',
  QR_WALLET: 'qr_wallet',
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'mains', label: 'Mains & Burgers' },
  { id: 'sides', label: 'Sides & Fries' },
  { id: 'drinks', label: 'Beverages' },
  { id: 'desserts', label: 'Desserts & Sweets' },
];
