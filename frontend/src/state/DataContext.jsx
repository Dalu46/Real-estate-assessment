import React, { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [limit, setLimit] = useState(2);
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1); 
  // State for total pages (received from API)
  const [totalPages, setTotalPages] = useState(1);

  const handleSetItems = (items) => {
    setItems(items);
  };

  const handleSetLimit = (newLimit) => {
    setLimit(parseInt(newLimit) > 0 ? parseInt(newLimit) : 1);
  };

  const handleSetQuery = (query) => {
    setQuery(query);
  };

  const handleSetCurrentPage = (page) => {
    setCurrentPage(page);
  }

  const handleSetTotalPages = (total) => {
    setTotalPages(total);
  }

  const fetchItems = useCallback(async () => {
    const res = await fetch(
      `http://localhost:4001/api/items?limit=${limit}&q=${query}&page=${currentPage}`
    ); // Intentional bug: backend ignores limit


    const json = await res.json();
    handleSetTotalPages(json.totalPages || 1);
    return json.items || [];
    // setItems(json);
  }, [limit, query, currentPage]);

  return (
    <DataContext.Provider
      value={{
        items,
        limit,
        query,
        fetchItems,
        handleSetItems,
        handleSetLimit,
        handleSetQuery,
        handleSetCurrentPage, 
        currentPage, // NEW
        totalPages
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
