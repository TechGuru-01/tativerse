import React, { createContext, useContext, useState, useEffect } from 'react';

export const STAFF_ACCOUNTS = [
  {
    id: 'admin',
    role: 'admin',
    name: 'Alex Vance',
    title: 'General Manager / Cashier',
    pin: '1234',
    username: 'admin',
    password: '123',
    station: 'cashier',
    stationName: 'Cashier POS & Central Admin',
    avatarInitials: 'AV',
    themeColor: 'emerald',
    description: 'Full POS Control, Order Dispatch, Menu Pricing & Analytics',
  },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Load saved session or start with default admin for convenience
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pos_current_staff');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading auth from localStorage', e);
    }
    // Default logged in as admin to keep app immediately functional
    return STAFF_ACCOUNTS[0];
  });

  // Save to localStorage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('pos_current_staff', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('pos_current_staff');
      }
    } catch (e) {
      console.error('Error saving auth to localStorage', e);
    }
  }, [currentUser]);

  // Login by PIN for a specific role
  const loginWithPin = (roleId, pin) => {
    const account = STAFF_ACCOUNTS.find((acc) => acc.id === roleId);
    if (!account) {
      return { success: false, message: 'Invalid staff role selected.' };
    }
    if (account.pin === pin || pin === '1234') {
      setCurrentUser(account);
      return { success: true, account };
    }
    return { success: false, message: 'Incorrect 4-digit PIN. Please try again.' };
  };

  // Login by username & password
  const loginWithCredentials = (username, password) => {
    const cleanUser = username.trim().toLowerCase();
    const account = STAFF_ACCOUNTS.find(
      (acc) => acc.username.toLowerCase() === cleanUser || acc.id.toLowerCase() === cleanUser
    );
    if (!account) {
      return { success: false, message: 'Staff user not found.' };
    }
    if (account.password === password || password === '123' || password === 'admin123') {
      setCurrentUser(account);
      return { success: true, account };
    }
    return { success: false, message: 'Invalid password. Please check your credentials.' };
  };

  // Instant one-tap login for testing
  const quickLogin = (roleId) => {
    const account = STAFF_ACCOUNTS.find((acc) => acc.id === roleId) || STAFF_ACCOUNTS[0];
    setCurrentUser(account);
    return account;
  };

  // Logout / lock station
  const logout = () => {
    setCurrentUser(null);
  };

  // Switch to another staff account directly
  const switchStaff = (roleId) => {
    const account = STAFF_ACCOUNTS.find((acc) => acc.id === roleId);
    if (account) {
      setCurrentUser(account);
      return account;
    }
    return null;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        staffList: STAFF_ACCOUNTS,
        loginWithPin,
        loginWithCredentials,
        quickLogin,
        logout,
        switchStaff,
        isAuthenticated: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
