import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);

  const handleSetItems = (items) => {
    setItems(items)
  }

  const fetchItems = useCallback(async () => {
    const res = await fetch('http://localhost:4001/api/items?limit=2'); // Intentional bug: backend ignores limit
    const json = await res.json();
    return json;
    // setItems(json);
  }, []);


  return (
    <DataContext.Provider value={{ items, fetchItems, handleSetItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);