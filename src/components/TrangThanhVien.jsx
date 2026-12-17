import { useState } from "react";
import UserAvatar from "./AnhDaiDien";

function MembersView({
  users,
  posts,
  followedAuthors,
  onToggleFollow,
  onSelectAuthor,
  onOpenUserProfile
}) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all"); // "all" | "following" | "discover"

  const q = search.trim().toLowerCase();
  const filteredUsers = users.filter(user => {
    const isFollowing = followedAuthors.includes(user.name);
    if (tab === "following" && !isFollowing) return false;
    if (tab === "discover" && isFollowing) return false;
    if (!q) return true;
    return (
      user.name.toLowerCase().includes(q) ||
      user.handle.toLowerCase().includes(q) ||
      user.role.toLowerCase().includes(q) ||
      user.status.toLowerCase().includes(q)
    );
  });

  return (
    <section className="ig-members glass-card" aria-label="Danh sách thành viên">
      <div className="ig-members-head">
        <div>
          <h1>👥 Danh sách thành viên ({users.length})</h1>
          <p>Kết nối, theo dõi và xem bài viết từ bạn bè trong lớp Ứng dụng Web</p>
        </div>
        <span className="spring-pill">
          Đang theo dõi {followedAuthors.length}/{users.length}
        </span>
      </div>

      <div className="ig-members-controls">
        <input
          type="text"
          className="ig-search-input"
          placeholder="Tìm theo tên, @handle, vai trò..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="filter-pills">
          <button
            type="button"
            className={`pill-btn ${tab === "all" ? "active" : ""}`}
            onClick={() => setTab("all")}
          >
            Tất cả ({users.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === "following" ? "active" : ""}`}
            onClick={() => setTab("following")}
          >
            Đang theo dõi ({followedAuthors.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === "discover" ? "active" : ""}`}
            onClick={() => setTab("discover")}
          >
            Gợi ý mới ({Math.max(0, users.length - followedAuthors.length)})
          </button>
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="ig-notif-empty">
          <span className="empty-icon" aria-hidden="true">🔍</span>
          <p>Không tìm thấy thành viên nào phù hợp.</p>
        </div>
      ) : (
        <div className="ig-members-grid">
          {filteredUsers.map(user => {
            const isFollowing = followedAuthors.includes(user.name);
            const userPostCount = posts.filter(p => p.author === user.name).length;
            const followerCount = user.followers + (isFollowing ? 1 : 0);

            return (
              <article key={user.id} className="member-card">
                <button
                  type="button"
                  className="member-card-top ig-user-link-btn"
                  onClick={() => onOpenUserProfile && onOpenUserProfile(user.name)}
                  title={`Xem trang cá nhân ${user.name}`}
                >
                  <span className="ig-mini-ring member-ring" aria-hidden="true">
                    <UserAvatar
                      src={user.avatarImage}
                      name={user.name}
                      color={user.avatarColor}
                      className="ig-post-avatar"
                    />
                  </span>
                  <div className="member-card-identity">
                    <strong>{user.name}</strong>
                    <span className="member-handle">@{user.handle}</span>
                    <span className="member-role">{user.role}</span>
                  </div>
                </button>

                <p className="member-bio">{user.bio}</p>

                <div className="member-meta-row">
                  <span>📝 {userPostCount} bài viết</span>
                  <span>👥 {followerCount} người theo dõi</span>
                </div>

                <div className="member-card-actions">
                  <button
                    type="button"
                    className={`member-follow-btn ${isFollowing ? "following" : ""}`}
                    onClick={() =>
                      onToggleFollow({
                        author: user.name,
                        avatarColor: user.avatarColor
                      })
                    }
                  >
                    {isFollowing ? "✓ Đang theo dõi" : "+ Theo dõi"}
                  </button>
                  <button
                    type="button"
                    className="composer-secondary-btn member-posts-btn"
                    onClick={() => onSelectAuthor(user.name)}
                  >
                    Xem bài
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default MembersView;
