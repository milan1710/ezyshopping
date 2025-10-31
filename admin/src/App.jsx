import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import OrderList from "./pages/Order";
import ProductManager from "./pages/Product";
import StaffManager from "./pages/Staff";
import UserManager from "./pages/User";
import Login from "./pages/Login";
import Setup from "./pages/setup";
import Categories from "./pages/Categories";
import Statuses from "./pages/Statuses";
import StoreSettings from "./pages/StoreSetting";
import OrderDetails from "./pages/OrderDetails";
import RequireAuth from "./components/RequireAuth";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes - wrap with RequireAuth */}
        <Route path="/" element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        } />

        <Route path="/order" element={
          <RequireAuth>
            <OrderList />
          </RequireAuth>
        } />

        <Route path="/orders/:id" element={
          <RequireAuth>
            <OrderDetails />
          </RequireAuth>
        } />

        <Route path="/products/:id" element={
          <RequireAuth>
            <ProductManager />
          </RequireAuth>
        } />

        <Route path="/product" element={
          <RequireAuth>
            <ProductManager />
          </RequireAuth>
        } />

        <Route path="/setup/staff" element={
          <RequireAuth>
            <StaffManager />
          </RequireAuth>
        } />

        <Route path="/users" element={
          <RequireAuth>
            <UserManager />
          </RequireAuth>
        } />

        <Route path="/setup" element={
          <RequireAuth>
            <Setup />
          </RequireAuth>
        } />

        <Route path="/setup/categories" element={
          <RequireAuth>
            <Categories />
          </RequireAuth>
        } />

        <Route path="/setup/statuses" element={
          <RequireAuth>
            <Statuses />
          </RequireAuth>
        } />

        <Route path="/setup/setting" element={
          <RequireAuth>
            <StoreSettings />
          </RequireAuth>
        } />

        {/* Fallback: if no route matched, you can add a 404 or redirect to / */}
      </Routes>
    </Router>
  );
}

export default App;
