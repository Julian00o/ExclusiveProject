import React, { useEffect } from 'react';
import './Card.css';
import { useSelector, useDispatch } from 'react-redux';
import { getProduct } from '../../Redux/thunk/thunk';
import { addFavorite } from '../../Redux/Slice/favoriteSlice';

function Card() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProduct());
  }, [dispatch]);

  const handleAddFavorite = (item) => {
    dispatch(addFavorite(item));
  };

  if (loading) return <p>Загрузка товаров...</p>;
  if (error) return <p>Ошибка: {error}</p>;
  if (!list || list.length === 0) return <p>Товары не найдены.</p>;

  return (
    <div className="card-container">
      {list.map((item) => (
        <div key={item.id} className="card">
          <img
            src={item.thumbnail || item.image || item.images?.[0] || 'https://via.placeholder.com/250'}
            alt={item.title}
            className="card-img"
          />
          <img onClick={() => handleAddFavorite(item)} className='img6' src="https://icons.veryicon.com/png/o/internet--web/elegant-linear-icon/heart-58.png" alt="" />
          <h3>{item.title}</h3>
          <p>${item.price}</p>

          <button
            className="card-btn"
          >
            в корзину
          </button>
        </div>
      ))}
    </div>
  );
  }

export default Card;












// import React, { useEffect } from 'react'
// import './Card.css'
// import havic from '../../assets/image/havic.png'
// import { useSelector, useDispatch } from 'react-redux'
// import { getProduct } from '../../Redux/thunk/thunk'

// function Card() {
//   const { items, loading, error } = useSelector((state) => state.product)
//   const dispatch = useDispatch()

//   useEffect(() => {
//     dispatch(getProduct())
//   }, [dispatch])

//   if (loading) return <p>Loading...</p>
//   if (error) return <p>Error: {error}</p>

//   return (
//     <div className="card-container">
//       {items?.length > 0 ? (
//         items.map((item) => (
//           <div className="card" key={item.id}>
//             <div className="card-image">
//               <img
//                 className="card-item-image"
//                 src={item.thumbnail || havic}
//                 alt={item.title}
//               />
//               <div className="discount">40%</div>
//               <button className="card-btn">Add To Cart</button>
//             </div>

//             <div className="card-content">
//               <h3>{item.title}</h3>
//               <div className="prices">
//                 <p className="new-price">${item.price}</p>
//                 <p className="old-price">${(item.price * 1.2).toFixed(2)}</p>
//               </div>
//               <div className="rating">⭐ {item.rating || 4.5}</div>
//             </div>
//           </div>
//         ))
//       ) : (
//         <p>No products found</p>
//       )}
//     </div>
//   )
// }

// export default Card
