function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SidebarLeft({
  userProfile,
  activeTab,
  onSelectTab,
  showSearch,
  onToggleSearch,
  showCreateForm,
  onOpenCreate,
  unseenPostCount,
  memberCount,
  unreadNotifications,
  darkMode,
  onToggleDarkMode,
  onLogout
}) {
  return (
    <aside className="ig-nav-rail">
      <div className="ig-nav-inner glass-card">
        {/* Instagram-style Script Brand */}
        <button
          type="button"
          className="ig-brand"
          onClick={() => onSelectTab("feed")}
          title="Letters Social - Trang chủ"
        >
          <span className="ig-brand-mark" aria-hidden="true">🏮</span>
          <span className="ig-brand-text">
            <span className="ig-brand-script">Letters Social</span>
            <span className="ig-brand-sub">{userProfile.greeting}</span>
          </span>
        </button>

        {/* Instagram Vertical Icon Menu */}
        <nav className="ig-menu" aria-label="Điều hướng chính">
          <button
            type="button"
            className={`ig-menu-item ${
              activeTab === "feed" && !showSearch && !showCreateForm ? "active" : ""
            }`}
            onClick={() => onSelectTab("feed")}
            title="Trang chủ"
            aria-label="Trang chủ"
          >
            <span className="ig-menu-icon" aria-hidden="true">🏠</span>
            <span className="ig-menu-label">Trang chủ</span>
            {unseenPostCount > 0 && (
              <span className="ig-menu-badge ig-notif-badge">
                {unseenPostCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className={`ig-menu-item ig-menu-hide-mobile ${showSearch ? "active" : ""}`}
            onClick={onToggleSearch}
            title="Tìm kiếm"
            aria-label="Tìm kiếm"
          >
            <span className="ig-menu-icon" aria-hidden="true">🔍</span>
            <span className="ig-menu-label">Tìm kiếm</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${activeTab === "explore" ? "active" : ""}`}
            onClick={() => onSelectTab("explore")}
            title="Khám phá"
            aria-label="Khám phá"
          >
            <span className="ig-menu-icon" aria-hidden="true">🧭</span>
            <span className="ig-menu-label">Khám phá</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${activeTab === "reels" ? "active" : ""}`}
            onClick={() => onSelectTab("reels")}
            title="Reels"
            aria-label="Reels"
          >
            <span className="ig-menu-icon" aria-hidden="true">🎬</span>
            <span className="ig-menu-label">Reels</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ig-menu-hide-mobile ${activeTab === "members" ? "active" : ""}`}
            onClick={() => onSelectTab("members")}
            title="Thành viên"
            aria-label="Thành viên"
          >
            <span className="ig-menu-icon" aria-hidden="true">👥</span>
            <span className="ig-menu-label">Thành viên</span>
            <span className="ig-menu-badge">{memberCount}</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ig-menu-hide-mobile ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => onSelectTab("messages")}
            title="Tin nhắn"
            aria-label="Tin nhắn"
          >
            <span className="ig-menu-icon" aria-hidden="true">💬</span>
            <span className="ig-menu-label">Tin nhắn</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ig-menu-hide-mobile ${activeTab === "notifications" ? "active" : ""}`}
            onClick={() => onSelectTab("notifications")}
            title="Thông báo"
            aria-label="Thông báo"
          >
            <span className="ig-menu-icon" aria-hidden="true">🔔</span>
            <span className="ig-menu-label">Thông báo</span>
            {unreadNotifications > 0 && (
              <span className="ig-menu-badge ig-notif-badge">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            className={`ig-menu-item ${
              activeTab === "create" || (activeTab === "feed" && showCreateForm)
                ? "active"
                : ""
            }`}
            onClick={onOpenCreate}
            title="Tạo bài viết mới"
            aria-label="Tạo bài viết mới"
          >
            <span className="ig-menu-icon" aria-hidden="true">➕</span>
            <span className="ig-menu-label">Tạo bài</span>
          </button>

          <button
            type="button"
            className={`ig-menu-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => onSelectTab("profile")}
            title="Trang cá nhân"
            aria-label="Trang cá nhân"
          >
            {userProfile.avatarImage ? (
              <img
                src={userProfile.avatarImage}
                alt={userProfile.fullName}
                className="ig-nav-avatar ig-nav-avatar-img"
              />
            ) : (
              <span
                className="ig-nav-avatar"
                style={{ background: userProfile.avatarColor || "#b91c1c" }}
                aria-hidden="true"
              >
                {getInitials(userProfile.fullName)}
              </span>
            )}
            <span className="ig-menu-label">Trang cá nhân</span>
          </button>
        </nav>

        {/* Settings + Dark/Light Mode + Student Stamp */}
        <div className="ig-rail-bottom">
          <button
            type="button"
            className={`ig-menu-item ig-menu-hide-mobile ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => onSelectTab("settings")}
            title="Cài đặt & Quyền riêng tư"
            aria-label="Cài đặt"
          >
            <span className="ig-menu-icon" aria-hidden="true">⚙️</span>
            <span className="ig-menu-label">Cài đặt</span>
          </button>

          <button
            type="button"
            className="ig-menu-item ig-theme-toggle-btn"
            onClick={onToggleDarkMode}
            title={darkMode ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối"}
            aria-label={darkMode ? "Giao diện sáng" : "Giao diện tối"}
          >
            <span className="ig-menu-icon" aria-hidden="true">
              {darkMode ? "☀️" : "🌙"}
            </span>
            <span className="ig-menu-label">
              {darkMode ? "Chế độ sáng" : "Chế độ tối"}
            </span>
          </button>

          <button
            type="button"
            className="ig-menu-item ig-logout-btn ig-menu-hide-mobile"
            onClick={onLogout}
            title="Đăng xuất khỏi tài khoản"
            aria-label="Đăng xuất"
          >
            <span className="ig-menu-icon" aria-hidden="true">🚪</span>
            <span className="ig-menu-label">Đăng xuất</span>
          </button>

          <div className="ig-rail-student">
            <strong>{userProfile.fullName}</strong>
            <span>
              {userProfile.studentId
                ? `MSSV: ${userProfile.studentId}`
                : `@${userProfile.handle}`}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default SidebarLeft;
