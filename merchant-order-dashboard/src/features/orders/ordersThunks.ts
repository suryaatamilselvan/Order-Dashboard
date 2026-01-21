import { createAsyncThunk } from "@reduxjs/toolkit";
import { createOrderAPI, fetchOrdersApi, updateOrderApi, fetchOrderByIdApi } from "./services/orderApi";
import type { Order, OrderStatus } from "./types";
import { saveOfflineOrder, saveOfflineStatusUpdate } from "./services/offlineQueue";

export const fetchOrders = createAsyncThunk<Order[]>(
  "orders/fetchOrders",
  async () => {
    const res = await fetchOrdersApi();
    return res.data.map((o: any) => ({
      id: o.id,
      customerName: o.customerName,
      amount: Number(o.amount),
      status: o.status as OrderStatus,
      tax: o.tax,
      discount: o.discount,
      items: o.items || [],
    }));
  }
);

export const fetchOrderDetails = createAsyncThunk<Order, string>(
  "orders/fetchOrderDetails",
  async (orderId) => {
    const res = await fetchOrderByIdApi(orderId);
    const order = res.data;
    return {
      id: order.id,
      customerName: order.customerName,
      amount: Number(order.amount),
      status: order.status as OrderStatus,
      tax: order.tax,
      discount: order.discount,
      items: order.items || [],
    };
  }
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, status }: any, { rejectWithValue }) => {
    if (!navigator.onLine) {
      saveOfflineStatusUpdate({ id, status });
      return rejectWithValue('Offline - saved locally');
    }
    
    try {
      const res = await updateOrderApi(id, { status });
      return res.data;
    } catch (error: any) {
      if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        saveOfflineStatusUpdate({ id, status });
        return rejectWithValue('Network error - saved offline');
      }
      throw error;
    }
  }
);

export const createOrder = createAsyncThunk(
  "orders/create",
  async (order: any, { rejectWithValue }) => {
    if (!navigator.onLine) {
      saveOfflineOrder({ ...order, isOffline: true });
      return rejectWithValue('Offline - saved locally');
    }
    
    try {
      const result = await createOrderAPI(order);
      return result;
    } catch (error: any) {
      if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        saveOfflineOrder({ ...order, isOffline: true });
        return rejectWithValue('Network error - saved offline');
      }
      throw error;
    }
  }
);