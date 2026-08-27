import React, { useState } from 'react';
import { Check, X, Clock, Camera, Image as ImageIcon } from 'lucide-react';
import { EditMenuImageModal } from './EditMenuImageModal.jsx';

export const MenuItemCard = ({
  item,
  onToggleAvailability,
  onUpdatePrice,
  onUpdateImage,
}) => {
  const [showImageModal, setShowImageModal] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      id={`menu-card-${item.id}`}
      className={`rounded-2xl border transition-all overflow-hidden flex flex-col justify-between ${
        item.isAvailable
          ? 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
          : 'bg-slate-50 border-slate-200 opacity-80'
      }`}
    >
      <div>
        {/* Dish Picture with Overlay Badges and Update Action */}
        <div className="relative w-full h-44 bg-slate-100 overflow-hidden group">
          {item.image && !imgError ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                !item.isAvailable ? 'grayscale contrast-75' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1">
              <ImageIcon className="w-8 h-8 text-slate-300" />
              <span className="text-xs font-medium">No photo set</span>
            </div>
          )}

          {/* Sold Out Dark Overlay Badge */}
          {!item.isAvailable && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-rose-500/90 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> 86'd / Sold Out
              </span>
            </div>
          )}

          {/* Top category & prep time tag */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md">
              {item.category}
            </span>
          </div>

          <div className="absolute top-2.5 right-2.5">
            <span className="bg-white/90 backdrop-blur-xs text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs">
              <Clock className="w-3 h-3 text-slate-500" /> {item.prepTimeMinutes}m
            </span>
          </div>

          {/* Quick Change Picture Button */}
          <button
            type="button"
            onClick={() => setShowImageModal(true)}
            title="Update Dish Photo"
            className="absolute bottom-2.5 right-2.5 bg-white/90 hover:bg-white text-slate-800 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5 transition-all opacity-90 group-hover:opacity-100 hover:scale-102 cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5 text-slate-600" />
            <span>Update Photo</span>
          </button>
        </div>

        {/* Dish Title & Description Body */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-bold text-sm leading-tight ${
                item.isAvailable ? 'text-slate-900' : 'text-slate-500 line-through'
              }`}
            >
              {item.name}
            </h3>
            <span className="font-extrabold text-sm text-slate-900 flex-shrink-0">
              ${Number(item.price).toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {/* Controls: Price Adjuster & 86'd Toggle */}
      <div className="p-4 pt-0 space-y-3">
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Quick Price:</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onUpdatePrice(item.id, item.price - 1)}
              className="w-6 h-6 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs flex items-center justify-center cursor-pointer font-bold"
              title="Decrease $1"
            >
              -$1
            </button>
            <div className="relative">
              <span className="absolute left-2 top-1 text-xs text-slate-400">$</span>
              <input
                type="number"
                step="0.5"
                value={item.price}
                onChange={(e) => onUpdatePrice(item.id, parseFloat(e.target.value))}
                className="w-18 pl-4.5 pr-2 py-0.5 text-xs font-bold text-slate-900 bg-white border border-slate-200 rounded text-right"
              />
            </div>
            <button
              onClick={() => onUpdatePrice(item.id, item.price + 1)}
              className="w-6 h-6 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs flex items-center justify-center cursor-pointer font-bold"
              title="Increase $1"
            >
              +$1
            </button>
          </div>
        </div>

        {/* Availability Toggle */}
        <button
          id={`toggle-availability-${item.id}`}
          onClick={() => onToggleAvailability(item.id)}
          className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
            item.isAvailable
              ? 'bg-white hover:bg-[#FAF5EA] text-[#382013] border-[#E8D9C5]'
              : 'bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] border-[#382013]'
          }`}
        >
          {item.isAvailable ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Available (Click to 86 / Mark Sold Out)</span>
            </>
          ) : (
            <>
              <X className="w-3.5 h-3.5 text-rose-400" />
              <span>86'd / Sold Out (Click to Restore)</span>
            </>
          )}
        </button>
      </div>

      {/* Picture Editor Modal */}
      <EditMenuImageModal
        isOpen={showImageModal}
        item={item}
        onClose={() => setShowImageModal(false)}
        onSaveImage={onUpdateImage}
      />
    </div>
  );
};
