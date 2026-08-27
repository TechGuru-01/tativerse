import React from 'react';
import { Sliders, Palette, Wifi, Globe, Type } from 'lucide-react';

export const QRSettingsPanel = ({
  restaurantName,
  setRestaurantName,
  callToAction,
  setCallToAction,
  wifiNotice,
  setWifiNotice,
  baseUrl,
  setBaseUrl,
  cardStyle,
  setCardStyle,
  qrColor,
  setQrColor,
}) => {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
        <Sliders className="w-4 h-4 text-slate-700" />
        <span className="font-bold text-xs uppercase tracking-wider text-slate-700">
          Stand Template Customization
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div>
          <label className="font-bold text-slate-600 block mb-1">Restaurant / Brand Title</label>
          <div className="relative">
            <Type className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={restaurantName}
              onChange={(e) => setRestaurantName(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-600 block mb-1">Call to Action Caption</label>
          <input
            type="text"
            value={callToAction}
            onChange={(e) => setCallToAction(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 block mb-1">Wi-Fi Notice on Stand</label>
          <div className="relative">
            <Wifi className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={wifiNotice}
              onChange={(e) => setWifiNotice(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-600 block mb-1">QR Code Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={qrColor}
              onChange={(e) => setQrColor(e.target.value)}
              className="w-9 h-8 rounded border border-slate-200 cursor-pointer"
            />
            <span className="text-slate-500 font-mono text-[11px]">{qrColor}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
