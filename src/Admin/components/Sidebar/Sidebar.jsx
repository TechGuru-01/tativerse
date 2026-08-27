import React from 'react';
import { 
  Inbox, 
  Flame, 
  CheckCircle2, 
  CreditCard, 
  UtensilsCrossed, 
  BarChart3, 
  PlusCircle,
  QrCode,
  Smartphone,
  Receipt,
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext.jsx';
import { CafeLogo } from '../../../components/CafeLogo.jsx';

export const Sidebar = ({ onOpenNewOrderModal, onNavigateStation }) => {
  const { activeTab, setActiveTab, orders, createRandomTestOrder } = useOrders();

  const receivedCount = orders.filter((o) => o.status === 'received').length;
  const cookingCount = orders.filter((o) => o.status === 'cooking').length;
  const servedCount = orders.filter((o) => o.status === 'served').length;
  const pendingPaymentCount = orders.filter((o) => o.status === 'pending_payment').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayCompletedCount = orders.filter((o) => {
    if (o.status !== 'completed') return false;
    const dt = o.paidAt || o.completedAt || o.createdAt;
    return dt && dt.startsWith(todayStr);
  }).length;

  const navItems = [
    {
      id: 'received',
      label: 'Cashier / Active Queue',
      icon: <Inbox className="w-5 h-5" />,
      badge: receivedCount,
    },
    {
      id: 'cooking',
      label: 'Preparing',
      icon: <Flame className="w-5 h-5" />,
      badge: cookingCount,
    },
    {
      id: 'served',
      label: 'Served Orders',
      icon: <CheckCircle2 className="w-5 h-5" />,
      badge: servedCount,
    },
    {
      id: 'pending_payment',
      label: 'Bill & Cashier Payments',
      icon: <CreditCard className="w-5 h-5" />,
      badge: pendingPaymentCount,
    },
    {
      id: 'daily_history',
      label: 'Daily Transaction History',
      icon: <Receipt className="w-5 h-5" />,
      badge: todayCompletedCount > 0 ? todayCompletedCount : undefined,
      badgeColor: 'bg-emerald-600',
    },
    {
      id: 'menu_control',
      label: 'Menu Control',
      icon: <UtensilsCrossed className="w-5 h-5" />,
    },
    {
      id: 'qr_tables',
      label: 'QR Table Generator',
      icon: <QrCode className="w-5 h-5" />,
    },
    {
      id: 'analytics',
      label: 'Analytics & Reports',
      icon: <BarChart3 className="w-5 h-5" />,
    },
  ];

  return (
    <aside 
      id="main-sidebar" 
      className="w-64 bg-[#FFFDF9] text-[#2D1A10] flex flex-col justify-between border-r border-[#E8D9C5] flex-shrink-0 select-none overflow-y-auto"
    >
      <div>
        {/* Brand Header */}
        <div className="p-4 border-b border-[#E8D9C5] flex items-center justify-between">
          <CafeLogo variant="compact" />
        </div>

        {/* Action Button: Quick POS Order */}
        <div className="p-3">
          <button
            id="btn-create-new-order"
            onClick={onOpenNewOrderModal}
            className="w-full bg-[#382013] hover:bg-[#25140A] active:bg-[#1A0D07] text-[#FAF5EA] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-4 h-4 text-[#D4A373]" />
            <span>+ New Cashier Ticket</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="px-3 py-1 space-y-0.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#382013] text-[#FAF5EA] shadow-xs'
                    : 'text-[#4D2D1B] hover:bg-[#FAF5EA] hover:text-[#2D1A10]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={isActive ? 'text-[#D4A373]' : 'text-[#7A4E2D]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold flex items-center justify-center text-white shadow-xs ${
                      item.badgeColor || 'bg-red-500'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Station Navigation Links */}
        <div className="px-3 pt-3 mt-3 border-t border-[#E8D9C5]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#7E6554] px-3 pb-1">
            Customer Self-Ordering
          </div>
          <div className="space-y-1">
            <button
              onClick={() => onNavigateStation && onNavigateStation('customer', '3')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-[#7A4E2D] bg-[#FAF5EA] hover:bg-[#F3E9D7] border border-[#E8D9C5] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#B88349]" />
                <span>Customer Kiosk (Table 3)</span>
              </div>
              <span className="text-[10px] font-medium bg-[#E8D9C5] text-[#382013] px-1.5 py-0.5 rounded">
                QR Order
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer / Quick Simulation Tools */}
      <div className="p-3 border-t border-[#E8D9C5] bg-[#FFFDF9] space-y-2">
        <button
          id="btn-simulate-order"
          onClick={createRandomTestOrder}
          className="w-full bg-[#FAF5EA] hover:bg-[#F3E9D7] active:bg-[#E8D9C5] text-[#382013] text-xs font-bold py-2 px-3 rounded-xl border border-[#E8D9C5] transition-colors cursor-pointer text-center"
        >
          + Simulate Incoming Order
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
