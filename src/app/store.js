import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../Features/auth/authSlice';
import cartReducer from '../Features/cart/cartSlice';
import orderReducer from '../Features/orders/orderSlice';
import productReducer from '../Features/products/productSlice';

 const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: orderReducer,
    products: productReducer,
    auth:authReducer
  },
});

export default store;
