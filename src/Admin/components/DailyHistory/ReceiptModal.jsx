import React, { useRef } from 'react';
import { X, Printer, CheckCircle2, Coffee, Receipt, Sparkles } from 'lucide-react';
import { CafeLogo } from '../../../components/CafeLogo.jsx';

export const ReceiptModal = ({ order, isOpen, onClose }) => {
  const receiptRef = useRef(null);

  if (!isOpen || !order) return null;

  const orderDate = order.paidAt || order.completedAt || order.createdAt;
  const formattedDate = new Date(orderDate).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = new Date(orderDate).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const handlePrint = () => {
    window.print();
  };

  const getPaymentLabel = (method) => {
    switch (method) {
      case 'cash':
        return 'CASH (PHP/USD)';
      case 'card':
        return 'CREDIT / DEBIT CARD';
      case 'gcash':
        return 'GCASH / E-WALLET';
      case 'qr_code':
        return 'QR PH DIGITAL';
      default:
        return 'ELECTRONIC PAYMENT';
    }
  };

  return (
    <div
      id="receipt-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="receipt-modal-content"
        className="bg-white text-[#2D1A10] w-full max-w-md rounded-2xl shadow-2xl border border-[#E8D9C5] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#382013] text-[#FAF5EA] px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-[#D4A373]" />
            <span className="font-bold text-sm uppercase tracking-wider font-serif">Official POS Receipt</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#D4A373] hover:text-[#FAF5EA] hover:bg-[#FAF5EA]/10 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Thermal Receipt Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto font-mono text-xs bg-[#FFFDF9]" ref={receiptRef}>
          {/* Cafe Header */}
          <div className="text-center pb-4 border-b border-dashed border-stone-300">
            <h3 className="font-extrabold text-base tracking-wider font-serif text-[#2D1A10]">ARTISAN CAFE & RESTAURANT</h3>
            <p className="text-[11px] text-stone-500">124 Gourmet Boulevard, Metro District</p>
            <p className="text-[11px] text-stone-500">Tel: (02) 8888-2233 | VAT Reg: 009-881-220</p>
            <p className="text-[11px] font-bold text-stone-700 mt-1">FINAL SALES RECEIPT / RESIBO</p>
          </div>

          {/* Transaction Metadata */}
          <div className="py-3 border-b border-dashed border-stone-300 space-y-1 text-stone-600">
            <div className="flex justify-between">
              <span>Order No:</span>
              <span className="font-bold text-[#2D1A10]">#{order.orderNumber || order.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Date & Time:</span>
              <span>{formattedDate} {formattedTime}</span>
            </div>
            <div className="flex justify-between">
              <span>Station / Table:</span>
              <span className="font-bold text-[#2D1A10]">{order.tableNumber || 'Takeout'}</span>
            </div>
            <div className="flex justify-between">
              <span>Type / Guests:</span>
              <span className="capitalize">{order.orderType === 'dine_in' ? 'Dine-In' : 'Takeout'} ({order.guestCount || 1} Guests)</span>
            </div>
            <div className="flex justify-between">
              <span>Cashier / Server:</span>
              <span>{order.serverName || 'Staff Counter'}</span>
            </div>
          </div>

          {/* Itemized Breakdown */}
          <div className="py-3 border-b border-dashed border-stone-300">
            <div className="flex justify-between font-bold text-stone-700 pb-1.5 border-b border-stone-200">
              <span className="w-1/2">Item Description</span>
              <span className="w-1/6 text-center">Qty</span>
              <span className="w-1/3 text-right">Amount</span>
            </div>
            <div className="divide-y divide-stone-100 py-1 space-y-1">
              {(order.items || []).map((item, idx) => (
                <div key={item.id || idx} className="pt-1.5 pb-0.5">
                  <div className="flex justify-between">
                    <span className="w-1/2 font-semibold text-[#2D1A10] truncate">{item.name}</span>
                    <span className="w-1/6 text-center text-stone-600">x{item.quantity || 1}</span>
                    <span className="w-1/3 text-right font-semibold">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</span>
                  </div>
                  {item.specialNotes && (
                    <p className="text-[10px] text-stone-500 italic pl-1">
                      - {item.specialNotes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Totals & Taxes */}
          <div className="py-3 border-b border-dashed border-stone-300 space-y-1.5">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal:</span>
              <span>${(order.subtotal || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Tax (VAT 8%):</span>
              <span>${(order.tax || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-[#2D1A10] pt-1 border-t border-stone-200">
              <span>TOTAL AMOUNT PAID:</span>
              <span>${(order.total || 0).toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Details */}
          <div className="py-3 border-b border-dashed border-stone-300 space-y-1 text-stone-600">
            <div className="flex justify-between">
              <span>Payment Mode:</span>
              <span className="font-bold text-[#2D1A10]">{getPaymentLabel(order.paymentMethod)}</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                PAID & CLEARED
              </span>
            </div>
            <div className="flex justify-between text-[11px] text-stone-400">
              <span>Transaction Ref:</span>
              <span>TRX-{(order.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase()}</span>
            </div>
          </div>

          {/* Receipt Footer */}
          <div className="pt-4 text-center space-y-1 text-[11px] text-stone-500">
            <p className="font-bold text-stone-700">Thank you for dining with us!</p>
            <p>Please keep this receipt for your personal tax and audit records.</p>
            <p className="text-[10px] text-stone-400">POS Software v2.4 • Connected Central System</p>
          </div>
        </div>

        {/* Modal Action Controls */}
        <div className="p-4 bg-[#FAF5EA] border-t border-[#E8D9C5] flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-[#7E6554] hover:text-[#2D1A10] hover:bg-[#E8D9C5]/50 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Print Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
