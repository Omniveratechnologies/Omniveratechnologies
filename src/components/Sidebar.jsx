import { NavLink } from "react-router-dom";
import NavIcon from "./NavIcon";
import { nav } from "../data/content";
import { LogIn, Menu, X } from "lucide-react";

export default function Sidebar({
  open,
  collapsed = false,
  onClose,
  onOpen,
}) {
  return (
    <>
      <aside
        className={`sidebar ${open ? "sidebar-open" : ""} ${
          collapsed ? "sidebar-collapsed" : ""
        } flex flex-col bg-[#05070d] border-r border-white/[0.07]`}
        aria-label="Primary navigation"
      >
        <button
          type="button"
          className="sidebar-close-button"
          onClick={collapsed ? onOpen : onClose}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          aria-expanded={!collapsed}
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>

        <div className="sidebar-logo-wrap">
          <NavLink
            to="/"
            onClick={onClose}
            aria-label="Omnivera home"
            className="flex w-full items-center justify-center"
          >
            <img
              src="/Images/logo.png"
              alt="Omnivera"
              className="sidebar-logo"
            />
          </NavLink>
        </div>

        <div className="sidebar-label">Navigation</div>

        <nav className="sidebar-nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">
                <NavIcon name={item.icon} />
              </span>
              <span className="truncate">{item.label}</span>
              <span className="nav-active-dot" />
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink
            to="/login"
            onClick={onClose}
            className="sidebar-account-link"
          >
            <LogIn size={18} />
            <span>My Account</span>
          </NavLink>

          <div className="sidebar-project-card">
            <div className="project-card-icon">↗</div>
            <div className="min-w-0">
              <strong>Ready to build?</strong>
              <span>Let's make it real.</span>
            </div>
          </div>

          <NavLink
            to="/contact-us"
            onClick={onClose}
            className="sidebar-cta"
          >
            <span>Start a Project</span>
            <span aria-hidden="true">→</span>
          </NavLink>

          <p className="sidebar-quote">
            “Technology should solve problems, not create more of them.”
          </p>
        </div>
      </aside>

      {open && (
        <div
          className="sidebar-overlay fixed inset-0"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
    </>
  );
}
