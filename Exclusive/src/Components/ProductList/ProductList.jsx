import React from 'react';
import Card from '../Card/Card';

function ProductList({ list }) {
  const products = list || [];

  if (products.length === 0) return <p>No products found</p>;

  return (
    <div className="product-list">
      {products.map((item) => (
        <Card key={item.id} data={item} />
      ))}
    </div>
  );
}

export default ProductList;

