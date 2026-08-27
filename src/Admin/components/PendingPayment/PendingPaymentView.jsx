import React, { useState, useEffect } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { CreditCard, Clock, Printer, CheckCircle2 } from 'lucide-react';

export const PendingPaymentView = () => {
  const { orders, completePayment } = useOrders();
  const pendingOrders = orders.filter((o) => o.status === 'pending_payment');

  const [, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(interval);
  }, []);

  const getTimeSince = (isoString) => {
    if (!isoString) return 'Just now';
    const mins = Math.floor((Date.now() - new Date(isoString).getTime()) / 60000);
    if (mins < 1) return 'Just now';
    if (mins === 1) return '1m wait';
    return `${mins}m wait`;
  };

  return (
    <div id="pending-payment-view" className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Pending Payment Queue</h2>
            <p className="text-xs text-slate-500">
              Orders awaiting payment settlement ({pendingOrders.length})
            </p>
          </div>
        </div>

        {pendingOrders.length > 1 && (
          <button
            id="btn-settle-all-payments"
            onClick={() => pendingOrders.forEach((o) => completePayment(o.id))}
            className="bg-[#9A3412] hover:bg-[#7C2D12] active:bg-[#6C2710] text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 text-xs transition-colors cursor-pointer shadow-xs"
          >
            <CheckCircle2 className="w-4 h-4 text-amber-200" />
            <span>Mark All Paid ({pendingOrders.length})</span>
          </button>
        )}
      </div>

      {pendingOrders.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-200 rounded-xl p-12 text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 mx-auto flex items-center justify-center">
            <CreditCard className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-700">No Pending Payments</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            All orders are settled. When dining tables request the bill, they will appear in this queue.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pendingOrders.map((order) => (
            <div
              key={order.id}
              id={`pending-card-${order.id}`}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-slate-900">
                        {order.tableNumber}
                      </span>
                      <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        #{order.orderNumber}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {order.guestCount ? `${order.guestCount} guests • ` : ''}
                      Server: {order.serverName}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {getTimeSince(order.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Items breakdown */}
                <div className="py-3 space-y-1.5 border-b border-slate-100">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs">
                      <span className="font-normal text-slate-700">
                        <strong className="text-slate-900 font-semibold">{item.quantity}×</strong> {item.name}
                      </span>
                      <span className="text-slate-500">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Financial Summary */}
                <div className="pt-3 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span>${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Tax (8%):</span>
                    <span>${order.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-50">
                    <span className="text-slate-600 font-medium">Total Due:</span>
                    <span className="text-base font-bold text-slate-900">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  id={`btn-print-bill-${order.id}`}
                  onClick={() => window.print()}
                  className="p-2.5 bg-white hover:bg-slate-50 text-slate-600 rounded-lg border border-slate-200 transition-colors cursor-pointer"
                  title="Print Receipt"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <button
                  id={`btn-mark-paid-${order.id}`}
                  onClick={() => completePayment(order.id)}
                  className="flex-1 bg-[#9A3412] hover:bg-[#7C2D12] active:bg-[#6C2710] text-white font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs transition-colors cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>Paid (${order.total.toFixed(2)})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
