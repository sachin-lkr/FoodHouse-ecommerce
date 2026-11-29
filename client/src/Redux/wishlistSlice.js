import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "foodhouse_wishlist";

const loadWishlist = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveWishlist = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err){
   console.log(err)
  }
};
export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: loadWishlist(),
  reducers: {
    AddWishlist: (state, action) => {
      const item = state.find((p) => p._id === action.payload._id);

      if (!item) {
        state.push(action.payload);
        saveWishlist(state);
      }
    },

    RemoveWishlist: (state, action) => {
      const updated = state.filter((item) => item._id !== action.payload);
      saveWishlist(updated);
      return updated;
    },
    ClearWishlist: () => {
      saveWishlist([]);
      return [];
    },
  }
});

export const { AddWishlist, RemoveWishlist ,ClearWishlist} = wishlistSlice.actions;
export default wishlistSlice.reducer;