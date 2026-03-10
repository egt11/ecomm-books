import { Route, Routes } from "react-router"
import PublicLayout from "./layout/PublicLayout"
import LandingPage from "./pages/public/LandingPage"
import Products from "./pages/public/Products"
import Login from "./pages/public/Login"
import Register from "./pages/public/Register"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="products" element={<Products />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>


    </Routes>
  )
}