import React from 'react';
import { X, Layers, Plus } from 'lucide-react';

export const QRBatchModal = ({
  isOpen,
  onClose,
  onSubmit,
  batchPrefix,
  setBatchPrefix,
  batchStart,
  setBatchStart,
  batchCount,
  setBatchCount,
  batchArea,
  setBatchArea,
  batchSeats,
  setBatchSeats,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-slate-700" />
            <h3 className="font-bold text-base text-slate-900">Batch Generate QR Stands</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={onSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Prefix / Label</label>
              <input
                type="text"
                value={batchPrefix}
                onChange={(e) => setBatchPrefix(e.target.value)}
                placeholder="e.g. Table"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-slate-900"
                required
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Start Number</label>
              <input
                type="number"
                min="1"
                value={batchStart}
                onChange={(e) => setBatchStart(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-slate-900"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                max="50"
                value={batchCount}
                onChange={(e) => setBatchCount(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-slate-900"
                required
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Area</label>
              <select
                value={batchArea}
                onChange={(e) => setBatchArea(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="Indoor">Indoor</option>
                <option value="Patio">Patio</option>
                <option value="Bar">Bar</option>
                <option value="VIP Booth">VIP Booth</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Seats / Table</label>
              <input
                type="number"
                min="1"
                max="20"
                value={batchSeats}
                onChange={(e) => setBatchSeats(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-slate-900"
                required
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-500 text-[11px] leading-relaxed">
            Will generate <strong>{batchCount}</strong> tables from{' '}
            <strong>
              {batchPrefix} {batchStart}
            </strong>{' '}
            to{' '}
            <strong>
              {batchPrefix} {batchStart + batchCount - 1}
            </strong>{' '}
            in <strong>{batchArea}</strong> zone.
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              Generate Tables
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
