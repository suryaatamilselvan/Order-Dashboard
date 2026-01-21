import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../app/store";
import { fetchOrders, createOrder, updateOrderStatus } from "../ordersThunks";
import { getOfflineOrders, clearOfflineOrders, clearOfflineOrdersByType } from "../services/offlineQueue";

export const useOfflineSync = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (!navigator.onLine) {
      const cached = localStorage.getItem("orders");
      if (cached) {
        dispatch({
          type: "orders/fetch/fulfilled",
          payload: JSON.parse(cached),
        });
      }
    }

    const sync = async () => {
      const offlineOperations = getOfflineOrders();
      
      for (const operation of offlineOperations) {
        if (operation.type === 'CREATE_ORDER') {
          await dispatch(createOrder(operation));
          clearOfflineOrdersByType('CREATE_ORDER');
        } else if (operation.type === 'UPDATE_STATUS') {
          await dispatch(updateOrderStatus({ id: operation.id, status: operation.status }));
          clearOfflineOrdersByType('UPDATE_STATUS');
        }
      }
      
      // Refresh orders after sync
      dispatch(fetchOrders());
    };

    window.addEventListener("online", sync);
    return () => window.removeEventListener("online", sync);
  }, [dispatch]);
};
