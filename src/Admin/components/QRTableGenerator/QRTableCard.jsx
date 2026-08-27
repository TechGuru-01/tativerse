import React from 'react';
import { Copy, Check, Download, QrCode, Trash2, Smartphone, ExternalLink } from 'lucide-react';

export const QRTableCard = ({
  table,
  tableUrl,
  restaurantName,
  callToAction,
  wifiNotice,
  qrColor,
  isCopied,
  onDelete,
  onCopyLink,
  onDownloadSVG,
  onPrint,
  onOpenSimulator,
}) => {
  // Generate a clean QR SVG pattern based on table ID
  const hash = table.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const patternSeed = (hash % 10) + 1;

  return (
    <div
      id={`table-stand-${table.id}`}
      className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between p-5 space-y-4"
    >
      {/* Top Stand Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-black text-slate-900 text-base">{table.tableNumber}</span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold text-[10px] uppercase">
            {table.area}
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-400">{table.seats} Seats</span>
      </div>

      {/* Stand Visual Preview Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-3 flex flex-col items-center justify-center">
        <div className="text-xs font-extrabold uppercase text-slate-800 tracking-wider">
          {restaurantName}
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs relative group">
          <svg
            id={`qr-svg-${table.id}`}
            width="120"
            height="120"
            viewBox="0 0 120 120"
            className="w-28 h-28 mx-auto"
          >
            <rect width="120" height="120" fill="white" />
            {/* Standard QR Corners */}
            <rect x="10" y="10" width="30" height="30" fill={qrColor} rx="4" />
            <rect x="16" y="16" width="18" height="18" fill="white" rx="2" />
            <rect x="20" y="20" width="10" height="10" fill={qrColor} />

            <rect x="80" y="10" width="30" height="30" fill={qrColor} rx="4" />
            <rect x="86" y="16" width="18" height="18" fill="white" rx="2" />
            <rect x="90" y="20" width="10" height="10" fill={qrColor} />

            <rect x="10" y="80" width="30" height="30" fill={qrColor} rx="4" />
            <rect x="16" y="86" width="18" height="18" fill="white" rx="2" />
            <rect x="20" y="90" width="10" height="10" fill={qrColor} />

            {/* Dynamic decorative dot matrix */}
            {[2, 4, 6, 8, 10].map((r) =>
              [2, 4, 6, 8, 10].map((c) => {
                const isCenter = (r >= 4 && r <= 8 && c >= 4 && c <= 8);
                const active = (r * c + patternSeed) % 3 === 0 || isCenter;
                if (!active) return null;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={r * 10 + 5}
                    y={c * 10 + 5}
                    width="6"
                    height="6"
                    fill={qrColor}
                    rx="1.5"
                  />
                );
              })
            )}
          </svg>
        </div>

        <div className="space-y-0.5">
          <div className="text-[11px] font-bold text-slate-700">{callToAction}</div>
          <div className="text-[10px] text-slate-400 font-medium">{wifiNotice}</div>
        </div>
      </div>

      {/* Stand Controls & Actions */}
      <div className="space-y-2 pt-1">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onCopyLink(table)}
            className="py-2 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Copy digital ordering link"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onDownloadSVG(table)}
            className="py-2 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Download QR SVG"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Download</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenSimulator(table)}
            className="flex-1 py-2 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Simulate customer scanning this table's QR"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Scan / Test Stand</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(table.id)}
            className="p-2 rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
            title="Delete table stand"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
