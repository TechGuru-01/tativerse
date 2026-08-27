import React, { useState, useEffect, useCallback } from 'react';
import { OrderProvider } from './Admin/context/index.js';
import { AuthProvider, useAuth } from './Auth/index.js';
import LoginPage from './Auth/LoginPage.jsx';
import AdminDashboard from './Admin/index.js';
import CustomerKiosk from './Customer/index.js';
import {
  Store,
  Smartphone,
  ExternalLink,
  Layers,
  ChevronDown,
  Check,
  Lock,
  LogOut,
  UserCheck,
} from 'lucide-react';

function AppContent() {
  const { currentUser, logout } = useAuth();

  // Parse state from URL search params
  const parseCurrentRoute = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table');
    const viewParam = params.get('view')?.toLowerCase();

    if (tableParam) {
      return { view: 'customer', table: tableParam };
    }
    if (viewParam === 'login') {
      return { view: 'login', table: null };
    }
    if (viewParam === 'customer') {
      return { view: 'customer', table: null };
    }
    // Default: 'cashier' (Cashier / Admin Dashboard)
    return { view: 'cashier', table: null };
  }, []);

  const [currentRoute, setCurrentRoute] = useState(parseCurrentRoute);
  const [isStationMenuOpen, setIsStationMenuOpen] = useState(false);

  // Sync state with browser location changes (back/forward & popstate)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentRoute(parseCurrentRoute());
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [parseCurrentRoute]);

  // Navigate station and update browser URL without page reload
  const navigateToStation = (viewName, tableNumber = null) => {
    let search = '';
    if (viewName === 'customer') {
      search = tableNumber ? `?table=${tableNumber}` : `?view=customer`;
    } else if (viewName === 'login') {
      search = `?view=login`;
    } else {
      search = `?view=cashier`;
    }

    const newUrl = window.location.pathname + search;
    window.history.pushState({}, '', newUrl);
    setCurrentRoute({ view: viewName, table: tableNumber });
    setIsStationMenuOpen(false);
  };

  // Open station in a new browser tab for multi-screen testing
  const openStationInNewTab = (viewName, tableNumber = null) => {
    let search = '';
    if (viewName === 'customer') {
      search = tableNumber ? `?table=${tableNumber}` : `?view=customer`;
    } else if (viewName === 'login') {
      search = `?view=login`;
    } else {
      search = `?view=cashier`;
    }
    const targetUrl = window.location.origin + window.location.pathname + search;
    window.open(targetUrl, '_blank');
  };

  // Determine if login screen should be displayed
  const isCustomerView = currentRoute.view === 'customer';
  const isExplicitLoginView = currentRoute.view === 'login';
  const shouldShowLogin = (!currentUser && !isCustomerView) || isExplicitLoginView;

  return (
    <div className="relative min-h-screen w-screen overflow-hidden flex flex-col font-sans bg-[#FAF5EA] text-[#2D1A10]">
      {/* Persistent Floating Multi-Station Switcher Bar */}
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
        {/* Collapsible Station Switcher Pill */}
        <div className="relative">
          {isStationMenuOpen && (
            <div
              className="fixed inset-0 z-40 bg-[#382013]/30 backdrop-blur-2xs"
              onClick={() => setIsStationMenuOpen(false)}
            />
          )}

          {isStationMenuOpen && (
            <div className="absolute bottom-12 right-0 z-50 w-80 bg-[#FFFDF9] text-[#2D1A10] rounded-2xl shadow-2xl border border-[#E8D9C5] p-3 space-y-1.5 animate-in fade-in slide-in-from-bottom-2">
              <div className="px-2.5 py-1.5 border-b border-[#E8D9C5] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7A4E2D]">
                  <Layers className="w-3.5 h-3.5 text-[#B88349]" />
                  <span>Station Switcher</span>
                </div>
                <span className="text-[10px] text-[#7E6554] font-medium">Tati Anne&apos;s Cafe</span>
              </div>

              {/* Logged in Staff Badge */}
              {currentUser ? (
                <div className="p-2.5 bg-[#FAF5EA] rounded-xl border border-[#E8D9C5] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#382013] text-[#FAF5EA] text-xs font-black flex items-center justify-center">
                      {currentUser.avatarInitials}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#2D1A10] leading-tight">{currentUser.name}</div>
                      <div className="text-[10px] text-[#7A4E2D] font-medium">{currentUser.title}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      navigateToStation('login');
                    }}
                    className="p-1.5 rounded-lg bg-[#FFFDF9] hover:bg-red-50 hover:text-red-700 hover:border-red-200 border border-[#E8D9C5] text-[#7E6554] text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Lock Station & Return to Login"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Lock</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigateToStation('login')}
                  className="w-full p-2 bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-2xs"
                >
                  <Lock className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>Open Staff Login Portal</span>
                </button>
              )}

              <div className="pt-1 text-[10px] uppercase tracking-wider font-bold text-[#7E6554] px-1">
                Available Screens
              </div>

              {/* 1. Staff Login Portal Button */}
              <button
                id="switch-to-login"
                onClick={() => navigateToStation('login')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  currentRoute.view === 'login'
                    ? 'bg-[#382013] text-[#FAF5EA]'
                    : 'text-[#4D2D1B] hover:bg-[#FAF5EA] hover:text-[#2D1A10]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <UserCheck className={`w-4 h-4 ${currentRoute.view === 'login' ? 'text-[#D4A373]' : 'text-[#7A4E2D]'}`} />
                  <div className="text-left">
                    <div className="leading-tight font-bold">Staff Login Portal</div>
                    <div className={`text-[10px] font-normal ${currentRoute.view === 'login' ? 'text-[#E8D9C5]' : 'text-[#7E6554]'} font-medium`}>Admin • Cashier</div>
                  </div>
                </div>
                {currentRoute.view === 'login' && <Check className="w-3.5 h-3.5 text-[#D4A373]" />}
              </button>

              {/* 2. Cashier POS */}
              <button
                id="switch-to-cashier"
                onClick={() => navigateToStation('cashier')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  currentRoute.view === 'cashier'
                    ? 'bg-[#382013] text-[#FAF5EA]'
                    : 'text-[#4D2D1B] hover:bg-[#FAF5EA] hover:text-[#2D1A10]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Store className={`w-4 h-4 ${currentRoute.view === 'cashier' ? 'text-[#D4A373]' : 'text-[#7A4E2D]'}`} />
                  <div className="text-left">
                    <div className="leading-tight font-bold">Cashier POS & Central Admin</div>
                    <div className={`text-[10px] font-normal ${currentRoute.view === 'cashier' ? 'text-[#E8D9C5]' : 'text-[#7E6554]'}`}>/?view=cashier</div>
                  </div>
                </div>
                {currentRoute.view === 'cashier' && <Check className="w-3.5 h-3.5 text-[#D4A373]" />}
              </button>

              {/* 3. Customer View: Table 3 */}
              <button
                id="switch-to-customer-t3"
                onClick={() => navigateToStation('customer', '3')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  currentRoute.view === 'customer' && currentRoute.table === '3'
                    ? 'bg-[#382013] text-[#FAF5EA]'
                    : 'text-[#4D2D1B] hover:bg-[#FAF5EA] hover:text-[#2D1A10]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Smartphone className={`w-4 h-4 ${currentRoute.view === 'customer' && currentRoute.table === '3' ? 'text-[#D4A373]' : 'text-[#7A4E2D]'}`} />
                  <div className="text-left">
                    <div className="leading-tight font-bold">Customer Kiosk (Table 3)</div>
                    <div className={`text-[10px] font-normal ${currentRoute.view === 'customer' && currentRoute.table === '3' ? 'text-[#E8D9C5]' : 'text-[#7E6554]'}`}>/?table=3</div>
                  </div>
                </div>
                {currentRoute.view === 'customer' && currentRoute.table === '3' && (
                  <Check className="w-3.5 h-3.5 text-[#D4A373]" />
                )}
              </button>

              {/* Open In New Tab helper */}
              <div className="pt-2 border-t border-[#E8D9C5] flex items-center justify-between px-1">
                <span className="text-[10px] text-[#7E6554]">Multi-screen test:</span>
                <button
                  onClick={() =>
                    openStationInNewTab(
                      currentRoute.view === 'customer' ? 'cashier' : 'customer',
                      '3'
                    )
                  }
                  className="text-[11px] text-[#382013] hover:text-[#B88349] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Open Customer in 2nd Tab</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Quick Switch Button Trigger */}
          <button
            id="btn-station-switcher-trigger"
            onClick={() => setIsStationMenuOpen(!isStationMenuOpen)}
            className="bg-[#FFFDF9] hover:bg-[#FAF5EA] text-[#382013] px-3.5 py-2 rounded-xl shadow-lg border border-[#E8D9C5] flex items-center gap-2 text-xs font-bold cursor-pointer transition-all active:scale-95 group"
          >
            <div className="w-2 h-2 rounded-full bg-[#B88349] animate-pulse" />
            <span>
              {shouldShowLogin
                ? '🔐 Staff Login'
                : currentRoute.view === 'customer'
                ? currentRoute.table
                  ? `📱 Table ${currentRoute.table}`
                  : '📱 Customer'
                : '🖥️ Cashier POS'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#7E6554] transition-transform ${
                isStationMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Station Screen Router */}
      <div className="flex-1 flex flex-col h-screen w-screen overflow-hidden">
        {shouldShowLogin ? (
          <LoginPage
            onNavigateStation={navigateToStation}
            targetStation={currentRoute.view === 'login' ? null : currentRoute.view}
          />
        ) : currentRoute.view === 'customer' ? (
          <CustomerKiosk
            onSwitchToAdmin={() => navigateToStation('cashier')}
            initialTable={currentRoute.table}
          />
        ) : (
          <AdminDashboard
            onSwitchToCustomer={() => navigateToStation('customer', '3')}
            onNavigateStation={navigateToStation}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <AppContent />
      </OrderProvider>
    </AuthProvider>
  );
}
