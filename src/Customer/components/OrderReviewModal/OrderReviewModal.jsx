import React from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Utensils,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Hash,
  Banknote,
  CheckCircle2,
} from 'lucide-react';

export const OrderReviewModal = ({
  isOpen,
  cartItems,
  cartTotal,
  diningOption,
  tableNumber,
  guestName,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
  onChangeDiningOption,
  onUpdateTableNumber,
  onUpdateGuestName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#2D1A10]/75 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 select-none overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full border border-[#E8D9C5] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#382013] text-[#FAF5EA] p-5 flex items-center justify-between border-b border-[#4E2E1D]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#4E2E1D] text-[#FAF5EA] border border-[#6B4029] flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5 text-[#D4A373]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#FAF5EA] font-serif">
                Review Your Order
              </h2>
              <p className="text-xs text-[#E8D9C5] font-medium">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your tray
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-[#FAF5EA]">
          {/* Dining Option & Table Selector */}
          <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-[#E8D9C5] space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">
                Dining Preference
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeDiningOption('dine_in')}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-bold text-xs uppercase cursor-pointer transition-all ${
                  diningOption === 'dine_in'
                    ? 'bg-[#382013] border-[#382013] text-[#FAF5EA] shadow-xs'
                    : 'bg-[#FAF5EA] border-[#E8D9C5] text-[#7A4E2D] hover:bg-[#F3E9D7]'
                }`}
              >
                <Utensils className="w-4 h-4 text-[#D4A373]" />
                <span>Eat In</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeDiningOption('takeout')}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-bold text-xs uppercase cursor-pointer transition-all ${
                  diningOption === 'takeout'
                    ? 'bg-[#382013] border-[#382013] text-[#FAF5EA] shadow-xs'
                    : 'bg-[#FAF5EA] border-[#E8D9C5] text-[#7A4E2D] hover:bg-[#F3E9D7]'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                <span>Take Out</span>
              </button>
            </div>

            {/* Table Badge if Dine In with QR table */}
            {diningOption === 'dine_in' && tableNumber && (
              <div className="flex items-center justify-between p-2.5 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-xs">
                <span className="font-bold text-[#382013] flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-[#B88349]" />
                  <span>Table #{tableNumber}</span>
                </span>
                <span className="text-[10px] text-[#7A4E2D] font-bold uppercase tracking-wider">
                  Linked via QR
                </span>
              </div>
            )}

            {/* Guest Name */}
            <div className="pt-1">
              <label className="text-[11px] font-bold text-[#7E6554] block mb-1">
                Guest Name (Optional):
              </label>
              <input
                type="text"
                placeholder="e.g. Alex"
                value={guestName || ''}
                onChange={(e) => onUpdateGuestName(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-xs font-bold text-[#2D1A10] focus:outline-none focus:ring-1 focus:ring-[#7A4E2D]"
              />
            </div>
          </div>

          {/* Itemized Order List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">
              Tray Items ({cartItems.length})
            </h3>

            <div className="space-y-2.5">
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#FFFDF9] p-3.5 sm:p-4 rounded-2xl border border-[#E8D9C5] flex items-start justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-[#FAF5EA] overflow-hidden flex-shrink-0 border border-[#E8D9C5]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs sm:text-sm text-[#2D1A10] leading-tight truncate font-serif">
                          {item.name}
                        </h4>
                        <span className="font-mono font-bold text-xs text-[#382013]">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>

                      {/* Customization Details */}
                      {item.notes && (
                        <p className="text-[11px] font-medium text-[#7E6554] bg-[#FAF5EA] p-1.5 rounded-lg border border-[#E8D9C5] line-clamp-2">
                          {item.notes}
                        </p>
                      )}

                      <div className="text-[11px] text-[#7E6554] font-semibold">
                        ${Number(item.price).toFixed(2)} each
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls & Remove */}
                  <div className="flex items-center gap-1.5 flex-shrink-0 self-center">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(index, item.qty - 1)}
                      className="w-7 h-7 rounded-lg bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#7A4E2D] font-bold text-xs flex items-center justify-center cursor-pointer transition-colors border border-[#E8D9C5]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-bold text-xs text-[#2D1A10]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(index, item.qty + 1)}
                      className="w-7 h-7 rounded-lg bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(index)}
                      className="w-7 h-7 rounded-lg text-[#7E6554] hover:text-[#7A4E2D] hover:bg-[#FAF5EA] flex items-center justify-center cursor-pointer transition-colors ml-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Notice Banner */}
          <div className="bg-[#FAF5EA] border border-[#E8D9C5] rounded-2xl p-3.5 sm:p-4 flex items-start gap-3 text-xs text-[#382013]">
            <Banknote className="w-5 h-5 text-[#B88349] flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#2D1A10] uppercase tracking-wide">
                Face-to-Face Payment at Counter
              </div>
              <p className="text-[#7E6554] font-medium mt-0.5 leading-relaxed">
                No online payment required. Tap <span className="font-bold text-[#382013]">Complete Order</span> to send your ticket directly to the kitchen, then pay at the cashier counter when called.
              </p>
            </div>
          </div>

          {/* Pricing Summary Breakdown */}
          <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-[#E8D9C5] space-y-2 shadow-xs">
            <div className="flex justify-between text-xs font-semibold text-[#7E6554]">
              <span>Subtotal</span>
              <span className="font-mono font-bold text-[#2D1A10]">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-[#7E6554]">
              <span>Payment Mode</span>
              <span className="font-bold text-[#7A4E2D]">Cash / Counter Payment</span>
            </div>
            <div className="border-t border-[#E8D9C5] pt-2 flex justify-between text-sm sm:text-base font-bold text-[#2D1A10]">
              <span className="font-serif">Total Amount to Pay</span>
              <span className="font-mono font-bold text-[#382013]">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#FFFDF9] border-t border-[#E8D9C5] p-4 sm:p-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="py-3 px-5 rounded-2xl border border-[#E8D9C5] text-[#7A4E2D] font-bold text-xs uppercase hover:bg-[#FAF5EA] cursor-pointer transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Add More Items</span>
          </button>

          <button
            type="button"
            id="btn-complete-order"
            onClick={onCompleteOrder}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-[#B88349] hover:bg-[#A3723D] active:bg-[#8F6233] active:scale-98 text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all border border-[#C9965E]"
          >
            <CheckCircle2 className="w-5 h-5 text-[#FAF5EA]" />
            <span>Complete Order</span>
          </button>
        </div>
      </div>
    </div>
  );
};
