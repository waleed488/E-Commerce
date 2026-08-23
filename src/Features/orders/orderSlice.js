



// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import orderService from "./orderService";


// const placeOrderAsync = createAsyncThunk(
//   "orders/placeOrder",
//   async (orderData, thunkAPI) => {
//     try {
//       const response = await orderService.placeOrder(orderData);
//       return response;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data);
//     }
//   }
// );


// const fetchUserOrdersAsync = createAsyncThunk(
//   "orders/fetchUserOrders",
//   async (email, thunkAPI) => {
//     try {
//       const response = await orderService.getUserOrders(email);
//       return response;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data);
//     }
//   }
// );


//  export const updateOrderStatus = createAsyncThunk(
//   "orders/updateOrderStatus",
//   async ({ id, status }, thunkAPI) => {
//     try {
//       const response = await orderService.updateOrderStatus({ id, status });
//       return response;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data);
//     }
//   }
// );



// const initialState = {
//   orders: [],
//   isLoading: false,
//   error: null,
// };


// //   name: "orders",
// //   initialState,
// //   reducers: {
// //     placeOrder: (state, action) => {
// //       state.orders.push(action.payload);
// //     },
// //     updateOrderStatus: (state, action) => {
// //       const { id, status } = action.payload;
// //       const order = state.orders.find(o => o.id === id);
// //       if (order) order.status = status;
// //     },
// //   },
// // });

// // export const { placeOrder, updateOrderStatus } = orderSlice.actions;
// // export default orderSlice.reducer;
// const orderSlice = createSlice({
//   name: "orders",
//   initialState: {
//     orders: [],
//     isLoading: false,
//     error: null,
//   },
//   reducers: {}, // ← no sync reducers needed anymore
//   extraReducers: (builder) => {
//     builder
//       // place order
//       .addCase(placeOrder.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(placeOrder.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.orders.push(action.payload.order); // ← saved to Redux too
//       })
//       .addCase(placeOrder.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       })

//       // fetch user orders
//       .addCase(fetchUserOrders.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchUserOrders.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.orders = action.payload; // ← replace with DB orders
//       })
//       .addCase(fetchUserOrders.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       });
//   },
// });



// export const { placeOrder } = orderSlice.actions; // ← only export async thunks
// export default orderSlice.reducer;





import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import orderService from "./orderService";

// place order
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData, thunkAPI) => {
    try {
      const response = await orderService.placeOrder(orderData);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// fetch user orders by email
export const fetchUserOrders = createAsyncThunk(
  "orders/fetchUserOrders",
  async (email, thunkAPI) => {
    try {
      const response = await orderService.getUserOrders(email);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// fetch all orders (admin)
export const fetchAllOrders = createAsyncThunk(
  "orders/fetchAllOrders",
  async (_, thunkAPI) => {
    try {
      const response = await orderService.getAllOrders();
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// update order status (admin)
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      const response = await orderService.updateOrderStatus({ id, status });
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// verify stripe payment
export const verifyStripePayment = createAsyncThunk(
  "orders/verifyStripePayment",
  async ({ orderId, success }, thunkAPI) => {
    try {
      const response = await orderService.verifyStripe({ orderId, success });
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    adminOrders: [], // separate list for admin view
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // place order
      .addCase(placeOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders.push(action.payload.order);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // fetch user orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // fetch all orders (admin)
      .addCase(fetchAllOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminOrders = action.payload.orders;
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // update order status (admin)
     .addCase(updateOrderStatus.fulfilled, (state, action) => {
  const updated = action.payload.order;
  const index = state.adminOrders.findIndex((o) => o._id === updated._id); // ← fix
  if (index !== -1) state.adminOrders[index] = updated;
})
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.error = action.payload;
      })

      // verify stripe payment
      .addCase(verifyStripePayment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyStripePayment.fulfilled, (state, action) => {
        state.isLoading = false;
        const updated = action.payload.order;
        if (updated) {
          const index = state.orders.findIndex((o) => o._id === updated._id);
          if (index !== -1) {
            state.orders[index] = updated;
          } else {
            state.orders.push(updated);
          }
        }
      })
      .addCase(verifyStripePayment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;