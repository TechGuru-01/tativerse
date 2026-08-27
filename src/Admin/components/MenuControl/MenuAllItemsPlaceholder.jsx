import React, { useState } from 'react';
import {
  Layers,
  Utensils,
  Coffee,
  Sparkles,
  Soup,
  CakeSlice,
  ChevronRight,
  Search,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { MenuItemCard } from './MenuItemCard.jsx';

const CATEGORY_META = [
  {
    id: 'mains',
    label: 'Mains',
    icon: Utensils,
    description: 'Burgers, steaks, pasta, seafood and signature dinner entrees.',
    sampleImage: 'https://placehold.co/400x300?text=MAINS',
  },
  {
    id: 'starters',
    label: 'Starters',
    icon: Soup,
    description: 'Appetizers, wings, garlic bread and shareable platters.',
    sampleImage: 'https://placehold.co/400x300?text=STARTERS',
  },
  {
    id: 'sides',
    label: 'Sides',
    icon: Sparkles,
    description: 'French fries, onion rings, salads and side sauces.',
    sampleImage: 'https://placehold.co/400x300?text=SIDES',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    icon: Coffee,
    description: 'Fresh lemonades, sodas, iced teas and draft craft beers.',
    sampleImage: 'https://placehold.co/400x300?text=DRINKS',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    icon: CakeSlice,
    description: 'Lava cakes, cheesecakes, ice cream and sweet treats.',
    sampleImage: 'https://placehold.co/400x300?text=DESSERTS',
  },
];

export const MenuAllItemsPlaceholder = ({
  menuItems,
  onSelectCategory,
  onToggleAvailability,
  onUpdatePrice,
  onUpdateImage,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const totalItems = menuItems.length;
  const availableItems = menuItems.filter((m) => m.isAvailable).length;
  const soldOutItems = totalItems - availableItems;
  const avgPrice = totalItems > 0
    ? (menuItems.reduce((acc, it) => acc + it.price, 0) / totalItems).toFixed(2)
    : '0.00';

  const searchedResults = searchQuery.trim()
    ? menuItems.filter(
        (m) =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="space-y-6">
      {/* Category Overview / Placeholder Hub */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>Catalog Navigation Placeholder</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Menu Category Directory
            </h3>
            <p className="text-xs text-slate-500 max-w-2xl">
              All items are organized by category to make price management and photo updating quick and clean. Select a category below or use the top tabs to manage individual dishes.
            </p>
          </div>

          {/* Search Box to find a single item without rendering the entire catalog */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Quick search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors"
            />
          </div>
        </div>

        {/* Quick Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Total Items
            </span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{totalItems}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Available
            </span>
            <div className="text-xl font-bold text-emerald-700 mt-0.5">{availableItems}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <AlertCircle className="w-3 h-3 text-rose-500" /> 86'd / Sold Out
            </span>
            <div className="text-xl font-bold text-rose-700 mt-0.5">{soldOutItems}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Avg Dish Price
            </span>
            <div className="text-xl font-bold text-slate-900 mt-0.5">${avgPrice}</div>
          </div>
        </div>

        {/* If user searched, show filtered matching items */}
        {searchQuery.trim() ? (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Search Results ({searchedResults.length})
              </h4>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-500 hover:text-slate-900 underline cursor-pointer"
              >
                Clear Search
              </button>
            </div>
            {searchedResults.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500">
                No items match "{searchQuery}"
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchedResults.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onToggleAvailability={onToggleAvailability}
                    onUpdatePrice={onUpdatePrice}
                    onUpdateImage={onUpdateImage}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Category Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {CATEGORY_META.map((cat) => {
              const catItems = menuItems.filter((m) => m.category === cat.id);
              const catSoldOut = catItems.filter((m) => !m.isAvailable).length;
              const IconComp = cat.icon;

              return (
                <div
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className="group relative rounded-2xl border border-slate-200 hover:border-slate-400 bg-white hover:shadow-md transition-all p-5 flex flex-col justify-between cursor-pointer space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
                        {catItems.length} {catItems.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <div className="relative h-28 rounded-xl overflow-hidden bg-slate-100">
                      <img
                        src={cat.sampleImage}
                        alt={cat.label}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-3">
                        <span className="text-white font-bold text-sm tracking-wide">
                          {cat.label}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    {catSoldOut > 0 ? (
                      <span className="text-rose-600 font-semibold flex items-center gap-1 text-[11px]">
                        <AlertCircle className="w-3 h-3" /> {catSoldOut} 86'd
                      </span>
                    ) : (
                      <span className="text-emerald-600 font-medium flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3 h-3" /> All available
                      </span>
                    )}

                    <div className="font-bold text-slate-900 group-hover:text-slate-950 flex items-center gap-1">
                      <span>Open {cat.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
