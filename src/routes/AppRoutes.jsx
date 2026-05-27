import { Suspense, lazy } from "react";
import { HashRouter, Route, Routes, Outlet, Navigate } from "react-router-dom";

import Loader from "../components/common/Loader";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const Home = lazy(() => import("../page/user/Home"));
// const Products = lazy(() => import("../pages/user/Products"));
// const ProductDetails = lazy(() => import("../pages/user/ProductDetails"));
// const Cart = lazy(() => import("../pages/user/Cart"));
// const Login = lazy(() => import("../pages/auth/Login"));

// const Dashboard = lazy(() => import("../pages/admin/Dashboard"));

const UserLayout = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

const AdminLayout = () => {
  return (
    <div className="flex">
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const Routing = () => {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />

        {/* <Route path="/products" element={<Products />} /> */}

        {/* <Route path="/products/:id" element={<ProductDetails />} /> */}

        {/* <Route path="/cart" element={<Cart />} /> */}
      </Route>

      {/* <Route path="/login" element={<Login />} /> */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* <Route path="dashboard" element={<Dashboard />} /> */}
      </Route>
    </Routes>
  );
};

const AppRoutes = () => {
  return (
    <HashRouter>
      <Suspense fallback={<Loader />}>
        <Routing />
      </Suspense>
    </HashRouter>
  );
};

export default AppRoutes;
