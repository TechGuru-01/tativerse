import React, { useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import { CafeLogo, CoffeeBeansIcon } from '../components/CafeLogo.jsx';
import {
  ShieldCheck,
  ChefHat,
  Coffee,
  Store,
  KeyRound,
  UserCheck,
  Lock,
  ArrowRight,
  Delete,
  Sparkles,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';

export const LoginPage = ({ onNavigateStation, targetStation = null }) => {
  const { staffList, loginWithPin, loginWithCredentials, quickLogin } = useAuth();

  // Initial selected role defaults to admin
  const [selectedRoleId, setSelectedRoleId] = useState('admin');
  const [authMode, setAuthMode] = useState('pin'); // 'pin' | 'password'
  const [pin, setPin] = useState('');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [shake, setShake] = useState(false);

  const selectedAccount = staffList.find((s) => s.id === selectedRoleId) || staffList[0];

  const triggerError = (msg) => {
    setErrorMessage(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  // Handle PIN button click
  const handleNumberClick = (num) => {
    if (pin.length < 4) {
      const nextPin = pin + num;
      setPin(nextPin);
      setErrorMessage('');

      // Auto-submit when 4 digits are entered
      if (nextPin.length === 4) {
        setTimeout(() => {
          verifyPin(nextPin);
        }, 150);
      }
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setErrorMessage('');
  };

  const handleClear = () => {
    setPin('');
    setErrorMessage('');
  };

  // Verify PIN submission
  const verifyPin = (pinToTest = pin) => {
    if (!pinToTest || pinToTest.length < 4) {
      triggerError('Please enter your 4-digit staff PIN.');
      return;
    }

    const res = loginWithPin(selectedRoleId, pinToTest);
    if (res.success) {
      setErrorMessage('');
      if (onNavigateStation) {
        onNavigateStation(res.account.station);
      }
    } else {
      triggerError(res.message);
      setPin('');
    }
  };

  // Verify Username & Password submission
  const handleCredentialsSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      triggerError('Please fill in both username and password.');
      return;
    }

    const res = loginWithCredentials(username, password);
    if (res.success) {
      setErrorMessage('');
      if (onNavigateStation) {
        onNavigateStation(res.account.station);
      }
    } else {
      triggerError(res.message);
    }
  };

  // Direct quick login for instant testing
  const handleQuickLogin = (roleId) => {
    const account = quickLogin(roleId);
    if (onNavigateStation) {
      onNavigateStation(account.station);
    }
  };

  // Quick autofill PIN
  const handleAutofillPin = (rolePin) => {
    setPin(rolePin);
    setErrorMessage('');
    setTimeout(() => {
      verifyPin(rolePin);
    }, 200);
  };

  return (
    <div
      id="staff-login-screen"
      className="min-h-screen w-full bg-[#FAF5EA] flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Container Box */}
      <div className="w-full max-w-4xl bg-[#FFFDF9] rounded-3xl border border-[#E8D9C5] shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto">
        {/* Left Column: Role Selector & Staff Badges */}
        <div className="w-full md:w-5/12 bg-[#FAF5EA]/80 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#E8D9C5] flex flex-col justify-between">
          <div>
            {/* Brand Header with Coffee Beans */}
            <div className="mb-6">
              <CafeLogo variant="full" />
            </div>

            <div className="mb-4">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7E6554] block mb-2">
                1. Select Station / Staff Role
              </label>
              <div className="space-y-2.5">
                {staffList.map((staff) => {
                  const isSelected = selectedRoleId === staff.id;
                  return (
                    <div
                      key={staff.id}
                      onClick={() => {
                        setSelectedRoleId(staff.id);
                        setPin('');
                        setErrorMessage('');
                        setUsername(staff.username);
                      }}
                      className={`relative p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#FFFDF9] border-[#382013] shadow-md ring-2 ring-[#382013]/10'
                          : 'bg-[#FFFDF9]/60 border-[#E8D9C5] hover:border-[#B88349] hover:bg-[#FFFDF9]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shadow-xs bg-[#382013] text-[#FAF5EA]">
                          <Store className="w-5 h-5 text-[#D4A373]" />
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#2D1A10]">{staff.name}</span>
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#B88349] animate-pulse" />
                            )}
                          </div>
                          <span className="text-xs font-semibold text-[#7A4E2D] block">
                            {staff.title}
                          </span>
                          <span className="text-[10px] text-[#7E6554] font-medium">
                            Station: {staff.stationName}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border bg-[#FAF5EA] text-[#382013] border-[#E8D9C5]">
                          PIN: {staff.pin}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick 1-Tap Bypass Testing Box */}
          <div className="pt-4 border-t border-[#E8D9C5] mt-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#7E6554] font-bold">
              <span>Quick Test Access:</span>
              <span className="text-[#B88349] flex items-center gap-1 font-semibold">
                <Sparkles className="w-3 h-3" /> One-Tap Login
              </span>
            </div>
            <button
              id={`btn-quick-login-${selectedRoleId}`}
              onClick={() => handleQuickLogin(selectedRoleId)}
              className="w-full bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-[0.99]"
            >
              <span>Instant Enter as {selectedAccount.name}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4A373]" />
            </button>
          </div>
        </div>

        {/* Right Column: POS Keypad & Credential Inputs */}
        <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Mode Switcher (4-Digit PIN vs Username/Password) */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-bold text-[#2D1A10]">
                  Authentication: {selectedAccount.name}
                </h2>
                <p className="text-xs text-[#7A4E2D] font-medium">{selectedAccount.title}</p>
              </div>

              <div className="flex items-center bg-[#FAF5EA] p-1 rounded-xl border border-[#E8D9C5] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('pin');
                    setErrorMessage('');
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    authMode === 'pin'
                      ? 'bg-[#382013] text-[#FAF5EA] shadow-2xs font-bold'
                      : 'text-[#7E6554] hover:text-[#2D1A10]'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>PIN Pad</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('password');
                    setUsername(selectedAccount.username);
                    setErrorMessage('');
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    authMode === 'password'
                      ? 'bg-[#382013] text-[#FAF5EA] shadow-2xs font-bold'
                      : 'text-[#7E6554] hover:text-[#2D1A10]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Password</span>
                </button>
              </div>
            </div>

            {/* Error Message Toast */}
            {errorMessage && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* MODE 1: 4-DIGIT PIN KEYPAD */}
            {authMode === 'pin' && (
              <div className="flex flex-col items-center">
                {/* 4-Digit Display Indicator */}
                <div
                  className={`mb-5 flex flex-col items-center ${
                    shake ? 'animate-shake' : ''
                  }`}
                >
                  <div className="flex items-center justify-center gap-4 my-2">
                    {[0, 1, 2, 3].map((index) => {
                      const isFilled = pin.length > index;
                      return (
                        <div
                          key={index}
                          className={`w-4 h-4 rounded-full transition-all duration-200 ${
                            isFilled
                              ? 'bg-[#382013] scale-110 shadow-xs'
                              : 'border-2 border-[#E8D9C5] bg-[#FAF5EA]'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-[#7E6554] font-medium">
                      Enter 4-digit code (Default PIN:{' '}
                      <strong className="text-[#382013] font-mono">{selectedAccount.pin}</strong>)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAutofillPin(selectedAccount.pin)}
                      className="text-[11px] text-[#B88349] hover:text-[#7A4E2D] font-bold underline cursor-pointer"
                    >
                      Autofill
                    </button>
                  </div>
                </div>

                {/* Tactile Keypad Grid */}
                <div className="grid grid-cols-3 gap-2.5 w-full max-w-xs mb-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleNumberClick(num.toString())}
                      className="h-13 bg-[#FAF5EA] hover:bg-[#F3E9D7] active:bg-[#E8D9C5] border border-[#E8D9C5] text-[#382013] text-lg font-bold rounded-2xl transition-all active:scale-95 cursor-pointer shadow-2xs flex items-center justify-center"
                    >
                      {num}
                    </button>
                  ))}

                  {/* Clear Button */}
                  <button
                    type="button"
                    onClick={handleClear}
                    className="h-13 bg-[#FAF5EA] hover:bg-red-50 hover:text-red-700 hover:border-red-200 border border-[#E8D9C5] text-[#7E6554] text-xs font-bold rounded-2xl transition-all active:scale-95 cursor-pointer flex items-center justify-center"
                  >
                    Clear
                  </button>

                  {/* Number 0 */}
                  <button
                    type="button"
                    onClick={() => handleNumberClick('0')}
                    className="h-13 bg-[#FAF5EA] hover:bg-[#F3E9D7] active:bg-[#E8D9C5] border border-[#E8D9C5] text-[#382013] text-lg font-bold rounded-2xl transition-all active:scale-95 cursor-pointer shadow-2xs flex items-center justify-center"
                  >
                    0
                  </button>

                  {/* Backspace Button */}
                  <button
                    type="button"
                    onClick={handleBackspace}
                    className="h-13 bg-[#FAF5EA] hover:bg-[#F3E9D7] border border-[#E8D9C5] text-[#382013] text-xs font-bold rounded-2xl transition-all active:scale-95 cursor-pointer flex items-center justify-center"
                    title="Backspace"
                  >
                    <Delete className="w-5 h-5" />
                  </button>
                </div>

                {/* Submit PIN Button */}
                <button
                  type="button"
                  onClick={() => verifyPin()}
                  disabled={pin.length < 4}
                  className={`w-full max-w-xs py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    pin.length >= 4
                      ? 'bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] shadow-md'
                      : 'bg-[#E8D9C5] text-[#7E6554]/70 cursor-not-allowed'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>Clock-In / Open {selectedAccount.stationName.split(' ')[0]} Station</span>
                </button>
              </div>
            )}

            {/* MODE 2: USERNAME & PASSWORD FORM */}
            {authMode === 'password' && (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4 max-w-sm mx-auto pt-2">
                <div>
                  <label className="block text-xs font-bold text-[#2D1A10] mb-1">
                    Staff Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. admin, chef, barista"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D9C5] bg-[#FAF5EA] focus:border-[#382013] focus:ring-1 focus:ring-[#382013] outline-none text-sm text-[#2D1A10] font-medium"
                  />
                  <span className="text-[10px] text-[#7E6554] mt-1 block">
                    Default username: <code className="font-mono text-[#382013]">admin</code>
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D1A10] mb-1">
                    Password / Secret
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password (default: 123)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D9C5] bg-[#FAF5EA] focus:border-[#382013] focus:ring-1 focus:ring-[#382013] outline-none text-sm text-[#2D1A10] font-medium pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E6554] hover:text-[#2D1A10]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <span className="text-[10px] text-[#7E6554] mt-1 block">
                    Default password: <code className="font-mono text-[#382013]">123</code> or{' '}
                    <code className="font-mono text-[#382013]">admin123</code>
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#382013] hover:bg-[#25140A] text-[#FAF5EA] font-bold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                  <span>Log In & Enter Station</span>
                </button>
              </form>
            )}
          </div>

          {/* Bottom Guest / Customer Bypass */}
          <div className="pt-4 border-t border-[#E8D9C5] mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-left">
              <span className="text-[11px] text-[#7E6554] font-medium block">
                Not cafe staff?
              </span>
              <span className="text-xs font-bold text-[#382013]">
                Customer Ordering Kiosk / Table QR
              </span>
            </div>

            <button
              id="btn-customer-bypass"
              type="button"
              onClick={() => {
                if (onNavigateStation) {
                  onNavigateStation('customer', '3');
                }
              }}
              className="bg-[#FAF5EA] hover:bg-[#F3E9D7] text-[#382013] border border-[#E8D9C5] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Smartphone className="w-4 h-4 text-[#B88349]" />
              <span>Open Customer Kiosk</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

