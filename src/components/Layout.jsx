import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../App.css";

const NAV_CONFIG = {
  Admin: {
    label: "Admin Panel",
    links: [
      { to: "/admin/dashboard", icon: "📊", text: "Dashboard" },
      { to: "/admin/doctors", icon: "🩺", text: "Manage Doctors" },
      { to: "/admin/patients", icon: "🧑‍🤝‍🧑", text: "Manage Patients" },
      { to: "/admin/receptionists", icon: "💼", text: "Manage Receptionists" },
      { to: "/admin/appointments", icon: "📅", text: "All Appointments" },
    ],
  },
  Doctor: {
    label: "Doctor Portal",
    links: [
      { to: "/doctor/dashboard", icon: "📊", text: "Dashboard" },
      { to: "/doctor/appointments", icon: "📅", text: "My Appointments" },
      { to: "/doctor/profile", icon: "👤", text: "My Profile" },
    ],
  },
  Receptionist: {
    label: "Reception Desk",
    links: [
      { to: "/receptionist/dashboard", icon: "📊", text: "Dashboard" },
      { to: "/receptionist/patients", icon: "🧑‍🤝‍🧑", text: "Manage Patients" },
      { to: "/receptionist/appointments", icon: "📅", text: "Appointments" },
    ],
  },
  Patient: {
    label: "Patient Portal",
    links: [
      { to: "/patient/dashboard", icon: "📊", text: "Dashboard" },
      { to: "/patient/book", icon: "📅", text: "Book Appointment" },
      { to: "/patient/records", icon: "📋", text: "My Records" },
      { to: "/patient/profile", icon: "👤", text: "My Profile" },
    ],
  },
};

function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const config = NAV_CONFIG[user.role] || NAV_CONFIG.Patient;

  function getInitials(name) {
    if (!name) return "U";
    return name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo">🏥</div>
            <div className="sidebar-brand-text">
              <span>HMS</span>
              <span>{config.label}</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Navigation</div>
          {config.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-link-icon">{link.icon}</span>
              <span>{link.text}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {getInitials(user.name || user.fullName)}
            </div>
            <div className="sidebar-user-info">
              <span>{user.name || user.fullName}</span>
              <span>{user.role}</span>
            </div>
          </div>
          <button className="sidebar-logout" onClick={handleLogout}>
            <span className="sidebar-link-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">{children}</main>
    </div>
  );
}

export default Layout;
