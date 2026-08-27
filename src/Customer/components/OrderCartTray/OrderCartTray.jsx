import React from 'react';
import { ShoppingBag, ArrowRight, Trash2, X } from 'lucide-react';

export const OrderCartTray = ({
  cartItems,
  cartTotal,
  cartCount,
  onReviewOrder,
  onClearCart,
  onOpenCart,
}) => {
  if (cartCount === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 bg-[#382013] text-[#FAF5EA] border-t border-[#4E2E1D] p-3 sm:p-4 shadow-2xl z-40 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Cancel/Clear Order */}
        <button
          type="button"
          onClick={onClearCart}
          className="bg-[#4E2E1D] hover:bg-[#5F3824] text-[#E8D9C5] hover:text-[#FAF5EA] p-2.5 sm:px-3 sm:py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors flex-shrink-0 border border-[#6B4029]"
        >
          <Trash2 className="w-4 h-4 text-[#D4A373]" />
          <span className="hidden sm:inline">Cancel Order</span>
        </button>

        {/* Center: Scrollable Item Chips */}
        <div
          onClick={onOpenCart}
          className="flex-1 flex items-center gap-2 overflow-x-auto py-1 px-2 cursor-pointer max-h-14 scrollbar-none"
        >
          {cartItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#4E2E1D]/90 border border-[#6B4029] rounded-xl p-1.5 pr-2.5 flex items-center gap-2 flex-shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-[#2D1A10] overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-[#FAF5EA] truncate max-w-[110px]">
                  {item.name}
                </div>
                <div className="text-[10px] font-extrabold text-[#D4A373]">
                  {item.qty}x · ${(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Total & Review Button */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="text-right hidden xs:block">
            <span className="text-[10px] font-bold text-[#E8D9C5] uppercase tracking-wider block">
              Total ({cartCount} {cartCount === 1 ? 'item' : 'items'})
            </span>
            <span className="text-lg sm:text-xl font-bold text-[#FAF5EA] font-mono">
              ${cartTotal.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            id="btn-kiosk-checkout"
            onClick={onReviewOrder}
            className="bg-[#B88349] hover:bg-[#A3723D] active:bg-[#8F6233] active:scale-98 text-white px-5 sm:px-8 py-3 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2.5 shadow-md cursor-pointer transition-all border border-[#C9965E]"
          >
            <span>Review & Pay</span>
            <ArrowRight className="w-4 h-4 text-[#FAF5EA]" />
          </button>
        </div>
      </div>
    </div>
  );
};
