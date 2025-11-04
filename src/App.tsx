import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from './Components/Context';

import Layout from "./Components/Layout";
import Dashboard from "./Components/Dashboard";
import OrderManagement from "./Components/OrderManagement";
import Inventory from "./Components/Inventory";
import Subscription from "./Components/Subscription";
import Delivery from "./Components/Delivery";
import Settings from "./Components/Settings/Settings";
import Transactions from "./Components/Transactions";
import NotificationPage from "./Components/NotificationPage";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="subscription" element={<Subscription />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="delivery" element={<Delivery />} />
            <Route path="settings" element={<Settings />} />
            <Route path="notification" element={<NotificationPage />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
