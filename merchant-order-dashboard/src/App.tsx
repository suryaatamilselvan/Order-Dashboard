import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { useOfflineSync } from "./features/orders/hooks/useOfflineSync";

export default function App() {
  useOfflineSync();
  
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
