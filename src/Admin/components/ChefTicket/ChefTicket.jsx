import React, { useState, useEffect } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { Clock, AlertCircle, CheckSquare, Square, ChevronRight, Printer, XCircle } from 'lucide-react';

export const ChefTicket = ({ order, mode }) => {
  const {
    startCookingOrder,
    markOrderServed,
    moveToPendingPayment,
    completePayment,
    cancelOrder,
    toggleItemDone,
  } = useOrders();

  const [elapsedMinutes, setElapsedMinutes] = useState(0);

  useEffect(() => {
    const calculateElapsed = () => {
      const start = new Date(order.createdAt).getTime();
      const now = Date.now();
      const mins = Math.floor((now - start) / 60000);
      setElapsedMinutes(mins);
    };

    calculateElapsed();
    const interval = setInterval(calculateElapsed, 10000);
    return () => clearInterval(interval);
  }, [order.createdAt]);

  const getUrgencyTag = () => {
    if (elapsedMinutes >= 20) {
      return 'bg-[#FAF5EA] text-[#382013] border-[#B88349] font-bold';
    }
    if (elapsedMinutes >= 10) {
      return 'bg-[#FAF5EA] text-[#7A4E2D] border-[#E8D9C5] font-semibold';
    }
    return 'bg-[#FAF5EA] text-[#7E6554] border-[#E8D9C5] font-medium';
  };

  const allItemsDone = order.items.every((it) => it.done);
  const totalItemCount = order.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      id={`ticket-card-${order.id}`}
      className="flex flex-col bg-[#FFFDF9] border border-[#E8D9C5] rounded-2xl shadow-xs overflow-hidden transition-shadow hover:shadow-md"
    >
      {/* Ticket Header */}
      <div className="p-4 border-b border-[#E8D9C5] flex items-center justify-between bg-[#FFFDF9]">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold tracking-tight text-[#2D1A10] font-mono">
            #{order.orderNumber}
          </span>
          <div className="h-4 w-px bg-[#E8D9C5]"></div>
          <div>
            <h3 className="font-bold text-base text-[#2D1A10]">
              {order.tableNumber}
            </h3>
            <p className="text-xs text-[#7E6554] font-medium">
              {order.guestCount ? `${order.guestCount} guests • ` : ''}
              {order.serverName}
            </p>
          </div>
        </div>

        {/* Timer Badge */}
        <div className="flex items-center gap-2">
          <div className={`px-2.5 py-1 rounded-lg text-xs border flex items-center gap-1.5 ${getUrgencyTag()}`}>
            <Clock className="w-3.5 h-3.5 text-[#B88349]" />
            <span>{elapsedMinutes}m wait</span>
          </div>
        </div>
      </div>

      {/* Kitchen Note / Allergy Notice */}
      {order.kitchenNotes && (
        <div className="bg-[#FAF5EA] border-b border-[#E8D9C5] px-4 py-2.5 flex items-start gap-2 text-[#7A4E2D] text-xs font-semibold">
          <AlertCircle className="w-4 h-4 text-[#B88349] shrink-0 mt-0.5" />
          <span>{order.kitchenNotes}</span>
        </div>
      )}

      {/* Item List */}
      <div className="p-4 flex-1 space-y-2 bg-[#FFFDF9]">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7E6554] pb-1 border-b border-[#E8D9C5]">
          <span>Items ({totalItemCount})</span>
          <span>Prep Check</span>
        </div>

        <div className="space-y-1.5 pt-1">
          {order.items.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItemDone(order.id, item.id)}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                item.done
                  ? 'bg-[#FAF5EA]/50 border-[#E8D9C5] text-[#7E6554]/60'
                  : 'bg-[#FFFDF9] border-[#E8D9C5] text-[#2D1A10] hover:border-[#B88349]'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 pr-2">
                <span
                  className={`inline-block px-2 py-0.5 text-xs font-bold rounded-lg font-mono ${
                    item.done
                      ? 'bg-[#FAF5EA] text-[#7E6554]/60 border border-[#E8D9C5]'
                      : 'bg-[#FAF5EA] text-[#382013] border border-[#E8D9C5]'
                  }`}
                >
                  {item.quantity}×
                </span>
                <div>
                  <h4
                    className={`text-sm font-bold leading-tight ${
                      item.done ? 'line-through text-[#7E6554]/60' : 'text-[#2D1A10]'
                    }`}
                  >
                    {item.name}
                  </h4>
                  {item.specialNotes && (
                    <p className="text-xs text-[#7E6554] mt-0.5 font-medium">
                      Note: {item.specialNotes}
                    </p>
                  )}
                </div>
              </div>

              {/* Line item checkbox */}
              <div className="text-[#7A4E2D] hover:text-[#382013]">
                {item.done ? (
                  <CheckSquare className="w-5 h-5 text-[#B88349]" />
                ) : (
                  <Square className="w-5 h-5 text-[#E8D9C5]" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ticket Footer Action Buttons */}
      <div className="p-3 bg-[#FAF5EA] border-t border-[#E8D9C5] flex flex-col gap-2">
        {order.status === 'received' && (
          <div className="flex items-center gap-2">
            <button
              id={`btn-cancel-${order.id}`}
              onClick={() => cancelOrder(order.id)}
              title="Cancel Order"
              className="p-2.5 bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#7E6554] hover:text-[#382013] rounded-xl border border-[#E8D9C5] transition-colors cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
            </button>
            <button
              id={`btn-start-cooking-${order.id}`}
              onClick={() => startCookingOrder(order.id)}
              className="flex-1 bg-[#B88349] hover:bg-[#A3723D] active:bg-[#8F6233] text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer shadow-xs border border-[#C9965E]"
            >
              <span>Preparing</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {order.status === 'cooking' && (
          <div className="flex flex-col gap-1.5">
            <button
              id={`btn-mark-served-${order.id}`}
              onClick={() => markOrderServed(order.id)}
              className="w-full bg-[#7A4E2D] hover:bg-[#653E22] active:bg-[#523119] text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer shadow-xs border border-[#8C5B36]"
            >
              <span>Mark as Served</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            {allItemsDone && (
              <p className="text-xs text-center font-bold text-[#7A4E2D]">
                All items checked
              </p>
            )}
          </div>
        )}

        {order.status === 'served' && (
          <div className="flex items-center gap-2">
            <button
              id={`btn-print-${order.id}`}
              onClick={() => window.print()}
              className="p-2.5 bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#382013] rounded-xl border border-[#E8D9C5] transition-colors cursor-pointer"
              title="Print Order Slip"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              id={`btn-pending-payment-${order.id}`}
              onClick={() => moveToPendingPayment(order.id)}
              className="flex-1 bg-[#382013] hover:bg-[#25140A] active:scale-98 text-[#FAF5EA] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer shadow-xs border border-[#4E2E1D]"
            >
              <span>Send to Bill (${order.total.toFixed(2)})</span>
            </button>
          </div>
        )}

        {order.status === 'pending_payment' && (
          <div className="flex items-center gap-2">
            <button
              id={`btn-print-pending-${order.id}`}
              onClick={() => window.print()}
              className="p-2.5 bg-[#FFFDF9] hover:bg-[#F3E9D7] text-[#382013] rounded-xl border border-[#E8D9C5] transition-colors cursor-pointer"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              id={`btn-paid-${order.id}`}
              onClick={() => completePayment(order.id)}
              className="flex-1 bg-[#382013] hover:bg-[#25140A] active:scale-98 text-[#FAF5EA] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors cursor-pointer shadow-xs border border-[#4E2E1D]"
            >
              <span>Paid (${order.total.toFixed(2)})</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
