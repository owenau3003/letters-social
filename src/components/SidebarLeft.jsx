import { studentInfo } from "../data/posts";

function SidebarLeft({
  activeTab,
  onSelectTab,
  showSearch,
  onToggleSearch,
  filterMode,
  onExploreClick,
  onCreateHint,
  postCount
}) {
  return (
    <aside className="ig-nav-rail">
      <div className="ig-nav-inner glass-card">
        {/* Instagram-style Script Brand */}
        <button
          type="button"
          className="ig-brand"
          onClick={() => onSelectTab("feed")}
        >
          <span className="ig-brand-mark" aria-hidden="true">🏮</span>
          <span className="ig-brand-text">
            <span className="ig-brand-script">Letters Social</span>
            <span className="ig-brand-sub">Tết Bính Ngọ 2026</span>
          </span>
        </button>

        {/* Instagram Vertical Icon Menu */}
        <nav className="ig-menu" aria-label="Điều hướng chính">
          <button
            type="button"
            className={`ig-menu-item ${activeTab === "feed" && !showSearch && filterMode === "newest" ? "active" : ""}`}
            onClick={() => onSelectTab("feed")}
          >
            <span className="ig-menu-icon" aria-hidden="true">🏠</span>
            <span className="ig-menu-label">Trang chủ</span>
            <span className="ig-menu-badge">{postCount}</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${showSearch ? "active" : ""}`}
            onClick={onToggleSearch}
          >
            <span className="ig-menu-icon" aria-hidden="true">🔍</span>
            <span className="ig-menu-label">Tìm kiếm</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${activeTab === "feed" && filterMode === "mostLiked" ? "active" : ""}`}
            onClick={onExploreClick}
          >
            <span className="ig-menu-icon" aria-hidden="true">🧭</span>
            <span className="ig-menu-label">Khám phá</span>
          </button>

          <button
            type="button"
            className="ig-menu-item ig-menu-locked"
            onClick={onCreateHint}
            title="Form đăng bài sẽ mở ở Buổi 6"
          >
            <span className="ig-menu-icon" aria-hidden="true">➕</span>
            <span className="ig-menu-label">Tạo bài</span>
            <span className="ig-lock-tag">Buổi 6</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => onSelectTab("profile")}
          >
            <span className="ig-nav-avatar" aria-hidden="true">TT</span>
            <span className="ig-menu-label">Trang cá nhân</span>
          </button>
        </nav>

        {/* Student Stamp at Bottom of Rail */}
        <div className="ig-rail-student">
          <strong>{studentInfo.fullName}</strong>
          <span>MSSV: {studentInfo.studentId}</span>
        </div>
      </div>
    </aside>
  );
}

export default SidebarLeft;
