// src/context/AppContext.jsx
import React, { createContext } from 'react';
import { doctors, assets, specialityData } from '../assets/assets';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currencySymbol = '₹';

  const value = {
    doctors: doctors || [],
    assets,
    currencySymbol,
    specialityData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
