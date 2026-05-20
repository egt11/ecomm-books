import { Route, Routes } from "react-router"

import PublicLayout from "./layout/PublicLayout"
import LandingPage from "./pages/public/LandingPage"
import Shop from "./pages/public/Shop"
import ProductPage from "./pages/public/ProductPage"
import Cart from "./pages/public/Cart"
import Checkout from "./pages/public/Checkout"
import OrderPlaced from "./pages/public/OrderPlaced"
import UserOrders from "./pages/admin/Orders"
import Address from "./pages/public/Address"
import Login from "./pages/public/Login"
import Register from "./pages/public/Register"

import ProtectedRoute from "./components/ProtectedRoute"
import DashboardLayout from "./layout/DashboardLayout"
import Dashboard from "./pages/admin/Dashboard"
import Products from "./pages/admin/Products"
import Categories from "./pages/admin/Categories"
import Users from "./pages/admin/Users"
import Orders from "./pages/admin/Orders"
import Settings from "./pages/admin/Settings"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:id" element={<ProductPage />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-placed" element={<OrderPlaced />} />
        <Route path="user-orders" element={<UserOrders />} />
        <Route path="address" element={<Address />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<Orders />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  )
}