import React, { useState, useMemo } from 'react';
import { 
  Utensils, 
  Search, 
  ArrowUpDown, 
  Sparkles, 
  HelpCircle, 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  Filter,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { MENU_ITEM_SALES_REPORT } from '../../data/analyticsData.js';

export const MenuItemSalesReport = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedClassification, setSelectedClassification] = useState('ALL');
  const [sortBy, setSortBy] = useState('totalProfit'); // 'unitsSold', 'totalRevenue', 'totalProfit', 'grossMarginPercent', 'sellingPrice'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  const categories = ['ALL', 'Mains', 'Coffee & Drinks', 'Sides', 'Pastries & Desserts'];
  const classifications = ['ALL', 'Star', 'Plowhorse', 'Puzzle', 'Dog'];

  const filteredAndSortedItems = useMemo(() => {
    return MENU_ITEM_SALES_REPORT.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesClass = selectedClassification === 'ALL' || item.classification === selectedClassification;
      return matchesSearch && matchesCategory && matchesClass;
    }).sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (sortOrder === 'asc') {
        return valA > valB ? 1 : -1;
      }
      return valA < valB ? 1 : -1;
    });
  }, [searchQuery, selectedCategory, selectedClassification, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Aggregated totals
  const totalVolume = filteredAndSortedItems.reduce((acc, i) => acc + i.unitsSold, 0);
  const totalRev = filteredAndSortedItems.reduce((acc, i) => acc + i.totalRevenue, 0);
  const totalProf = filteredAndSortedItems.reduce((acc, i) => acc + i.totalProfit, 0);
  const totalCost = filteredAndSortedItems.reduce((acc, i) => acc + i.totalCost, 0);
  const avgMargin = totalRev > 0 ? ((totalProf / totalRev) * 100).toFixed(1) : '0.0';

  return (
    <div className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#E8D9C5] shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#E8D9C5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#382013]" />
            <h3 className="font-bold text-base text-[#2D1A10] font-serif">
              Menu Item Sales Report & Profitability Matrix
            </h3>
          </div>
          <p className="text-xs text-[#7E6554] mt-0.5">
            Breaks down sales volume and profitability for each individual dish so you can optimize your menu.
          </p>
        </div>

        {/* Matrix Legend Badges */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
            <span>⭐ Star</span>
            <span className="text-[10px] font-normal text-emerald-700">(High Vol / High Margin)</span>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 flex items-center gap-1">
            <span>🐎 Plowhorse</span>
            <span className="text-[10px] font-normal text-blue-700">(High Vol / Mod Margin)</span>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
            <span>🧩 Puzzle</span>
            <span className="text-[10px] font-normal text-amber-700">(Mod Vol / High Margin)</span>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200 flex items-center gap-1">
            <span>🐕 Dog</span>
            <span className="text-[10px] font-normal text-rose-700">(Low Vol / Low Margin)</span>
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-[#FAF5EA] p-3 rounded-2xl border border-[#E8D9C5]">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7E6554]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dish or beverage..."
            className="w-full pl-9 pr-3 py-1.5 bg-[#FFFDF9] rounded-xl text-xs text-[#2D1A10] border border-[#E8D9C5] focus:outline-none focus:border-[#382013] font-medium"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                  : 'bg-[#FFFDF9] text-[#7A4E2D] hover:bg-[#F3E9D7] border border-[#E8D9C5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E8D9C5]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#FAF5EA] text-[#4D2D1B] font-bold border-b border-[#E8D9C5] select-none">
              <th className="py-3 px-4">Menu Item & Category</th>
              <th 
                onClick={() => handleSort('unitsSold')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Sales Volume</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('sellingPrice')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Price</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('unitCost')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Food Cost (COGS)</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('unitProfit')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Unit Profit</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('grossMarginPercent')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Margin %</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('totalRevenue')}
                className="py-3 px-3 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Total Revenue</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('totalProfit')}
                className="py-3 px-4 cursor-pointer hover:bg-[#E8D9C5]/50 transition-colors text-right"
              >
                <div className="inline-flex items-center gap-1">
                  <span>Total Net Profit</span>
                  <ArrowUpDown className="w-3 h-3 text-[#7E6554]" />
                </div>
              </th>
              <th className="py-3 px-4 text-center">Matrix & Optimization Strategy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8D9C5]">
            {filteredAndSortedItems.map((item) => {
              const isStar = item.classification === 'Star';
              const isPlowhorse = item.classification === 'Plowhorse';
              const isPuzzle = item.classification === 'Puzzle';
              const isDog = item.classification === 'Dog';

              return (
                <tr key={item.id} className="hover:bg-[#FAF5EA]/60 transition-colors">
                  {/* Name & Category */}
                  <td className="py-3 px-4">
                    <div className="font-bold text-[#2D1A10]">{item.name}</div>
                    <span className="text-[10px] text-[#7A4E2D] font-medium bg-[#FAF5EA] px-2 py-0.5 rounded border border-[#E8D9C5]">
                      {item.category}
                    </span>
                  </td>

                  {/* Units Sold */}
                  <td className="py-3 px-3 text-right font-mono font-bold text-[#382013]">
                    {item.unitsSold.toLocaleString()} <span className="text-[10px] text-[#7E6554] font-normal">units</span>
                  </td>

                  {/* Price */}
                  <td className="py-3 px-3 text-right font-mono font-semibold text-[#2D1A10]">
                    ${item.sellingPrice.toFixed(2)}
                  </td>

                  {/* Food Cost */}
                  <td className="py-3 px-3 text-right font-mono text-[#7E6554]">
                    ${item.unitCost.toFixed(2)}
                    <span className="block text-[10px] text-[#7A4E2D]">
                      ({((item.unitCost / item.sellingPrice) * 100).toFixed(0)}% cost)
                    </span>
                  </td>

                  {/* Unit Profit */}
                  <td className="py-3 px-3 text-right font-mono font-bold text-emerald-800">
                    +${item.unitProfit.toFixed(2)}
                  </td>

                  {/* Margin % */}
                  <td className="py-3 px-3 text-right">
                    <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-xs bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {item.grossMarginPercent.toFixed(1)}%
                    </span>
                  </td>

                  {/* Total Revenue */}
                  <td className="py-3 px-3 text-right font-mono font-bold text-[#2D1A10]">
                    ${item.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>

                  {/* Total Profit */}
                  <td className="py-3 px-4 text-right font-mono font-black text-emerald-900">
                    ${item.totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>

                  {/* Matrix & Recommendation */}
                  <td className="py-3 px-4">
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          isStar
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : isPlowhorse
                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                            : isPuzzle
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : 'bg-rose-50 text-rose-800 border-rose-300'
                        }`}
                      >
                        {isStar && '⭐ Star'}
                        {isPlowhorse && '🐎 Plowhorse'}
                        {isPuzzle && '🧩 Puzzle'}
                        {isDog && '🐕 Dog'}
                      </span>
                      <p className="text-[10px] text-[#7E6554] text-center max-w-xs leading-tight">
                        {item.recommendation}
                      </p>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          {/* Table Summary Footer */}
          <tfoot>
            <tr className="bg-[#FAF5EA] font-bold text-[#2D1A10] border-t-2 border-[#E8D9C5]">
              <td className="py-3 px-4">
                Total for {filteredAndSortedItems.length} Filtered Dishes
              </td>
              <td className="py-3 px-3 text-right font-mono text-[#382013]">
                {totalVolume.toLocaleString()} units
              </td>
              <td className="py-3 px-3 text-right text-[#7E6554]">-</td>
              <td className="py-3 px-3 text-right font-mono text-[#7E6554]">
                ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="py-3 px-3 text-right text-[#7E6554]">-</td>
              <td className="py-3 px-3 text-right font-mono text-emerald-800">
                Avg {avgMargin}%
              </td>
              <td className="py-3 px-3 text-right font-mono text-[#382013]">
                ${totalRev.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="py-3 px-4 text-right font-mono text-emerald-900 text-sm">
                ${totalProf.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="py-3 px-4 text-center text-[11px] text-[#7A4E2D]">
                Data refreshed live from POS logs
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
