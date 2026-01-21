import { Routes, Route } from "react-router-dom";
import OrderListPage from "../features/orders/pages/OrderListPage";
import OrderDetailsPage from "../features/orders/pages/OrderDetailsPage";
import CreateOrderPage from "../features/orders/pages/CreateOrderPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<OrderListPage />} />
      <Route path="/orders/:id" element={<OrderDetailsPage />} />
      <Route path="/create" element={<CreateOrderPage />} />
    </Routes>
  );
}
