import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function FollowListModal({
  title,
  users,
  followedAuthors,
  onToggleFollow,
  onSelectProfile,
  onClose
}) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const q = search.trim().toLowerCase();
  const filtered = users.filter(
    user =>
      !q ||
      user.name.toLowerCase().includes(q) ||
      user.handle.toLowerCase().includes(q)
  );

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="ig-follow-modal glass-card" onClick={e => e.stopPropagation()}>
        <div className="edit-modal-head">
          <h2>{title} ({users.length})</h2>
          <button
            type="button"
            className="composer-collapse-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        <div className="follow-modal-search">
          <input
            type="text"
            className="ig-search-input"
            placeholder="Tìm kiếm..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            autoFocus
          />
        </div>

        <ul className="follow-modal-list">
          {filtered.length === 0 ? (
            <li className="ig-no-comments">Không có người dùng nào phù hợp.</li>
          ) : (
            filtered.map(user => {
              const isFollowing = followedAuthors.includes(user.name);
              return (
                <li key={user.id} className="follow-modal-item">
                  <button
                    type="button"
                    className="ig-suggest-user ig-suggest-user-btn"
                    onClick={() => {
                      onSelectProfile(user.name);
                      onClose();
                    }}
                  >
                    <UserAvatar
                      src={user.avatarImage}
                      name={user.name}
                      color={user.avatarColor || "#b91c1c"}
                      className="ig-suggest-avatar"
                    />
                    <div className="ig-suggest-meta">
                      <strong>{user.name}</strong>
                      <span>@{user.handle} • {user.role}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`mobile-follow-pill follow-modal-btn ${isFollowing ? "following" : ""}`}
                    onClick={() =>
                      onToggleFollow({
                        author: user.name,
                        avatarColor: user.avatarColor
                      })
                    }
                  >
                    {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}

export default FollowListModal;
