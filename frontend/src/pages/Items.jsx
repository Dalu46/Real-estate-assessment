// import React, { useEffect, useState } from "react";
// import { useData } from "../state/DataContext";
// import { Link } from "react-router-dom";
// // import { FixedSizeList } from 'react-window';

// import { FixedSizeList } from "react-window";

// const Row = ({ index, style, data }) => {
//   const item = data[index];

//   // Apply the style required by react-window for positioning
//   return (
//     <div style={style}>
//       <Link to={"/items/" + item.id}>{item.name}</Link>
//     </div>
//   );
// };

// function Items() {
//   const {
//     items,
//     fetchItems,
//     handleSetItems,
//     handleSetLimit,
//     handleSetQuery,
//     handleSetCurrentPage,
//     limit: appliedLimit, // Rename to avoid conflict, this is the applied value
//     query: appliedQuery,
//     currentPage, // NEW
//     totalPages,
//   } = useData();

//   const [localQuery, setLocalQuery] = useState(appliedQuery);
//   const [localLimit, setLocalLimit] = useState(appliedLimit);

//   useEffect(() => {
//     let active = true;

//     fetchItems()
//       .then((data) => {
//         if (active) {
//           handleSetItems(data);
//         }
//       })
//       .catch((error) => {
//         if (active) {
//           console.error("error", error);
//         }
//       });

//     return () => {
//       active = false;
//     };
//   }, [fetchItems]);

//   // Pagination Handlers
//   const handlePreviousPage = () => {
//     if (currentPage > 1) {
//       handleSetCurrentPage(currentPage - 1);
//     }
//   };

//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       handleSetCurrentPage(currentPage + 1);
//     }
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     handleSetQuery(localQuery);
//     handleSetLimit(localLimit);
//   };

//   if (!items.length) return <p>Loading...</p>;

//   // Define the height of a single list item
//   const ITEM_HEIGHT = 35;
//   const LIST_HEIGHT = 400;

//   return (
//     <div className="max-w-3xl mx-auto p-4 space-y-6">
//       {/* Filter Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="flex flex-col sm:flex-row gap-4 items-center"
//       >
//         <input
//           type="text"
//           placeholder="Search items..."
//           value={localQuery}
//           onChange={(e) => setLocalQuery(e.target.value)}
//           className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <input
//           type="number"
//           placeholder="Limit"
//           value={localLimit}
//           onChange={(e) => setLocalLimit(e.target.value)}
//           min="1"
//           className="w-24 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />

//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Apply
//         </button>
//       </form>

//       {/* Pagination */}
//       <div className="flex justify-between items-center">
//         <button
//           onClick={handlePreviousPage}
//           disabled={currentPage === 1 || totalPages === 0}
//           className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300"
//         >
//           Previous
//         </button>

//         <span className="text-gray-700">
//           Page {currentPage} of {totalPages}
//         </span>

//         <button
//           onClick={handleNextPage}
//           disabled={currentPage >= totalPages}
//           className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300"
//         >
//           Next
//         </button>
//       </div>

//       {/* Item List */}
//       <div className="border rounded-md overflow-hidden">
//         <FixedSizeList
//           height={LIST_HEIGHT}
//           width="100%"
//           itemCount={items.length}
//           itemSize={ITEM_HEIGHT}
//           itemData={items}
//         >
//           {Row}
//         </FixedSizeList>
//       </div>
//     </div>
//   );
// }

// export default Items;

import React, { useEffect, useState } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
import { FixedSizeList } from "react-window";

const Row = ({ index, style, data }) => {
  const item = data[index];

  return (
    <div style={style} className="p-1"> {/* Small padding for spacing */}
      <Link
        to={`/items/${item.id}`}
        className="block p-4 bg-white shadow-md rounded-md hover:bg-gray-50 transition"
      >
        <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
        <p className="text-sm text-gray-500">Category: {item.category}</p>
        <p className="text-sm text-gray-700 font-medium">${item.price}</p>
      </Link>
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
    limit: appliedLimit,
    query: appliedQuery,
    currentPage,
    totalPages,
  } = useData();

  const [localQuery, setLocalQuery] = useState(appliedQuery);
  const [localLimit, setLocalLimit] = useState(appliedLimit);
  const [loading, setLoading] = useState(true);
  const [firstLoad, setFirstLoad] = useState(true); // Track first render

  useEffect(() => {
    let active = true;

    fetchItems()
      .then((data) => {
        if (active) {
          handleSetItems(data);
          setLoading(false);
          setFirstLoad(false); // Skeleton only shown first time
        }
      })
      .catch((error) => {
        if (active) {
          console.error(error);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [fetchItems]);

  const handlePreviousPage = () => {
    if (currentPage > 1) handleSetCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) handleSetCurrentPage(currentPage + 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSetQuery(localQuery);
    handleSetLimit(localLimit);
  };

  const ITEM_HEIGHT = 90;
  const LIST_HEIGHT = 500;

  const SkeletonRow = ({ index, style }) => (
    <div style={style} className="p-1">
      <div className="animate-pulse flex flex-col space-y-2 p-4 bg-white rounded-md shadow">
        <div className="h-5 bg-gray-300 rounded w-1/2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/3"></div>
        <div className="h-4 bg-gray-300 rounded w-1/4"></div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Search items"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="number"
          placeholder="Limit"
          value={localLimit}
          onChange={(e) => setLocalLimit(e.target.value)}
          min="1"
          className="w-24 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Apply
        </button>
      </form>

      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1 || totalPages === 0}
          className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Previous
        </button>
        <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={currentPage >= totalPages}
          className="px-3 py-1 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Next
        </button>
      </div>

      <div className="bg-gray-100 p-2 rounded-md">
        <FixedSizeList
          height={LIST_HEIGHT}
          width="100%"
          itemCount={firstLoad && loading ? 10 : items.length} // Skeleton only first load
          itemSize={ITEM_HEIGHT}
          itemData={items}
        >
          {firstLoad && loading ? SkeletonRow : Row}
        </FixedSizeList>
      </div>
    </div>
  );
}

export default Items;
