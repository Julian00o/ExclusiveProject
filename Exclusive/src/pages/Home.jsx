import React, { useEffect } from 'react';
import Banner from '../Components/Banner/Banner';
// import FlashSales from '../Components/FlashSales/FlashSales';
import ProductList from '../Components/ProductList/ProductList';
import Card from '../Components/Card/Card';
import { useSelector, useDispatch } from 'react-redux';
import { getProduct } from '../Redux/thunk/thunk';

function Home() {
  const { list, loading, error } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProduct());
  }, [dispatch]);

  console.log(list);

  return (
    <div>
      <Banner />
      <ProductList list={list} />
      {/* <Card products={items} /> */}
      {/* <FlashSales /> */}
    </div>
  );
}

export default Home;

