import React from 'react';
import { DollarSign, Receipt, PieChart, ShoppingBag, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';

export const AnalyticsKpiCards = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Average Order Value (AOV) / Average Check */}
      <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between relative overflow-hidden group hover:border-[#B88349] transition-all">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
              Average Order Value (AOV)
            </span>
            <h3 className="text-sm font-bold text-[#2D1A10] mt-0.5">Average Check</h3>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] flex items-center justify-center shrink-0">
            <Receipt className="w-4 h-4 text-[#B88349]" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#2D1A10] tracking-tight">
              ${summary.averageCheck.toFixed(2)}
            </span>
            <span className="text-xs font-bold text-[#7E6554]">/ guest order</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-[#E8D9C5]">
            <span className="text-[#7E6554] font-medium">Target: ${summary.targetBenchmarks.aov.toFixed(2)}</span>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" />
              <span>+12.9% Above Target</span>
            </span>
          </div>

          <p className="text-[11px] text-[#7E6554] mt-2 leading-tight">
            Shows the average amount of money spent per customer transaction.
          </p>
        </div>
      </div>

      {/* 2. Prime Cost (COGS + Labor) */}
      <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between relative overflow-hidden group hover:border-[#B88349] transition-all">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
              Core Profitability Metric
            </span>
            <h3 className="text-sm font-bold text-[#2D1A10] mt-0.5">Prime Cost</h3>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] flex items-center justify-center shrink-0">
            <PieChart className="w-4 h-4 text-[#B88349]" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#2D1A10] tracking-tight">
              {summary.primeCostPercentage.toFixed(1)}%
            </span>
            <span className="text-xs font-bold text-[#7E6554]">
              (${summary.primeCostAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-[#E8D9C5]">
            <span className="text-[#7E6554] font-medium">COGS (30%) + Labor (28%)</span>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Optimal &lt; 60%</span>
            </span>
          </div>

          <p className="text-[11px] text-[#7E6554] mt-2 leading-tight">
            Combines your total cost of goods sold and total labor costs into a single critical metric.
          </p>
        </div>
      </div>

      {/* 3. Gross Sales Revenue */}
      <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between relative overflow-hidden group hover:border-[#B88349] transition-all">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
              Top-Line Inflow
            </span>
            <h3 className="text-sm font-bold text-[#2D1A10] mt-0.5">Gross Sales</h3>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] flex items-center justify-center shrink-0">
            <DollarSign className="w-4 h-4 text-[#B88349]" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#2D1A10] tracking-tight">
              ${summary.grossSales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-[#E8D9C5]">
            <span className="text-[#7E6554] font-medium">Gross Profit Margin</span>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
              {summary.grossProfitPercentage.toFixed(1)}% (${summary.grossProfit.toLocaleString()})
            </span>
          </div>

          <p className="text-[11px] text-[#7E6554] mt-2 leading-tight">
            Total sales generated across dine-in and takeout orders before deductions.
          </p>
        </div>
      </div>

      {/* 4. Total Orders & Diners Served */}
      <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-col justify-between relative overflow-hidden group hover:border-[#B88349] transition-all">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
              Guest Footfall
            </span>
            <h3 className="text-sm font-bold text-[#2D1A10] mt-0.5">Orders & Covers</h3>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#FAF5EA] border border-[#E8D9C5] text-[#382013] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4 text-[#B88349]" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#2D1A10] tracking-tight">
              {summary.totalOrders.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-[#7E6554]">
              ({summary.guestsServed.toLocaleString()} guests)
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] pt-2 border-t border-[#E8D9C5]">
            <span className="text-[#7E6554] font-medium">Avg Guests / Check</span>
            <span className="text-[#382013] font-bold bg-[#FAF5EA] px-2 py-0.5 rounded-md border border-[#E8D9C5]">
              {(summary.guestsServed / summary.totalOrders).toFixed(1)} Diners
            </span>
          </div>

          <p className="text-[11px] text-[#7E6554] mt-2 leading-tight">
            Total verified tickets closed through the POS register and online kiosk.
          </p>
        </div>
      </div>
    </div>
  );
};
