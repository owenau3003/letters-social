import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function PostDetailModal({
  post,
  isSaved,
  isOwnPost,
  onClose,
  onToggleLike,
  onDoubleTapLike,
  onToggleSave,
  onTogglePin,
  onEditPost,
  onShare,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
  onDeletePost,
  onOpenAuthorProfile
}) {
  const [commentInput, setCommentInput] = useState("");
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post?.content || "");
  const [editHashtag, setEditHashtag] = useState(post?.hashtag || "");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!showHeartBurst) return;
    const timer = window.setTimeout(() => setShowHeartBurst(false), 750);
    return () => window.clearTimeout(timer);
  }, [showHeartBurst]);

  if (!post) return null;

  const comments = post.commentList || [];
  const mediaList =
    Array.isArray(post.images) && post.images.length > 0
      ? post.images
      : post.image
      ? [post.image]
      : [];
  const safeSlideIdx = Math.min(slideIdx, Math.max(0, mediaList.length - 1));

  function handleDoubleClick() {
    setShowHeartBurst(true);
    onDoubleTapLike(post.id);
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentInput("");
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const trimmed = editContent.trim();
    if (!trimmed) return;
    if (onEditPost) {
      onEditPost(post.id, trimmed, editHashtag.trim());
    }
    setIsEditing(false);
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết bài viết của ${post.author}`}
      onClick={onClose}
    >
      <div className="ig-detail-modal glass-card" onClick={e => e.stopPropagation()}>
        <button
          type="button"
          className="detail-close-btn"
          onClick={onClose}
          aria-label="Đóng chi tiết bài viết"
        >
          ✕
        </button>

        {/* Left: Visual Media / Carousel or Quote Canvas */}
        <div className="detail-visual-pane" onDoubleClick={handleDoubleClick}>
          {mediaList.length > 0 ? (
            <>
              <img
                src={mediaList[safeSlideIdx]}
                alt={post.imageAlt || post.content}
                className={
                  post.imageFilter && post.imageFilter !== "none"
                    ? `filter-${post.imageFilter}`
                    : ""
                }
              />
              {mediaList.length > 1 && (
                <>
                  <span className="carousel-counter">
                    {safeSlideIdx + 1}/{mediaList.length}
                  </span>
                  {safeSlideIdx > 0 && (
                    <button
                      type="button"
                      className="carousel-nav-btn prev"
                      onClick={e => {
                        e.stopPropagation();
                        setSlideIdx(prev => Math.max(0, prev - 1));
                      }}
                      aria-label="Ảnh trước"
                    >
                      ‹
                    </button>
                  )}
                  {safeSlideIdx < mediaList.length - 1 && (
                    <button
                      type="button"
                      className="carousel-nav-btn next"
                      onClick={e => {
                        e.stopPropagation();
                        setSlideIdx(prev => Math.min(mediaList.length - 1, prev + 1));
                      }}
                      aria-label="Ảnh tiếp theo"
                    >
                      ›
                    </button>
                  )}
                </>
              )}
            </>
          ) : (
            <div className={`ig-quote-canvas detail-quote theme-${post.cardTheme || "crimson"}`}>
              <span className="quote-ornament-top" aria-hidden="true">
                ✦ Tết Đinh Mùi 2027 ✦
              </span>
              <p className="quote-text">“{post.content}”</p>
              <span className="quote-author">— {post.author} —</span>
            </div>
          )}
          {showHeartBurst && (
            <span className="ig-heart-burst" aria-hidden="true">
              ♥
            </span>
          )}
        </div>

        {/* Right: Header, Caption, Comments, Actions, Comment Form */}
        <div className="detail-info-pane">
          <div className="detail-header">
            <button
              type="button"
              className="ig-post-user ig-user-link-btn"
              onClick={() => {
                if (onOpenAuthorProfile) {
                  onOpenAuthorProfile(post.author);
                  onClose();
                }
              }}
            >
              <span className="ig-mini-ring" aria-hidden="true">
                <UserAvatar
                  src={post.avatarImage}
                  name={post.author}
                  color={post.avatarColor || "#b91c1c"}
                  className="ig-post-avatar"
                />
              </span>
              <div className="ig-post-user-meta">
                <div className="ig-post-name-line">
                  <strong>{post.author}</strong>
                  <span className="ig-dot">•</span>
                  <span className="ig-time">{post.time}</span>
                </div>
                <span className="ig-location">@{post.handle || "udw"}</span>
              </div>
            </button>

            <div className="detail-owner-actions">
              {isOwnPost && onTogglePin && (
                <button
                  type="button"
                  className={`ig-mini-tool-btn ${post.pinned ? "active" : ""}`}
                  onClick={() => onTogglePin(post.id)}
                  title={post.pinned ? "Bỏ ghim khỏi trang cá nhân" : "Ghim lên đầu trang cá nhân"}
                  aria-label="Ghim bài viết"
                >
                  📌
                </button>
              )}
              {isOwnPost && onEditPost && (
                <button
                  type="button"
                  className={`ig-mini-tool-btn ${isEditing ? "active" : ""}`}
                  onClick={() => {
                    setEditContent(post.content);
                    setEditHashtag(post.hashtag || "");
                    setIsEditing(prev => !prev);
                  }}
                  title="Chỉnh sửa nội dung"
                  aria-label="Chỉnh sửa bài viết"
                >
                  ✏️
                </button>
              )}
              {isOwnPost && onDeletePost && (
                <button
                  type="button"
                  className="ig-delete-btn"
                  onClick={() => {
                    onDeletePost(post.id);
                    onClose();
                  }}
                  title="Xóa bài viết"
                  aria-label="Xóa bài viết"
                >
                  🗑️
                </button>
              )}
            </div>
          </div>

          <div className="detail-scroll-body">
            <div className="detail-caption-block">
              {isEditing ? (
                <form className="detail-edit-form" onSubmit={handleSaveEdit}>
                  <textarea
                    className="composer-textarea"
                    rows={3}
                    value={editContent}
                    onChange={e => setEditContent(e.target.value)}
                    maxLength={500}
                  />
                  <input
                    type="text"
                    className="composer-input"
                    value={editHashtag}
                    onChange={e => setEditHashtag(e.target.value)}
                    placeholder="#Hashtag"
                  />
                  <div className="detail-edit-btns">
                    <button
                      type="button"
                      className="composer-secondary-btn"
                      onClick={() => setIsEditing(false)}
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="btn-tet btn-tet-sm"
                      disabled={!editContent.trim()}
                    >
                      Lưu
                    </button>
                  </div>
                </form>
              ) : (
                <p className="ig-caption">
                  <strong>{post.handle || post.author}</strong> {post.content}{" "}
                  <span className="ig-hashtag">{post.hashtag}</span>
                </p>
              )}
            </div>

            <div className="detail-comments-list">
              {comments.length === 0 ? (
                <p className="ig-no-comments">
                  Chưa có bình luận nào. Hãy là người đầu tiên bình luận nhé!
                </p>
              ) : (
                comments.map(comment => (
                  <div key={comment.id} className="ig-comment-row">
                    <div className="ig-comment-main">
                      <strong>{comment.handle || comment.author}</strong>{" "}
                      <span>{comment.text}</span>
                      <div className="ig-comment-meta">
                        {comment.time}
                        {(comment.likes || 0) > 0 ? ` • ${comment.likes} thích` : ""}
                      </div>
                    </div>
                    <div className="ig-comment-right">
                      {onToggleCommentLike && (
                        <button
                          type="button"
                          className={`ig-comment-like-btn ${comment.liked ? "liked" : ""}`}
                          onClick={() => onToggleCommentLike(post.id, comment.id)}
                          aria-label="Thích bình luận"
                        >
                          {comment.liked ? "♥" : "♡"}
                        </button>
                      )}
                      {comment.isOwn && onDeleteComment && (
                        <button
                          type="button"
                          className="ig-comment-del"
                          onClick={() => onDeleteComment(post.id, comment.id)}
                          aria-label="Xóa bình luận"
                          title="Xóa bình luận"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="detail-bottom">
            <div className="ig-post-actions detail-actions-bar">
              <div className="ig-action-left">
                <button
                  type="button"
                  className={`ig-like-btn ${post.liked ? "liked" : ""}`}
                  onClick={() => onToggleLike(post.id)}
                >
                  <span className="ig-heart-icon" aria-hidden="true">
                    {post.liked ? "♥" : "♡"}
                  </span>
                  <span>{post.liked ? "Đã thích" : "Thích"}</span>
                </button>

                <button
                  type="button"
                  className="ig-icon-btn"
                  onClick={() => onShare(post)}
                  title="Chia sẻ bài viết"
                >
                  ✈️ Chia sẻ
                </button>
              </div>

              <button
                type="button"
                className={`ig-bookmark-btn ${isSaved ? "saved" : ""}`}
                onClick={() => onToggleSave(post.id)}
              >
                {isSaved ? "🔖 Đã lưu" : "📑 Lưu"}
              </button>
            </div>

            <p className="detail-likes-count">
              <strong>
                {post.hideLikes ? "Nhiều người đã thích" : `${post.likes} lượt thích`}
              </strong>{" "}
              • {comments.length} bình luận
            </p>

            {post.commentsDisabled ? (
              <p className="ig-comments-disabled">
                🚫 Bình luận đã bị tắt cho bài viết này.
              </p>
            ) : (
              <form className="ig-comment-form" onSubmit={handleCommentSubmit}>
                <input
                  type="text"
                  className="ig-comment-input"
                  placeholder="Thêm bình luận..."
                  value={commentInput}
                  onChange={e => setCommentInput(e.target.value)}
                />
                <button
                  type="submit"
                  className="ig-comment-submit"
                  disabled={!commentInput.trim()}
                >
                  Đăng
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostDetailModal;
