import React, { useState } from 'react';
import { BarChart3, Receipt, Calendar, TrendingUp, Sparkles } from 'lucide-react';
import { useOrders } from '../../context/OrderContext.jsx';
import { ANALYTICS_SUMMARY } from '../../data/analyticsData.js';
import { AnalyticsKpiCards } from './AnalyticsKpiCards.jsx';
import { OperationalMetricsSection } from './OperationalMetricsSection.jsx';
import { RevenueBarChart } from './RevenueBarChart.jsx';
import { MenuItemSalesReport } from './MenuItemSalesReport.jsx';

export const AnalyticsView = () => {
  const { setActiveTab } = useOrders();
  const [timeframe, setTimeframe] = useState('monthly'); // 'monthly' or 'yearly'

  const currentSummary = ANALYTICS_SUMMARY[timeframe] || ANALYTICS_SUMMARY.monthly;

  return (
    <div id="analytics-view" className="space-y-6 pb-12">
      {/* Top Banner / Header */}
      <div className="bg-[#FFFDF9] p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center text-[#382013]">
            <BarChart3 className="w-5 h-5 text-[#B88349]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2D1A10] font-serif">
              Cafe Business Analytics & Performance
            </h2>
            <p className="text-xs text-[#7E6554]">
              Executive financial KPIs, operational metrics, and dish-by-dish menu profitability reports
            </p>
          </div>
        </div>

        {/* Action Controls & Timeframe Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-switch-to-daily-history"
            onClick={() => setActiveTab('daily_history')}
            className="bg-[#FAF5EA] hover:bg-[#382013] hover:text-[#FAF5EA] text-[#382013] px-3.5 py-2 rounded-xl border border-[#E8D9C5] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs group"
          >
            <Receipt className="w-3.5 h-3.5 text-[#B88349] group-hover:text-[#FAF5EA]" />
            <span>Open Daily Transaction Log</span>
          </button>

          {/* Timeframe toggle */}
          <div className="flex items-center bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5]">
            <button
              id="toggle-monthly-view"
              onClick={() => setTimeframe('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                timeframe === 'monthly'
                  ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                  : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
              }`}
            >
              Monthly (Aug 2026)
            </button>
            <button
              id="toggle-yearly-view"
              onClick={() => setTimeframe('yearly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                timeframe === 'yearly'
                  ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                  : 'text-[#7A4E2D] hover:bg-[#FFFDF9]'
              }`}
            >
              Yearly (2026 YTD)
            </button>
          </div>
        </div>
      </div>

      {/* 1. Core Financial KPI Cards (AOV / Average Check & Prime Cost) */}
      <AnalyticsKpiCards summary={currentSummary} />

      {/* 2. Operational Metrics Section (Labor Cost %, Table Turnover Rate, RevPASH) */}
      <OperationalMetricsSection summary={currentSummary} />

      {/* 3. Sales & Cost Trajectory Chart */}
      <RevenueBarChart timeframe={timeframe} />

      {/* 4. Menu Item Sales Report & Profitability Matrix */}
      <MenuItemSalesReport />
    </div>
  );
};
