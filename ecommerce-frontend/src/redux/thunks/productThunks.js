import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/products", { params });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load products");
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  "products/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const [productRes, recRes] = await Promise.all([
        axiosInstance.get(`/products/${id}`),
        axiosInstance.get(`/analytics/recommendations/${id}`),
      ]);
      return {
        product: productRes.data,
        recommendations: recRes.data.recommendations || [],
        model: recRes.data.model,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Product not found");
    }
  }
);