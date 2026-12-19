
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ScanSearch,
  History,
  ShieldCheck,
  Info,
  Shield
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "New Scan", path: "/scan", icon: ScanSearch },
  { name: "Scan History", path: "/history", icon: History },
  { name: "How It Works", path: "/how-it-works", icon: ShieldCheck },
  { name: "About", path: "/about", icon: Info }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Shield size={25} />
        </div>
        <div>
          <h2>PhishGuard</h2>
          <span>SECURITY CENTER</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="protection-card">
          <ShieldCheck size={22} />
          <strong>Stay Protected</strong>
          <p>Check suspicious messages and links before trusting them.</p>
        </div>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          PhishGuard Security
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
