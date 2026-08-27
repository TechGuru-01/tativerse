import React, { useState } from 'react';
import { TrendingUp, Layers, DollarSign, PieChart } from 'lucide-react';
import { REVENUE_COST_CHART_DATA } from '../../data/analyticsData.js';

export const RevenueBarChart = ({ timeframe }) => {
  const chartData = REVENUE_COST_CHART_DATA[timeframe] || REVENUE_COST_CHART_DATA.monthly;
  const maxRevenue = Math.max(...chartData.map((d) => d.revenue), 1);
  const [activeMetric, setActiveMetric] = useState('both'); // 'both', 'revenue', 'primeCost'

  return (
    <div className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#E8D9C5] shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8D9C5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B88349]" />
            <h3 className="font-bold text-base text-[#2D1A10] font-serif">
              {timeframe === 'monthly' ? 'August 2026 Sales & Prime Cost Trajectory' : '2026 YTD Revenue & Cost Trajectory'}
            </h3>
          </div>
          <p className="text-xs text-[#7E6554] mt-0.5">
            Gross sales revenue tracked against Prime Cost (COGS + Labor)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Chart view toggles */}
          <div className="flex items-center bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5] text-xs font-bold">
            <button
              onClick={() => setActiveMetric('both')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                activeMetric === 'both' ? 'bg-[#382013] text-[#FAF5EA]' : 'text-[#7A4E2D]'
              }`}
            >
              All Metrics
            </button>
            <button
              onClick={() => setActiveMetric('revenue')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                activeMetric === 'revenue' ? 'bg-[#382013] text-[#FAF5EA]' : 'text-[#7A4E2D]'
              }`}
            >
              Sales Only
            </button>
            <button
              onClick={() => setActiveMetric('primeCost')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                activeMetric === 'primeCost' ? 'bg-[#382013] text-[#FAF5EA]' : 'text-[#7A4E2D]'
              }`}
            >
              Prime Cost
            </button>
          </div>

          <div className="flex items-center gap-1 text-emerald-800 font-bold text-xs bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-200">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.9% Pace</span>
          </div>
        </div>
      </div>

      {/* Chart Legend */}
      <div className="flex items-center gap-4 text-xs font-bold text-[#4D2D1B]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-[#382013]" />
          <span>Gross Sales Revenue ($)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-[#B88349]" />
          <span>Prime Cost (COGS + Labor)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-emerald-600" />
          <span>Gross Operating Profit</span>
        </div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="pt-4">
        <div className="grid grid-cols-6 sm:grid-cols-8 gap-3 items-end h-64 border-b border-[#E8D9C5] pb-2">
          {chartData.map((item, idx) => {
            const revenueHeight = Math.round((item.revenue / maxRevenue) * 100);
            const primeCostHeight = Math.round((item.primeCost / maxRevenue) * 100);
            const profitHeight = Math.round((item.profit / maxRevenue) * 100);

            return (
              <div key={idx} className="flex flex-col items-center gap-2 group h-full justify-end">
                {/* Tooltip on hover */}
                <div className="text-[10px] font-mono font-bold text-[#382013] opacity-0 group-hover:opacity-100 transition-opacity bg-[#FAF5EA] px-1.5 py-0.5 rounded border border-[#E8D9C5]">
                  ${(item.revenue / 1000).toFixed(1)}k
                </div>

                {/* Bars */}
                <div className="w-full flex items-end justify-center gap-1 h-full max-h-48">
                  {(activeMetric === 'both' || activeMetric === 'revenue') && (
                    <div
                      style={{ height: `${revenueHeight}%` }}
                      className="w-full bg-[#382013] rounded-t-md hover:brightness-110 transition-all duration-300 relative group/bar"
                      title={`Gross Revenue: $${item.revenue.toLocaleString()}`}
                    />
                  )}
                  {(activeMetric === 'both' || activeMetric === 'primeCost') && (
                    <div
                      style={{ height: `${primeCostHeight}%` }}
                      className="w-full bg-[#B88349] rounded-t-md hover:brightness-110 transition-all duration-300 relative group/bar"
                      title={`Prime Cost: $${item.primeCost.toLocaleString()}`}
                    />
                  )}
                  {activeMetric === 'both' && (
                    <div
                      style={{ height: `${profitHeight}%` }}
                      className="w-full bg-emerald-600 rounded-t-md hover:brightness-110 transition-all duration-300 relative group/bar"
                      title={`Gross Profit: $${item.profit.toLocaleString()}`}
                    />
                  )}
                </div>

                <span className="text-[11px] font-bold text-[#7E6554] truncate w-full text-center group-hover:text-[#2D1A10]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
