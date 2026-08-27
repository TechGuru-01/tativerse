import React from 'react';
import {
  Search,
  ShoppingBag,
  ShieldAlert,
  LogOut,
} from 'lucide-react';
import { CafeLogo } from '../../../components/CafeLogo.jsx';

export const CustomerHeader = ({
  diningOption,
  tableNumber,
  cartCount,
  cartTotal,
  onOpenCart,
  onCancelOrder,
  onSwitchToAdmin,
  searchQuery,
  onSearchChange,
  onOpenExitModal,
}) => {
  return (
    <header className="bg-[#FFFDF9] text-[#2D1A10] px-4 sm:px-8 py-3 border-b border-[#E8D9C5] shadow-xs flex items-center justify-between gap-3 md:gap-6 sticky top-0 z-30 select-none min-h-[70px]">
      {/* Brand, Dining Info & Exit Button */}
      <div className="flex items-center gap-2.5 sm:gap-4 flex-shrink-0">
        {/* Prominent Exit Kiosk Button */}
        <button
          onClick={onOpenExitModal}
          title="Exit Kiosk / Return to start screen"
          className="bg-[#FAF5EA] hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-[#7E6554] border border-[#E8D9C5] px-3 sm:px-3.5 py-2 rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs font-bold transition-all cursor-pointer shadow-2xs group"
        >
          <LogOut className="w-4 h-4 text-[#7A4E2D] group-hover:text-red-600 group-hover:scale-110 transition-transform" />
          <span className="font-bold uppercase tracking-wide text-[11px] sm:text-xs">
            Exit
          </span>
        </button>

        {/* Brand Icon & Table Info */}
        <div className="flex items-center gap-3 border-l border-[#E8D9C5] pl-3 sm:pl-4">
          <CafeLogo variant="compact" />
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#FAF5EA] text-[#382013] border border-[#E8D9C5] text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                {diningOption === 'dine_in' ? 'Dine In' : 'Take Out'}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#7E6554]">
              {tableNumber ? `Table #${tableNumber}` : 'Tu Tia Favorita • Self-Service Kiosk'}
            </p>
          </div>
        </div>
      </div>

      {/* Clean Search Bar */}
      <div className="flex-1 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-1 sm:mx-2 hidden sm:block relative">
        <Search className="w-4 h-4 text-[#7E6554] absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search artisan coffees, mains, pastries, snacks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-14 py-2.5 bg-[#FAF5EA] focus:bg-[#FFFDF9] text-xs font-semibold text-[#2D1A10] placeholder:text-[#7E6554]/70 rounded-xl border border-[#E8D9C5] focus:border-[#382013] focus:ring-2 focus:ring-[#382013]/10 focus:outline-none transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-2 text-[10px] font-bold bg-[#E8D9C5] text-[#382013] px-2 py-1 rounded-md hover:bg-[#D4A373] cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Action Controls: Staff KDS & Cart Tray */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        {/* Switch to Admin Mode Button */}
        {onSwitchToAdmin && (
          <button
            onClick={onSwitchToAdmin}
            title="Switch to Admin Station"
            className="bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#382013] text-xs font-bold px-3 sm:px-3.5 py-2.5 rounded-xl hidden md:flex items-center gap-1.5 border border-[#E8D9C5] shadow-2xs transition-colors cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4 text-[#7A4E2D]" />
            <span>Staff Station</span>
          </button>
        )}

        {/* View Order Tray Button */}
        <button
          onClick={onOpenCart}
          className="bg-[#382013] hover:bg-[#25140A] active:scale-98 text-[#FAF5EA] px-3.5 sm:px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 sm:gap-2.5 shadow-md transition-all cursor-pointer relative"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#B88349] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            )}
          </div>
          <span className="hidden xs:inline">My Tray</span>
          <span className="bg-[#25140A] text-[#FAF5EA] px-2.5 py-0.5 rounded-md font-mono text-xs border border-[#7A4E2D]/40">
            ${cartTotal.toFixed(2)}
          </span>
        </button>
      </div>
    </header>
  );
};
