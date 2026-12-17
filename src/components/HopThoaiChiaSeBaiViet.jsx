import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function SharePostModal({
  post,
  users,
  onSendPostToUser,
  onCopyLink,
  onClose
}) {
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");
  const [sentHandles, setSentHandles] = useState([]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!post) return null;

  const q = search.trim().toLowerCase();
  const filtered = users.filter(
    u =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.handle.toLowerCase().includes(q)
  );

  function handleSend(user) {
    if (sentHandles.includes(user.handle)) return;
    onSendPostToUser(user, post, note.trim());
    setSentHandles(prev => [...prev, user.handle]);
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chia sẻ bài viết qua tin nhắn"
      onClick={onClose}
    >
      <div className="ig-follow-modal glass-card" onClick={e => e.stopPropagation()}>
        <div className="edit-modal-head">
          <h2>✈️ Chia sẻ bài viết</h2>
          <button
            type="button"
            className="composer-collapse-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        {/* Mini Shared Post Preview */}
        <div className="share-post-preview">
          <div className="share-preview-meta">
            <strong>@{post.handle || "udw"}</strong>
            <p>{post.content}</p>
          </div>
        </div>

        <div className="follow-modal-search">
          <input
            type="text"
            className="ig-search-input"
            placeholder="Tìm bạn bè để gửi..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            autoFocus
          />
        </div>

        <input
          type="text"
          className="composer-input"
          placeholder="Viết lời nhắn kèm theo (không bắt buộc)..."
          value={note}
          onChange={e => setNote(e.target.value)}
          maxLength={120}
          style={{ marginBottom: "10px" }}
        />

        <ul className="follow-modal-list">
          {filtered.map(user => {
            const sent = sentHandles.includes(user.handle);
            return (
              <li key={user.id} className="follow-modal-item">
                <div className="ig-suggest-user">
                  <UserAvatar
                    src={user.avatarImage}
                    name={user.name}
                    color={user.avatarColor}
                    className="ig-suggest-avatar"
                  />
                  <div className="ig-suggest-meta">
                    <strong>{user.name}</strong>
                    <span>@{user.handle}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className={`mobile-follow-pill follow-modal-btn ${sent ? "following" : ""}`}
                  onClick={() => handleSend(user)}
                  disabled={sent}
                >
                  {sent ? "✓ Đã gửi" : "Gửi"}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="share-modal-footer">
          <button
            type="button"
            className="composer-secondary-btn"
            onClick={() => {
              onCopyLink(post);
              onClose();
            }}
          >
            🔗 Sao chép nội dung
          </button>
          <button type="button" className="btn-tet btn-tet-sm" onClick={onClose}>
            Xong
          </button>
        </div>
      </div>
    </div>
  );
}

export default SharePostModal;
