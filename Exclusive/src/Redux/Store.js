// import { configureStore } from '@reduxjs/toolkit';
// import countReducer from './Slice/countSlice'
// import categoryReducer from "./Slice/CategorySlice"
// import productReducer from './Slice/ProductSlice'

// const myStore = configureStore({
// 	reducer: {
// 		count: countReducer,
// 		product: productReducer,
//     category: categoryReducer,
// 	}
// })

// export default myStore




import { configureStore } from '@reduxjs/toolkit';
import countReducer from './Slice/countSlice';
import categoryReducer from './Slice/CategorySlice';
import productReducer from './Slice/ProductSlice';
import favoriteReducer from './Slice/favoriteSlice'

const myStore = configureStore({
  reducer: {
    count: countReducer,
    product: productReducer,
    category: categoryReducer,
		favorite: favoriteReducer
  },
});

export default myStore;
