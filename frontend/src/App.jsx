import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AIAssistant from "./pages/AIAssistant";
import Orders from "./pages/Orders";
import ProductInfo from "./pages/ProductInfo";
import Products from "./pages/Products";
import CustomerSupport from "./pages/CustomerSupport";
import Complaints from "./pages/Complaints";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* CUSTOMER PAGES */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/chat"
          element={<AIAssistant />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/product-info"
          element={<ProductInfo />}
        />

        <Route
          path="/customer-support"
          element={<CustomerSupport />}
        />

        <Route
          path="/complaints"
          element={<Complaints />}
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* UNKNOWN URL */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;