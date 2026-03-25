import { createSlice } from "@reduxjs/toolkit";
import { loginUser, logout } from "../auth/authSlice";

const getUserId = () => localStorage.getItem("userId"); // ✅ NEW — easy helper

const loadCart = () => {
  const userId = getUserId();
  if (!userId) return [];
  const saved = localStorage.getItem(`cart_${userId}`);
  return saved ? JSON.parse(saved) : [];
};

const saveCart = (cartItems) => {
  const userId = getUserId();
  if (userId) localStorage.setItem(`cart_${userId}`, JSON.stringify(cartItems));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: loadCart(), // ✅ NEW — loads correct user cart on app start
  },
  reducers: {
    addToCart: (state, action) => {
      state.cartItems.push(action.payload);
      saveCart(state.cartItems); // ✅ saves to cart_userId
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
      saveCart(state.cartItems);
    },
    updateQuantity: (state, action) => {
      const { id, newQuantity } = action.payload;
      state.cartItems = state.cartItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      saveCart(state.cartItems);
    },
    clearCart: (state) => {
      state.cartItems = [];
      const userId = getUserId();
      if (userId) localStorage.removeItem(`cart_${userId}`); // ✅ clears correct key
    },
  },

  extraReducers: (builder) => {
    // ✅ NEW — on login reload this user's cart
 builder.addCase(loginUser.fulfilled, (state, action) => {
   const userId = action.payload?.user?._id || action.payload?.user?.id; //
  if (userId) {
    const saved = localStorage.getItem(`cart_${userId}`);
    state.cartItems = saved ? JSON.parse(saved) : [];
  }
});

    // ✅ NEW — on logout clear cart from state
    builder.addCase(logout, (state) => {
      state.cartItems = [];
    });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;


  //  console.log("FULL PAYLOAD:", action.payload);
  // console.log("🔥 loginUser.fulfilled fired");        // ← add
  // console.log("👤 userId:", userId);                   // ← add
  // console.log("📦 saved cart:", localStorage.getItem(`cart_${userId}`));