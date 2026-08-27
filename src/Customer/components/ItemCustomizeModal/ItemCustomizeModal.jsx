import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Check,
  Sparkles,
  ShoppingBag,
  Clock,
  Utensils,
} from 'lucide-react';
import {
  MEAL_UPGRADE_OPTIONS,
  CUSTOMIZATION_ADDONS,
  REMOVAL_OPTIONS,
} from '../../constants/customerConstants.js';

export const ItemCustomizeModal = ({ isOpen, item, onClose, onAddToCart }) => {
  if (!isOpen || !item) return null;

  const [mealType, setMealType] = useState('solo');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedRemovals, setSelectedRemovals] = useState([]);
  const [drinkChoice, setDrinkChoice] = useState('Fresh Lemonade');
  const [specialNote, setSpecialNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Price calculations
  const basePrice = Number(item.price);
  const mealUpgradePrice =
    MEAL_UPGRADE_OPTIONS.find((m) => m.id === mealType)?.price || 0;
  const addonsPrice = selectedAddons.reduce((acc, addonId) => {
    const addon = CUSTOMIZATION_ADDONS.find((a) => a.id === addonId);
    return acc + (addon ? addon.price : 0);
  }, 0);

  const unitPrice = basePrice + mealUpgradePrice + addonsPrice;
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const toggleRemoval = (remId) => {
    setSelectedRemovals((prev) =>
      prev.includes(remId)
        ? prev.filter((id) => id !== remId)
        : [...prev, remId]
    );
  };

  const handleAdd = () => {
    const addonNames = selectedAddons
      .map((id) => CUSTOMIZATION_ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean);

    const removalNames = selectedRemovals
      .map((id) => REMOVAL_OPTIONS.find((r) => r.id === id)?.name)
      .filter(Boolean);

    const mealName =
      MEAL_UPGRADE_OPTIONS.find((m) => m.id === mealType)?.name || '';

    // Build structured notes
    const noteParts = [];
    if (mealType !== 'solo') {
      noteParts.push(`[${mealName} - Drink: ${drinkChoice}]`);
    }
    if (addonNames.length > 0) {
      noteParts.push(`Extra: ${addonNames.join(', ')}`);
    }
    if (removalNames.length > 0) {
      noteParts.push(`Omit: ${removalNames.join(', ')}`);
    }
    if (specialNote.trim()) {
      noteParts.push(`Note: ${specialNote.trim()}`);
    }

    onAddToCart({
      menuItemId: item.id,
      name: mealType !== 'solo' ? `${item.name} (${mealType === 'large_combo' ? 'Large Meal' : 'Meal'})` : item.name,
      basePrice: unitPrice,
      price: unitPrice,
      qty: quantity,
      image: item.image,
      category: item.category,
      customizations: {
        mealType,
        addons: addonNames,
        removals: removalNames,
        drinkChoice: mealType !== 'solo' ? drinkChoice : null,
      },
      notes: noteParts.join(' | '),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#2D1A10]/70 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 select-none overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full border border-[#E8D9C5] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="relative bg-[#382013] text-[#FAF5EA] p-4 sm:p-6 flex items-center justify-between border-b border-[#4E2E1D]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#2D1A10] flex-shrink-0 border border-[#6B4029]">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373] bg-[#FAF5EA]/10 border border-[#FAF5EA]/20 px-2 py-0.5 rounded-md">
                {item.category}
              </span>
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight uppercase leading-tight mt-1 text-[#FAF5EA] font-serif">
                {item.name}
              </h2>
              <p className="text-xs text-[#E8D9C5] line-clamp-1 font-medium mt-0.5">
                {item.description}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#4E2E1D] hover:bg-[#5F3824] text-[#E8D9C5] hover:text-[#FAF5EA] flex items-center justify-center cursor-pointer transition-colors border border-[#6B4029]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Customization Options */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-[#FAF5EA]">
          {/* Section 1: Meal Upgrade Options */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#382013] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B88349]" />
                <span>1. Make it a Meal / Combo</span>
              </h3>
              <span className="text-[11px] font-bold text-[#7E6554]">Choose One</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {MEAL_UPGRADE_OPTIONS.map((opt) => {
                const isSelected = mealType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMealType(opt.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#382013] border-[#382013] text-[#FAF5EA] shadow-sm'
                        : 'bg-[#FFFDF9] border-[#E8D9C5] hover:border-[#B88349] text-[#7A4E2D]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-bold text-xs ${isSelected ? 'text-[#FAF5EA]' : 'text-[#2D1A10]'}`}>
                          {opt.name}
                        </span>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-[#B88349] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <p className={`text-[11px] leading-snug ${isSelected ? 'text-[#E8D9C5]' : 'text-[#7E6554]'}`}>{opt.desc}</p>
                    </div>
                    <div className={`mt-2 font-mono font-bold text-xs ${isSelected ? 'text-[#D4A373]' : 'text-[#382013]'}`}>
                      {opt.price === 0 ? 'Included' : `+$${opt.price.toFixed(2)}`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Drink Choice if Meal Selected */}
            {mealType !== 'solo' && (
              <div className="bg-[#FFFDF9] border border-[#E8D9C5] p-3 rounded-2xl space-y-2 mt-2">
                <label className="text-xs font-bold uppercase text-[#382013] block">
                  Select Beverage:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Fresh Lemonade', 'Craft Soda', 'Iced Tea'].map((drink) => (
                    <button
                      key={drink}
                      type="button"
                      onClick={() => setDrinkChoice(drink)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer text-center ${
                        drinkChoice === drink
                          ? 'bg-[#382013] text-[#FAF5EA] border-[#382013] shadow-xs'
                          : 'bg-[#FAF5EA] text-[#7A4E2D] border-[#E8D9C5] hover:bg-[#F3E9D7]'
                      }`}
                    >
                      {drink}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Add-Ons & Extras */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#382013]">
              2. Add Extra Toppings & Extras
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CUSTOMIZATION_ADDONS.map((addon) => {
                const isSelected = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F3E9D7] border-[#B88349] text-[#2D1A10] shadow-xs'
                        : 'bg-[#FFFDF9] border-[#E8D9C5] hover:border-[#B88349] text-[#7A4E2D]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#382013] border-[#382013] text-[#FAF5EA]'
                            : 'border-[#E8D9C5] bg-[#FAF5EA]'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span className="font-bold text-xs">{addon.name}</span>
                    </div>
                    <span className="font-mono font-bold text-xs text-[#382013]">
                      +${addon.price.toFixed(2)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Special Customizations (Removals) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#382013]">
              3. Special Preferences (Omit / Modify)
            </h3>
            <div className="flex flex-wrap gap-2">
              {REMOVAL_OPTIONS.map((rem) => {
                const isSelected = selectedRemovals.includes(rem.id);
                return (
                  <button
                    key={rem.id}
                    type="button"
                    onClick={() => toggleRemoval(rem.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#382013] text-[#FAF5EA] border-[#382013] shadow-xs'
                        : 'bg-[#FFFDF9] text-[#7A4E2D] border-[#E8D9C5] hover:border-[#B88349]'
                    }`}
                  >
                    <span>{rem.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#D4A373]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special Kitchen Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#382013] block">
              4. Additional Kitchen Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Well done, extra crispy, sauce on the side..."
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FFFDF9] border border-[#E8D9C5] rounded-xl text-xs text-[#2D1A10] focus:outline-none focus:ring-1 focus:ring-[#7A4E2D]"
            />
          </div>
        </div>

        {/* Modal Footer: Qty & Big Add Button */}
        <div className="bg-[#FFFDF9] border-t border-[#E8D9C5] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-[#FAF5EA] p-1.5 rounded-2xl w-full sm:w-auto justify-between sm:justify-start border border-[#E8D9C5]">
            <span className="text-xs font-bold text-[#7E6554] px-2">Quantity:</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-xl bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#382013] font-bold text-sm flex items-center justify-center cursor-pointer shadow-xs border border-[#E8D9C5]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-sm text-[#2D1A10]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-xl bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold text-sm flex items-center justify-center cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Big Add Button */}
          <button
            type="button"
            id="btn-add-to-cart"
            onClick={handleAdd}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-2xl bg-[#B88349] hover:bg-[#A3723D] active:bg-[#8F6233] active:scale-98 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-md cursor-pointer transition-colors border border-[#C9965E]"
          >
            <ShoppingBag className="w-5 h-5 text-[#FAF5EA]" />
            <span>Add to Order</span>
            <span className="bg-[#382013] text-[#FAF5EA] px-2.5 py-1 rounded-xl text-xs font-mono font-bold">
              ${totalPrice.toFixed(2)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
