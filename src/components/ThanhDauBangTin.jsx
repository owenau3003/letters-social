import { initialUsers, POST_TOPICS, studentInfo } from "../data/duLieuMau";
import UserAvatar from "./AnhDaiDien";

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function chuanHoaTimKiem(text) {
  return (text || "")
    .trim()
    .replace(/^@+/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function Header({
  userProfile,
  allUsers = [],
  followedAuthors = [],
  onToggleFollow,
  onOpenUserProfile,
  visibleCount,
  totalCount,
  apiPostCount = 0,
  localPostCount = 0,
  loadingApi = false,
  reloadingApi = false,
  onReloadApi,
  showMap = false,
  onToggleMap,
  stories,
  viewedStories,
  closeFriendAuthors,
  selectedAuthor,
  onSelectAuthor,
  selectedTopic,
  onTopicChange,
  likedOnly,
  onLikedOnlyChange,
  hasActiveFilters,
  onResetFilters,
  showCreateForm,
  onToggleCreateForm,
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
  const normalizedSearch = chuanHoaTimKiem(searchQuery);
  const myHandleLower = (userProfile?.handle || "").toLowerCase();

  const matchedFriends = normalizedSearch
    ? allUsers.filter(user => {
        const nameNorm = chuanHoaTimKiem(user.name);
        const handleNorm = chuanHoaTimKiem(user.handle);
        const roleNorm = chuanHoaTimKiem(user.role);
        return (
          nameNorm.includes(normalizedSearch) ||
          handleNorm.includes(normalizedSearch) ||
          roleNorm.includes(normalizedSearch)
        );
      })
    : allUsers
        .filter(user => (user.handle || "").toLowerCase() !== myHandleLower)
        .slice(0, 5);

  function handleSearchKeyDown(e) {
    if (e.key !== "Enter" || !normalizedSearch || matchedFriends.length === 0) {
      return;
    }
    const exactMatch =
      matchedFriends.find(
        u => chuanHoaTimKiem(u.handle) === normalizedSearch
      ) || matchedFriends[0];
    if (exactMatch && onOpenUserProfile) {
      e.preventDefault();
      onOpenUserProfile(exactMatch.name);
    }
  }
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

      {/* Slim Feed Controls Bar + Bài 2 (Ẩn/hiện Form đăng bài bằng ? :) */}
      <div className="ig-control-bar glass-card">
        <div className="ig-control-info">
          <div className="ig-control-title">
            <h1>Bảng tin ({totalCount} bài viết)</h1>
            <span className="spring-pill">🌸 {studentInfo.greeting}</span>
          </div>
          <p>
            {userProfile?.fullName || studentInfo.fullName}
            {userProfile?.studentId ? ` - ${userProfile.studentId}` : ""}
          </p>
        </div>

        <div className="ig-control-actions">
          <button
            type="button"
            className="btn-tet"
            onClick={onToggleCreateForm}
          >
            {showCreateForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          </button>
          {onReloadApi && (
            <button
              type="button"
              className="profile-secondary-btn"
              onClick={onReloadApi}
              disabled={loadingApi || reloadingApi}
              title="Tải lại bài viết từ JSONPlaceholder REST API"
            >
              {reloadingApi ? "⏳ Đang tải lại..." : "🔄 Tải lại từ API"}
            </button>
          )}
          {onToggleMap && (
            <button
              type="button"
              className="profile-secondary-btn"
              onClick={onToggleMap}
            >
              {showMap ? "🗺️ Ẩn bản đồ" : "🗺️ Hiện bản đồ"}
            </button>
          )}
          <button
            type="button"
            className="profile-secondary-btn"
            onClick={onToggleFeed}
          >
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>
      </div>

      {/* Bài 4 (Lọc chủ đề) + Bài 5C (Chỉ xem bài đã thích) + Bài tập nâng cao (Đếm X/Y & Xóa bộ lọc) */}
      <div className="ig-topic-filter-bar glass-card">
        <div className="topic-filter-controls">
          <div className="topic-select-group">
            <label htmlFor="topic-filter" className="topic-filter-label">
              Chủ đề:
            </label>
            <select
              id="topic-filter"
              className="topic-filter-select"
              value={selectedTopic}
              onChange={e => onTopicChange(e.target.value)}
            >
              {POST_TOPICS.map(topic => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <label className="liked-only-toggle">
            <input
              type="checkbox"
              checked={likedOnly}
              onChange={e => onLikedOnlyChange(e.target.checked)}
            />
            <span>Chỉ xem bài đã thích</span>
          </label>
        </div>

        <div className="topic-filter-summary">
          <span className="feed-showing-count">
            Đang hiển thị <strong>{visibleCount}/{totalCount}</strong> bài viết
          </span>
          {/* Buổi 8 (Nâng cao C): Hiển thị số bài cục bộ & bài API bằng Conditional Rendering */}
          <div className="source-count-group">
            {localPostCount > 0 && (
              <span className="source-count-chip local">
                💾 Cục bộ: <strong>{localPostCount}</strong>
              </span>
            )}
            {apiPostCount > 0 ? (
              <span className="source-count-chip api">
                🌐 API: <strong>{apiPostCount}</strong>
              </span>
            ) : (
              !loadingApi && (
                <span className="source-count-chip api-empty">
                  🌐 API: <strong>0</strong>
                </span>
              )
            )}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              className="pill-btn pill-clear"
              onClick={onResetFilters}
            >
              ✕ Xóa bộ lọc
            </button>
          )}
        </div>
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
          <div className="ig-friend-search-panel glass-card">
            <div className="ig-search-input-wrap">
              <span className="ig-search-prefix" aria-hidden="true">🔍</span>
              <input
                type="text"
                className="ig-search-input ig-search-input-with-icon"
                placeholder="Tìm bạn bè (@username, tên) hoặc bài viết, #hashtag..."
                value={searchQuery}
                onChange={e => onSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  className="ig-search-clear-btn"
                  onClick={() => onSearchChange("")}
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="ig-search-users-section">
              <div className="ig-search-users-head">
                <strong>
                  {normalizedSearch
                    ? `👥 Tài khoản khớp (${matchedFriends.length})`
                    : "✨ Gợi ý tìm bạn bè"}
                </strong>
                <span>Bấm vào tài khoản (hoặc Enter) để mở trang cá nhân</span>
              </div>

              {matchedFriends.length === 0 ? (
                <p className="ig-search-users-empty">
                  Không tìm thấy người dùng nào khớp với “{searchQuery.trim()}”.
                </p>
              ) : (
                <ul className="ig-search-users-list">
                  {matchedFriends.map(user => {
                    const isMe = (user.handle || "").toLowerCase() === myHandleLower;
                    const isFollowing = followedAuthors.includes(user.name);
                    return (
                      <li key={user.handle || user.id} className="ig-search-user-row">
                        <button
                          type="button"
                          className="ig-search-user-main"
                          onClick={() => onOpenUserProfile?.(user.name)}
                        >
                          <UserAvatar
                            src={user.avatarImage}
                            name={user.name}
                            color={user.avatarColor || "#b91c1c"}
                            className="ig-suggest-avatar"
                          />
                          <div className="ig-suggest-meta">
                            <strong>
                              {user.name}
                              {isMe ? " (Bạn)" : ""}
                            </strong>
                            <span>
                              @{user.handle}
                              {user.role ? ` • ${user.role}` : ""}
                            </span>
                          </div>
                        </button>

                        <div className="ig-search-user-actions">
                          {!isMe && onToggleFollow && (
                            <button
                              type="button"
                              className={`ig-follow-btn ${isFollowing ? "following" : ""}`}
                              onClick={() =>
                                onToggleFollow({
                                  author: user.name,
                                  handle: user.handle
                                })
                              }
                            >
                              {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                            </button>
                          )}
                          <button
                            type="button"
                            className="ig-search-open-profile-btn"
                            onClick={() => onOpenUserProfile?.(user.name)}
                            title={`Mở trang cá nhân ${user.name}`}
                          >
                            Xem trang ›
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
