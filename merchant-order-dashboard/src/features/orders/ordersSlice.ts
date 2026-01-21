import { createSlice } from "@reduxjs/toolkit";
import { createOrder, fetchOrders, updateOrderStatus, fetchOrderDetails } from "./ordersThunks";
import type { Order } from "./types";

interface OrdersState {
  list: Order[];
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
  search: string;
}

const initialState: OrdersState = {
  list: [],
  loading: false,
  error: null,
  page: 1,
  limit: 5,
  search: "",
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.list.findIndex(o => o.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      });
  },
});

export const { setPage, setSearch } = ordersSlice.actions;
export default ordersSlice.reducer;
