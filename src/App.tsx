import Layout from "./Layout"
import DashboardPage from "./pages/DashboardPage"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import HomePage from "./pages/HomePage"
import ProductListPage from "./pages/ProductListPage"
import IsLoggedInProvider from "./context/IsLoggedInProvider"

export function App() {
  return (
    <Router>
      <IsLoggedInProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product-list/:restaurantId/?order=price" element={<ProductListPage />} />

            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </Layout>
      </IsLoggedInProvider>
    </Router>
  )
}

export default App