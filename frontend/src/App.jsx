import { Route, Routes } from "react-router"

import PublicLayout from "./layout/PublicLayout"
import LandingPage from "./pages/public/LandingPage"
import Shop from "./pages/public/Shop"
import Login from "./pages/public/Login"
import Register from "./pages/public/Register"

import DashboardLayout from "./layout/DashboardLayout"
import Dashboard from "./pages/admin/Dashboard"
import Products from "./pages/admin/Products"
import Users from "./pages/admin/Users"
import Orders from "./pages/admin/Orders"
import Settings from "./pages/admin/Settings"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="products" element={<Shop />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="users" element={<Users />} />
        <Route path="orders" element={<Orders />} />
        <Route path="settings" element={<Settings />} />
      </Route>

    </Routes>
  )
}