import React from 'react';
import { Users, User, Table, MessageSquare, Receipt } from 'lucide-react';

export const NewOrderDetailsForm = ({
  tableNumber,
  setTableNumber,
  serverName,
  setServerName,
  guestCount,
  setGuestCount,
  kitchenNotes,
  setKitchenNotes,
  subtotal,
  tax,
  total,
  itemCount,
}) => {
  return (
    <div className="md:col-span-5 space-y-4 border-r border-[#E8D9C5] pr-0 md:pr-6 text-xs">
      <h3 className="font-bold text-[#7E6554] uppercase tracking-wider text-[11px]">
        1. Order Details & Table
      </h3>

      <div className="space-y-3">
        <div>
          <label className="font-bold text-[#2D1A10] block mb-1">Table / Destination</label>
          <div className="relative">
            <Table className="w-3.5 h-3.5 text-[#7E6554] absolute left-3 top-2.5" />
            <input
              type="text"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="e.g. Table 4, Bar 2, Takeout"
              className="w-full pl-8 pr-3 py-2 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-[#2D1A10] font-bold focus:outline-none focus:border-[#382013]"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="font-bold text-[#2D1A10] block mb-1">Staff / Server</label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-[#7E6554] absolute left-3 top-2.5" />
              <input
                type="text"
                value={serverName}
                onChange={(e) => setServerName(e.target.value)}
                placeholder="Server name"
                className="w-full pl-8 pr-3 py-2 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-[#2D1A10] font-semibold focus:outline-none focus:border-[#382013]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-[#2D1A10] block mb-1">Guests</label>
            <div className="relative">
              <Users className="w-3.5 h-3.5 text-[#7E6554] absolute left-3 top-2.5" />
              <input
                type="number"
                min="1"
                max="20"
                value={guestCount}
                onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                className="w-full pl-8 pr-3 py-2 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-[#2D1A10] font-bold focus:outline-none focus:border-[#382013]"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="font-bold text-[#2D1A10] block mb-1">Kitchen Notes (Overall)</label>
          <div className="relative">
            <MessageSquare className="w-3.5 h-3.5 text-[#7E6554] absolute left-3 top-2.5" />
            <input
              type="text"
              value={kitchenNotes}
              onChange={(e) => setKitchenNotes(e.target.value)}
              placeholder="e.g. VIP table, rush order"
              className="w-full pl-8 pr-3 py-2 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-[#2D1A10] font-medium focus:outline-none focus:border-[#382013]"
            />
          </div>
        </div>
      </div>

      {/* Cost Summary Box */}
      <div className="bg-[#FAF5EA] p-4 rounded-xl border border-[#E8D9C5] space-y-2 mt-4">
        <div className="flex items-center gap-1.5 font-bold text-[#2D1A10] pb-1 border-b border-[#E8D9C5]">
          <Receipt className="w-3.5 h-3.5 text-[#7A4E2D]" />
          <span>Ticket Summary ({itemCount} items)</span>
        </div>

        <div className="flex justify-between text-[#7E6554]">
          <span>Subtotal:</span>
          <span className="font-semibold text-[#2D1A10]">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-[#7E6554]">
          <span>Tax (8%):</span>
          <span className="font-semibold text-[#2D1A10]">${tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-[#2D1A10] font-extrabold text-sm pt-1 border-t border-[#E8D9C5]">
          <span>Estimated Total:</span>
          <span className="text-[#382013] font-mono">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};
