
import { Outlet, useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
import Sidebar from "./Sidebar";

const pageTitles = {
  "/": "Dashboard",
  "/scan": "New Scan",
  "/history": "Scan History",
  "/how-it-works": "How It Works",
  "/about": "About PhishGuard"
};

function Layout() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "PhishGuard";

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-area">
        <header className="topbar">
          <div>
            <p className="topbar-caption">SECURITY WORKSPACE</p>
            <h3>{title}</h3>
          </div>

          <div className="topbar-actions">
            <span className="workspace-status">
              <span className="status-dot"></span>
              Workspace Active
            </span>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="user-avatar">PG</div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
