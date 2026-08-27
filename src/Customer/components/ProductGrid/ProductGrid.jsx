import React from 'react';
import { ProductCard } from './ProductCard.jsx';
import { BentoCategoryGrid } from './BentoCategoryGrid.jsx';
import { BestSellersHero } from './BestSellersHero.jsx';
import {
  UtensilsCrossed,
  ArrowLeft,
  Search,
  LayoutGrid,
} from 'lucide-react';

const CATEGORIES_DATA = [
  {
    id: 'mains',
    shortLabel: 'Mains',
    label: 'Main Entrees',
    watermark: 'MAINS',
    desc: 'Burgers, steaks, pasta, seafood and signature dinner entrees.',
  },
  {
    id: 'starters',
    shortLabel: 'Starters',
    label: 'Appetizers & Starters',
    watermark: 'STARTERS',
    desc: 'Appetizers, wings, garlic bread and shareable platters.',
  },
  {
    id: 'sides',
    shortLabel: 'Sides',
    label: 'Sides & Fries',
    watermark: 'SIDES',
    desc: 'French fries, onion rings, salads and side sauces.',
  },
  {
    id: 'drinks',
    shortLabel: 'Drinks',
    label: 'Beverages & Drinks',
    watermark: 'DRINKS',
    desc: 'Fresh lemonades, sodas, iced teas and draft craft beers.',
  },
  {
    id: 'desserts',
    shortLabel: 'Desserts',
    label: 'Desserts & Sweets',
    watermark: 'DESSERTS',
    desc: 'Lava cakes, cheesecakes, ice cream and sweet treats.',
  },
];

export const ProductGrid = ({
  items,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  searchQuery,
}) => {
  // 1. If searching, show direct product search results in a 3-per-row grid
  if (searchQuery && searchQuery.trim().length > 0) {
    if (items.length === 0) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-[#FFFDF9] rounded-2xl border border-[#E8D9C5] m-6 shadow-xs select-none">
          <div className="w-16 h-16 rounded-2xl bg-[#FAF5EA] text-[#7E6554] flex items-center justify-center mb-4 border border-[#E8D9C5]">
            <UtensilsCrossed className="w-8 h-8 text-[#7A4E2D]" />
          </div>
          <h3 className="text-lg font-bold text-[#2D1A10] mb-1 font-serif">No items found</h3>
          <p className="text-xs text-[#7E6554] max-w-sm">
            We couldn't find anything matching "{searchQuery}". Try a different keyword or check categories.
          </p>
        </div>
      );
    }

    return (
      <div className="flex-1 p-5 md:p-6 overflow-y-auto space-y-6 bg-[#FAF5EA] select-none">
        <div className="flex items-center justify-between bg-[#FFFDF9] text-[#2D1A10] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#382013] flex items-center justify-center text-[#FAF5EA]">
              <Search className="w-4 h-4 text-[#D4A373]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2D1A10]">Search Results for "{searchQuery}"</h2>
              <p className="text-xs text-[#7E6554]">Found {items.length} matching dish{items.length === 1 ? '' : 'es'}</p>
            </div>
          </div>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-bold text-[#7A4E2D] hover:text-[#382013] bg-[#FAF5EA] hover:bg-[#F3E9D7] border border-[#E8D9C5] px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
          >
            Clear Search
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-5 md:gap-6 pb-6">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    );
  }

  // 2. If viewing "all" / Home: Render Best Sellers Hero + Bento Category Grid
  if (selectedCategory === 'all') {
    return (
      <div className="flex-1 p-5 md:p-7 overflow-y-auto space-y-7 bg-[#FAF5EA] select-none">
        {/* Top Best Sellers Hero Banner */}
        <BestSellersHero
          items={items}
          onSelectProduct={onSelectProduct}
          onSelectCategory={onSelectCategory}
        />

        {/* Bento Grid Section Header */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center font-bold">
              <LayoutGrid className="w-4 h-4 text-[#D4A373]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#2D1A10] tracking-tight font-serif">
                Explore Menu Categories
              </h2>
              <p className="text-xs text-[#7E6554] font-medium">
                Browse our kitchen collections organized in Bento layout
              </p>
            </div>
          </div>

          <span className="text-xs font-bold text-[#7A4E2D] bg-[#FFFDF9] border border-[#E8D9C5] px-3.5 py-1.5 rounded-xl shadow-2xs hidden sm:inline-block">
            {items.length} Total Kitchen Dishes
          </span>
        </div>

        {/* Bento Asymmetric Grid */}
        <BentoCategoryGrid
          items={items}
          onSelectCategory={onSelectCategory}
          onSelectProduct={onSelectProduct}
        />
      </div>
    );
  }

  // 3. If a specific category is selected, render the dishes for that category in a 3-per-row grid
  const currentCategoryMeta =
    CATEGORIES_DATA.find((c) => c.id === selectedCategory) || {
      id: selectedCategory,
      shortLabel: selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1),
      label: selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1),
      desc: 'Selected menu selection',
    };

  const categoryItems = items.filter((it) => it.category === selectedCategory);

  return (
    <div className="flex-1 p-5 md:p-7 overflow-y-auto space-y-6 bg-[#FAF5EA] select-none">
      {/* Category Banner with Back Button */}
      <div className="bg-[#FFFDF9] text-[#2D1A10] rounded-2xl p-5 sm:p-6 border border-[#E8D9C5] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <button
            onClick={() => onSelectCategory('all')}
            className="inline-flex items-center gap-1.5 bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#7A4E2D] hover:text-[#382013] border border-[#E8D9C5] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Categories</span>
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2D1A10] font-serif">
              {currentCategoryMeta.label}
            </h2>
            <p className="text-xs sm:text-sm text-[#7E6554] font-medium mt-1">
              {currentCategoryMeta.desc}
            </p>
          </div>
        </div>
        <div className="bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] px-4 py-2 rounded-xl font-bold text-xs uppercase shadow-2xs">
          {categoryItems.length} {categoryItems.length === 1 ? 'Dish' : 'Dishes'}
        </div>
      </div>

      {categoryItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-[#FFFDF9] rounded-2xl border border-[#E8D9C5] shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-[#FAF5EA] text-[#7E6554] flex items-center justify-center mb-4 border border-[#E8D9C5]">
            <UtensilsCrossed className="w-8 h-8 text-[#7A4E2D]" />
          </div>
          <h3 className="text-base font-bold text-[#2D1A10] mb-1 font-serif">No dishes available</h3>
          <p className="text-xs text-[#7E6554] max-w-sm">
            There are currently no items in this category. Check back soon or browse other categories.
          </p>
        </div>
      ) : (
        /* Dishes 3 per row */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-5 md:gap-6 pb-6">
          {categoryItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
