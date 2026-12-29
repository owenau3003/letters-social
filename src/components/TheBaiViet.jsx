import { useEffect, useRef, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function PostCard({
  post,
  isSaved,
  isOwnPost,
  onSelectTopic,
  onToggleLike,
  onDoubleTapLike,
  onToggleSave,
  onTogglePin,
  onToggleHideLikes,
  onToggleDisableComments,
  onArchivePost,
  onHidePost,
  onVotePoll,
  onShare,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
  onDelete,
  onOpenDetail,
  onOpenAuthorProfile,
  onClickHashtag
}) {
  const [expanded, setExpanded] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const commentInputRef = useRef(null);
  const menuRef = useRef(null);

  const isLongPost = post.content.length > 120;
  const displayContent =
    expanded || !isLongPost
      ? post.content
      : `${post.content.slice(0, 120)}...`;

  console.log("Render PostCard:", post.id);

  useEffect(() => {
    if (!showHeartBurst) return;
    const timer = window.setTimeout(() => setShowHeartBurst(false), 750);
    return () => window.clearTimeout(timer);
  }, [showHeartBurst]);

  useEffect(() => {
    if (!menuOpen) return;
    function onDocClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuOpen]);

  const mediaList =
    Array.isArray(post.images) && post.images.length > 0
      ? post.images
      : post.image
      ? [post.image]
      : [];
  const safeSlideIdx = Math.min(slideIdx, Math.max(0, mediaList.length - 1));

  const comments = post.commentList || [];
  const visibleComments = showAllComments ? comments : comments.slice(-1);
  const hashtagTokens = (post.hashtag || "").trim().split(/\s+/).filter(Boolean);

  function handleDoubleClick() {
    setShowHeartBurst(true);
    onDoubleTapLike(post.id);
  }

  function handleCommentIconClick() {
    setShowAllComments(true);
    setTimeout(() => {
      commentInputRef.current?.focus();
    }, 30);
  }

  function handleReplyTo(handleOrName) {
    const clean = handleOrName.replace(/^@/, "");
    setCommentInput(`@${clean} `);
    setShowAllComments(true);
    setTimeout(() => {
      commentInputRef.current?.focus();
    }, 30);
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentInput("");
    setShowAllComments(true);
  }

  return (
    <article className="ig-post glass-card">
      {/* Instagram Post Header */}
      <div className="ig-post-header">
        <button
          type="button"
          className="ig-post-user ig-user-link-btn"
          onClick={() => onOpenAuthorProfile && onOpenAuthorProfile(post.author)}
          title={`Xem trang cá nhân ${post.author}`}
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
              {post.pinned && (
                <span className="ig-pinned-chip" title="Đã ghim trên trang cá nhân">
                  📌
                </span>
              )}
              <span className="ig-dot">•</span>
              <span className="ig-time">{post.time}</span>
            </div>
            <span className="ig-location">
              @{post.handle || "udw"} • Lớp Ứng dụng Web
            </span>
          </div>
        </button>

        {/* API badge + Topic pill + Classic Instagram ••• More Menu */}
        <div className="ig-post-header-right" ref={menuRef}>
          {(post.isApiPost || String(post.id).startsWith("api-")) && (
            <span
              className="source-count-chip api"
              title="Bài viết được tải từ JSONPlaceholder REST API"
            >
              🌐 API
            </span>
          )}
          {post.topic && (
            <button
              type="button"
              className="ig-topic-pill"
              onClick={() => onSelectTopic?.(post.topic)}
              title={`Lọc bài viết chủ đề ${post.topic}`}
            >
              {post.topic}
            </button>
          )}
          <button
            type="button"
            className="ig-more-btn"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-expanded={menuOpen}
            aria-label="Tùy chọn bài viết"
            title="Tùy chọn bài viết"
          >
            •••
          </button>

          {menuOpen && (
            <div className="ig-post-menu glass-card" role="menu">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenDetail?.(post.id);
                }}
              >
                🔍 Xem chi tiết bài viết
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuthorProfile?.(post.author);
                }}
              >
                👤 Xem trang cá nhân
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onToggleSave(post.id);
                }}
              >
                {isSaved ? "📑 Bỏ lưu bài viết" : "🔖 Lưu bài viết"}
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onShare(post);
                }}
              >
                🔗 Sao chép nội dung
              </button>

              {isOwnPost && onTogglePin && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onTogglePin(post.id);
                  }}
                >
                  {post.pinned ? "📌 Bỏ ghim khỏi hồ sơ" : "📌 Ghim lên đầu hồ sơ"}
                </button>
              )}

              {isOwnPost && onToggleHideLikes && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleHideLikes(post.id);
                  }}
                >
                  {post.hideLikes ? "👁️ Hiện số lượt thích" : "🙈 Ẩn số lượt thích"}
                </button>
              )}

              {isOwnPost && onToggleDisableComments && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleDisableComments(post.id);
                  }}
                >
                  {post.commentsDisabled ? "💬 Bật lại bình luận" : "🚫 Tắt bình luận"}
                </button>
              )}

              {isOwnPost && onArchivePost && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onArchivePost(post.id);
                  }}
                >
                  📦 Lưu trữ bài viết
                </button>
              )}

              {isOwnPost && onDelete ? (
                <button
                  type="button"
                  role="menuitem"
                  className="danger"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(post.id);
                  }}
                >
                  🗑️ Xóa bài viết
                </button>
              ) : (
                onHidePost && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onHidePost(post.id);
                    }}
                  >
                    🙈 Ẩn bài viết này
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edge-to-edge Visual Media / Carousel or Aesthetic Tết Quote Canvas */}
      <div className="ig-media-stage" onDoubleClick={handleDoubleClick}>
        {mediaList.length > 0 ? (
          <div className="ig-post-media">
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
                <div className="carousel-dots" aria-hidden="true">
                  {mediaList.map((_, idx) => (
                    <span
                      key={idx}
                      className={`carousel-dot ${idx === safeSlideIdx ? "active" : ""}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className={`ig-quote-canvas theme-${post.cardTheme || "crimson"}`}>
            <span className="quote-ornament-top" aria-hidden="true">
              ✦ Tết Đinh Mùi 2027 ✦
            </span>
            <p className="quote-text">“{displayContent}”</p>
            <span className="quote-author">— {post.author} —</span>
          </div>
        )}
        {showHeartBurst && (
          <span className="ig-heart-burst" aria-hidden="true">
            ♥
          </span>
        )}
      </div>

      {/* Instagram Action Bar */}
      <div className="ig-post-actions">
        <div className="ig-action-left">
          <button
            type="button"
            className={`ig-like-btn ${post.liked ? "liked" : ""}`}
            onClick={() => onToggleLike(post.id)}
            aria-pressed={Boolean(post.liked)}
            aria-label={
              post.liked
                ? `Bỏ thích bài viết của ${post.author}`
                : `Thích bài viết của ${post.author}`
            }
          >
            <span>
              {post.liked ? "❤️ Đã thích" : "♡ Thích"}
              {!post.hideLikes ? ` (${post.likes})` : ""}
            </span>
          </button>

          <button
            type="button"
            className="ig-icon-btn"
            onClick={handleCommentIconClick}
            aria-label="Bình luận bài viết"
            title="Bình luận"
          >
            💬 <span>{comments.length}</span>
          </button>

          <button
            type="button"
            className="ig-icon-btn"
            onClick={() => onShare(post)}
            aria-label={`Chia sẻ bài viết của ${post.author}`}
            title="Chia sẻ liên kết bài viết"
          >
            ✈️ <span>Chia sẻ</span>
          </button>
        </div>

        <button
          type="button"
          className={`ig-bookmark-btn ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleSave(post.id)}
          aria-pressed={Boolean(isSaved)}
          aria-label={isSaved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
          title={isSaved ? "Đã lưu vào bộ sưu tập" : "Lưu bài viết"}
        >
          {isSaved ? "🔖 Đã lưu" : "📑 Lưu"}
        </button>
      </div>

      {/* Instagram Likes, Caption (with clickable Hashtags), Poll & Interactive Comments */}
      <div className="ig-post-body">
        <p className="ig-likes-line">
          <strong>
            {post.hideLikes ? "Nhiều người đã thích" : `${post.likes} lượt thích`}
          </strong>
        </p>
        <p className="ig-caption">
          <button
            type="button"
            className="ig-caption-author"
            onClick={() => onOpenAuthorProfile && onOpenAuthorProfile(post.author)}
          >
            {post.handle || post.author}
          </button>{" "}
          {displayContent}{" "}
          {isLongPost && (
            <button
              type="button"
              className="ig-readmore-btn"
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </button>
          )}{" "}
          {hashtagTokens.map(tag => (
            <button
              key={tag}
              type="button"
              className="ig-hashtag-btn"
              onClick={() => onClickHashtag && onClickHashtag(tag)}
              title={`Khám phá ${tag}`}
            >
              {tag}
            </button>
          ))}
        </p>

        {/* Bài tập mở rộng (Buổi 9): Hiển thị khi bài đăng có vị trí đính kèm */}
        {post.location &&
          typeof post.location.lat === "number" &&
          typeof post.location.lng === "number" && (
            <p className="post-location-badge">
              📍 <strong>Có vị trí đính kèm</strong> •{" "}
              {post.location.lat.toFixed(5)}, {post.location.lng.toFixed(5)}
              {post.location.placeName ? ` (${post.location.placeName})` : ""}
            </p>
          )}

        {/* Interactive Poll Card */}
        {post.poll && Array.isArray(post.poll.options) && (
          <div className="ig-poll-box" aria-label="Bình chọn trong bài viết">
            <div className="ig-poll-title">📊 {post.poll.question}</div>
            {(() => {
              const totalVotes = post.poll.options.reduce(
                (sum, opt) => sum + (opt.votes || 0),
                0
              );
              const hasVoted = Boolean(post.poll.votedOptionId);
              return (
                <>
                  <div className="ig-poll-options">
                    {post.poll.options.map(opt => {
                      const pct =
                        totalVotes > 0
                          ? Math.round(((opt.votes || 0) / totalVotes) * 100)
                          : 0;
                      const isPicked = post.poll.votedOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`ig-poll-opt ${isPicked ? "picked" : ""}`}
                          onClick={() => onVotePoll && onVotePoll(post.id, opt.id)}
                        >
                          {hasVoted && (
                            <span
                              className="ig-poll-bar"
                              style={{ width: `${pct}%` }}
                              aria-hidden="true"
                            />
                          )}
                          <span className="ig-poll-opt-text">
                            {isPicked ? "✓ " : ""}
                            {opt.text}
                          </span>
                          {hasVoted && (
                            <span className="ig-poll-opt-pct">{pct}%</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="ig-poll-foot">
                    {totalVotes} lượt bình chọn •{" "}
                    {hasVoted ? "Nhấn lựa chọn khác để đổi phiếu" : "Chọn để xem kết quả"}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {post.commentsDisabled ? (
          <p className="ig-comments-disabled">
            🚫 Bình luận đã bị tắt cho bài viết này.
          </p>
        ) : (
          <>
            {comments.length > 1 && (
              <button
                type="button"
                className="ig-comments-toggle"
                onClick={() => setShowAllComments(prev => !prev)}
              >
                {showAllComments
                  ? "Thu gọn bình luận"
                  : `Xem tất cả ${comments.length} bình luận`}
              </button>
            )}

            {visibleComments.length > 0 && (
              <div className="ig-comments-list">
                {visibleComments.map(comment => (
                  <div key={comment.id} className="ig-comment-row">
                    <div className="ig-comment-main">
                      <div>
                        <strong>{comment.handle || comment.author}</strong>{" "}
                        <span>{comment.text}</span>
                      </div>
                      <div className="ig-comment-subactions">
                        <span>{comment.time}</span>
                        {(comment.likes || 0) > 0 && (
                          <span>• {comment.likes} thích</span>
                        )}
                        <button
                          type="button"
                          className="ig-comment-reply-btn"
                          onClick={() => handleReplyTo(comment.handle || comment.author)}
                        >
                          Trả lời
                        </button>
                      </div>
                    </div>

                    <div className="ig-comment-right">
                      {onToggleCommentLike && (
                        <button
                          type="button"
                          className={`ig-comment-like-btn ${comment.liked ? "liked" : ""}`}
                          onClick={() => onToggleCommentLike(post.id, comment.id)}
                          aria-label="Thích bình luận"
                          title={comment.liked ? "Bỏ thích bình luận" : "Thích bình luận"}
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
                ))}
              </div>
            )}

            <form className="ig-comment-form" onSubmit={handleCommentSubmit}>
              <input
                ref={commentInputRef}
                type="text"
                className="ig-comment-input"
                placeholder="Thêm bình luận..."
                value={commentInput}
                onChange={e => setCommentInput(e.target.value)}
                maxLength={240}
              />
              <button
                type="submit"
                className="ig-comment-submit"
                disabled={!commentInput.trim()}
              >
                Đăng
              </button>
            </form>
          </>
        )}
      </div>
    </article>
  );
}

export default PostCard;
