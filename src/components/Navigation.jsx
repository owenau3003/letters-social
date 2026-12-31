import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Trang chủ", icon: "🏠" },
  { to: "/create", label: "Đăng bài", icon: "✍️" },
  { to: "/map", label: "Bản đồ", icon: "🗺️" },
  { to: "/profile", label: "Hồ sơ", icon: "👤" },
  { to: "/about", label: "Giới thiệu", icon: "👨‍💻" },
  { to: "/help", label: "Trợ giúp", icon: "❓" }
];

export default function Navigation({ hasSelectedLocation = false }) {
  return (
    <nav className="nav glass-card" aria-label="Điều hướng SPA chính">
      {navItems.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span aria-hidden="true">{item.icon}</span>
          <span>{item.label}</span>
          {item.to === "/create" && hasSelectedLocation && (
            <span className="nav-loc-dot" title="Đang có vị trí đính kèm từ Bản đồ">
              📍
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
