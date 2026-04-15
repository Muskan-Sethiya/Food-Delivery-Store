import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cardSlice"; 
import { loadCartFromStorage, saveCartToStorage } from "./cartStorage";

const persistedCart = loadCartFromStorage();

export const store = configureStore({
  reducer: {
    cart: cartReducer, 
  },
  preloadedState: {
    cart: {
      items: persistedCart?.items || [],
      showcart: persistedCart?.showcart || false,
      selectedVariants: {}, 
    },
  },
});

// Persist cart on every change
store.subscribe(() => {
  saveCartToStorage(store.getState().cart);
});
