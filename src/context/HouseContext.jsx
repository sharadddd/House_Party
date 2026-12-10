import { createContext, useContext, useEffect, useState } from 'react';

const HouseContext = createContext({
  chosenHouse: null,
  setChosenHouse: () => {},
});

const STORAGE_KEY = 'club12c_house_allegiance';

export function HouseProvider({ children }) {
  const [chosenHouse, setChosenHouse] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'frost' || saved === 'ember' ? saved : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (chosenHouse === 'frost' || chosenHouse === 'ember') {
      root.dataset.house = chosenHouse;
      try {
        window.localStorage.setItem(STORAGE_KEY, chosenHouse);
      } catch {
        // Ignore private browsing storage errors
      }
    } else {
      delete root.dataset.house;
    }
  }, [chosenHouse]);

  return (
    <HouseContext.Provider value={{ chosenHouse, setChosenHouse }}>
      {children}
    </HouseContext.Provider>
  );
}

export function useHousePreference() {
  return useContext(HouseContext);
}
