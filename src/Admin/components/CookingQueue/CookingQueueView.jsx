import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { ChefTicket } from '../ChefTicket/ChefTicket.jsx';
import { Flame, CheckCircle } from 'lucide-react';

export const CookingQueueView = () => {
  const { orders, markOrderServed } = useOrders();
  const [filterSort, setFilterSort] = useState('oldest');

  const cookingOrders = orders.filter((o) => o.status === 'cooking');

  const sortedOrders = [...cookingOrders].sort((a, b) => {
    if (filterSort === 'oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    return a.tableNumber.localeCompare(b.tableNumber);
  });

  const totalCookingItems = cookingOrders.reduce(
    (sum, ord) => sum + ord.items.reduce((s, it) => s + it.quantity, 0),
    0
  );

  return (
    <div id="cooking-queue-view" className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Preparing</h2>
              <span className="bg-slate-100 text-slate-700 font-semibold text-xs px-2.5 py-0.5 rounded-full border border-slate-200">
                {cookingOrders.length} active tickets
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Kitchen is currently preparing {totalCookingItems} portions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600">
            <span>Sort by:</span>
            <select
              id="sort-cooking-orders"
              value={filterSort}
              onChange={(e) => setFilterSort(e.target.value)}
              className="bg-transparent font-semibold text-slate-800 outline-none cursor-pointer"
            >
              <option value="oldest">Time Waiting (Oldest First)</option>
              <option value="table">Table Number</option>
            </select>
          </div>

          {cookingOrders.length > 0 && (
            <button
              id="btn-serve-all-cooking"
              onClick={() => cookingOrders.forEach((o) => markOrderServed(o.id))}
              className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 text-xs transition-colors cursor-pointer shadow-xs"
            >
              <CheckCircle className="w-4 h-4 text-emerald-100" />
              <span>Mark All Served ({cookingOrders.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Orders Grid - 3 Column Layout */}
      {sortedOrders.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-200 rounded-xl p-12 text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 mx-auto flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-700">No Orders Currently Preparing</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            When you click "Start Cooking" on received tickets, they will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedOrders.map((order) => (
            <ChefTicket key={order.id} order={order} mode="cooking" />
          ))}
        </div>
      )}
    </div>
  );
};
