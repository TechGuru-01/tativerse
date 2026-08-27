import React, { useState, useRef } from 'react';
import { X, Upload, Link as LinkIcon, Image as ImageIcon, Check, Wand2, RefreshCw } from 'lucide-react';
import { getPlaceholderFoodImage } from '../../data/initialData.js';

const PLACEHOLDER_PRESETS = [
  'CLASSIC SMASH BURGER',
  'GRILLED RIBEYE STEAK',
  'CRISPY CHICKEN SANDWICH',
  'CHICKEN BITES WITH RICE',
  'TRUFFLE MUSHROOM PASTA',
  'FISH AND CHIPS',
  'BUFFALO WINGS',
  'GARLIC PARMESAN BREAD',
  'CAESAR SALAD',
  'LOADED FRENCH FRIES',
  'GOLDEN ONION RINGS',
  'FRESH LEMONADE',
  'CRAFT IPA PINT',
  'ICED PEACH TEA',
  'WARM LAVA CAKE',
  'NY CHEESECAKE',
];

export const EditMenuImageModal = ({ isOpen, item, onClose, onSaveImage }) => {
  const [imageUrl, setImageUrl] = useState(item?.image || (item ? getPlaceholderFoodImage(item.name) : ''));
  const [placeholderText, setPlaceholderText] = useState(item?.name ? item.name.toUpperCase() : '');
  const [activeMode, setActiveMode] = useState('placeholder'); // 'placeholder' | 'url' | 'upload'
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen || !item) return null;

  const handleApplyPlaceholder = (textToUse) => {
    const txt = textToUse || placeholderText || item.name;
    const url = getPlaceholderFoodImage(txt);
    setImageUrl(url);
    setImgError(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImgError(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (imageUrl) {
      onSaveImage(item.id, imageUrl);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-lg w-full border border-slate-200 shadow-xl space-y-5">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Update Dish Picture</h3>
            <p className="text-xs text-slate-500">{item.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Preview */}
        <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="w-28 h-20 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0 border border-slate-300 relative">
            {imageUrl && !imgError ? (
              <img
                src={imageUrl}
                alt={item.name}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-[10px] text-center p-1">
                <ImageIcon className="w-5 h-5 mb-1" />
                <span>No Image</span>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Live Preview
            </span>
            <h4 className="text-xs font-bold text-slate-800 truncate">{item.name}</h4>
            <p className="text-[11px] text-slate-500 font-mono truncate mt-0.5">{imageUrl}</p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex rounded-lg bg-slate-100 p-1 gap-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveMode('placeholder')}
            className={`flex-1 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeMode === 'placeholder' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Placeholder Generator</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('url')}
            className={`flex-1 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeMode === 'url' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Custom URL</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('upload')}
            className={`flex-1 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeMode === 'upload' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload File</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeMode === 'placeholder' && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">
                Custom Text for placehold.co/400x300:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. CHICKEN BITES WITH RICE"
                  value={placeholderText}
                  onChange={(e) => {
                    setPlaceholderText(e.target.value);
                    const cleanName = e.target.value.trim().toUpperCase().replace(/\s+/g, '+');
                    setImageUrl(`https://placehold.co/400x300?text=${encodeURIComponent(cleanName).replace(/%2B/g, '+')}`);
                    setImgError(false);
                  }}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-slate-900 text-xs focus:outline-none focus:ring-1 focus:ring-slate-900 font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    const txt = item.name.toUpperCase();
                    setPlaceholderText(txt);
                    handleApplyPlaceholder(txt);
                  }}
                  title="Reset to item name"
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Item Name</span>
                </button>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
                Quick Presets:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-h-36 overflow-y-auto pr-1">
                {PLACEHOLDER_PRESETS.map((preset, idx) => {
                  const url = getPlaceholderFoodImage(preset);
                  const isSelected = imageUrl === url;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPlaceholderText(preset);
                        setImageUrl(url);
                        setImgError(false);
                      }}
                      className={`p-2 rounded-lg border text-[11px] font-medium text-left truncate cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeMode === 'url' && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">Enter Direct Image URL</label>
            <div className="relative">
              <input
                type="url"
                placeholder="https://placehold.co/400x300?text=..."
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  setImgError(false);
                }}
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-slate-900 text-xs focus:outline-none focus:ring-1 focus:ring-slate-900 font-mono"
              />
              <LinkIcon className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
            <p className="text-[11px] text-slate-400">
              Supports any image link format including placehold.co, jpg, png, and webp.
            </p>
          </div>
        )}

        {activeMode === 'upload' && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600">Select file from device</label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-200 hover:border-slate-400 rounded-xl p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-colors bg-slate-50/50"
            >
              <Upload className="w-6 h-6 text-slate-500" />
              <div>
                <p className="text-xs font-semibold text-slate-700">Click to upload photo</p>
                <p className="text-[11px] text-slate-400">PNG, JPG, WEBP up to 5MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-2 flex gap-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs cursor-pointer transition-colors"
          >
            Update Picture
          </button>
        </div>
      </div>
    </div>
  );
};
