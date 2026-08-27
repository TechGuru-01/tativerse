import React from 'react';
import { Users, RotateCcw, Armchair, TrendingUp, Clock, AlertCircle, CheckCircle2, DollarSign } from 'lucide-react';

export const OperationalMetricsSection = ({ summary }) => {
  return (
    <div className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#E8D9C5] shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8D9C5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B88349]" />
            <h3 className="font-bold text-base text-[#2D1A10] font-serif">
              Operational Metrics
            </h3>
          </div>
          <p className="text-xs text-[#7E6554] mt-0.5">
            Key operational efficiency and capacity utilization benchmarks for cafe management
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF5EA] border border-[#E8D9C5] rounded-xl text-xs font-bold text-[#7A4E2D]">
          <Armchair className="w-3.5 h-3.5 text-[#B88349]" />
          <span>Capacity: {summary.availableSeats} Seats • {summary.dailyOperatingHours}h Shift/Day</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Labor Cost Percentage */}
        <div className="bg-[#FAF5EA] p-5 rounded-2xl border border-[#E8D9C5] flex flex-col justify-between hover:border-[#B88349] transition-all">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#FFFDF9] border border-[#E8D9C5] text-[#382013] flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#B88349]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
                    Staff Efficiency
                  </span>
                  <h4 className="text-xs font-bold text-[#2D1A10]">Labor Cost Percentage</h4>
                </div>
              </div>
              <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Healthy</span>
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-[#382013]">
                {summary.laborCostPercentage.toFixed(1)}%
              </span>
              <span className="text-xs font-bold text-[#7E6554]">of gross sales</span>
            </div>

            <div className="mt-2 space-y-1.5 text-xs text-[#4D2D1B]">
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Total Labor Spending:</span>
                <span className="font-mono font-bold text-[#2D1A10]">
                  ${summary.laborCostAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Industry Target:</span>
                <span className="font-mono font-bold text-[#2D1A10]">
                  25% - 30% (Standard)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8D9C5] text-[11px] text-[#7E6554] leading-relaxed">
            <span className="font-bold text-[#382013]">Metric Definition:</span> Compares your total labor spending against your gross sales to keep staffing efficient.
          </div>
        </div>

        {/* Metric 2: Table Turnover Rate */}
        <div className="bg-[#FAF5EA] p-5 rounded-2xl border border-[#E8D9C5] flex flex-col justify-between hover:border-[#B88349] transition-all">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#FFFDF9] border border-[#E8D9C5] text-[#382013] flex items-center justify-center">
                  <RotateCcw className="w-4 h-4 text-[#B88349]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
                    Speed of Service
                  </span>
                  <h4 className="text-xs font-bold text-[#2D1A10]">Table Turnover Rate</h4>
                </div>
              </div>
              <span className="text-xs font-bold bg-[#FFFDF9] text-[#7A4E2D] border border-[#E8D9C5] px-2 py-0.5 rounded-md">
                Active Shift
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-[#382013]">
                {summary.tableTurnoverRate.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-[#7E6554]">turns / table / day</span>
            </div>

            <div className="mt-2 space-y-1.5 text-xs text-[#4D2D1B]">
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Avg Dining Duration:</span>
                <span className="font-mono font-bold text-[#2D1A10]">
                  {summary.avgDiningDurationMin} minutes / party
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Turn Target Pace:</span>
                <span className="font-mono font-bold text-[#2D1A10]">
                  {summary.targetBenchmarks.tableTurns} turns / shift
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8D9C5] text-[11px] text-[#7E6554] leading-relaxed">
            <span className="font-bold text-[#382013]">Metric Definition:</span> Measures how quickly tables are cleared, reset, and filled by new diners during a shift.
          </div>
        </div>

        {/* Metric 3: Revenue Per Available Seat Hour (RevPASH) */}
        <div className="bg-[#FAF5EA] p-5 rounded-2xl border border-[#E8D9C5] flex flex-col justify-between hover:border-[#B88349] transition-all">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#FFFDF9] border border-[#E8D9C5] text-[#382013] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-[#B88349]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A4E2D] block">
                    Seat Monetization
                  </span>
                  <h4 className="text-xs font-bold text-[#2D1A10]">RevPASH</h4>
                </div>
              </div>
              <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                <span>+20.1% vs Baseline</span>
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-[#382013]">
                ${summary.revPASH.toFixed(2)}
              </span>
              <span className="text-xs font-bold text-[#7E6554]">/ available seat-hour</span>
            </div>

            <div className="mt-2 space-y-1.5 text-xs text-[#4D2D1B]">
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Peak Lunch/Dinner:</span>
                <span className="font-mono font-bold text-emerald-700">
                  ${summary.peakRevPASH.toFixed(2)} / seat-hr
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E8D9C5]/60">
                <span className="text-[#7E6554]">Off-Peak Midday:</span>
                <span className="font-mono font-bold text-[#7A4E2D]">
                  ${summary.offPeakRevPASH.toFixed(2)} / seat-hr
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8D9C5] text-[11px] text-[#7E6554] leading-relaxed">
            <span className="font-bold text-[#382013]">Metric Definition:</span> Evaluates how much money your restaurant makes for every seat available during each hour of operation.
          </div>
        </div>
      </div>
    </div>
  );
};
