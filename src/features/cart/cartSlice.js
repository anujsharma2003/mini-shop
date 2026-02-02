import { createSlice } from "@reduxjs/toolkit";
const storedCart = localStorage.getItem("cart");
const parsedCart = storedCart ? JSON.parse(storedCart) : [];
const initialState = {
  cartItems: parsedCart,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      // Ensure cartItems is an array
      if (!Array.isArray(state.cartItems)) {
        state.cartItems = [];
      }

      const existingItem = state.cartItems.find(
        (item) => item.id === product.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        const newItem = {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        };
        state.cartItems.push(newItem);
      }
      localStorage.setItem("cart", JSON.stringify(state.cartItems));

    },

    removeFromCart: (state, action) => {
      if (!Array.isArray(state.cartItems)) {
        state.cartItems = [];
        return;
      }
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload.id,
      );
      localStorage.setItem("cart", JSON.stringify(state.cartItems));

    },

    increaseQty: (state, action) => {
      if (!Array.isArray(state.cartItems)) {
        state.cartItems = [];
        return;
      }
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      }
      localStorage.setItem("cart", JSON.stringify(state.cartItems));

    },

    decreaseQty: (state, action) => {
      if (!Array.isArray(state.cartItems)) {
        state.cartItems = [];
        return;
      }
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (item) => item.id !== action.payload.id,
          );
        }
      }
      localStorage.setItem("cart", JSON.stringify(state.cartItems));

    },

    clearCart: (state) => {
      state.cartItems = [];
      localStorage.setItem("cart", JSON.stringify(state.cartItems));

    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
