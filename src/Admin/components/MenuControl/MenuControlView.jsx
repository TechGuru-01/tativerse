import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { UtensilsCrossed, Plus, AlertCircle, Sparkles } from 'lucide-react';
import { MenuItemCard } from './MenuItemCard.jsx';
import { AddMenuItemModal } from './AddMenuItemModal.jsx';
import { MenuAllItemsPlaceholder } from './MenuAllItemsPlaceholder.jsx';

export const MenuControlView = () => {
  const {
    menuItems,
    toggleMenuAvailability,
    updateMenuItemPrice,
    updateMenuItemImage,
    addMenuItem,
  } = useOrders();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'mains', label: 'Mains' },
    { id: 'starters', label: 'Starters' },
    { id: 'sides', label: 'Sides' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'desserts', label: 'Desserts' },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? []
      : menuItems.filter((it) => it.category === selectedCategory);

  const soldOutCount = menuItems.filter((m) => !m.isAvailable).length;

  return (
    <div id="menu-control-view" className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-xs">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Menu & Availability Control</h2>
            <p className="text-xs text-slate-500">
              Manage live dish availability, adjust prices, and update food photos ({menuItems.length} items)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {soldOutCount > 0 && (
            <span className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              {soldOutCount} Sold Out (86'd)
            </span>
          )}

          <button
            id="btn-add-menu-item"
            onClick={() => setShowAddModal(true)}
            className="bg-[#382013] hover:bg-[#25140A] active:bg-[#1A0D07] text-[#FAF5EA] font-bold px-4 py-2 rounded-xl flex items-center gap-2 text-xs transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4 text-[#D4A373]" />
            <span>Add Menu Item</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const count =
            cat.id === 'all'
              ? menuItems.length
              : menuItems.filter((m) => m.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-semibold text-xs border transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Conditional Rendering: Placeholder for 'All Items', Grid for specific categories */}
      {selectedCategory === 'all' ? (
        <MenuAllItemsPlaceholder
          menuItems={menuItems}
          onSelectCategory={(catId) => setSelectedCategory(catId)}
          onToggleAvailability={toggleMenuAvailability}
          onUpdatePrice={updateMenuItemPrice}
          onUpdateImage={updateMenuItemImage}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white px-5 py-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm capitalize text-slate-900">
                {selectedCategory} Category
              </span>
              <span className="text-xs text-slate-400 font-medium">
                ({filteredItems.length} items)
              </span>
            </div>
            <button
              onClick={() => setSelectedCategory('all')}
              className="text-xs text-slate-500 hover:text-slate-900 font-semibold underline cursor-pointer"
            >
              Back to All Categories Overview
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-800">No items in this category</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Add a new dish to this category by clicking the Add Menu Item button above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onToggleAvailability={toggleMenuAvailability}
                  onUpdatePrice={updateMenuItemPrice}
                  onUpdateImage={updateMenuItemImage}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add New Dish Modal */}
      <AddMenuItemModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddItem={addMenuItem}
      />
    </div>
  );
};
