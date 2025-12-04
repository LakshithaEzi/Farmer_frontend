import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser } from "./redux/slices/authSlice";
import { selectIsAdmin, selectIsAuthenticated, selectAuthLoading } from "./redux/slices/authSlice";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Navbar from "./common/Navbar";
import PrivateRoute from "./Components/auth/PrivateRoute";
import LoadingSpinner from "./common/LoadingSpinner";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyPosts from "./pages/MyPosts";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PendingPostsPage from "./pages/admin/PendingPostsPage";
import "./index.css";

// Admin Auto-Redirect Component
function AdminAutoRedirect({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = useSelector(selectIsAdmin);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);

  useEffect(() => {
    if (!loading && isAuthenticated && isAdmin) {
      const publicRoutes = ['/', '/login', '/register'];
      if (publicRoutes.includes(location.pathname)) {
        navigate('/admin/dashboard', { replace: true });
      }
    }
  }, [loading, isAuthenticated, isAdmin, location.pathname, navigate]);

  return children;
}

function App() {
  const dispatch = useDispatch();
  const [initialCheckDone, setInitialCheckDone] = React.useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    
    if (token) {
      console.log("🔄 Token found, fetching user data...");
      
      dispatch(getCurrentUser())
        .unwrap()
        .then(() => {
          console.log("✅ User data loaded successfully");
        })
        .catch((error) => {
          console.error("❌ Failed to get user data:", error);
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        })
        .finally(() => {
          setInitialCheckDone(true);
        });
    } else {
      console.log("ℹ️ No token found");
      setInitialCheckDone(true);
    }
  }, [dispatch]);

  if (!initialCheckDone) {
    return <LoadingSpinner />;
  }

  return (
    <BrowserRouter>
      <AdminAutoRedirect>
        <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/my-posts"
              element={
                <PrivateRoute>
                  <MyPosts />
                </PrivateRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <PrivateRoute adminOnly>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/pending-posts"
              element={
                <PrivateRoute adminOnly>
                  <PendingPostsPage />
                </PrivateRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </AdminAutoRedirect>
    </BrowserRouter>
  );
}

export default App;