import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import authService from './authService';



export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, thunkAPI) => {
    try {
      return await authService.register(userData);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (userData, thunkAPI) => {
    try {
      return await authService.login(userData);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);



const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:      JSON.parse(localStorage.getItem("user")) || null,
    token:     localStorage.getItem("token") || null,
    isLoading: false,
    error:     null,
  },
  reducers: {
    logout: (state) => {
      state.user  = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
       localStorage.removeItem("userId");
     // ✅ navigate to login page after logout
    },
  },
  extraReducers: (builder) => {
    builder
      // ── register ──
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user      = action.payload.user;
        state.token     = action.payload.token;
        localStorage.setItem("token", action.payload.token);          // ✅
        localStorage.setItem("user", JSON.stringify(action.payload.user)); // ✅
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error     = action.payload;
        // ✅ nothing here
      })

      // ── login ──
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error     = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user      = action.payload.user;
        state.token     = action.payload.token;
        localStorage.setItem("token", action.payload.token);          // ✅
        localStorage.setItem("user", JSON.stringify(action.payload.user)); // ✅
       // ✅ with:
localStorage.setItem("userId", action.payload.user._id || action.payload.user.id) 
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error     = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;


//reducers cannot handle the api handling so thats why we use createAsyncThunk to handle the api calls and then
//  we can handle the state changes in the extraReducers based on the pending,
//  fulfilled and rejected states of the async thunk.

