import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const placeOrder = createAsyncThunk(
  "orders/place",
  async (orderPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/orders", orderPayload);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Order placement failed");
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/orders/myorders");
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch orders");
    }
  }
);