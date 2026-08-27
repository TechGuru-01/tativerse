import React, { useState } from 'react';
import {
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle2,
  Lock,
  X,
  ArrowLeft,
  Loader2,
  Sparkles,
  Smartphone,
} from 'lucide-react';
import { PAYMENT_METHODS } from '../../constants/customerConstants.js';

export const PaymentModal = ({
  isOpen,
  cartTotal,
  onClose,
  onBackToReview,
  onCompleteOrder,
}) => {
  if (!isOpen) return null;

  const [selectedMethod, setSelectedMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = (methodId) => {
    setSelectedMethod(methodId);
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      onCompleteOrder(methodId);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 bg-[#2D1A10]/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-lg w-full border border-[#E8D9C5] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#382013] text-[#FAF5EA] p-5 sm:p-6 text-center relative border-b border-[#4E2E1D]">
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#4E2E1D] hover:bg-[#5F3824] text-[#E8D9C5] hover:text-[#FAF5EA] flex items-center justify-center cursor-pointer transition-colors border border-[#6B4029]"
          >
            <X className="w-4 h-4" />
          </button>

          <span className="text-[11px] font-bold uppercase tracking-wider bg-[#FAF5EA]/15 text-[#FAF5EA] border border-[#FAF5EA]/20 px-3 py-1 rounded-full shadow-xs">
            Step 3 of 3: Payment
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight mt-2 text-[#FAF5EA] font-serif">
            Choose Payment Method
          </h2>
          <div className="text-3xl sm:text-4xl font-mono font-bold text-[#D4A373] mt-2">
            ${cartTotal.toFixed(2)}
          </div>
        </div>

        {/* Processing State */}
        {isProcessing ? (
          <div className="p-10 text-center space-y-4 bg-[#FAF5EA]">
            <div className="w-16 h-16 rounded-full bg-[#FAF5EA] text-[#B88349] border border-[#E8D9C5] flex items-center justify-center mx-auto animate-spin">
              <Loader2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold uppercase text-[#382013] font-serif">
              Processing Payment...
            </h3>
            <p className="text-xs text-[#7E6554] font-medium max-w-xs mx-auto">
              Please follow instructions on the payment terminal. Transmitting ticket to kitchen display...
            </p>
          </div>
        ) : (
          /* Payment Selection Options */
          <div className="p-5 sm:p-6 space-y-3 bg-[#FAF5EA]">
            {/* Card Payment */}
            <button
              type="button"
              id="pay-method-card"
              onClick={() => handlePay('card')}
              className="w-full p-4 rounded-2xl border border-[#E8D9C5] hover:border-[#B88349] bg-[#FFFDF9] hover:bg-[#F3E9D7] flex items-center justify-between text-left transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#FAF5EA] text-[#7A4E2D] group-hover:bg-[#382013] group-hover:text-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center transition-colors">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-[#2D1A10]">
                    Credit / Debit Card
                  </h4>
                  <p className="text-[11px] text-[#7E6554] font-medium">
                    Insert chip, tap or swipe (Visa, Mastercard, Amex)
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#FAF5EA] bg-[#B88349] px-3 py-1.5 rounded-xl group-hover:bg-[#382013] transition-colors">
                Pay Now
              </span>
            </button>

            {/* E-Wallet / QR */}
            <button
              type="button"
              id="pay-method-ewallet"
              onClick={() => handlePay('ewallet')}
              className="w-full p-4 rounded-2xl border border-[#E8D9C5] hover:border-[#B88349] bg-[#FFFDF9] hover:bg-[#F3E9D7] flex items-center justify-between text-left transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#FAF5EA] text-[#7A4E2D] group-hover:bg-[#382013] group-hover:text-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center transition-colors">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-[#2D1A10]">
                    Digital Wallet / QR
                  </h4>
                  <p className="text-[11px] text-[#7E6554] font-medium">
                    Scan via Apple Pay, Google Pay, QR
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#382013] bg-[#E8D9C5] px-3 py-1.5 rounded-xl group-hover:bg-[#382013] group-hover:text-[#FAF5EA] transition-colors">
                Scan QR
              </span>
            </button>

            {/* Pay Cash at Counter */}
            <button
              type="button"
              id="pay-method-counter"
              onClick={() => handlePay('counter')}
              className="w-full p-4 rounded-2xl border border-[#E8D9C5] hover:border-[#B88349] bg-[#FFFDF9] hover:bg-[#F3E9D7] flex items-center justify-between text-left transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#FAF5EA] text-[#7A4E2D] group-hover:bg-[#382013] group-hover:text-[#FAF5EA] border border-[#E8D9C5] flex items-center justify-center transition-colors">
                  <Banknote className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-[#2D1A10]">
                    Pay at Cashier Counter
                  </h4>
                  <p className="text-[11px] text-[#7E6554] font-medium">
                    Get your order ticket and pay at the counter
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#382013] bg-[#E8D9C5] px-3 py-1.5 rounded-xl group-hover:bg-[#382013] group-hover:text-[#FAF5EA] transition-colors">
                Pay at Counter
              </span>
            </button>

            <div className="pt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#7E6554] font-medium">
              <Lock className="w-3.5 h-3.5 text-[#B88349]" />
              <span>Encrypted & 100% Secure Transaction</span>
            </div>
          </div>
        )}

        {/* Footer Back */}
        <div className="bg-[#FFFDF9] border-t border-[#E8D9C5] p-4 flex justify-between items-center">
          <button
            type="button"
            onClick={onBackToReview}
            disabled={isProcessing}
            className="py-2.5 px-4 rounded-xl border border-[#E8D9C5] text-[#7E6554] font-bold text-xs hover:bg-[#FAF5EA] hover:text-[#382013] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Review</span>
          </button>
        </div>
      </div>
    </div>
  );
};
