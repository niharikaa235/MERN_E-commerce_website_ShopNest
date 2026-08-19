import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  wishlistItems: localStorage.getItem('wishlistItems') ? JSON.parse(localStorage.getItem('wishlistItems')) : [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.wishlistItems = action.payload;
      localStorage.setItem('wishlistItems', JSON.stringify(state.wishlistItems));
    },
    toggleWishlistItem: (state, action) => {
      const product = action.payload;
      const existIndex = state.wishlistItems.findIndex((item) => item._id === product._id);

      if (existIndex > -1) {
        state.wishlistItems.splice(existIndex, 1);
      } else {
        state.wishlistItems.push(product);
      }
      localStorage.setItem('wishlistItems', JSON.stringify(state.wishlistItems));
    },
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.wishlistItems = state.wishlistItems.filter((item) => item._id !== productId);
      localStorage.setItem('wishlistItems', JSON.stringify(state.wishlistItems));
    },
    clearWishlist: (state) => {
      state.wishlistItems = [];
      localStorage.removeItem('wishlistItems');
    }
  },
});

export const { setWishlist, toggleWishlistItem, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
