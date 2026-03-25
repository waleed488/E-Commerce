import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import productService from "./productService";

// export const fetchProducts = createAsyncThunk(
//   "products/fetchProducts",
//   async () => {
//     try {
//       const response = await productService.getProducts();
//       return response.products; // ← assuming response is { success, products }
//     } catch (err) {
//       console.error("Error fetching products:", err);
//       throw err;
//     }
//   }
// );
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const response = await productService.getProducts();
      console.log("API RESPONSE:", response);        // ← add this
      console.log("PRODUCTS ARRAY:", response.products); // ← add this
      return response;
    } catch (err) {
      console.log("FETCH ERROR:", err);              // ← add this
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch");
    }
  }
);

 export const removeProduct = createAsyncThunk(
  "products/removeProduct",
  async (id, thunkAPI) => {
    try {
      await productService.deleteProduct(id);
      return id; // ← return id to remove from Redux too
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to delete");
    }
  }
);



const initialState = {
  products:  [],
  isLoading: false,
  error:     null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },
      // removeProduct: (state, action) => {
      //   state.products = state.products.filter(
      //     (product) => product._id !== action.payload
      //   );
      // },
  }, // ← uncommented closing brace for reducers
  extraReducers: (builder) => {
    builder
      // fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products  = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error     = action.payload;
      })

      // ✅ remove product — was missing!
      .addCase(removeProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = state.products.filter(  // ← remove from Redux state
          (product) => product._id !== action.payload
        );
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;

