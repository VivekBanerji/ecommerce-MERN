import { createAsyncThunk } from "@reduxjs/toolkit";

export const syncCartToStorage = createAsyncThunk(
  "cart/syncStorage",
  async (cartItems) => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    return cartItems;
  }
);