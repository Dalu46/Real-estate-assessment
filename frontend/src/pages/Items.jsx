import React, { useEffect } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { items, fetchItems, handleSetItems } = useData();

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
      .then(data => {
        if (active) {
          handleSetItems(data);
        }
      })
      .catch(error => {
        if (active) {
          console.error("error", error);
        }
      });
    
    return () => {
      active = false;
    };
  }, [fetchItems]);

  if (!items.length) return <p>Loading...</p>;

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <Link to={'/items/' + item.id}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Items;