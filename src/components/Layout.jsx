import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import MobileBottomNav from "./MobileBottomNav";
import { Menu } from "lucide-react";

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const location = useLocation();
  const isStudio = location.pathname === "/login" || location.pathname.startsWith("/studio");

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        if (window.innerWidth >= 1024) setDesktopOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (isStudio) return <Outlet />;

  return (
    <div className="min-h-screen bg-ink text-platinum selection:bg-brand-400/30">
      {/* Global background effects */}
      <div className="site-noise" aria-hidden="true" />
      <div className="site-orb site-orb-one" aria-hidden="true" />
      <div className="site-orb site-orb-two" aria-hidden="true" />

      {/* Desktop sidebar */}
      <Sidebar
        open={mobileOpen}
        collapsed={!desktopOpen}
        onClose={() => {
          setMobileOpen(false);
          if (window.innerWidth >= 1024) setDesktopOpen(false);
        }}
        onOpen={() => {
          setDesktopOpen(true);
          setMobileOpen(false);
        }}
      />

      {/* Main application area */}
      <div className={`app-main-area ${desktopOpen ? "" : "sidebar-collapsed"}`}>

        {/* Mobile fixed header */}
        <header
  className="mobile-header"
  aria-label="Mobile header"
>
  <button
    type="button"
    className="menu-button"
    onClick={() => setMobileOpen(true)}
    aria-label="Open navigation"
    aria-expanded={mobileOpen}
  >
    <Menu size={22} />
  </button>
  <img
    src="/Images/logo.png"
    alt="Omnivera"
    className="mobile-header-logo"
  />
</header>

        {/* Page content */}
        <main className="relative z-10 min-h-screen mobile-page-shell">
          <Outlet />
          <Footer />
        </main>

      </div>

      {/* Keep the bottom navigation outside the scrolling app content so it
          remains fixed to the viewport while only the page content scrolls. */}
      <MobileBottomNav />
    </div>
  );
}
