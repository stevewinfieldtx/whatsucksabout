import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { config, shared } from '../config/appConfig';

const AuthContext = createContext({});

// Email whitelist - these get free access to everything
const EMAIL_WHITELIST = [
  'steve@wintech.com',
  // Add VIPs here
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isSubscriber, setIsSubscriber] = useState(false);
  const [hasOtherApp, setHasOtherApp] = useState(false); // Has subscription to the OTHER app
  const [viewCount, setViewCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await SecureStore.getItemAsync('user');
      const views = await SecureStore.getItemAsync('viewCount');
      const subStatus = await SecureStore.getItemAsync('isSubscriber');
      const otherAppStatus = await SecureStore.getItemAsync('hasOtherApp');
      
      if (userData) {
        const parsed = JSON.parse(userData);
        setUser(parsed);
        
        // Check whitelist
        if (EMAIL_WHITELIST.includes(parsed.email?.toLowerCase())) {
          setIsSubscriber(true);
          setHasOtherApp(true); // Whitelist gets everything
        } else {
          setIsSubscriber(subStatus === 'true');
          setHasOtherApp(otherAppStatus === 'true');
        }
      }
      
      if (views) {
        setViewCount(parseInt(views, 10));
      }
    } catch (e) {
      console.error('Failed to load user data:', e);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, name = null) => {
    const userData = { 
      email: email.toLowerCase(), 
      name, 
      signedInAt: Date.now() 
    };
    
    await SecureStore.setItemAsync('user', JSON.stringify(userData));
    setUser(userData);
    
    // Check whitelist
    if (EMAIL_WHITELIST.includes(email.toLowerCase())) {
      setIsSubscriber(true);
      setHasOtherApp(true);
      await SecureStore.setItemAsync('isSubscriber', 'true');
      await SecureStore.setItemAsync('hasOtherApp', 'true');
    }
    
    // TODO: Check RevenueCat for existing subscriptions
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync('user');
    await SecureStore.deleteItemAsync('isSubscriber');
    await SecureStore.deleteItemAsync('hasOtherApp');
    setUser(null);
    setIsSubscriber(false);
    setHasOtherApp(false);
  };

  const incrementViewCount = async () => {
    const newCount = viewCount + 1;
    setViewCount(newCount);
    await SecureStore.setItemAsync('viewCount', newCount.toString());
    return newCount;
  };

  const setSubscription = async (status) => {
    setIsSubscriber(status);
    await SecureStore.setItemAsync('isSubscriber', status.toString());
  };

  const setOtherAppSubscription = async (status) => {
    setHasOtherApp(status);
    await SecureStore.setItemAsync('hasOtherApp', status.toString());
  };

  // Check if user needs to sign in (viewed 10 free)
  const needsSignIn = () => {
    return !user && viewCount >= shared.freeViewLimit;
  };

  // Check if user can access premium features
  const canAccessPremium = () => {
    return isSubscriber;
  };

  // Get the price to show (full price or discounted)
  const getPrice = () => {
    if (hasOtherApp) {
      return {
        amount: shared.pricing.addon,
        isDiscounted: true,
        message: `Since you're a ${config.otherAppName} member, get this app for just ${shared.pricing.addon}!`,
      };
    }
    return {
      amount: shared.pricing.single,
      isDiscounted: false,
      message: null,
    };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isSubscriber,
        hasOtherApp,
        viewCount,
        loading,
        signIn,
        signOut,
        incrementViewCount,
        setSubscription,
        setOtherAppSubscription,
        needsSignIn,
        canAccessPremium,
        getPrice,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
