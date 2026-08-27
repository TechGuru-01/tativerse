import React from 'react';
import {
  Sparkles,
  Flame,
  Utensils,
  Soup,
  Coffee,
  CakeSlice,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { CUSTOMER_CATEGORIES } from '../../constants/customerConstants.js';

const ICON_MAP = {
  Sparkles: Sparkles,
  Flame: Flame,
  Utensils: Utensils,
  Soup: Soup,
  Coffee: Coffee,
  CakeSlice: CakeSlice,
};

export const CategorySidebar = ({
  selectedCategory,
  onSelectCategory,
  menuItems,
  onOpenExitModal,
}) => {
  return (
    <aside className="w-28 sm:w-48 md:w-56 lg:w-64 xl:w-72 bg-[#FFFDF9] text-[#2D1A10] flex-shrink-0 flex flex-col justify-between py-5 border-r border-[#E8D9C5] overflow-y-auto select-none">
      <div className="space-y-2 px-2.5 sm:px-3">
        <div className="px-2 pb-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#7E6554] hidden sm:block">
          Menu Categories
        </div>

        {CUSTOMER_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const IconComp = ICON_MAP[cat.icon] || Sparkles;
          const count =
            cat.id === 'all'
              ? menuItems.length
              : menuItems.filter((m) => m.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full p-2.5 sm:p-3 md:p-3.5 rounded-2xl flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3.5 transition-all cursor-pointer text-center sm:text-left relative ${
                isActive
                  ? 'bg-[#382013] text-[#FAF5EA] font-bold shadow-md'
                  : 'bg-[#FAF5EA]/80 hover:bg-[#FAF5EA] text-[#7A4E2D] hover:text-[#382013] font-semibold border border-[#E8D9C5]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform ${
                  isActive
                    ? 'bg-[#B88349] text-white shadow-xs scale-105 font-bold'
                    : 'bg-[#FFFDF9] text-[#7A4E2D] border border-[#E8D9C5] shadow-2xs'
                }`}
              >
                <IconComp className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[11px] sm:text-xs md:text-sm font-bold leading-tight truncate">
                  {cat.label}
                </div>
                <div
                  className={`text-[10px] sm:text-xs font-medium hidden sm:block ${
                    isActive ? 'text-[#D4A373]' : 'text-[#7E6554]'
                  }`}
                >
                  {count} {count === 1 ? 'dish' : 'dishes'}
                </div>
              </div>

              {cat.badge && (
                <span
                  className={`hidden md:inline-block text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-[#B88349]/30 text-[#FAF5EA] border border-[#B88349]/50'
                      : 'bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5]'
                  }`}
                >
                  {cat.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer in Sidebar: Exit Button & Quick Tip */}
      <div className="px-3 pt-4 border-t border-[#E8D9C5] space-y-2.5">
        {onOpenExitModal && (
          <button
            onClick={onOpenExitModal}
            className="w-full bg-[#FAF5EA] hover:bg-rose-50 text-[#7E6554] hover:text-rose-700 border border-[#E8D9C5] hover:border-rose-200 py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Exit Kiosk</span>
          </button>
        )}

        <div className="bg-[#FAF5EA] rounded-xl p-3 text-[11px] text-[#7E6554] space-y-1 border border-[#E8D9C5] hidden sm:block">
          <p className="font-bold text-[#2D1A10]">💡 Quick Tip</p>
          <p className="leading-tight text-[#7E6554]">Tap any item to customize meals, sauces, or add notes.</p>
        </div>
      </div>
    </aside>
  );
};
