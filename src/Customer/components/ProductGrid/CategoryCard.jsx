import React from 'react';
import {
  UtensilsCrossed,
  Soup,
  Sparkles,
  Coffee,
  Cake,
  CakeSlice,
  Utensils,
  CheckCircle2,
  ChevronRight,
  Flame,
} from 'lucide-react';

const ICON_COMPONENTS = {
  mains: UtensilsCrossed,
  starters: Soup,
  sides: Sparkles,
  drinks: Coffee,
  desserts: Cake,
};

export const CategoryCard = ({ category, items, onSelectCategory }) => {
  const IconComponent = ICON_COMPONENTS[category.id] || Utensils;
  const itemCount = items.length;
  const availableCount = items.filter((it) => it.isAvailable !== false).length;
  const isAllAvailable = availableCount === itemCount && itemCount > 0;

  return (
    <div
      onClick={() => onSelectCategory(category.id)}
      className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs hover:shadow-lg hover:border-slate-300 transition-all duration-200 cursor-pointer flex flex-col justify-between select-none"
    >
      {/* Top Bar: Icon and Count Pill */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <IconComponent className="w-5 h-5" />
          </div>
          <span className="bg-slate-100/90 text-slate-700 font-semibold text-xs px-3 py-1 rounded-full border border-slate-200/60">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Hero Banner with Metallic/Slate Gradient & Large Watermark */}
        <div className="w-full h-36 sm:h-40 rounded-2xl relative overflow-hidden bg-gradient-to-b from-slate-200 via-slate-300 to-slate-700 flex items-center justify-center shadow-inner mb-4">
          {/* Subtle Background Texture & Large Watermark */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-slate-900/10 pointer-events-none" />
          
          <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-widest text-slate-400/60 uppercase select-none group-hover:scale-105 transition-transform duration-300">
            {category.watermark || category.shortLabel || category.id}
          </span>

          {/* Banner Label (Bottom Left) */}
          <div className="absolute bottom-3 left-4 text-white font-extrabold text-base sm:text-lg drop-shadow-md">
            {category.shortLabel || category.label}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 min-h-[34px]">
          {category.desc}
        </p>
      </div>

      {/* Card Footer: Availability & Action Link */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-emerald-600">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <span>
            {isAllAvailable
              ? 'All available'
              : availableCount > 0
              ? `${availableCount} available`
              : 'Out of stock'}
          </span>
        </div>

        <div className="flex items-center gap-1 font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
          <span>Open {category.shortLabel || category.label}</span>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </div>
  );
};
