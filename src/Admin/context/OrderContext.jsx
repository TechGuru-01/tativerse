import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_MENU, INITIAL_ORDERS, getPlaceholderFoodImage } from '../data/initialData.js';
import { getItemStation } from '../../stationFilter.js';

const OrderContext = createContext(undefined);

// Storage Keys
const ORDERS_STORAGE_KEY = 'kds_orders';
const MENU_STORAGE_KEY = 'kds_menu';

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Filter out legacy predefined mock order IDs
        const cleaned = Array.isArray(parsed)
          ? parsed.filter((o) => !/^ord-(10[1-9]|11[0-2]|09[5-7]|08[8-9]|079)$/.test(o.id))
          : [];
        return cleaned;
      }
      return INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem(MENU_STORAGE_KEY);
    if (!saved) return INITIAL_MENU;
    try {
      const parsed = JSON.parse(saved);
      return parsed.map((item) => {
        const defaultMatch = INITIAL_MENU.find((m) => m.id === item.id);
        const currentImg = item.image || '';
        const isPlacehold = currentImg.includes('placehold.co');
        return {
          ...item,
          station: item.station || defaultMatch?.station || (item.category === 'drinks' ? 'barista' : 'kitchen'),
          image: isPlacehold
            ? item.image
            : defaultMatch?.image || getPlaceholderFoodImage(item.name),
        };
      });
    } catch {
      return INITIAL_MENU;
    }
  });

  const [activeTab, setActiveTab] = useState('received');

  // Broadcast state changes across all tabs and current window
  const broadcastSync = useCallback((key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      // Dispatch custom window event for same-tab instant reactivity
      window.dispatchEvent(
        new CustomEvent('kds_storage_sync', {
          detail: { key, data },
        })
      );
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, []);

  // Save changes to orders and sync
  useEffect(() => {
    broadcastSync(ORDERS_STORAGE_KEY, orders);
  }, [orders, broadcastSync]);

  // Save changes to menuItems and sync
  useEffect(() => {
    broadcastSync(MENU_STORAGE_KEY, menuItems);
  }, [menuItems, broadcastSync]);

  // Cross-tab and same-window real-time synchronization listener
  useEffect(() => {
    const handleCrossTabStorage = (event) => {
      if (event.key === ORDERS_STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          setOrders(parsed);
        } catch {}
      } else if (event.key === MENU_STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          setMenuItems(parsed);
        } catch {}
      }
    };

    const handleSameTabSync = (customEvent) => {
      const { key, data } = customEvent.detail || {};
      if (key === ORDERS_STORAGE_KEY && data) {
        // Already updated by state setter, but ensures full synchronization
      }
    };

    window.addEventListener('storage', handleCrossTabStorage);
    window.addEventListener('kds_storage_sync', handleSameTabSync);

    return () => {
      window.removeEventListener('storage', handleCrossTabStorage);
      window.removeEventListener('kds_storage_sync', handleSameTabSync);
    };
  }, []);

  const startCookingOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'cooking',
              startedCookingAt: o.startedCookingAt || new Date().toISOString(),
            }
          : o
      )
    );
  };

  const markOrderServed = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'served',
              servedAt: new Date().toISOString(),
              items: o.items.map((it) => ({ ...it, done: true })),
            }
          : o
      )
    );
  };

  const recallOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'cooking',
              servedAt: null,
            }
          : o
      )
    );
  };

  const moveToPendingPayment = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'pending_payment' } : o))
    );
  };

  const completePayment = (orderId, method = 'card') => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'completed',
              paymentMethod: method,
              paidAt: new Date().toISOString(),
              completedAt: new Date().toISOString(),
            }
          : o
      )
    );
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
    );
  };

  const toggleItemDone = (orderId, itemId) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updatedItems = o.items.map((it) =>
          it.id === itemId ? { ...it, done: !it.done } : it
        );
        const allDone = updatedItems.length > 0 && updatedItems.every((it) => it.done);
        return {
          ...o,
          status: o.status === 'received' ? 'cooking' : allDone ? 'cooking' : o.status,
          startedCookingAt: o.startedCookingAt || new Date().toISOString(),
          items: updatedItems,
        };
      })
    );
  };

  // Mark all items for a specific station as ready
  const markStationItemsReady = (orderId, station) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updatedItems = o.items.map((it) => {
          if (station === 'all' || getItemStation(it) === station) {
            return { ...it, done: true };
          }
          return it;
        });
        const allDone = updatedItems.length > 0 && updatedItems.every((it) => it.done);
        return {
          ...o,
          status: allDone ? 'served' : 'cooking',
          servedAt: allDone ? new Date().toISOString() : o.servedAt,
          startedCookingAt: o.startedCookingAt || new Date().toISOString(),
          items: updatedItems,
        };
      })
    );
  };

  const addNewOrder = (newOrderData) => {
    const nextOrderNum =
      orders.length > 0 ? Math.max(...orders.map((o) => o.orderNumber || 100)) + 1 : 101;
    
    // Format table string if number passed
    let formattedTable = newOrderData.tableNumber;
    if (formattedTable !== null && formattedTable !== undefined && formattedTable !== '') {
      if (typeof formattedTable === 'number' || !String(formattedTable).toLowerCase().startsWith('table')) {
        formattedTable = `Table ${formattedTable}`;
      }
    } else {
      formattedTable = newOrderData.orderType === 'dine_in' ? 'Table 1' : 'Takeout';
    }

    const subtotal = Number(
      newOrderData.subtotal ||
      newOrderData.items?.reduce(
        (acc, it) => acc + (it.price || 0) * (it.quantity || it.qty || 1),
        0
      ) || 0
    );
    const tax = Number(newOrderData.tax || (subtotal * 0.08));
    const total = Number(newOrderData.total || (subtotal + tax));

    const newOrder = {
      ...newOrderData,
      id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orderNumber: nextOrderNum,
      tableNumber: formattedTable,
      createdAt: new Date().toISOString(),
      status: newOrderData.status || 'received',
      items: (newOrderData.items || []).map((it, idx) => ({
        ...it,
        id: it.id || `item-${Date.now()}-${idx}`,
        quantity: it.quantity || it.qty || 1,
        station: it.station || (it.category === 'drinks' ? 'barista' : 'kitchen'),
        done: it.done || false,
      })),
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const toggleMenuAvailability = (itemId) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === itemId ? { ...m, isAvailable: !m.isAvailable } : m))
    );
  };

  const updateMenuItemPrice = (itemId, newPrice) => {
    const parsed = Number(newPrice);
    if (isNaN(parsed) || parsed < 0) return;
    setMenuItems((prev) =>
      prev.map((m) => (m.id === itemId ? { ...m, price: Number(parsed.toFixed(2)) } : m))
    );
  };

  const updateMenuItemImage = (itemId, newImage) => {
    if (!newImage) return;
    setMenuItems((prev) =>
      prev.map((m) => (m.id === itemId ? { ...m, image: newImage } : m))
    );
  };

  const updateMenuItem = (itemId, updatedFields) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === itemId ? { ...m, ...updatedFields } : m))
    );
  };

  const addMenuItem = (item) => {
    const newItem = {
      ...item,
      id: `menu-${Date.now()}`,
      station: item.station || (item.category === 'drinks' ? 'barista' : 'kitchen'),
      image: item.image || getPlaceholderFoodImage(item.name),
    };
    setMenuItems((prev) => [...prev, newItem]);
  };

  const clearAllOrders = () => {
    setOrders([]);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([]));
    } catch {}
  };

  const resetToDefaultData = () => {
    setOrders([]);
    setMenuItems(INITIAL_MENU);
    try {
      localStorage.removeItem(ORDERS_STORAGE_KEY);
      localStorage.removeItem(MENU_STORAGE_KEY);
    } catch {}
  };

  const createRandomTestOrder = () => {
    const available = menuItems.filter((m) => m.isAvailable);
    if (available.length === 0) return;
    const randomCount = Math.floor(Math.random() * 3) + 1;
    const selectedItems = [];
    let subtotal = 0;
    for (let i = 0; i < randomCount; i++) {
      const randomItem = available[Math.floor(Math.random() * available.length)];
      const qty = Math.floor(Math.random() * 2) + 1;
      subtotal += randomItem.price * qty;
      selectedItems.push({
        id: `item-${Date.now()}-${i}`,
        menuItemId: randomItem.id,
        name: randomItem.name,
        quantity: qty,
        price: randomItem.price,
        category: randomItem.category,
        station: getItemStation(randomItem),
        specialNotes:
          Math.random() > 0.6
            ? randomItem.category === 'drinks'
              ? 'Oat milk, extra shot'
              : 'Sauce on side, no onions'
            : undefined,
        done: false,
      });
    }
    const tableNum = `Table ${Math.floor(Math.random() * 15) + 1}`;
    const tax = subtotal * 0.08;
    addNewOrder({
      tableNumber: tableNum,
      orderType: 'dine_in',
      guestCount: Math.floor(Math.random() * 4) + 1,
      serverName: ['Sarah M.', 'David K.', 'Alex R.'][Math.floor(Math.random() * 3)],
      items: selectedItems,
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number((subtotal + tax).toFixed(2)),
      kitchenNotes: Math.random() > 0.7 ? 'Guest requested priority preparation.' : undefined,
    });
  };

  const createRandomBaristaOrder = () => {
    const drinks = menuItems.filter((m) => m.isAvailable && getItemStation(m) === 'barista');
    if (drinks.length === 0) return;
    const randomCount = Math.floor(Math.random() * 2) + 1;
    const selectedItems = [];
    let subtotal = 0;
    for (let i = 0; i < randomCount; i++) {
      const randomDrink = drinks[Math.floor(Math.random() * drinks.length)];
      const qty = Math.floor(Math.random() * 2) + 1;
      subtotal += randomDrink.price * qty;
      selectedItems.push({
        id: `drink-${Date.now()}-${i}`,
        menuItemId: randomDrink.id,
        name: randomDrink.name,
        quantity: qty,
        price: randomDrink.price,
        category: 'drinks',
        station: 'barista',
        specialNotes: ['Less ice', 'Oat milk', 'Extra hot', 'Extra shot', 'No syrup'][
          Math.floor(Math.random() * 5)
        ],
        done: false,
      });
    }
    const tableNum = `Table ${Math.floor(Math.random() * 10) + 1}`;
    const tax = subtotal * 0.08;
    addNewOrder({
      tableNumber: tableNum,
      orderType: 'dine_in',
      guestCount: 2,
      serverName: 'Barista Counter',
      items: selectedItems,
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number((subtotal + tax).toFixed(2)),
      kitchenNotes: 'Beverage station direct order',
    });
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        menuItems,
        activeTab,
        setActiveTab,
        startCookingOrder,
        markOrderServed,
        recallOrder,
        moveToPendingPayment,
        completePayment,
        cancelOrder,
        toggleItemDone,
        markStationItemsReady,
        addNewOrder,
        toggleMenuAvailability,
        updateMenuItemPrice,
        updateMenuItemImage,
        updateMenuItem,
        addMenuItem,
        clearAllOrders,
        resetToDefaultData,
        createRandomTestOrder,
        createRandomBaristaOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export default OrderContext;
