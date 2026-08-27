import React from 'react';
import {
  UtensilsCrossed,
  Soup,
  Sparkles,
  Coffee,
  Cake,
  Flame,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

export const BentoCategoryGrid = ({
  items,
  onSelectCategory,
  onSelectProduct,
}) => {
  // Extract items per category
  const mainsItems = items.filter((it) => it.category === 'mains');
  const startersItems = items.filter((it) => it.category === 'starters');
  const sidesItems = items.filter((it) => it.category === 'sides');
  const drinksItems = items.filter((it) => it.category === 'drinks');
  const dessertsItems = items.filter((it) => it.category === 'desserts');

  // Custom categories if any exist
  const standardCategories = ['mains', 'starters', 'sides', 'drinks', 'desserts'];
  const customCategories = Array.from(
    new Set(items.filter((it) => !standardCategories.includes(it.category)).map((it) => it.category))
  );

  const minMainsPrice = mainsItems.length
    ? Math.min(...mainsItems.map((i) => i.price)).toFixed(2)
    : '13.50';
  const minStartersPrice = startersItems.length
    ? Math.min(...startersItems.map((i) => i.price)).toFixed(2)
    : '6.50';
  const minSidesPrice = sidesItems.length
    ? Math.min(...sidesItems.map((i) => i.price)).toFixed(2)
    : '4.00';
  const minDrinksPrice = drinksItems.length
    ? Math.min(...drinksItems.map((i) => i.price)).toFixed(2)
    : '3.00';
  const minDessertsPrice = dessertsItems.length
    ? Math.min(...dessertsItems.map((i) => i.price)).toFixed(2)
    : '7.00';

  return (
    <div className="space-y-5 md:space-y-6 pb-6 select-none">
      {/* ========================================================================= */}
      {/* 1. Top Row: 2 equal cards */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {/* CARD 1: STARTERS */}
        <div
          onClick={() => onSelectCategory('starters')}
          className="group bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs">
                <Soup className="w-5 h-5 text-[#D4A373]" />
              </div>
              <span className="bg-[#FAF5EA] text-[#7A4E2D] font-bold text-xs px-3 py-1 rounded-lg border border-[#E8D9C5]">
                {startersItems.length} items
              </span>
            </div>

            <div className="w-full h-24 sm:h-28 rounded-xl relative overflow-hidden bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center mb-3">
              <span className="text-2xl sm:text-3xl font-bold tracking-widest text-[#E8D9C5] uppercase font-serif">
                STARTERS
              </span>
              <div className="absolute bottom-2 left-3 text-[#2D1A10] font-bold text-xs">
                Appetizers & Wings
              </div>
            </div>

            <p className="text-xs text-[#7E6554] font-medium leading-relaxed">
              Crispy buffalo wings, garlic butter bread & fresh Caesar salads.
            </p>
          </div>

          <div className="pt-3.5 mt-2 border-t border-[#E8D9C5] flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-[#382013]">From ${minStartersPrice}</span>
            <div className="flex items-center gap-1 font-bold text-[#7A4E2D] group-hover:text-[#382013] transition-colors">
              <span>Open Starters</span>
              <ChevronRight className="w-4 h-4 text-[#B88349]" />
            </div>
          </div>
        </div>

        {/* CARD 2: SIDES */}
        <div
          onClick={() => onSelectCategory('sides')}
          className="group bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs">
                <Sparkles className="w-5 h-5 text-[#D4A373]" />
              </div>
              <span className="bg-[#FAF5EA] text-[#7A4E2D] font-bold text-xs px-3 py-1 rounded-lg border border-[#E8D9C5]">
                {sidesItems.length} items
              </span>
            </div>

            <div className="w-full h-24 sm:h-28 rounded-xl relative overflow-hidden bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center mb-3">
              <span className="text-2xl sm:text-3xl font-bold tracking-widest text-[#E8D9C5] uppercase font-serif">
                SIDES
              </span>
              <div className="absolute bottom-2 left-3 text-[#2D1A10] font-bold text-xs">
                Sides & Fries
              </div>
            </div>

            <p className="text-xs text-[#7E6554] font-medium leading-relaxed">
              Loaded cheese fries, golden crispy onion rings & gourmet side sauces.
            </p>
          </div>

          <div className="pt-3.5 mt-2 border-t border-[#E8D9C5] flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-[#382013]">From ${minSidesPrice}</span>
            <div className="flex items-center gap-1 font-bold text-[#7A4E2D] group-hover:text-[#382013] transition-colors">
              <span>Open Sides</span>
              <ChevronRight className="w-4 h-4 text-[#B88349]" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. Middle Row: Full-width Wide Horizontal Card */}
      {/* ========================================================================= */}
      <div
        onClick={() => onSelectCategory('drinks')}
        className="group w-full bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 text-[#2D1A10] border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all duration-200 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden"
      >
        <div className="relative z-10 flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs flex-shrink-0">
            <Coffee className="w-6 h-6 text-[#D4A373]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#2D1A10] group-hover:text-[#7A4E2D] transition-colors font-serif">
                Beverages & Chilled Drinks
              </h3>
              <span className="bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5] text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-md">
                Cold & Drafts
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#7E6554] font-medium mt-1 max-w-xl">
              Fresh artisan lemonades, iced tea blends, draft craft beers, and chilled fountain sodas.
            </p>
            <div className="flex items-center gap-3 mt-2 text-xs text-[#7E6554]">
              <span className="font-bold text-[#2D1A10]">{drinksItems.length} drinks available</span>
              <span>•</span>
              <span className="font-mono text-[#382013] font-bold">Starting from ${minDrinksPrice}</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-shrink-0 self-end md:self-center">
          <div className="flex items-center gap-2 font-bold text-xs text-[#FAF5EA] bg-[#382013] hover:bg-[#25140A] px-4 py-2.5 rounded-xl shadow-xs transition-colors">
            <span>Open Drinks</span>
            <ArrowRight className="w-4 h-4 text-[#D4A373]" />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. Bottom Section: Large Hero Block */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
        {/* BIG HERO TILE: MAINS */}
        <div
          onClick={() => onSelectCategory('mains')}
          className="group lg:col-span-2 bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 text-[#2D1A10] border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden min-h-[280px]"
        >
          {/* Top Info Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs">
                <Flame className="w-6 h-6 text-[#D4A373]" />
              </div>
              <div>
                <span className="bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5] text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-md">
                  Chef's Signature Entrees
                </span>
                <p className="text-xs font-semibold text-[#7E6554] mt-1">
                  Starting from <span className="text-[#382013] font-bold font-mono text-sm">${minMainsPrice}</span>
                </p>
              </div>
            </div>

            <span className="bg-[#FAF5EA] text-[#7A4E2D] font-bold text-xs px-3.5 py-1.5 rounded-xl border border-[#E8D9C5] shadow-2xs">
              {mainsItems.length} Entrees
            </span>
          </div>

          {/* Middle Content */}
          <div className="relative z-10 my-4 space-y-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2D1A10] group-hover:text-[#7A4E2D] transition-colors font-serif">
                Main Entrees & Grills
              </h2>
              <p className="text-xs sm:text-sm text-[#7E6554] font-medium max-w-xl mt-1">
                Handcrafted smashed burgers, charred 10oz ribeye steaks, crispy buttermilk chicken, and artisan pasta cooked hot to order.
              </p>
            </div>

            {/* Quick Pick Featured Dishes */}
            <div className="flex flex-wrap gap-2 pt-1">
              {mainsItems.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onSelectProduct) onSelectProduct(item);
                  }}
                  className="bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#2D1A10] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 border border-[#E8D9C5] transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#B88349]" />
                  <span>{item.name}</span>
                  <span className="font-mono text-[#382013] font-bold text-xs">${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="relative z-10 pt-3 border-t border-[#E8D9C5] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-[#7A4E2D] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#B88349]" />
              <span>Available fresh in kitchen</span>
            </div>

            <div className="flex items-center gap-2 font-bold text-xs text-[#FAF5EA] bg-[#382013] hover:bg-[#25140A] px-4 py-2 rounded-xl transition-colors">
              <span>Open Mains Menu</span>
              <ArrowRight className="w-4 h-4 text-[#D4A373]" />
            </div>
          </div>
        </div>

        {/* COMPANION TILE: DESSERTS & SWEETS */}
        <div
          onClick={() => onSelectCategory('desserts')}
          className="group bg-[#FFFDF9] rounded-2xl p-6 border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden min-h-[280px]"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs">
                <Cake className="w-5 h-5 text-[#D4A373]" />
              </div>
              <span className="bg-[#FAF5EA] text-[#7A4E2D] font-bold text-xs px-3 py-1 rounded-lg border border-[#E8D9C5]">
                {dessertsItems.length} items
              </span>
            </div>

            <div className="w-full h-24 sm:h-28 rounded-xl relative overflow-hidden bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center mb-3">
              <span className="text-2xl font-bold tracking-widest text-[#E8D9C5] uppercase font-serif">
                SWEETS
              </span>
              <div className="absolute bottom-2 left-3 text-[#2D1A10] font-bold text-xs">
                Desserts & Treats
              </div>
            </div>

            <h3 className="text-base font-bold text-[#2D1A10] group-hover:text-[#7A4E2D] transition-colors font-serif">
              Desserts & Treats
            </h3>
            <p className="text-xs text-[#7E6554] font-medium leading-relaxed mt-1">
              Warm molten chocolate lava cake & New York style cheesecake slices.
            </p>
          </div>

          <div className="pt-3.5 mt-3 border-t border-[#E8D9C5] flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-[#382013]">From ${minDessertsPrice}</span>
            <div className="flex items-center gap-1 font-bold text-[#7A4E2D] group-hover:text-[#382013] transition-colors">
              <span>Open Desserts</span>
              <ChevronRight className="w-4 h-4 text-[#B88349]" />
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Custom Categories (if any created in Admin) */}
      {customCategories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
          {customCategories.map((catId) => {
            const catItems = items.filter((it) => it.category === catId);
            return (
              <div
                key={catId}
                onClick={() => onSelectCategory(catId)}
                className="group bg-[#FFFDF9] rounded-2xl p-5 border border-[#E8D9C5] shadow-xs hover:border-[#B88349] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center shadow-xs">
                      <UtensilsCrossed className="w-5 h-5 text-[#D4A373]" />
                    </div>
                    <span className="bg-[#FAF5EA] text-[#7A4E2D] font-bold text-xs px-3 py-1 rounded-lg border border-[#E8D9C5]">
                      {catItems.length} items
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#2D1A10] uppercase font-serif">
                    {catId}
                  </h3>
                  <p className="text-xs text-[#7E6554] font-medium mt-1">
                    Special chef selection items.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E8D9C5] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#7A4E2D]">Available</span>
                  <div className="flex items-center gap-1 font-bold text-[#7A4E2D] group-hover:text-[#382013]">
                    <span>Open {catId}</span>
                    <ChevronRight className="w-4 h-4 text-[#B88349]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
