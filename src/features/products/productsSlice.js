import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiService from "../../services/apiService.js";

const initialState = {
  products: [],
  categories: [],
  singleProduct: null,
  productsStatus: "idle",
  productStatus: "idle",
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await apiService.get("/products");
    return res.data;
  }
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    const res = await apiService.get("/products/categories");
    return res.data;
  }
);

export const fetchByCategory = createAsyncThunk(
  "products/fetchByCategory",
  async (name) => {
    const res = await apiService.get(`/products/category/${name}`);
    return res.data;
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id) => {
    const res = await apiService.get(`/products/${id}`);
    return res.data;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Products list
    builder.addCase(fetchProducts.pending, (state) => {
      state.productsStatus = "loading";
    });
    builder.addCase(fetchProducts.fulfilled, (state, { payload }) => {
      state.productsStatus = "succeeded";
      state.products = payload;
    });
    builder.addCase(fetchProducts.rejected, (state) => {
      state.productsStatus = "failed";
    });

    // Categories
    builder.addCase(fetchCategories.pending, (state) => {
      state.productsStatus = "loading";
    });
    builder.addCase(fetchCategories.fulfilled, (state, { payload }) => {
      state.productsStatus = "succeeded";
      state.categories = payload;
    });
    builder.addCase(fetchCategories.rejected, (state) => {
      state.productsStatus = "failed";
    });

    // Category products
    builder.addCase(fetchByCategory.pending, (state) => {
      state.productsStatus = "loading";
    });
    builder.addCase(fetchByCategory.fulfilled, (state, { payload }) => {
      state.productsStatus = "succeeded";
      state.products = payload;
    });
    builder.addCase(fetchByCategory.rejected, (state) => {
      state.productsStatus = "failed";
    });

    // Single product
    builder.addCase(fetchProductById.pending, (state) => {
      state.productStatus = "loading";
    });
    builder.addCase(fetchProductById.fulfilled, (state, { payload }) => {
      state.productStatus = "succeeded";
      state.singleProduct = payload;
    });
    builder.addCase(fetchProductById.rejected, (state) => {
      state.productStatus = "failed";
    });
  },
});

export default productsSlice.reducer;
