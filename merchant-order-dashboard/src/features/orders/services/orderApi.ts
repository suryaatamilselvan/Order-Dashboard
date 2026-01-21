import axios from "axios";

const api = axios.create({
  baseURL: "https://696fa6bfa06046ce618773d3.mockapi.io",
});

export const fetchOrdersApi = async () => {
  return api.get("/orders");
};

export const fetchOrderByIdApi = async (id: string) => {
  return api.get(`/orders/${id}`);
};

export const updateOrderApi = async (id: string, data: any) => {
  return api.put(`/orders/${id}`, data);
};

export const createOrderAPI = async (order: any) => {
  const res = await api.post("/orders", order);
  return res.data;
};
