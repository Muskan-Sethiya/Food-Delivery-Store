import { createSlice } from "@reduxjs/toolkit";

const cardSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    showcart: false,
    selectedVariants: {}, 
  },

  reducers: {
    AddItem: (state, action) => {
      const existingItem = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.variants?.portion === action.payload.variants?.portion
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push(action.payload);
      }
    },

    RemoveItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    OpenCart: (state) => {
      state.showcart = true;
    },

    CloseCart: (state) => {
      state.showcart = false;
    },

    quantityIncrement: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
    },

    quantityDecrement: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },

    SelectVariant: (state, action) => {
      const { productId, variantType, option } = action.payload;

      if (!state.selectedVariants) {
        state.selectedVariants = {};
      }

      if (!state.selectedVariants[productId]) {
        state.selectedVariants[productId] = {
          portion: "Full", 
        };
      }

      state.selectedVariants[productId][variantType] = option;
    },
  },
});

export const {
  AddItem,
  RemoveItem,
  OpenCart,
  CloseCart,
  quantityIncrement,
  quantityDecrement,
  SelectVariant,
} = cardSlice.actions;

export default cardSlice.reducer;
