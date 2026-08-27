/**
 * stationFilter.js
 * Utility functions to route and split orders and menu items into station categories:
 * - 'kitchen': food, hot line, cold line, starters, mains, sides, desserts
 * - 'barista': drinks, beverages, coffee, espresso, tea, shakes, smoothies, bar
 * - 'cashier' / 'admin': all items with financial/queue metadata
 */

// Mapping of item categories to target stations
export const STATION_CATEGORIES = {
  kitchen: [
    'mains',
    'starters',
    'sides',
    'desserts',
    'kitchen',
    'food',
    'burgers',
    'steaks',
    'pasta',
    'grill',
    'appetizers',
    'salad',
    'bakery',
    'snack',
  ],
  barista: [
    'drinks',
    'barista',
    'beverages',
    'coffee',
    'tea',
    'cocktails',
    'shakes',
    'smoothies',
    'beverage',
    'draft',
    'beer',
    'wine',
    'espresso',
    'cafe',
    'juice',
  ],
  cashier: ['all'],
};

/**
 * Determine station for an item based on its category or station tag
 * @param {Object} item - Menu or Order item
 * @returns {'kitchen'|'barista'}
 */
export function getItemStation(item) {
  if (!item) return 'kitchen';
  if (item.station === 'barista' || item.station === 'kitchen') {
    return item.station;
  }
  const cat = (item.category || '').toLowerCase().trim();
  if (STATION_CATEGORIES.barista.some((c) => cat.includes(c))) {
    return 'barista';
  }
  return 'kitchen';
}

/**
 * Check if item belongs to given station
 * @param {Object} item
 * @param {'kitchen'|'barista'|'cashier'|'admin'|string} station
 * @returns {boolean}
 */
export function isItemForStation(item, station) {
  if (!station || station === 'cashier' || station === 'admin' || station === 'all') {
    return true;
  }
  return getItemStation(item) === station;
}

/**
 * Filters an order for a specific station.
 * - For 'cashier' or 'admin': returns full order with all items.
 * - For 'kitchen': returns order with ONLY kitchen/food items.
 * - For 'barista': returns order with ONLY barista/drink items.
 *
 * @param {Object} order - Full order object
 * @param {'kitchen'|'barista'|'cashier'|'admin'|string} station - Station name
 * @returns {Object|null} Filtered order with station metadata, or null if no items for station
 */
export function filterOrderForStation(order, station) {
  if (!order) return null;
  const targetStation = (station || '').toLowerCase();

  // Cashier / Admin gets the entire order with full billing and all items
  if (
    targetStation === 'cashier' ||
    targetStation === 'admin' ||
    targetStation === 'all' ||
    !targetStation
  ) {
    const totalItems = (order.items || []).reduce(
      (acc, it) => acc + (it.quantity || it.qty || 1),
      0
    );
    const completedItems = (order.items || []).reduce((acc, it) => {
      return acc + (it.done ? (it.quantity || it.qty || 1) : 0);
    }, 0);
    return {
      ...order,
      station: 'cashier',
      stationItemsCount: totalItems,
      allStationItemsDone: totalItems > 0 && completedItems === totalItems,
      stationProgress: totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 100,
    };
  }

  // Filter items matching station
  const stationItems = (order.items || []).filter((item) =>
    isItemForStation(item, targetStation)
  );

  // If this order contains no items for this station, return null
  if (stationItems.length === 0) {
    return null;
  }

  const totalStationQty = stationItems.reduce(
    (acc, it) => acc + (it.quantity || it.qty || 1),
    0
  );
  const doneStationQty = stationItems.reduce((acc, it) => {
    return acc + (it.done ? (it.quantity || it.qty || 1) : 0);
  }, 0);
  const allDone = totalStationQty > 0 && doneStationQty === totalStationQty;
  const progressPercent =
    totalStationQty > 0 ? Math.round((doneStationQty / totalStationQty) * 100) : 100;

  return {
    ...order,
    station: targetStation,
    items: stationItems,
    originalItemsCount: (order.items || []).length,
    stationItemsCount: totalStationQty,
    doneStationItemsCount: doneStationQty,
    allStationItemsDone: allDone,
    stationProgress: progressPercent,
  };
}

/**
 * Filter a list of orders for a specific station, excluding orders with 0 matching items
 * @param {Array<Object>} orders
 * @param {'kitchen'|'barista'|'cashier'|'admin'|string} station
 * @returns {Array<Object>}
 */
export function filterOrdersForStation(orders = [], station) {
  if (!Array.isArray(orders)) return [];
  return orders
    .map((order) => filterOrderForStation(order, station))
    .filter(Boolean);
}

/**
 * Categorize all items in an order into stations
 * @param {Object} order
 * @returns {{ kitchen: Array, barista: Array }}
 */
export function categorizeOrderItems(order) {
  const kitchen = [];
  const barista = [];
  (order?.items || []).forEach((item) => {
    if (getItemStation(item) === 'barista') {
      barista.push(item);
    } else {
      kitchen.push(item);
    }
  });
  return { kitchen, barista };
}

export default filterOrderForStation;
