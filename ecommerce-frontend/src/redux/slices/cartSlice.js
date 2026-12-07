import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.items.find((x) => x._id === item._id);
      if (existItem) {
        state.items = state.items.map((x) =>
          x._id === existItem._id ? { ...x, qty: x.qty + (item.qty || 1) } : x
        );
      } else {
        state.items.push({ ...item, qty: item.qty || 1 });
      }
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    updateCartQty: (state, action) => {
      const { id, qty } = action.payload;
      state.items = state.items.map((item) =>
        item._id === id ? { ...item, qty: Math.max(1, qty) } : item
      );
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((x) => x._id !== action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem("cartItems");
    },
  },
});

export const { addToCart, updateCartQty, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;