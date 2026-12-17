import { initialUsers, studentInfo } from "../data/duLieuMau";
import UserAvatar from "./AnhDaiDien";

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Header({
  userProfile,
  posts,
  stories,
  viewedStories,
  closeFriendAuthors,
  selectedAuthor,
  onSelectAuthor,
  onOpenStory,
  onOpenCreateStory,
  onOpenLive,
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
          className="story-item"
          onClick={onOpenCreateStory}
          title="Đăng tin mới (24h)"
        >
          <span className="story-ring story-ring-self">
            {userProfile?.avatarImage ? (
              <img
                src={userProfile.avatarImage}
                alt={userProfile.fullName}
                className="story-avatar ig-avatar-cover"
              />
            ) : (
              <span
                className="story-avatar story-avatar-self"
                style={
                  userProfile?.avatarColor
                    ? { background: userProfile.avatarColor }
                    : undefined
                }
              >
                {getInitials(userProfile?.fullName || studentInfo.fullName)}
              </span>
            )}
            <span className="story-plus" aria-hidden="true">+</span>
          </span>
          <span className="story-name">Tạo tin</span>
        </button>

        {/* Instagram LIVE Broadcast Ring */}
        <button
          type="button"
          className="story-item"
          onClick={() => onOpenLive && onOpenLive(false)}
          title="Xem phát trực tiếp của Phạm Thu Hà"
        >
          <span className="story-ring story-ring-live">
            <UserAvatar
              src={initialUsers[3]?.avatarImage}
              name="Phạm Thu Hà"
              color="#b45309"
              className="story-avatar"
            />
            <span className="story-live-tag">LIVE</span>
          </span>
          <span className="story-name">Thu Hà 🔴</span>
        </button>

        {stories.map((post, index) => {
          const isSeen = viewedStories.includes(post.storyKey || post.author);
          const isCloseFriendStory =
            Boolean(post.isCloseFriends) ||
            (Array.isArray(closeFriendAuthors) &&
              closeFriendAuthors.includes(post.author) &&
              index % 2 === 1);
          return (
            <button
              key={post.storyKey || post.author}
              type="button"
              className={`story-item ${selectedAuthor === post.author ? "active" : ""}`}
              onClick={() => onOpenStory(index)}
              title={`Xem tin của ${post.author}${isCloseFriendStory ? " (Bạn thân)" : ""}`}
            >
              <span
                className={`story-ring ${
                  isSeen ? "seen" : isCloseFriendStory ? "close-friend" : ""
                }`}
              >
                <UserAvatar
                  src={post.avatarImage}
                  name={post.author}
                  color={post.avatarColor || "#b91c1c"}
                  className="story-avatar"
                />
              </span>
              <span className="story-name">{post.shortName || post.author}</span>
            </button>
          );
        })}
      </div>

      {/* Slim Feed Controls Bar */}
      <div className="ig-control-bar glass-card">
        <div className="ig-control-info">
          <div className="ig-control-title">
            <h1>Bảng tin ({posts.length} bài viết)</h1>
            <span className="spring-pill">🌸 {studentInfo.greeting}</span>
          </div>
          <p>
            {userProfile?.fullName || studentInfo.fullName} -{" "}
            {userProfile?.studentId || studentInfo.studentId}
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
          <button
            type="button"
            className={`pill-btn ${filterMode === "following" ? "active" : ""}`}
            onClick={() => onFilterChange("following")}
          >
            Đang theo dõi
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
            placeholder="Tìm theo tên, hashtag hoặc nội dung bài viết..."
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
