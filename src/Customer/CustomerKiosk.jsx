import React, { useState, useMemo, useEffect } from 'react';
import { useOrders } from '../Admin/context/index.js';
import { getItemStation } from '../stationFilter.js';
import {
  CustomerHeader,
  WelcomeScreen,
  CategorySidebar,
  ProductGrid,
  ItemCustomizeModal,
  OrderReviewModal,
  OrderConfirmation,
  ExitModal,
} from './components/index.js';

export const CustomerKiosk = ({ onSwitchToAdmin, initialTable = null }) => {
  const { menuItems, addNewOrder } = useOrders();

  // Kiosk Flow States: 'welcome' | 'menu' | 'confirmed'
  const [screenStage, setScreenStage] = useState(initialTable ? 'menu' : 'welcome');
  const [diningOption, setDiningOption] = useState(initialTable ? 'dine_in' : 'dine_in');
  const [tableNumber, setTableNumber] = useState(initialTable || null);
  const [guestName, setGuestName] = useState('');

  // Update table if initialTable changes via URL navigation
  useEffect(() => {
    if (initialTable) {
      setTableNumber(initialTable);
      setDiningOption('dine_in');
      if (screenStage === 'welcome') {
        setScreenStage('menu');
      }
    }
  }, [initialTable, screenStage]);

  // Menu Navigation States
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart & Modals
  const [cartItems, setCartItems] = useState([]);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  // Placed Order for Confirmation Screen
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  // Filtered Menu Items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCat =
        selectedCategory === 'all' ? true : item.category === selectedCategory;
      const matchSearch = searchQuery.trim()
        ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return matchCat && matchSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  // Cart Totals
  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, it) => acc + it.qty, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, it) => acc + it.price * it.qty, 0);
  }, [cartItems]);

  // Handlers
  const handleSelectDiningOption = (option, table) => {
    setDiningOption(option);
    setTableNumber(table || initialTable);
    setScreenStage('menu');
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.menuItemId === newItem.menuItemId && i.notes === newItem.notes
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].qty += newItem.qty;
        return updated;
      }
      return [
        ...prev,
        {
          ...newItem,
          category: newItem.category || menuItems.find((m) => m.id === newItem.menuItemId)?.category,
          station: getItemStation(newItem),
        },
      ];
    });
  };

  const handleUpdateCartQty = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) =>
      prev.map((it, idx) => (idx === index ? { ...it, qty: newQty } : it))
    );
  };

  const handleRemoveCartItem = (index) => {
    setCartItems((prev) => {
      const updated = prev.filter((_, idx) => idx !== index);
      if (updated.length === 0) {
        setIsReviewOpen(false);
      }
      return updated;
    });
  };

  const handleClearCart = () => {
    if (cartItems.length > 0) {
      setIsExitModalOpen(true);
    } else {
      setScreenStage(initialTable ? 'menu' : 'welcome');
    }
  };

  const handleConfirmExit = () => {
    setCartItems([]);
    setSelectedCategory('all');
    setSearchQuery('');
    setScreenStage(initialTable ? 'menu' : 'welcome');
  };

  const handleDirectCompleteOrder = () => {
    // Generate Order payload for OrderContext
    const orderPayload = {
      orderType: diningOption,
      tableNumber:
        diningOption === 'dine_in'
          ? tableNumber || initialTable || 'Table 1'
          : null,
      guestName:
        guestName.trim() ||
        (diningOption === 'dine_in'
          ? `Table ${tableNumber || initialTable || '1'}`
          : 'Takeout Guest'),
      items: cartItems.map((it, index) => {
        const menuItem = menuItems.find((m) => m.id === it.menuItemId);
        const station = it.station || getItemStation(it) || getItemStation(menuItem);
        return {
          id: `it-${Date.now()}-${index}`,
          menuItemId: it.menuItemId,
          name: it.name,
          quantity: it.qty,
          price: it.price,
          category: it.category || menuItem?.category || 'mains',
          station: station,
          specialNotes: it.notes || '',
          done: false,
        };
      }),
      kitchenNotes: `${diningOption === 'dine_in' ? 'DINE-IN' : 'TAKEOUT'} · Self-Order Kiosk`,
      subtotal: cartTotal,
      tax: Number((cartTotal * 0.08).toFixed(2)),
      total: Number((cartTotal * 1.08).toFixed(2)),
      paymentMethod: 'counter',
      paymentStatus: 'unpaid',
    };

    // Dispatch to KDS & LocalStorage!
    const createdOrder = addNewOrder(orderPayload);

    // Save for confirmation receipt
    setLastPlacedOrder(createdOrder || orderPayload);

    // Reset Tray & Close Modal
    setCartItems([]);
    setIsReviewOpen(false);
    setScreenStage('confirmed');
  };

  const handleStartNewOrder = () => {
    setCartItems([]);
    setLastPlacedOrder(null);
    setSearchQuery('');
    setSelectedCategory('all');
    setScreenStage(initialTable ? 'menu' : 'welcome');
  };

  // Stage 1: Welcome Screen (Only if not locked to table)
  if (screenStage === 'welcome' && !initialTable) {
    return (
      <WelcomeScreen
        onSelectDiningOption={handleSelectDiningOption}
        onSwitchToAdmin={onSwitchToAdmin}
        initialTable={initialTable || tableNumber}
      />
    );
  }

  // Stage 3: Order Confirmation Screen
  if (screenStage === 'confirmed') {
    return (
      <OrderConfirmation
        order={lastPlacedOrder}
        onStartNewOrder={handleStartNewOrder}
        onSwitchToAdmin={onSwitchToAdmin}
      />
    );
  }

  // Stage 2: McDonald's Menu Kiosk View
  return (
    <div
      id="customer-kiosk-module"
      className="flex flex-col h-screen w-screen overflow-hidden bg-[#FAF5EA] font-sans"
    >
      {/* Top Navigation Bar */}
      <CustomerHeader
        diningOption={diningOption}
        tableNumber={tableNumber || initialTable}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => cartCount > 0 && setIsReviewOpen(true)}
        onCancelOrder={handleClearCart}
        onSwitchToAdmin={onSwitchToAdmin}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenExitModal={() => setIsExitModalOpen(true)}
      />

      {/* Main Kiosk Area: Sidebar + Products */}
      <div className="flex-1 flex overflow-hidden">
        <CategorySidebar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          menuItems={menuItems}
          onOpenExitModal={() => setIsExitModalOpen(true)}
        />

        <ProductGrid
          items={filteredItems}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectProduct={(item) => setCustomizingItem(item)}
          searchQuery={searchQuery}
        />
      </div>

      {/* Item Customizer Modal */}
      <ItemCustomizeModal
        isOpen={!!customizingItem}
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Order Review Modal */}
      <OrderReviewModal
        isOpen={isReviewOpen}
        cartItems={cartItems}
        cartTotal={cartTotal}
        diningOption={diningOption}
        tableNumber={tableNumber || initialTable}
        guestName={guestName}
        onClose={() => setIsReviewOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCompleteOrder={handleDirectCompleteOrder}
        onChangeDiningOption={setDiningOption}
        onUpdateTableNumber={setTableNumber}
        onUpdateGuestName={setGuestName}
      />

      {/* Exit Kiosk Pop-up Modal */}
      <ExitModal
        isOpen={isExitModalOpen}
        onClose={() => setIsExitModalOpen(false)}
        onConfirmExit={handleConfirmExit}
        onSwitchToAdmin={onSwitchToAdmin}
        cartCount={cartCount}
        cartTotal={cartTotal}
      />
    </div>
  );
};

export default CustomerKiosk;
