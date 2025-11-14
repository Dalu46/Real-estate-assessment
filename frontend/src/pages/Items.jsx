import React, { useEffect, useState } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
// import { FixedSizeList } from 'react-window';

import { FixedSizeList } from 'react-window';


const Row = ({ index, style, data }) => {
  const item = data[index];

  // Apply the style required by react-window for positioning
  return (
    <div style={style}>
      <Link to={'/items/' + item.id}>{item.name}</Link>
    </div>
  );
};

function Items() {
  const {
    items, 
    fetchItems, 
    handleSetItems, 
    handleSetLimit, 
    handleSetQuery,
    handleSetCurrentPage,
    limit: appliedLimit, // Rename to avoid conflict, this is the applied value
    query: appliedQuery,
    currentPage, // NEW
    totalPages,
  } = useData();

  const [localQuery, setLocalQuery] = useState(appliedQuery);
  const [localLimit, setLocalLimit] = useState(appliedLimit);

  // useEffect(() => {
  //   let active = true;

  //   const controller = new AbortController();

  //   // Intentional bug: setState called after component unmount if request is slow
  //   // fetchItems().catch(console.error);
  //   fetchItems().catch((err) => {
  //     if (err.name = AbortError) return;
  //   });

  //   // Clean‑up to avoid memory leak (candidate should implement)
  //   return () => {
  //     active = false;
  //     controller.abort();
  //   };
  // }, [fetchItems]);

  useEffect(() => {
    let active = true;

    fetchItems()
      .then((data) => {
        if (active) {
          handleSetItems(data);
        }
      })
      .catch((error) => {
        if (active) {
          console.error("error", error);
        }
      });

    return () => {
      active = false;
    };
  }, [fetchItems]);

  // Pagination Handlers
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      handleSetCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handleSetCurrentPage(currentPage + 1);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    handleSetQuery(localQuery);
    handleSetLimit(localLimit);
  };

  if (!items.length) return <p>Loading...</p>;

  // Define the height of a single list item 
  const ITEM_HEIGHT = 35; 
  const LIST_HEIGHT = 400;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Search Query Input: Updates local state only */}
        <input
          type="text"
          placeholder="Search items (q)"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />

        {/* Limit Input: Updates local state only */}
        <input
          type="number"
          placeholder="Limit (items per page)"
          value={localLimit}
          onChange={(e) => setLocalLimit(e.target.value)}
          min="1"
        />

        <button type="submit">Apply Filter</button>
      </form>

      <hr />

      <div>
        <button 
          onClick={handlePreviousPage}
          disabled={currentPage === 1 || totalPages === 0}
        >
          Previous
        </button>
        
        <span>Page {currentPage} of {totalPages}</span>
        
        <button 
          onClick={handleNextPage}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>

      <hr />
      <FixedSizeList
        height={LIST_HEIGHT} 
        width={'100%'} // Use full width of the container
        itemCount={items.length} 
        itemSize={ITEM_HEIGHT}
        itemData={items} // Pass the 'items' array as itemData
      >
        {Row}
      </FixedSizeList>

      {/* <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={"/items/" + item.id}>{item.name}</Link>
          </li>
        ))}
      </ul> */}
    </div>
  );
}

export default Items;
