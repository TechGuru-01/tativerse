import React, { useState } from 'react';
import { X, Image as ImageIcon, Link as LinkIcon, Wand2 } from 'lucide-react';
import { getPlaceholderFoodImage } from '../../data/initialData.js';

export const AddMenuItemModal = ({ isOpen, onClose, onAddItem }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('mains');
  const [price, setPrice] = useState('12.00');
  const [description, setDescription] = useState('');
  const [prepTimeMinutes, setPrepTimeMinutes] = useState('10');
  const [image, setImage] = useState('');

  if (!isOpen) return null;

  const dynamicPlaceholder = getPlaceholderFoodImage(name.trim() || category.toUpperCase());
  const currentPreview = image.trim() || dynamicPlaceholder;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddItem({
      name: name.trim(),
      category,
      price: parseFloat(price) || 10,
      description: description.trim() || 'Kitchen specialty',
      image: image.trim() || dynamicPlaceholder,
      isAvailable: true,
      prepTimeMinutes: parseInt(prepTimeMinutes) || 10,
    });

    setName('');
    setDescription('');
    setPrice('12.00');
    setImage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-lg w-full border border-slate-200 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">Add New Menu Item</h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dish Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Chicken Bites With Rice, Truffle Fries"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs bg-white focus:ring-1 focus:ring-slate-900 focus:outline-none"
              >
                <option value="starters">Starters</option>
                <option value="mains">Mains</option>
                <option value="sides">Sides</option>
                <option value="drinks">Drinks</option>
                <option value="desserts">Desserts</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Price ($)</label>
              <input
                type="number"
                step="0.5"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dish Picture</label>
            <div className="flex gap-3 items-center">
              <div className="w-20 h-16 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
                <img
                  src={currentPreview}
                  alt="Preview"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Auto-generates https://placehold.co/400x300?text=..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-slate-900 focus:outline-none font-mono"
                />
                <LinkIcon className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Defaults to dynamic placehold.co badge: <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600 font-mono text-[10px]">{dynamicPlaceholder}</code>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Est. Prep Time (mins)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={prepTimeMinutes}
                onChange={(e) => setPrepTimeMinutes(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description & Ingredients</label>
            <textarea
              rows={2}
              placeholder="Ingredients or prep notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div className="pt-2 flex gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs cursor-pointer transition-colors"
            >
              Save Menu Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
