import React, { useState, useEffect } from 'react';
import { useOrders } from './context/index.js';
import { useAuth } from '../Auth/index.js';
import {
  Sidebar,
  ReceivedQueueView,
  CookingQueueView,
  ServedView,
  PendingPaymentView,
  DailyHistoryView,
  MenuControlView,
  QRTableGeneratorView,
  AnalyticsView,
  NewOrderModal,
} from './components/index.js';
import { Clock, RefreshCw, Layers, Smartphone, Lock, User } from 'lucide-react';

const AdminLayout = ({ onSwitchToCustomer, onNavigateStation }) => {
  const { activeTab, resetToDefaultData } = useOrders();
  const { currentUser, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setCurrentTime(
        d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="admin-module" className="flex h-screen w-screen overflow-hidden bg-[#FAF5EA] font-sans text-[#2D1A10]">
      {/* Side Navigation Bar */}
      <Sidebar
        onOpenNewOrderModal={() => setIsModalOpen(true)}
        onNavigateStation={onNavigateStation}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Operational Header */}
        <header className="bg-[#FFFDF9] border-b border-[#E8D9C5] px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-[#2D1A10] uppercase tracking-wider font-serif">
                Central POS & Cashier Dispatch
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Switch Badges */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5] text-xs">
              <button
                onClick={() => onNavigateStation && onNavigateStation('customer', '3')}
                className="px-2.5 py-1 text-[#7A4E2D] hover:text-[#382013] hover:bg-[#FFFDF9] rounded-lg font-bold flex items-center gap-1 cursor-pointer transition-colors"
                title="Switch to Customer Kiosk (Table 3)"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#B88349]" />
                <span>Customer Kiosk (Table 3)</span>
              </button>
            </div>

            {/* Live Station Clock */}
            <div className="bg-[#382013] text-[#FAF5EA] font-mono font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-xs border border-[#7A4E2D]/40">
              <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>{currentTime}</span>
            </div>

            {/* Current Staff Badge & Lock Station Button */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-[#E8D9C5]">
              <div className="hidden sm:flex items-center gap-2 bg-[#FAF5EA] border border-[#E8D9C5] py-1 px-2.5 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-[#382013] text-[#FAF5EA] text-[11px] font-black flex items-center justify-center">
                  {currentUser?.avatarInitials || 'AV'}
                </div>
                <div className="text-left leading-none">
                  <div className="text-xs font-bold text-[#2D1A10]">{currentUser?.name || 'Staff User'}</div>
                  <div className="text-[10px] text-[#7A4E2D] font-medium">{currentUser?.title || 'Manager'}</div>
                </div>
              </div>

              <button
                id="btn-lock-admin-station"
                onClick={() => {
                  logout();
                  if (onNavigateStation) onNavigateStation('login');
                }}
                className="bg-[#FAF5EA] hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-[#7E6554] p-2 rounded-xl border border-[#E8D9C5] transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                title="Lock Station / Switch Staff"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden md:inline font-bold">Lock Station</span>
              </button>
            </div>

            {/* Reset Seed Data */}
            <button
              id="btn-reset-data"
              onClick={() => {
                if (window.confirm('Reset orders and menu back to initial demo data?')) {
                  resetToDefaultData();
                }
              }}
              title="Reset Sample Data"
              className="text-[#7E6554] hover:text-[#382013] p-2 rounded-xl hover:bg-[#FAF5EA] transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Dynamic View Scroll Container */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#FAF5EA]">
          <div className="max-w-[1700px] w-full mx-auto">
            {activeTab === 'received' && <ReceivedQueueView />}
            {activeTab === 'cooking' && <CookingQueueView />}
            {activeTab === 'served' && <ServedView />}
            {activeTab === 'pending_payment' && <PendingPaymentView />}
            {activeTab === 'daily_history' && <DailyHistoryView />}
            {activeTab === 'menu_control' && <MenuControlView />}
            {activeTab === 'qr_tables' && <QRTableGeneratorView />}
            {activeTab === 'analytics' && <AnalyticsView />}
          </div>
        </main>
      </div>

      {/* POS Entry Modal */}
      <NewOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export const AdminDashboard = ({ onSwitchToCustomer, onNavigateStation }) => {
  return <AdminLayout onSwitchToCustomer={onSwitchToCustomer} onNavigateStation={onNavigateStation} />;
};

export default AdminDashboard;
