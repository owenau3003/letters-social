function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  return (
    <article className="post-card glass-card">
      <div className="post-meta">
        <div className="post-author">
          <span
            className="avatar-circle"
            style={{ background: post.avatarColor || "#b91c1c" }}
            aria-hidden="true"
          >
            {getInitials(post.author)}
          </span>
          <div className="author-info">
            <strong>{post.author}</strong>
            <span className="post-time">{post.time}</span>
          </div>
        </div>
        <span className="post-badge" aria-hidden="true">
          🧧 #{post.id}
        </span>
      </div>

      <p className="post-content">{post.content}</p>

      {post.image && (
        <div className="post-media">
          <img src={post.image} alt={post.imageAlt || post.content} />
        </div>
      )}

      <div className="post-actions">
        <div className="post-stats">
          <span className="reaction-pill">
            <span aria-hidden="true">❤️🌸</span> {post.likes} lượt thích
          </span>
          <span className="comment-count">{post.comments ?? 0} bình luận</span>
        </div>

        <button className="btn-like" onClick={() => onLike(post.id)}>
          <span aria-hidden="true">👍</span> Thích
        </button>
      </div>
    </article>
  );
}

export default PostCard;
