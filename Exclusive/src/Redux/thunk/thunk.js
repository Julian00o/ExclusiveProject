import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '../../axios/apiClient';

// Получение категорий
export const getCategory = createAsyncThunk(
  "fetch/category",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiClient.get("/products/category-list");
      return res.data;
    } catch (error) {
      return rejectWithValue(error.message || "Error fetching categories");
    }
  }
);

// Получение продуктов
export const getProduct = createAsyncThunk(
  "fetch/products",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiClient.get("/products");
      return Array.isArray(res.data.products) ? res.data.products : [];
    } catch (error) {
      return rejectWithValue(error.message || "Error fetching products");
    }
  }
);

