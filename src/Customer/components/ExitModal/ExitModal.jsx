import React from 'react';
import { LogOut, X, AlertTriangle, ArrowLeft, ShieldAlert, ShoppingBag } from 'lucide-react';

export const ExitModal = ({
  isOpen,
  onClose,
  onConfirmExit,
  onSwitchToAdmin,
  cartCount,
  cartTotal,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D1A10]/60 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#E8D9C5] relative scale-100 animate-in zoom-in-95 duration-150">
        {/* Close X Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#7E6554] hover:text-[#382013] flex items-center justify-center transition-colors cursor-pointer border border-[#E8D9C5]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warning Icon Badge */}
        <div className="w-14 h-14 rounded-2xl bg-[#FAF5EA] border border-[#E8D9C5] text-[#7A4E2D] flex items-center justify-center mb-5 shadow-xs">
          <LogOut className="w-7 h-7 text-[#B88349]" />
        </div>

        {/* Modal Header */}
        <h3 className="text-xl sm:text-2xl font-bold text-[#2D1A10] tracking-tight font-serif">
          Exit Customer Kiosk?
        </h3>
        <p className="text-xs sm:text-sm text-[#7E6554] font-medium mt-1.5 leading-relaxed">
          Are you sure you want to exit your ordering session? Any unconfirmed items in your tray will be reset.
        </p>

        {/* Active Cart Warning if items exist */}
        {cartCount > 0 && (
          <div className="mt-4 p-3.5 bg-[#FAF5EA] rounded-2xl border border-[#E8D9C5] flex items-center justify-between text-xs text-[#382013]">
            <div className="flex items-center gap-2 font-bold">
              <ShoppingBag className="w-4 h-4 text-[#B88349] flex-shrink-0" />
              <span>{cartCount} item{cartCount > 1 ? 's' : ''} currently in tray</span>
            </div>
            <span className="font-mono font-bold text-[#7A4E2D]">${cartTotal.toFixed(2)}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          {/* Confirm Exit to Start */}
          <button
            onClick={() => {
              onConfirmExit();
              onClose();
            }}
            className="w-full bg-[#382013] hover:bg-[#25140A] active:scale-98 text-[#FAF5EA] font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md cursor-pointer border border-[#4E2E1D]"
          >
            <LogOut className="w-4 h-4 text-[#D4A373]" />
            <span>Yes, Exit to Start Screen</span>
          </button>

          {/* Switch to Admin Mode (Optional Staff Bypass) */}
          {onSwitchToAdmin && (
            <button
              onClick={() => {
                onSwitchToAdmin();
                onClose();
              }}
              className="w-full bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#382013] font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs transition-colors border border-[#E8D9C5] cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-[#7A4E2D]" />
              <span>Exit to Staff Station (Admin)</span>
            </button>
          )}

          {/* Cancel & Continue Ordering */}
          <button
            onClick={onClose}
            className="w-full bg-transparent hover:bg-[#FAF5EA] text-[#7E6554] hover:text-[#382013] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center text-xs transition-colors cursor-pointer"
          >
            Cancel & Continue Ordering
          </button>
        </div>
      </div>
    </div>
  );
};
