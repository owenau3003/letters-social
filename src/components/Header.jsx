import { studentInfo } from "../data/posts";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Header({
  posts,
  selectedAuthor,
  onSelectAuthor,
  showFeed,
  onToggleFeed,
  showSearch,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterChange
}) {
  return (
    <header className="ig-feed-header">
      {/* Instagram Stories Row */}
      <div className="ig-stories glass-card" aria-label="Tin nổi bật lớp học">
        <button
          type="button"
          className={`story-item ${selectedAuthor === null ? "active" : ""}`}
          onClick={() => onSelectAuthor(null)}
        >
          <span className="story-ring story-ring-self">
            <span className="story-avatar story-avatar-self">TT</span>
            <span className="story-plus" aria-hidden="true">+</span>
          </span>
          <span className="story-name">{studentInfo.shortName} (Tất cả)</span>
        </button>

        {posts.map(post => (
          <button
            key={post.id}
            type="button"
            className={`story-item ${selectedAuthor === post.author ? "active" : ""}`}
            onClick={() =>
              onSelectAuthor(selectedAuthor === post.author ? null : post.author)
            }
          >
            <span className="story-ring">
              <span
                className="story-avatar"
                style={{ background: post.avatarColor || "#b91c1c" }}
              >
                {getInitials(post.author)}
              </span>
            </span>
            <span className="story-name">{post.shortName || post.author}</span>
          </button>
        ))}
      </div>

      {/* Slim Feed Controls Bar */}
      <div className="ig-control-bar glass-card">
        <div className="ig-control-info">
          <div className="ig-control-title">
            <h1>Bảng tin ({posts.length} bài viết)</h1>
            <span className="spring-pill">🌸 {studentInfo.greeting}</span>
          </div>
          <p>
            {studentInfo.fullName} - {studentInfo.studentId} • Buổi 5
          </p>
        </div>

        <button type="button" className="btn-tet" onClick={onToggleFeed}>
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
      </div>

      {/* Filter Pills + Optional Search */}
      <div className="ig-filter-strip">
        <div className="filter-pills">
          <button
            type="button"
            className={`pill-btn ${filterMode === "newest" ? "active" : ""}`}
            onClick={() => onFilterChange("newest")}
          >
            Mới nhất
          </button>
          <button
            type="button"
            className={`pill-btn ${filterMode === "mostLiked" ? "active" : ""}`}
            onClick={() => onFilterChange("mostLiked")}
          >
            Nhiều thích
          </button>
          <button
            type="button"
            className={`pill-btn ${filterMode === "withImage" ? "active" : ""}`}
            onClick={() => onFilterChange("withImage")}
          >
            Có ảnh
          </button>
          {selectedAuthor && (
            <button
              type="button"
              className="pill-btn pill-clear"
              onClick={() => onSelectAuthor(null)}
            >
              ✕ {selectedAuthor}
            </button>
          )}
        </div>

        {showSearch && (
          <input
            type="text"
            className="ig-search-input"
            placeholder="Tìm theo tên hoặc nội dung bài viết..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            autoFocus
          />
        )}
      </div>
    </header>
  );
}

export default Header;
