import React from 'react';
import { Minus, Plus, Utensils } from 'lucide-react';

export const NewOrderItemPicker = ({
  availableMenu,
  selectedItems,
  specialNotesPerItem,
  onQtyChange,
  onSpecialNoteChange,
}) => {
  return (
    <div className="md:col-span-7 space-y-3">
      <h3 className="text-[11px] font-bold text-[#7E6554] uppercase tracking-wider">
        2. Select Dishes & Quantities
      </h3>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {availableMenu.map((item) => {
          const qty = selectedItems[item.id] || 0;
          return (
            <div
              key={item.id}
              className={`p-3 rounded-xl border flex items-center gap-3 transition-colors ${
                qty > 0 ? 'bg-[#FAF5EA] border-[#B88349] shadow-xs' : 'bg-white border-[#E8D9C5]'
              }`}
            >
              {/* Item Photo Thumbnail */}
              <div className="w-12 h-12 rounded-lg bg-[#FAF5EA] overflow-hidden flex-shrink-0 border border-[#E8D9C5]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#7E6554]">
                    <Utensils className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs text-[#2D1A10] truncate">
                    {item.name}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#382013] flex-shrink-0">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
                <p className="text-[11px] text-[#7E6554] truncate">{item.description}</p>

                {qty > 0 && (
                  <input
                    type="text"
                    placeholder="Special instructions (e.g. No onions)..."
                    value={specialNotesPerItem[item.id] || ''}
                    onChange={(e) => onSpecialNoteChange(item.id, e.target.value)}
                    className="mt-1.5 w-full text-xs px-2.5 py-1 border border-[#E8D9C5] rounded-lg text-[#2D1A10] bg-white focus:outline-none focus:border-[#382013]"
                  />
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onQtyChange(item.id, -1)}
                  className="w-7 h-7 rounded-lg bg-[#FFFDF9] hover:bg-[#FAF5EA] border border-[#E8D9C5] text-[#7A4E2D] font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center font-bold text-xs text-[#2D1A10]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => onQtyChange(item.id, 1)}
                  className="w-7 h-7 rounded-lg bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-[#D4A373]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
