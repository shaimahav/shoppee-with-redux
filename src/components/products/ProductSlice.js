import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
  newProduct: [],          
  selectedProduct: null,  
  inProgress: false,
  error: null,
};


export const fetchProducts = createAsyncThunk(
  'products/fetchNewProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    return response.json();
  }
);


export const fetchProductDetail = createAsyncThunk(
  'products/fetchProductDetail',
  async (id) => {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    return response.json();
  }
);

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setNewProduct: (state, action) => {
      state.newProduct = action.payload;
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(fetchProducts.pending, (state) => {
        state.inProgress = true;
        state.newProduct = [];
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.newProduct = action.payload;
        state.inProgress = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.error = action.error;
        state.inProgress = false;
      })

      
      .addCase(fetchProductDetail.pending, (state) => {
        state.inProgress = true;
        state.selectedProduct = null;
      })
      .addCase(fetchProductDetail.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
        state.inProgress = false;
      })
      .addCase(fetchProductDetail.rejected, (state, action) => {
        state.error = action.error;
        state.inProgress = false;
      });
  },
});

export const { setNewProduct, clearSelectedProduct } = productSlice.actions;

export default productSlice.reducer;
