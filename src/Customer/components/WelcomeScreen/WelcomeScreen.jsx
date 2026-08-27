import React from 'react';
import { Utensils, ShoppingBag, Sparkles, ShieldAlert, ChevronRight } from 'lucide-react';
import { CafeLogo, CoffeeBeansIcon } from '../../../components/CafeLogo.jsx';

export const WelcomeScreen = ({ onSelectDiningOption, onSwitchToAdmin, initialTable = null }) => {
  const handleStart = (type) => {
    if (type === 'dine_in') {
      onSelectDiningOption('dine_in', initialTable || null);
    } else {
      onSelectDiningOption('takeout', null);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5EA] text-[#2D1A10] flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden font-sans">
      {/* Top Bar: Brand & Staff Toggle */}
      <div className="relative z-10 flex items-center justify-between">
        <CafeLogo variant="full" />

        <button
          onClick={onSwitchToAdmin}
          className="bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#382013] text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-2 border border-[#E8D9C5] shadow-xs cursor-pointer transition-colors"
        >
          <ShieldAlert className="w-4 h-4 text-[#7A4E2D]" />
          <span>Staff / Admin Station</span>
        </button>
      </div>

      {/* Center Main Attract Hero */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center my-auto py-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E8D9C5] text-[#7A4E2D] font-bold text-xs uppercase tracking-wider mb-6 shadow-xs">
          <CoffeeBeansIcon className="w-4 h-4" />
          <span>{initialTable ? `Dine In • Table #${initialTable}` : 'Tu Tia Favorita • Artisan Cafe & Kitchen'}</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#2D1A10] leading-tight mb-4">
          Where will you be dining today?
        </h2>
        <p className="text-base sm:text-lg text-[#7E6554] font-medium max-w-xl mx-auto mb-10">
          Select your dining option to explore our artisan coffees, signature mains, and delicious pastries freshly prepared to order.
        </p>

        {/* Dual Dining Cards: Eat-In vs Take-Out */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Eat In Option */}
          <button
            id="btn-kiosk-eat-in"
            onClick={() => handleStart('dine_in')}
            className="group bg-[#FFFDF9] hover:bg-[#FAF5EA] text-[#2D1A10] rounded-3xl p-8 shadow-md hover:shadow-xl border-2 border-[#E8D9C5] hover:border-[#B88349] transition-all duration-200 transform hover:-translate-y-1 active:scale-98 flex flex-col items-center justify-between text-center cursor-pointer min-h-[270px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#FAF5EA] text-[#382013] border border-[#E8D9C5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-2xs">
              <Utensils className="w-10 h-10 text-[#7A4E2D]" />
            </div>
            <div className="space-y-1">
              <span className="font-serif text-3xl font-bold text-[#2D1A10] tracking-tight block">
                Dine In
              </span>
              <p className="text-xs text-[#7E6554] font-medium">
                {initialTable ? `Ordering for Table #${initialTable}` : 'Enjoy in our cozy cafe lounge with table service'}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#382013] group-hover:text-[#B88349] group-hover:translate-x-1 transition-all">
              <span>Start Dining In</span>
              <ChevronRight className="w-4 h-4 text-[#B88349]" />
            </div>
          </button>

          {/* Take Out Option */}
          <button
            id="btn-kiosk-take-out"
            onClick={() => handleStart('takeout')}
            className="group bg-[#FFFDF9] hover:bg-[#FAF5EA] text-[#2D1A10] rounded-3xl p-8 shadow-md hover:shadow-xl border-2 border-[#E8D9C5] hover:border-[#B88349] transition-all duration-200 transform hover:-translate-y-1 active:scale-98 flex flex-col items-center justify-between text-center cursor-pointer min-h-[270px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#FAF5EA] text-[#382013] border border-[#E8D9C5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-2xs">
              <ShoppingBag className="w-10 h-10 text-[#7A4E2D]" />
            </div>
            <div className="space-y-1">
              <span className="font-serif text-3xl font-bold text-[#2D1A10] tracking-tight block">
                Take Out
              </span>
              <p className="text-xs text-[#7E6554] font-medium">
                Packaged securely in cafe carrier bags ready to take with you
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#382013] group-hover:text-[#B88349] group-hover:translate-x-1 transition-all">
              <span>Start Take Out</span>
              <ChevronRight className="w-4 h-4 text-[#B88349]" />
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Kiosk Footer Banner */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#7E6554] border-t border-[#E8D9C5] pt-4">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <CoffeeBeansIcon className="w-3.5 h-3.5 text-[#B88349]" /> 100% Specialty Roasted Beans
          </span>
          <span>⚡ Live Kitchen & Barista Dispatch</span>
          <span>💳 Contactless & Table Ready</span>
        </div>
        <div className="text-right text-[11px] text-[#7E6554]">
          1164 J. Felipe Blvd. Sta. Cruz, Cavite City
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
