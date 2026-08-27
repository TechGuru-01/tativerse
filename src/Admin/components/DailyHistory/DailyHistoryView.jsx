import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  Search, 
  DollarSign, 
  CheckCircle2, 
  Receipt, 
  ArrowUpDown, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  FileText, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  Layers, 
  Clock, 
  Utensils, 
  Coffee,
  Sparkles,
  ShoppingBag,
  Printer
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext.jsx';
import { ReceiptModal } from './ReceiptModal.jsx';

export const DailyHistoryView = () => {
  const { orders } = useOrders();

  // Current date helpers
  const todayStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  }, []);

  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [viewAllDates, setViewAllDates] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('all'); // all | cash | card | gcash
  const [orderTypeFilter, setOrderTypeFilter] = useState('all'); // all | dine_in | takeout
  const [sortOrder, setSortOrder] = useState('newest'); // newest | oldest | highest_amount
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState(null);

  // All completed transactions across history
  const allCompletedOrders = useMemo(() => {
    return orders.filter((o) => o.status === 'completed');
  }, [orders]);

  // Unique list of dates present in completed orders for quick selection
  const availableDates = useMemo(() => {
    const datesSet = new Set();
    allCompletedOrders.forEach((o) => {
      const dt = o.paidAt || o.completedAt || o.createdAt;
      if (dt) {
        datesSet.add(dt.split('T')[0]);
      }
    });
    // ensure today is included
    datesSet.add(todayStr);
    return Array.from(datesSet).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  }, [allCompletedOrders, todayStr]);

  // Filter completed orders by selected date or all
  const dateFilteredOrders = useMemo(() => {
    if (viewAllDates) return allCompletedOrders;
    return allCompletedOrders.filter((o) => {
      const dt = o.paidAt || o.completedAt || o.createdAt;
      if (!dt) return false;
      return dt.startsWith(selectedDate);
    });
  }, [allCompletedOrders, selectedDate, viewAllDates]);

  // Search & secondary filter
  const finalFilteredOrders = useMemo(() => {
    return dateFilteredOrders
      .filter((o) => {
        // Payment filter
        if (paymentFilter !== 'all') {
          const method = (o.paymentMethod || 'card').toLowerCase();
          if (paymentFilter === 'cash' && method !== 'cash') return false;
          if (paymentFilter === 'card' && method !== 'card') return false;
          if (paymentFilter === 'gcash' && method !== 'gcash' && method !== 'qr_code') return false;
        }

        // Order type filter
        if (orderTypeFilter !== 'all' && o.orderType !== orderTypeFilter) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase().trim();
          const matchNum = String(o.orderNumber || o.id).toLowerCase().includes(query);
          const matchTable = (o.tableNumber || '').toLowerCase().includes(query);
          const matchServer = (o.serverName || '').toLowerCase().includes(query);
          const matchItem = (o.items || []).some((it) => it.name?.toLowerCase().includes(query));
          return matchNum || matchTable || matchServer || matchItem;
        }

        return true;
      })
      .sort((a, b) => {
        const timeA = new Date(a.paidAt || a.completedAt || a.createdAt).getTime();
        const timeB = new Date(b.paidAt || b.completedAt || b.createdAt).getTime();
        if (sortOrder === 'newest') return timeB - timeA;
        if (sortOrder === 'oldest') return timeA - timeB;
        if (sortOrder === 'highest_amount') return (b.total || 0) - (a.total || 0);
        return 0;
      });
  }, [dateFilteredOrders, paymentFilter, orderTypeFilter, searchQuery, sortOrder]);

  // Daily KPI Metrics
  const metrics = useMemo(() => {
    const totalTransactions = dateFilteredOrders.length;
    const totalSales = dateFilteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const totalTax = dateFilteredOrders.reduce((sum, o) => sum + (o.tax || 0), 0);
    const totalSubtotal = dateFilteredOrders.reduce((sum, o) => sum + (o.subtotal || 0), 0);
    const totalItems = dateFilteredOrders.reduce(
      (sum, o) => sum + (o.items || []).reduce((iSum, it) => iSum + (it.quantity || 1), 0),
      0
    );
    const aov = totalTransactions > 0 ? totalSales / totalTransactions : 0;

    // Breakdown by payment
    let cashTotal = 0;
    let cardTotal = 0;
    let gcashTotal = 0;
    dateFilteredOrders.forEach((o) => {
      const amt = o.total || 0;
      const m = (o.paymentMethod || 'card').toLowerCase();
      if (m === 'cash') cashTotal += amt;
      else if (m === 'gcash' || m === 'qr_code') gcashTotal += amt;
      else cardTotal += amt;
    });

    return {
      totalTransactions,
      totalSales,
      totalTax,
      totalSubtotal,
      totalItems,
      aov,
      cashTotal,
      cardTotal,
      gcashTotal,
    };
  }, [dateFilteredOrders]);

  // Change date by step (days)
  const shiftDate = (days) => {
    setViewAllDates(false);
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + days);
    setSelectedDate(current.toISOString().split('T')[0]);
  };

  // Human readable title for current date
  const humanDateTitle = useMemo(() => {
    if (viewAllDates) return 'All Recorded Dates';
    const parsed = new Date(selectedDate + 'T00:00:00');
    return parsed.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [selectedDate, viewAllDates]);

  // Export Daily CSV report
  const handleExportCSV = () => {
    if (dateFilteredOrders.length === 0) {
      alert('No completed transactions found for this date to export.');
      return;
    }

    const headers = ['Order Number', 'Date', 'Time Completed', 'Table/Type', 'Server', 'Payment Method', 'Items Summary', 'Subtotal ($)', 'Tax ($)', 'Total Amount ($)'];
    const rows = dateFilteredOrders.map((o) => {
      const d = new Date(o.paidAt || o.completedAt || o.createdAt);
      const itemsStr = (o.items || []).map((it) => `${it.quantity}x ${it.name}`).join('; ');
      return [
        `#${o.orderNumber || o.id}`,
        d.toLocaleDateString(),
        d.toLocaleTimeString(),
        o.tableNumber || 'Takeout',
        o.serverName || 'Counter',
        o.paymentMethod || 'card',
        `"${itemsStr}"`,
        (o.subtotal || 0).toFixed(2),
        (o.tax || 0).toFixed(2),
        (o.total || 0).toFixed(2),
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `daily_sales_report_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print End of Day Daily Summary
  const handlePrintDailyReport = () => {
    window.print();
  };

  return (
    <div id="daily-history-view" className="space-y-6">
      {/* Top Header & Date Selection Banner */}
      <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#E8D9C5] shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#382013] text-[#FAF5EA] text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">
                POS Audit Log
              </span>
              <span className="text-xs text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Successful & Paid
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#2D1A10] mt-1">
              Daily Transaction History
            </h2>
            <p className="text-xs text-[#7E6554] mt-0.5">
              Kasaysayan ng mga tapos at matagumpay na benta bawat araw na may resibo at ulat.
            </p>
          </div>

          {/* Quick Date Control Bar */}
          <div className="flex flex-wrap items-center gap-2 bg-[#FAF5EA] p-1.5 rounded-2xl border border-[#E8D9C5]">
            <button
              onClick={() => shiftDate(-1)}
              className="p-2 hover:bg-[#FFFDF9] text-[#7A4E2D] hover:text-[#382013] rounded-xl transition-colors cursor-pointer"
              title="Previous Day"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Date Picker Input */}
            <div className="flex items-center gap-2 bg-[#FFFDF9] px-3 py-1.5 rounded-xl border border-[#E8D9C5] shadow-2xs">
              <CalendarIcon className="w-4 h-4 text-[#B88349]" />
              <input
                id="daily-history-date-picker"
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  if (e.target.value) {
                    setSelectedDate(e.target.value);
                    setViewAllDates(false);
                  }
                }}
                className="text-xs font-bold text-[#2D1A10] bg-transparent focus:outline-none cursor-pointer"
              />
            </div>

            <button
              onClick={() => shiftDate(1)}
              className="p-2 hover:bg-[#FFFDF9] text-[#7A4E2D] hover:text-[#382013] rounded-xl transition-colors cursor-pointer"
              title="Next Day"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Quick date preset buttons */}
            <button
              onClick={() => {
                setSelectedDate(todayStr);
                setViewAllDates(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                !viewAllDates && selectedDate === todayStr
                  ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                  : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
              }`}
            >
              Today
            </button>

            <button
              onClick={() => setViewAllDates(!viewAllDates)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewAllDates
                  ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                  : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
              }`}
            >
              All Records ({allCompletedOrders.length})
            </button>
          </div>
        </div>

        {/* Selected Date Indicator Banner */}
        <div className="mt-4 pt-4 border-t border-[#E8D9C5] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7E6554]">
          <div className="flex items-center gap-2">
            <span className="font-medium">Showing records for:</span>
            <span className="font-bold text-[#2D1A10] text-sm bg-[#FAF5EA] px-3 py-1 rounded-lg border border-[#E8D9C5]">
              {humanDateTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-export-daily-csv"
              onClick={handleExportCSV}
              className="bg-[#FAF5EA] hover:bg-[#FFFDF9] text-[#382013] font-bold px-3 py-1.5 rounded-xl border border-[#E8D9C5] text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#B88349]" />
              <span>Export CSV</span>
            </button>
            <button
              id="btn-print-daily-report"
              onClick={handlePrintDailyReport}
              className="bg-[#FAF5EA] hover:bg-[#FFFDF9] text-[#382013] font-bold px-3 py-1.5 rounded-xl border border-[#E8D9C5] text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#7A4E2D]" />
              <span>Print Daily Summary</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards: Daily Z-Summary for Selected Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Completed Sales */}
        <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">Daily Gross Sales</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black font-serif text-[#2D1A10]">
              ${metrics.totalSales.toFixed(2)}
            </div>
            <div className="text-[11px] text-[#7E6554] mt-1 flex items-center gap-1">
              <span>Subtotal: ${metrics.totalSubtotal.toFixed(2)}</span>
              <span>•</span>
              <span>Tax: ${metrics.totalTax.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Completed Transactions Count */}
        <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">Completed Orders</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black font-serif text-[#2D1A10]">
              {metrics.totalTransactions} <span className="text-sm font-sans font-semibold text-[#7E6554]">tickets</span>
            </div>
            <div className="text-[11px] text-[#7E6554] mt-1">
              Average Check (AOV): <strong className="text-[#2D1A10]">${metrics.aov.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Card 3: Items & Dishes Sold */}
        <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">Items & Drinks Sold</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EA] text-[#7A4E2D] flex items-center justify-center border border-[#E8D9C5]">
              <Utensils className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black font-serif text-[#2D1A10]">
              {metrics.totalItems} <span className="text-sm font-sans font-semibold text-[#7E6554]">dishes</span>
            </div>
            <div className="text-[11px] text-[#7E6554] mt-1">
              Fully served & prepared from Kitchen & Barista
            </div>
          </div>
        </div>

        {/* Card 4: Payment Split */}
        <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7E6554]">Payment Breakdown</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF5EA] text-[#9A3412] flex items-center justify-center border border-[#E8D9C5]">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 space-y-1 text-xs">
            <div className="flex justify-between text-[#2D1A10]">
              <span className="flex items-center gap-1 text-[#7E6554]"><CreditCard className="w-3 h-3 text-[#9A3412]" /> Card:</span>
              <span className="font-bold">${metrics.cardTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#2D1A10]">
              <span className="flex items-center gap-1 text-[#7E6554]"><Banknote className="w-3 h-3 text-emerald-700" /> Cash:</span>
              <span className="font-bold">${metrics.cashTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#2D1A10]">
              <span className="flex items-center gap-1 text-[#7E6554]"><Smartphone className="w-3 h-3 text-amber-700" /> E-Wallet:</span>
              <span className="font-bold">${metrics.gcashTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-[#E8D9C5] flex flex-wrap items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-[#7E6554] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search order #, table, server, dish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF5EA] text-[#2D1A10] pl-10 pr-4 py-2 rounded-xl text-xs border border-[#E8D9C5] focus:outline-none focus:border-[#382013] transition-colors"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Payment Filter */}
          <div className="flex items-center bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5] text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E6554] px-2">Pay:</span>
            {['all', 'cash', 'card', 'gcash'].map((p) => (
              <button
                key={p}
                onClick={() => setPaymentFilter(p)}
                className={`px-2.5 py-1 rounded-lg font-bold capitalize transition-colors cursor-pointer ${
                  paymentFilter === p
                    ? 'bg-[#382013] text-[#FAF5EA]'
                    : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
                }`}
              >
                {p === 'gcash' ? 'E-Wallet' : p}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex items-center bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5] text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E6554] px-2">Type:</span>
            {[
              { id: 'all', label: 'All' },
              { id: 'dine_in', label: 'Dine-In' },
              { id: 'takeout', label: 'Takeout' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setOrderTypeFilter(t.id)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  orderTypeFilter === t.id
                    ? 'bg-[#382013] text-[#FAF5EA]'
                    : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="bg-[#FAF5EA] text-[#2D1A10] text-xs font-bold px-3 py-2 rounded-xl border border-[#E8D9C5] focus:outline-none cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest_amount">Highest Amount</option>
          </select>
        </div>
      </div>

      {/* Transactions List / Detailed Cards */}
      {finalFilteredOrders.length === 0 ? (
        <div className="bg-[#FFFDF9] rounded-2xl border border-dashed border-[#E8D9C5] p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5EA] text-[#7A4E2D] flex items-center justify-center mx-auto border border-[#E8D9C5]">
            <Receipt className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold font-serif text-[#2D1A10]">
            Walang nakitang transaksyon sa napiling petsa ({humanDateTitle})
          </h3>
          <p className="text-xs text-[#7E6554] max-w-md mx-auto">
            No completed and paid transactions found for this date or search filter.
          </p>
          <div className="pt-2 flex justify-center gap-2">
            <button
              onClick={() => {
                setSelectedDate(todayStr);
                setViewAllDates(false);
                setSearchQuery('');
                setPaymentFilter('all');
                setOrderTypeFilter('all');
              }}
              className="bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold px-4 py-2 rounded-xl text-xs cursor-pointer shadow-xs"
            >
              View Today's Transactions
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[#7E6554]">
            <span>Showing <strong>{finalFilteredOrders.length}</strong> successful transaction(s)</span>
            <span>Click any order to view and print official receipt</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {finalFilteredOrders.map((order) => {
              const orderDate = new Date(order.paidAt || order.completedAt || order.createdAt);
              const timeDisplay = orderDate.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });
              const dateDisplay = orderDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });

              return (
                <div
                  key={order.id}
                  id={`history-card-${order.id}`}
                  className="bg-[#FFFDF9] rounded-2xl border border-[#E8D9C5] hover:border-[#382013]/40 p-5 shadow-xs transition-all flex flex-col justify-between gap-3"
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="bg-[#382013] text-[#FAF5EA] font-mono font-bold text-xs px-2.5 py-1 rounded-lg">
                          #{order.orderNumber || order.id}
                        </span>
                        <span className="font-bold text-xs text-[#2D1A10]">
                          {order.tableNumber || 'Takeout'}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-[#7E6554] bg-[#FAF5EA] px-2 py-0.5 rounded border border-[#E8D9C5]">
                          {order.orderType === 'dine_in' ? 'Dine-In' : 'Takeout'}
                        </span>
                      </div>

                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Paid
                      </span>
                    </div>

                    {/* Metadata line */}
                    <div className="flex items-center justify-between text-[11px] text-[#7E6554] mt-2 pt-2 border-t border-[#E8D9C5]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#B88349]" />
                        <span>{dateDisplay} at {timeDisplay}</span>
                      </div>
                      <div>
                        Server: <strong className="text-[#2D1A10]">{order.serverName || 'Counter'}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="bg-[#FAF5EA] p-3 rounded-xl border border-[#E8D9C5] space-y-1.5 my-1 text-xs">
                    {(order.items || []).map((item, idx) => (
                      <div key={item.id || idx} className="flex justify-between items-start">
                        <div className="flex-1 pr-2 truncate">
                          <span className="font-bold text-[#382013] mr-1.5">{item.quantity || 1}x</span>
                          <span className="text-[#2D1A10]">{item.name}</span>
                          {item.specialNotes && (
                            <span className="text-[10px] text-[#7E6554] block truncate pl-4">
                              • {item.specialNotes}
                            </span>
                          )}
                        </div>
                        <span className="font-semibold text-[#2D1A10] whitespace-nowrap">
                          ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Financial & Payment Row */}
                  <div className="pt-2 border-t border-[#E8D9C5] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-[#7E6554] uppercase tracking-wider font-semibold">
                        Payment Mode
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-[#2D1A10] capitalize">
                        {order.paymentMethod === 'cash' ? (
                          <Banknote className="w-3.5 h-3.5 text-emerald-700" />
                        ) : order.paymentMethod === 'gcash' || order.paymentMethod === 'qr_code' ? (
                          <Smartphone className="w-3.5 h-3.5 text-amber-700" />
                        ) : (
                          <CreditCard className="w-3.5 h-3.5 text-[#9A3412]" />
                        )}
                        <span>{order.paymentMethod === 'gcash' ? 'GCash' : order.paymentMethod || 'Card'}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-[#7E6554] uppercase tracking-wider font-semibold">
                        Total Settled
                      </div>
                      <div className="text-base font-black font-serif text-[#2D1A10]">
                        ${(order.total || 0).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Action Button: View / Print Receipt */}
                  <button
                    id={`btn-view-receipt-${order.id}`}
                    onClick={() => setSelectedReceiptOrder(order)}
                    className="w-full bg-[#FAF5EA] hover:bg-[#382013] hover:text-[#FAF5EA] text-[#382013] font-bold py-2 px-3 rounded-xl border border-[#E8D9C5] text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <Receipt className="w-3.5 h-3.5 text-[#B88349]" />
                    <span>View Official Receipt (Resibo)</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Official Receipt Modal */}
      <ReceiptModal
        order={selectedReceiptOrder}
        isOpen={Boolean(selectedReceiptOrder)}
        onClose={() => setSelectedReceiptOrder(null)}
      />
    </div>
  );
};

export default DailyHistoryView;
