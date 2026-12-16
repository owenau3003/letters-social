import { studentInfo } from "../data/posts";

function Header({ postCount, showFeed, onToggleFeed, activeTab }) {
  return (
    <header className="feed-topbar glass-card">
      <div className="topbar-left">
        <div className="topbar-title-row">
          <h1>
            {activeTab === "feed"
              ? `Bảng tin (${postCount} bài viết)`
              : "Trang cá nhân"}
          </h1>
          <span className="spring-pill">🌸 Xuân 2026</span>
        </div>
        <p className="topbar-subtitle">
          {studentInfo.fullName} - {studentInfo.studentId} • Buổi 5
        </p>
      </div>

      {activeTab === "feed" && (
        <button className="btn-primary" onClick={onToggleFeed}>
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
      )}
    </header>
  );
}

export default Header;
