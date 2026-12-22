import { useMemo, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function chuanHoaChuoi(text) {
  return (text || "")
    .trim()
    .replace(/^@+/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function ExploreView({
  posts,
  users = [],
  currentHandle = "",
  followedAuthors = [],
  onToggleFollow,
  initialTag,
  onClearInitialTag,
  onOpenDetail,
  onOpenAuthorProfile
}) {
  const [query, setQuery] = useState(initialTag || "");

  const trendingTags = useMemo(() => {
    const counts = new Map();
    for (const post of posts) {
      const matches = (post.hashtag || "").match(/#[\p{L}\p{N}_]+/gu) || [];
      for (const tag of matches) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [posts]);

  const normalized = query.trim().toLowerCase();
  const normalizedUserQuery = chuanHoaChuoi(query);
  const myHandleLower = (currentHandle || "").toLowerCase();

  const matchedUsers = useMemo(() => {
    if (!normalizedUserQuery || query.trim().startsWith("#")) return [];
    return users.filter(user => {
      return (
        chuanHoaChuoi(user.name).includes(normalizedUserQuery) ||
        chuanHoaChuoi(user.handle).includes(normalizedUserQuery) ||
        chuanHoaChuoi(user.role).includes(normalizedUserQuery)
      );
    });
  }, [users, normalizedUserQuery, query]);

  const filtered = useMemo(() => {
    const cleanNoAt = normalized.replace(/^@+/, "");
    const list = posts.filter(post => {
      if (!normalized) return true;
      return (
        post.content.toLowerCase().includes(normalized) ||
        post.author.toLowerCase().includes(normalized) ||
        (post.handle || "").toLowerCase().includes(cleanNoAt) ||
        (post.hashtag || "").toLowerCase().includes(normalized)
      );
    });
    return [...list].sort((a, b) => b.likes - a.likes);
  }, [posts, normalized]);

  function handleSelectTag(tag) {
    if (query.trim().toLowerCase() === tag.toLowerCase()) {
      setQuery("");
      if (onClearInitialTag) onClearInitialTag();
    } else {
      setQuery(tag);
    }
  }

  return (
    <section className="ig-explore glass-card" aria-label="Khám phá bài viết nổi bật">
      <div className="explore-head">
        <div>
          <h1>🧭 Khám phá</h1>
          <p>Khám phá các bài viết nổi bật và xu hướng hashtag lớp Ứng dụng Web</p>
        </div>
        <span className="spring-pill">🔥 {filtered.length} kết quả</span>
      </div>

      <div className="explore-search-row">
        <input
          type="text"
          className="ig-search-input"
          placeholder="Tìm bạn bè (@username, tên), bài viết hoặc #hashtag..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && matchedUsers.length > 0) {
              const exact =
                matchedUsers.find(
                  u => chuanHoaChuoi(u.handle) === normalizedUserQuery
                ) || matchedUsers[0];
              if (exact) {
                e.preventDefault();
                onOpenAuthorProfile(exact.name);
              }
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="composer-secondary-btn"
            onClick={() => {
              setQuery("");
              if (onClearInitialTag) onClearInitialTag();
            }}
          >
            Xóa lọc
          </button>
        )}
      </div>

      {/* Matched Accounts in Explore Search */}
      {matchedUsers.length > 0 && (
        <div className="explore-users-box">
          <div className="ig-search-users-head">
            <strong>👥 Bạn bè phù hợp ({matchedUsers.length})</strong>
            <span>Bấm để mở trang cá nhân</span>
          </div>
          <ul className="ig-search-users-list">
            {matchedUsers.map(user => {
              const isMe = (user.handle || "").toLowerCase() === myHandleLower;
              const isFollowing = followedAuthors.includes(user.name);
              return (
                <li key={user.handle || user.id} className="ig-search-user-row">
                  <button
                    type="button"
                    className="ig-search-user-main"
                    onClick={() => onOpenAuthorProfile(user.name)}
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
                          onToggleFollow({ author: user.name, handle: user.handle })
                        }
                      >
                        {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                      </button>
                    )}
                    <button
                      type="button"
                      className="ig-search-open-profile-btn"
                      onClick={() => onOpenAuthorProfile(user.name)}
                    >
                      Xem trang ›
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Trending Hashtags */}
      <div className="explore-tags" aria-label="Hashtag thịnh hành">
        {trendingTags.map(([tag, count]) => {
          const isActive = query.trim().toLowerCase() === tag.toLowerCase();
          return (
            <button
              key={tag}
              type="button"
              className={`pill-btn ${isActive ? "active" : ""}`}
              onClick={() => handleSelectTag(tag)}
            >
              {tag} <small>({count})</small>
            </button>
          );
        })}
      </div>

      {/* Explore Mosaic Grid */}
      {filtered.length === 0 ? (
        <div className="ig-notif-empty">
          <span className="empty-icon" aria-hidden="true">🧭</span>
          <p>Không tìm thấy bài viết nào khớp với “{query}”.</p>
        </div>
      ) : (
        <div className="explore-mosaic">
          {filtered.map((post, idx) => {
            const firstImage =
              (Array.isArray(post.images) && post.images[0]) || post.image;
            const hasMulti =
              Array.isArray(post.images) && post.images.length > 1;
            const isFeatured = idx === 0 && filtered.length >= 4 && !normalized;

            return (
              <div
                key={post.id}
                className={`explore-tile-wrap ${isFeatured ? "featured" : ""}`}
              >
                <button
                  type="button"
                  className="explore-tile"
                  onClick={() => onOpenDetail(post.id)}
                  title={`Xem bài viết của ${post.author}`}
                >
                  {firstImage ? (
                    <img
                      src={firstImage}
                      alt={post.imageAlt || post.content}
                      className={post.imageFilter ? `filter-${post.imageFilter}` : ""}
                    />
                  ) : (
                    <div className={`ig-grid-quote theme-${post.cardTheme || "crimson"}`}>
                      <p>{post.content}</p>
                    </div>
                  )}

                  {hasMulti && (
                    <span className="explore-multi-badge" title="Nhiều ảnh">
                      ❏ {post.images.length}
                    </span>
                  )}

                  <div className="ig-grid-overlay explore-overlay">
                    <span>♥ {post.likes}</span>
                    <span>
                      💬 {post.commentList ? post.commentList.length : post.comments ?? 0}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className="explore-tile-author"
                  onClick={() => onOpenAuthorProfile(post.author)}
                >
                  @{post.handle || "udw"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ExploreView;
