import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext.jsx';
import { ChefTicket } from '../ChefTicket/ChefTicket.jsx';
import { Inbox, PlayCircle, Filter } from 'lucide-react';

export const ReceivedQueueView = () => {
  const { orders, startCookingOrder } = useOrders();
  const [filterTable, setFilterTable] = useState('all');

  const receivedOrders = orders.filter((o) => o.status === 'received');

  // Unique tables in received orders
  const tables = Array.from(new Set(receivedOrders.map((o) => o.tableNumber)));

  const filteredOrders =
    filterTable === 'all'
      ? receivedOrders
      : receivedOrders.filter((o) => o.tableNumber === filterTable);

  const handleStartAll = () => {
    receivedOrders.forEach((o) => startCookingOrder(o.id));
  };

  return (
    <div id="received-queue-view" className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <Inbox className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Received Queue</h2>
            <p className="text-xs text-slate-500">
              Incoming orders waiting for kitchen preparation ({receivedOrders.length})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Table filter */}
          {tables.length > 1 && (
            <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Table:</span>
              <select
                id="filter-received-table"
                value={filterTable}
                onChange={(e) => setFilterTable(e.target.value)}
                className="bg-transparent font-semibold text-slate-800 outline-none cursor-pointer"
              >
                <option value="all">All Tables</option>
                {tables.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          )}

          {receivedOrders.length > 1 && (
            <button
              id="btn-start-all-received"
              onClick={handleStartAll}
              className="bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 text-xs transition-colors cursor-pointer shadow-xs"
            >
              <PlayCircle className="w-4 h-4 text-amber-200" />
              <span>Start All Preparing ({receivedOrders.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Orders Grid - 3 Column Layout */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-200 rounded-xl p-12 text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 mx-auto flex items-center justify-center">
            <Inbox className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-700">No New Orders in Received Queue</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            New orders sent from the POS or waitstaff will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOrders.map((order) => (
            <ChefTicket key={order.id} order={order} mode="received" />
          ))}
        </div>
      )}
    </div>
  );
};
