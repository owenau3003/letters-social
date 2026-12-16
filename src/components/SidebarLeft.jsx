import { studentInfo } from "../data/posts";
import Footer from "./Footer";

function SidebarLeft({ postCount, activeTab, onSelectTab }) {
  return (
    <aside className="sidebar-left">
      <div className="sidebar-card glass-card">
        <div className="brand-block">
          <div className="brand-emblem" aria-hidden="true">
            <span>T</span>
          </div>
          <div className="brand-text">
            <strong>{studentInfo.fullName}</strong>
            <span className="brand-mssv">{studentInfo.studentId}</span>
            <span className="brand-season">✦ Tết Bính Ngọ ✦</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={`nav-item ${activeTab === "feed" ? "active" : ""}`}
            onClick={() => onSelectTab("feed")}
          >
            <span className="nav-label">
              <span aria-hidden="true">🏮</span> Bảng tin
            </span>
            <span className="nav-count">{postCount}</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => onSelectTab("profile")}
          >
            <span className="nav-label">
              <span aria-hidden="true">🧧</span> Trang cá nhân
            </span>
          </button>
        </nav>

        <div className="sidebar-divider" />

        <div className="mini-profile">
          <div className="mini-avatar" aria-hidden="true">
            TT
          </div>
          <div className="mini-profile-info">
            <strong>{studentInfo.shortName}</strong>
            <span>{studentInfo.handle}</span>
          </div>
        </div>

        <Footer />
      </div>
    </aside>
  );
}

export default SidebarLeft;
