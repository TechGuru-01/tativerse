import React, { useState } from 'react';
import {
  Flame,
  Star,
  Clock,
  Plus,
  TrendingUp,
} from 'lucide-react';

export const BestSellersHero = ({ items, onSelectProduct, onSelectCategory }) => {
  // Select top best sellers from menu
  const bestSellers = React.useMemo(() => {
    // Pick iconic favorites
    const preferredIds = ['m1', 'm2', 's1', 'sd1', 'd1'];
    const found = items.filter((it) => preferredIds.includes(it.id));
    if (found.length >= 3) return found;
    // Fallback: take first 4 available items
    return items.slice(0, 4);
  }, [items]);

  const [activeIdx, setActiveIdx] = useState(0);
  const featuredItem = bestSellers[activeIdx] || bestSellers[0];

  if (!featuredItem) return null;

  return (
    <section className="relative rounded-3xl overflow-hidden bg-[#FFFDF9] border border-[#E8D9C5] shadow-xs text-[#2D1A10] select-none">
      {/* Main Hero Container */}
      <div className="p-6 sm:p-7 relative z-10 space-y-6">
        {/* Top Header Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D9C5] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center font-black shadow-2xs">
              <Flame className="w-4 h-4 text-[#D4A373]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">
                  Customer Favorites
                </span>
                <span className="bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5] text-[10px] font-bold uppercase px-2 py-0.5 rounded-md">
                  Best Sellers
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#2D1A10] mt-0.5 font-serif">
                Top Rated Picks Today
              </h2>
            </div>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-2 bg-[#FAF5EA] border border-[#E8D9C5] px-3.5 py-1.5 rounded-xl text-xs text-[#7E6554] font-medium">
            <TrendingUp className="w-3.5 h-3.5 text-[#7A4E2D]" />
            <span>Most ordered in last 24 hrs</span>
          </div>
        </div>

        {/* Featured Showcase: 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Spotlight Item Detail (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] font-bold text-xs uppercase px-3 py-1 rounded-md flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#B88349] text-[#B88349]" />
                Featured Favorite
              </span>
              <span className="text-xs font-medium text-[#7E6554] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#7A4E2D]" />
                {featuredItem.prepTimeMinutes || 10} mins prep
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2D1A10] font-serif">
                {featuredItem.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#7E6554] font-medium mt-2 leading-relaxed max-w-lg">
                {featuredItem.description ||
                  'Crafted with premium fresh ingredients, grilled to perfection, and served with our signature kitchen seasoning.'}
              </p>
            </div>

            {/* Price & Action Button */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="bg-[#FAF5EA] border border-[#E8D9C5] px-4 py-2 rounded-xl font-mono text-xl sm:text-2xl font-bold text-[#382013]">
                ${featuredItem.price.toFixed(2)}
              </div>

              <button
                onClick={() => onSelectProduct(featuredItem)}
                className="bg-[#382013] hover:bg-[#25140A] active:bg-[#1A0D07] text-[#FAF5EA] px-5 sm:px-6 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#D4A373]" />
                <span>Customize & Order</span>
              </button>
            </div>
          </div>

          {/* Right Column: Mini Best Seller Cards Selector (5 cols) */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#7E6554] px-1">
              Top 4 Kitchen Hits
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {bestSellers.map((item, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#382013] text-[#FAF5EA] border-[#382013] shadow-xs'
                        : 'bg-[#FAF5EA] hover:bg-[#F3E9D7] border-[#E8D9C5] text-[#2D1A10]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#B88349] text-white'
                            : 'bg-[#FFFDF9] text-[#7A4E2D] border border-[#E8D9C5]'
                        }`}
                      >
                        #{idx + 1}
                      </div>
                      <div className="min-w-0">
                        <div className={`text-xs font-bold truncate ${isSelected ? 'text-[#FAF5EA]' : 'text-[#2D1A10]'}`}>
                          {item.name}
                        </div>
                        <div className={`text-[11px] font-medium truncate ${isSelected ? 'text-[#D4A373]' : 'text-[#7E6554]'}`}>
                          {item.category?.toUpperCase()} · {item.prepTimeMinutes || 10}m
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`font-mono text-xs font-bold ${isSelected ? 'text-[#FAF5EA]' : 'text-[#382013]'}`}>
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(item);
                        }}
                        title="Customize item"
                        className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#B88349] hover:bg-[#9E6E3B] text-white'
                            : 'bg-[#FFFDF9] hover:bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5]'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
