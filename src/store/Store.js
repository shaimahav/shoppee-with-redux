import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../components/products/ProductSlice'
import cartReducer from '../screens/CartSlice'

const store = configureStore({
  reducer:{
    product:productReducer,
    cart:cartReducer
  },
})

export default store;