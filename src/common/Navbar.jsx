import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  logout,
  selectIsAuthenticated,
  selectCurrentUser,
  selectIsAdmin,
} from "../redux/slices/authSlice";
import {
  FiHome,
  FiFileText,
  FiPlusCircle,
  FiUser,
  FiLogOut,
  FiSettings,
} from "react-icons/fi";
import NotificationBell from "../Components/notifications/NotificationBell";
import { toast } from "react-toastify";

const styles = {
  navbar: {
    backgroundColor: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  navContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "64px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
  },
  logoIcon: {
    fontSize: "24px",
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#4CAF50",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  navLink: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#333",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s",
    cursor: "pointer",
    border: "none",
    backgroundColor: "transparent",
  },
  navLinkHover: {
    backgroundColor: "#f0f0f0",
  },
  navLinkActive: {
    backgroundColor: "#E8F5E9",
    color: "#4CAF50",
  },
  primaryButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "white",
    backgroundColor: "#4CAF50",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  adminButton: {
    //backgroundColor: '#f44336',
  },
  userMenu: {
    position: "relative",
  },
  userButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 12px",
    borderRadius: "8px",
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#4CAF50",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "14px",
  },
  dropdown: {
    position: "absolute",
    right: 0,
    top: "100%",
    marginTop: "8px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    minWidth: "180px",
    padding: "8px 0",
  },
  dropdownItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 16px",
    color: "#333",
    fontSize: "14px",
    textDecoration: "none",
    cursor: "pointer",
    transition: "all 0.3s",
    border: "none",
    backgroundColor: "transparent",
    width: "100%",
    textAlign: "left",
  },
  dropdownItemHover: {
    backgroundColor: "#f5f5f5",
  },
  mobileMenu: {
    display: "none",
  },
};

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const isAdmin = useSelector(selectIsAdmin);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  const handleLogout = async () => {
    await dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.navContent}>
          {/* Logo */}
          <Link to="/" style={styles.logo}>
            <span style={styles.logoIcon}>🌾</span>
            <span style={styles.logoText}>Farmer Social</span>
          </Link>

          {/* Navigation Links */}
          <div style={styles.navLinks}>
            {isAuthenticated ? (
              <>
                <Link
                  to="/"
                  style={{
                    ...styles.navLink,
                    ...(isActivePath("/") ? styles.navLinkActive : {}),
                    ...(hoveredLink === "home" && !isActivePath("/")
                      ? styles.navLinkHover
                      : {}),
                  }}
                  onMouseEnter={() => setHoveredLink("home")}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <FiHome size={18} />
                  <span>Home</span>
                </Link>

                <Link
                  to="/my-posts"
                  style={{
                    ...styles.navLink,
                    ...(isActivePath("/my-posts") ? styles.navLinkActive : {}),
                    ...(hoveredLink === "posts" && !isActivePath("/my-posts")
                      ? styles.navLinkHover
                      : {}),
                  }}
                  onMouseEnter={() => setHoveredLink("posts")}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <FiFileText size={18} />
                  <span>My Posts</span>
                </Link>
                

                <Link to="/my-posts" style={styles.primaryButton}>
                  <FiPlusCircle size={18} />
                  <span>Create</span>
                </Link>

                <NotificationBell />

                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    style={{
                      ...styles.primaryButton,
                      ...styles.adminButton,
                    }}
                  >
                    <FiSettings size={18} />
                    <span>Admin</span>
                  </Link>
                )}

                {/* User Dropdown */}
                <div
                  style={styles.userMenu}
                  onMouseEnter={() => setShowDropdown(true)}
                  onMouseLeave={() => setShowDropdown(false)}
                >
                  <button style={styles.userButton}>
                    <div style={styles.avatar}>
                      {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <span>{user?.username}</span>
                  </button>

                  {showDropdown && (
                    <div style={styles.dropdown}>
                      <Link
                        to="/profile"
                        style={{
                          ...styles.dropdownItem,
                          ...(hoveredLink === "profile"
                            ? styles.dropdownItemHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredLink("profile")}
                        onMouseLeave={() => setHoveredLink(null)}
                      >
                        <FiUser size={16} />
                        <span>Profile</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        style={{
                          ...styles.dropdownItem,
                          ...(hoveredLink === "logout"
                            ? styles.dropdownItemHover
                            : {}),
                        }}
                        onMouseEnter={() => setHoveredLink("logout")}
                        onMouseLeave={() => setHoveredLink(null)}
                      >
                        <FiLogOut size={16} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    ...styles.navLink,
                    ...(hoveredLink === "login" ? styles.navLinkHover : {}),
                  }}
                  onMouseEnter={() => setHoveredLink("login")}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  style={styles.primaryButton}
                  className="bg-red-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
