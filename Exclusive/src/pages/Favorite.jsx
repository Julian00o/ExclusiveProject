import React from 'react';
import { useSelector } from 'react-redux';
import LovePants from '../Components/LovePants/LovePants';

function Favorite() {
  const { items } = useSelector((state) => state.favorite);

  if (!items || items.length === 0) {
    return (
      <div className="favorite-empty">
        <h2>Нет избранных товаров 😔</h2>
      </div>
    );
  }

  return (
    <div className="favorite-container">
      <h2 className="favorite-title">Избранное ❤️</h2>

      <div className="favorite-grid">
        {items.map((data) => (
          <div key={data.id} className="favorite-card">
            <img
              src={data.thumbnail || data.image || data.images?.[0] || 'https://via.placeholder.com/250'}
              alt={data.title}
              className="favorite-img"
            />
            <h3 className="favorite-name">{data.title}</h3>
            <p className="favorite-price">${data.price}</p>
          </div>
        ))}
      </div>

      <LovePants />
    </div>
  );
}

export default Favorite;

