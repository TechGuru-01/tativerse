import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { X, Check } from 'lucide-react';
import { NewOrderDetailsForm } from './NewOrderDetailsForm.jsx';
import { NewOrderItemPicker } from './NewOrderItemPicker.jsx';

export const NewOrderModal = ({ isOpen, onClose }) => {
  const { menuItems, addNewOrder, setActiveTab } = useOrders();

  const [tableNumber, setTableNumber] = useState('Table 3');
  const [serverName, setServerName] = useState('Sarah M.');
  const [guestCount, setGuestCount] = useState(2);
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [selectedItems, setSelectedItems] = useState({});
  const [specialNotesPerItem, setSpecialNotesPerItem] = useState({});

  if (!isOpen) return null;

  const handleQtyChange = (menuId, delta) => {
    setSelectedItems((prev) => {
      const current = prev[menuId] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[menuId];
        return copy;
      }
      return { ...prev, [menuId]: next };
    });
  };

  const handleSpecialNoteChange = (menuId, note) => {
    setSpecialNotesPerItem((prev) => ({
      ...prev,
      [menuId]: note,
    }));
  };

  const availableMenu = menuItems.filter((m) => m.isAvailable);

  const calculateSubtotal = () => {
    let sum = 0;
    Object.entries(selectedItems).forEach(([menuId, qty]) => {
      const item = menuItems.find((m) => m.id === menuId);
      if (item) sum += item.price * Number(qty);
    });
    return sum;
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const itemCount = Object.values(selectedItems).reduce((a, b) => a + b, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(selectedItems).length === 0) {
      return;
    }

    const items = Object.entries(selectedItems).map(([menuId, qty]) => {
      const menuItem = menuItems.find((m) => m.id === menuId);
      return {
        id: `item-${Date.now()}-${menuId}`,
        menuItemId: menuItem.id,
        name: menuItem.name,
        quantity: Number(qty),
        price: menuItem.price,
        category: menuItem.category,
        specialNotes: specialNotesPerItem[menuId] || undefined,
        done: false,
      };
    });

    addNewOrder({
      tableNumber,
      orderType: tableNumber.includes('Takeout') ? 'takeout' : 'dine_in',
      guestCount,
      serverName,
      kitchenNotes: kitchenNotes.trim() || undefined,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
    });

    // Reset & close & navigate to received queue
    setSelectedItems({});
    setSpecialNotesPerItem({});
    setKitchenNotes('');
    onClose();
    setActiveTab('received');
  };

  return (
    <div className="fixed inset-0 bg-[#382013]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-[#E8D9C5] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#FFFDF9] border-b border-[#E8D9C5] p-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#2D1A10] font-serif">New Order</h2>
            <p className="text-xs text-[#7E6554]">Send order to Kitchen & Barista queues</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#7E6554] hover:text-[#2D1A10] rounded-xl hover:bg-[#FAF5EA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#FFFDF9]">
          <NewOrderDetailsForm
            tableNumber={tableNumber}
            setTableNumber={setTableNumber}
            serverName={serverName}
            setServerName={setServerName}
            guestCount={guestCount}
            setGuestCount={setGuestCount}
            kitchenNotes={kitchenNotes}
            setKitchenNotes={setKitchenNotes}
            subtotal={subtotal}
            tax={tax}
            total={total}
            itemCount={itemCount}
          />

          <NewOrderItemPicker
            availableMenu={availableMenu}
            selectedItems={selectedItems}
            specialNotesPerItem={specialNotesPerItem}
            onQtyChange={handleQtyChange}
            onSpecialNoteChange={handleSpecialNoteChange}
          />
        </form>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF5EA] border-t border-[#E8D9C5] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#E8D9C5] bg-[#FFFDF9] text-[#7E6554] font-medium text-xs hover:bg-[#FAF5EA] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            id="btn-submit-kitchen-ticket"
            type="button"
            onClick={handleSubmit}
            className="bg-[#382013] hover:bg-[#25140A] active:bg-[#1A0D07] text-[#FAF5EA] font-bold py-2.5 px-5 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
          >
            <Check className="w-4 h-4 text-[#D4A373]" />
            <span>Send Order (${total.toFixed(2)})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
