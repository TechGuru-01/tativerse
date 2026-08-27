import React, { useState } from 'react';
import { Plus, Clock, Sparkles, X, ChevronRight, Image as ImageIcon } from 'lucide-react';

export const ProductCard = ({ item, onSelectProduct }) => {
  const [imgError, setImgError] = useState(false);
  const isAvailable = item.isAvailable !== false;

  return (
    <div
      id={`kiosk-product-${item.id}`}
      onClick={() => isAvailable && onSelectProduct(item)}
      className={`group bg-[#FFFDF9] rounded-3xl border transition-all flex flex-col justify-between overflow-hidden shadow-xs select-none ${
        isAvailable
          ? 'border-[#E8D9C5] hover:border-[#B88349] hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:scale-[0.99]'
          : 'border-[#E8D9C5] opacity-60 cursor-not-allowed bg-[#FAF5EA]'
      }`}
    >
      <div>
        {/* Food Photo Header */}
        <div className="relative w-full h-44 sm:h-48 bg-[#FAF5EA] overflow-hidden">
          {item.image && !imgError ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                !isAvailable ? 'grayscale contrast-75' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#7E6554] gap-1 bg-[#FAF5EA]">
              <ImageIcon className="w-8 h-8 text-[#7E6554]" />
              <span className="text-[10px] font-bold uppercase">{item.name}</span>
            </div>
          )}

          {/* Sold Out Dark Overlay */}
          {!isAvailable && (
            <div className="absolute inset-0 bg-[#382013]/70 backdrop-blur-[2px] flex items-center justify-center p-2 text-center">
              <span className="bg-rose-600 text-white font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                <X className="w-4 h-4" /> Currently Sold Out
              </span>
            </div>
          )}

          {/* Category Pill */}
          <div className="absolute top-3 left-3">
            <span className="bg-[#382013]/90 backdrop-blur-xs text-[#FAF5EA] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-xs border border-[#7A4E2D]/40">
              {item.category}
            </span>
          </div>

          {/* Prep Time */}
          <div className="absolute top-3 right-3">
            <span className="bg-[#FFFDF9]/95 backdrop-blur-xs text-[#382013] text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs border border-[#E8D9C5]">
              <Clock className="w-3 h-3 text-[#7A4E2D]" />
              {item.prepTimeMinutes || 10}m
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-sm sm:text-base text-[#2D1A10] leading-snug line-clamp-1 group-hover:text-[#7A4E2D] transition-colors">
              {item.name}
            </h3>
          </div>

          <p className="text-xs text-[#7E6554] line-clamp-2 leading-relaxed font-medium">
            {item.description}
          </p>
        </div>
      </div>

      {/* Footer Price & Add Button */}
      <div className="p-4 sm:p-5 pt-0">
        <div className="pt-3 border-t border-[#E8D9C5] flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold text-[#7E6554] uppercase tracking-wider block">
              Price
            </span>
            <span className="text-base sm:text-lg font-mono font-bold text-[#382013]">
              ${Number(item.price).toFixed(2)}
            </span>
          </div>

          {isAvailable ? (
            <button
              type="button"
              className="bg-[#382013] group-hover:bg-[#25140A] active:bg-[#1A0D07] text-[#FAF5EA] font-bold text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <span>Customize</span>
              <Plus className="w-3.5 h-3.5 text-[#D4A373]" />
            </button>
          ) : (
            <span className="text-xs font-bold text-[#7E6554] bg-[#FAF5EA] px-3 py-1.5 rounded-xl border border-[#E8D9C5]">
              Unavailable
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
