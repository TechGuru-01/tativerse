import React from 'react';
import { X, Smartphone, ShoppingBag, Plus, Minus, Check, ArrowRight, ExternalLink } from 'lucide-react';

export const QRSimulatorModal = ({
  simulatorTable,
  onClose,
  menuItems,
  simCart,
  simNotes,
  setSimNotes,
  orderSuccessMsg,
  onAddToCart,
  onRemoveFromCart,
  onSubmitOrder,
}) => {
  if (!simulatorTable) return null;

  const matchNum = simulatorTable.tableNumber.match(/\d+/);
  const tableNum = matchNum ? matchNum[0] : '1';

  const cartItemsList = Object.entries(simCart)
    .map(([id, qty]) => {
      const item = menuItems.find((m) => m.id === id);
      return item ? { ...item, qty } : null;
    })
    .filter(Boolean);

  const cartSubtotal = cartItemsList.reduce((sum, it) => sum + it.price * it.qty, 0);

  const handleLaunchKiosk = () => {
    window.location.search = `?view=customer&table=${tableNum}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="font-bold text-sm">QR Code Scan Simulator</h3>
              <p className="text-[11px] text-slate-400">
                Simulating guest on {simulatorTable.tableNumber} ({simulatorTable.area})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Actions Banner */}
        <div className="bg-emerald-50 px-6 py-2.5 border-b border-emerald-100 flex items-center justify-between text-xs">
          <span className="text-emerald-900 font-medium">
            Test live self-service kiosk for Table #{tableNum}:
          </span>
          <button
            onClick={handleLaunchKiosk}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
          >
            <span>Open Kiosk View</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Success Confirmation Toast */}
        {orderSuccessMsg ? (
          <div className="p-12 text-center space-y-4 my-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-black text-slate-900">QR Order Dispatched!</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Sent directly to the Kitchen Display System (Received Queue) for Table #{tableNum}.
              </p>
            </div>
          </div>
        ) : (
          /* Interactive Phone Simulator Content */
          <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
            {/* Quick Menu Selection */}
            <div>
              <label className="font-bold text-slate-700 block mb-2">
                Select Dishes (Simulated Phone Menu)
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {menuItems.slice(0, 8).map((item) => {
                  const qty = simCart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200"
                    >
                      <div className="flex-1 pr-2">
                        <div className="font-bold text-slate-900 text-xs">{item.name}</div>
                        <div className="text-[11px] text-slate-500 font-semibold">
                          ${item.price.toFixed(2)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {qty > 0 && (
                          <button
                            type="button"
                            onClick={() => onRemoveFromCart(item.id)}
                            className="w-6 h-6 rounded-md bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                        )}
                        {qty > 0 && (
                          <span className="font-bold text-slate-900 w-4 text-center">{qty}</span>
                        )}
                        <button
                          type="button"
                          onClick={() => onAddToCart(item.id)}
                          className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Guest Kitchen Notes (Optional)
              </label>
              <input
                type="text"
                value={simNotes}
                onChange={(e) => setSimNotes(e.target.value)}
                placeholder="e.g. Extra sauce, no ice in drinks"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium focus:outline-none focus:ring-1 focus:ring-slate-900 text-xs"
              />
            </div>

            {/* Cart Summary */}
            <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between font-bold">
              <span className="text-slate-600">Simulated Total ({cartItemsList.length} items):</span>
              <span className="text-slate-900 text-sm font-extrabold">
                ${(cartSubtotal * 1.08).toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        {!orderSuccessMsg && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={onSubmitOrder}
              disabled={cartItemsList.length === 0}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
            >
              <span>Submit to Kitchen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
