import { useState } from "react";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function PostCard({ post, onLike }) {
  const [saved, setSaved] = useState(false);
  console.log("Render PostCard:", post.id);

  return (
    <article className="ig-post glass-card">
      {/* Instagram Post Header */}
      <div className="ig-post-header">
        <div className="ig-post-user">
          <span className="ig-mini-ring" aria-hidden="true">
            <span
              className="ig-post-avatar"
              style={{ background: post.avatarColor || "#b91c1c" }}
            >
              {getInitials(post.author)}
            </span>
          </span>
          <div className="ig-post-user-meta">
            <div className="ig-post-name-line">
              <strong>{post.author}</strong>
              <span className="ig-dot">•</span>
              <span className="ig-time">{post.time}</span>
            </div>
            <span className="ig-location">
              @{post.handle || "udw"} • Lớp Ứng dụng Web
            </span>
          </div>
        </div>
        <span className="ig-post-index" aria-hidden="true">
          🧧 #{post.id}
        </span>
      </div>

      {/* Edge-to-edge Visual Media or Aesthetic Tết Quote Canvas */}
      {post.image ? (
        <div className="ig-post-media" onDoubleClick={() => onLike(post.id)}>
          <img src={post.image} alt={post.imageAlt || post.content} />
        </div>
      ) : (
        <div
          className={`ig-quote-canvas theme-${post.cardTheme || "crimson"}`}
          onDoubleClick={() => onLike(post.id)}
        >
          <span className="quote-ornament-top" aria-hidden="true">
            ✦ Xuân Bính Ngọ 2026 ✦
          </span>
          <p className="quote-text">“{post.content}”</p>
          <span className="quote-author">— {post.author} —</span>
        </div>
      )}

      {/* Instagram Action Bar */}
      <div className="ig-post-actions">
        <div className="ig-action-left">
          <button
            type="button"
            className="ig-like-btn"
            onClick={() => onLike(post.id)}
            aria-label={`Thích bài viết của ${post.author}`}
          >
            <span className="ig-heart-icon" aria-hidden="true">♥</span>
            <span>Thích</span>
          </button>

          <span className="ig-icon-static" title="Bình luận" aria-hidden="true">
            💬 {post.comments ?? 0}
          </span>
          <span className="ig-icon-static" title="Chia sẻ" aria-hidden="true">
            ✈️
          </span>
        </div>

        <button
          type="button"
          className={`ig-bookmark-btn ${saved ? "saved" : ""}`}
          onClick={() => setSaved(prev => !prev)}
          aria-label={saved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
          title={saved ? "Đã lưu" : "Lưu bài viết"}
        >
          {saved ? "🔖 Đã lưu" : "📑 Lưu"}
        </button>
      </div>

      {/* Instagram Likes & Caption */}
      <div className="ig-post-body">
        <p className="ig-likes-line">
          <strong>{post.likes} lượt thích</strong>
        </p>
        <p className="ig-caption">
          <strong>{post.handle || post.author}</strong> {post.content}{" "}
          <span className="ig-hashtag">{post.hashtag}</span>
        </p>
        <p className="ig-comments-hint">
          Xem tất cả {post.comments ?? 0} bình luận • {post.time}
        </p>
      </div>
    </article>
  );
}

export default PostCard;
