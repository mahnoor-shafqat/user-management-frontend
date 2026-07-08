import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: []
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart(state, action) {
      state.items = action.payload;
    },
    addItem(state, action) {
      const existing = state.items.find(i => i.product._id === action.payload.product._id);
      if (existing) existing.quantity += action.payload.quantity;
      else state.items.push(action.payload);
    }
  }
});

export const { setCart, addItem } = cartSlice.actions;
export default cartSlice.reducer;