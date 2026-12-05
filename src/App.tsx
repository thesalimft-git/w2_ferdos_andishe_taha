import Layout from "./Layout"
import DashboardPage from "./pages/DashboardPage"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import HomePage from "./pages/HomePage"
import ProductListPage from "./pages/ProductListPage"
import IsLoggedInProvider from "./context/IsLoggedInProvider"
import ProfilePage from "./pages/ProfilePage"
import PrivateRoute from "./services/PrivateRoute"

export function App() {
  return (
    <Router>
      <IsLoggedInProvider>
        <Layout>
          <Routes>
            {/* private */}
            <Route element={<PrivateRoute />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

            {/* public */}
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/product-list/:restaurantId" element={<ProductListPage />} />
            <Route path="/" element={<HomePage />} />

          </Routes>
        </Layout>
      </IsLoggedInProvider>
    </Router>
  )
}

export default App