import React, { useState } from 'react';
import { useOrders } from '../../../Admin/context/index.js';
import {
  CheckCircle2,
  Clock,
  Utensils,
  ShoppingBag,
  RotateCcw,
  ShieldAlert,
  Printer,
  Sparkles,
  Layers,
  Flame,
  Check,
} from 'lucide-react';

export const OrderConfirmation = ({
  order: initialOrder,
  onStartNewOrder,
  onSwitchToAdmin,
}) => {
  const { orders } = useOrders();
  const [showReceipt, setShowReceipt] = useState(false);

  // Sync with live state if order exists in orders array
  const liveOrder = orders.find((o) => o.id === initialOrder?.id) || initialOrder;

  if (!liveOrder) return null;

  const isCooking = liveOrder.status === 'cooking';
  const isServed = liveOrder.status === 'served' || liveOrder.status === 'completed';
  const isReceived = liveOrder.status === 'received';

  return (
    <div className="min-h-screen bg-[#FAF5EA] text-[#2D1A10] flex flex-col justify-between p-4 sm:p-8 select-none font-sans">
      {/* Top Banner */}
      <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#382013] text-[#FAF5EA] flex items-center justify-center font-bold shadow-xs">
            <Layers className="w-5 h-5 text-[#D4A373]" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight uppercase leading-none text-[#2D1A10] font-serif">
              Customer Ordering
            </h1>
            <p className="text-[11px] text-[#7A4E2D] font-bold uppercase tracking-wider mt-0.5">
              ORDER CONFIRMED & ROUTED
            </p>
          </div>
        </div>

        {onSwitchToAdmin && (
          <button
            onClick={onSwitchToAdmin}
            className="bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#382013] text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-[#E8D9C5] shadow-2xs cursor-pointer transition-colors"
          >
            <ShieldAlert className="w-4 h-4 text-[#7A4E2D]" />
            <span className="hidden sm:inline">Staff / Admin</span>
          </button>
        )}
      </div>

      {/* Center Confirmation Card */}
      <div className="max-w-2xl mx-auto w-full my-6 bg-[#FFFDF9] text-[#2D1A10] rounded-3xl p-6 sm:p-10 shadow-md border border-[#E8D9C5] space-y-6 text-center">
        {/* Animated Check */}
        <div className="w-16 h-16 rounded-full bg-[#FAF5EA] text-[#B88349] border border-[#E8D9C5] flex items-center justify-center mx-auto shadow-2xs">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Big Order Number */}
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7E6554]">
            Your Order Number
          </span>
          <div className="text-5xl sm:text-6xl font-mono font-bold text-[#382013] tracking-tight">
            #{liveOrder.orderNumber}
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF5EA] text-[#7A4E2D] border border-[#E8D9C5] rounded-full font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B88349]" />
            <span>Routed to Kitchen Prep & Order Dispatch</span>
          </div>
        </div>

        {/* Dining Location Instructions */}
        <div className="bg-[#FAF5EA] border border-[#E8D9C5] rounded-2xl p-4 text-left space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#382013]">
            <span className="flex items-center gap-1.5">
              {liveOrder.orderType === 'dine_in' ? (
                <Utensils className="w-4 h-4 text-[#7A4E2D]" />
              ) : (
                <ShoppingBag className="w-4 h-4 text-[#7A4E2D]" />
              )}
              <span className="uppercase">
                {liveOrder.orderType === 'dine_in' ? 'Eat-In Dining' : 'Take-Out'}
              </span>
            </span>
            <span className="font-mono text-[#2D1A10] font-bold">
              {liveOrder.tableNumber
                ? String(liveOrder.tableNumber).startsWith('Table')
                  ? liveOrder.tableNumber
                  : `Table #${liveOrder.tableNumber}`
                : 'Pickup Counter / Takeout'}
            </span>
          </div>

          <p className="text-xs text-[#7E6554] font-medium leading-relaxed">
            {liveOrder.tableNumber
              ? `Your order has been split between Kitchen and Barista stations. Your items will be prepared fresh and served.`
              : 'Please proceed to the cashier counter to pay and listen for your order number to collect your meal.'}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#E8D9C5] text-xs font-bold text-[#382013]">
            <span className="flex items-center gap-1 text-[#7E6554] font-medium">
              <Clock className="w-3.5 h-3.5 text-[#B88349]" />
              Estimated Preparation Time:
            </span>
            <span className="text-[#382013] font-bold">~6 - 10 Minutes</span>
          </div>
        </div>

        {/* Live Order Stage Tracker */}
        <div className="space-y-2 pt-1">
          <div className="text-xs font-bold uppercase tracking-wider text-[#7E6554] text-left flex items-center justify-between">
            <span>Live Station Progress</span>
            <span className="text-[#382013] font-mono text-[11px]">
              {isServed ? 'Ready for Service' : isCooking ? 'In Preparation' : 'Received by Stations'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div
              className={`p-2.5 rounded-xl text-center space-y-1 ${
                isReceived || isCooking || isServed
                  ? 'bg-[#382013] text-[#FAF5EA] font-bold shadow-xs'
                  : 'bg-[#FAF5EA] text-[#7E6554]'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center mx-auto text-xs font-bold">
                <Check className="w-3 h-3" />
              </div>
              <div className="text-[10px] font-bold uppercase">1. Received</div>
            </div>

            <div
              className={`p-2.5 rounded-xl text-center space-y-1 ${
                isCooking || isServed
                  ? 'bg-[#382013] text-[#FAF5EA] font-bold shadow-xs'
                  : 'bg-[#FAF5EA] text-[#7E6554] border border-[#E8D9C5]'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center mx-auto text-xs font-bold">
                <Flame className="w-3 h-3 text-[#D4A373]" />
              </div>
              <div className="text-[10px] font-bold uppercase">2. Preparing</div>
            </div>

            <div
              className={`p-2.5 rounded-xl text-center space-y-1 ${
                isServed
                  ? 'bg-[#382013] text-[#FAF5EA] font-bold shadow-xs'
                  : 'bg-[#FAF5EA] text-[#7E6554] border border-[#E8D9C5]'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-[#FAF5EA] text-[#7E6554] flex items-center justify-center mx-auto text-xs font-bold border border-[#E8D9C5]">
                {isServed ? <Check className="w-3 h-3 text-[#D4A373]" /> : '3'}
              </div>
              <div className="text-[10px] font-bold uppercase">3. Ready</div>
            </div>
          </div>
        </div>

        {/* Receipt Accordion Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowReceipt(!showReceipt)}
            className="text-xs font-bold text-[#7E6554] hover:text-[#382013] underline flex items-center gap-1 mx-auto cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{showReceipt ? 'Hide Receipt Details' : 'View Itemized Receipt'}</span>
          </button>

          {showReceipt && (
            <div className="mt-4 p-4 bg-[#FAF5EA] rounded-2xl text-left text-xs space-y-2 border border-[#E8D9C5] font-mono">
              <div className="font-bold text-[#382013] border-b border-[#E8D9C5] pb-1">
                Order #{liveOrder.orderNumber} Receipt · {new Date(liveOrder.createdAt || Date.now()).toLocaleTimeString()}
              </div>
              {(liveOrder.items || []).map((it, idx) => (
                <div key={idx} className="flex justify-between text-[#2D1A10]">
                  <span>
                    {it.quantity || it.qty || 1}x {it.name}
                    {it.specialNotes || it.notes ? (
                      <span className="block text-[10px] text-[#7E6554] italic">
                        Note: {it.specialNotes || it.notes}
                      </span>
                    ) : null}
                  </span>
                  <span>${((it.price || 0) * (it.quantity || it.qty || 1)).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-[#E8D9C5] pt-1 flex justify-between font-bold text-[#382013]">
                <span>TOTAL</span>
                <span>${Number(liveOrder.total || 0).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Primary Action: New Order */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            id="btn-start-new-order"
            onClick={onStartNewOrder}
            className="flex-1 py-3.5 bg-[#382013] hover:bg-[#25140A] active:scale-98 text-[#FAF5EA] font-bold text-xs uppercase tracking-wider rounded-2xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2 border border-[#4E2E1D]"
          >
            <RotateCcw className="w-4 h-4 text-[#D4A373]" />
            <span>Start Another Order</span>
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-xs text-[#7E6554] font-medium">
        Thank you for dining with us! Enjoy your meal.
      </div>
    </div>
  );
};

export default OrderConfirmation;
