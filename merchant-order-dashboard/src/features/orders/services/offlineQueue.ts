const ORDERS_QUEUE_KEY = "offline_orders";
const UPDATES_QUEUE_KEY = "offline_updates";

export const saveOfflineOrder = (order: any) => {
  const queue = JSON.parse(localStorage.getItem(ORDERS_QUEUE_KEY) || "[]");
  queue.push({ ...order, type: 'CREATE_ORDER' });
  localStorage.setItem(ORDERS_QUEUE_KEY, JSON.stringify(queue));
};

export const saveOfflineStatusUpdate = (update: any) => {
  const queue = JSON.parse(localStorage.getItem(UPDATES_QUEUE_KEY) || "[]");
  queue.push({ ...update, type: 'UPDATE_STATUS' });
  localStorage.setItem(UPDATES_QUEUE_KEY, JSON.stringify(queue));
};

export const getOfflineOrders = () => {
  const orders = JSON.parse(localStorage.getItem(ORDERS_QUEUE_KEY) || "[]");
  const updates = JSON.parse(localStorage.getItem(UPDATES_QUEUE_KEY) || "[]");
  return [...orders, ...updates];
};

export const clearOfflineOrders = () => {
  localStorage.removeItem(ORDERS_QUEUE_KEY);
  localStorage.removeItem(UPDATES_QUEUE_KEY);
};

export const clearOfflineOrdersByType = (type: string) => {
  if (type === 'CREATE_ORDER') {
    localStorage.removeItem(ORDERS_QUEUE_KEY);
  } else if (type === 'UPDATE_STATUS') {
    localStorage.removeItem(UPDATES_QUEUE_KEY);
  }
};
