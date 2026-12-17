import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";

function ReelsView({
  reels,
  followedAuthors,
  onToggleFollow,
  onOpenAuthorProfile,
  onNotify
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [likedIds, setLikedIds] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [reelComments, setReelComments] = useState({
    "reel-1": [
      { id: 1, handle: "aulethanhtai", text: "Hiệu ứng chuyển cảnh đỉnh quá Linh ơi! 🔥" }
    ],
    "reel-2": [
      { id: 2, handle: "quocbao.k25", text: "Dễ hiểu cực kỳ luôn 👏" }
    ]
  });
  const [commentDraft, setCommentDraft] = useState("");
  const [heartBurst, setHeartBurst] = useState(false);

  const current = reels[activeIdx] || reels[0];
  const isLiked = current ? likedIds.includes(current.id) : false;
  const isSaved = current ? savedIds.includes(current.id) : false;
  const isFollowing = current ? followedAuthors.includes(current.author) : false;
  const currentComments = current ? reelComments[current.id] || [] : [];

  useEffect(() => {
    function onKeyDown(e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx(prev => (prev + 1) % reels.length);
        setShowComments(false);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx(prev => (prev - 1 + reels.length) % reels.length);
        setShowComments(false);
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused(prev => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reels.length]);

  useEffect(() => {
    if (!heartBurst) return;
    const timer = window.setTimeout(() => setHeartBurst(false), 750);
    return () => window.clearTimeout(timer);
  }, [heartBurst]);

  if (!current) return null;

  function handleToggleLike() {
    setLikedIds(prev =>
      prev.includes(current.id)
        ? prev.filter(id => id !== current.id)
        : [...prev, current.id]
    );
  }

  function handleDoubleTap() {
    setHeartBurst(true);
    if (!isLiked) {
      setLikedIds(prev => [...prev, current.id]);
    }
  }

  function handleToggleSave() {
    const nextSaved = !isSaved;
    setSavedIds(prev =>
      nextSaved ? [...prev, current.id] : prev.filter(id => id !== current.id)
    );
    if (onNotify) {
      onNotify(nextSaved ? "🔖 Đã lưu thước phim Reels!" : "📑 Đã bỏ lưu Reels.");
    }
  }

  function handleShare() {
    const text = `Letters Social Reels • ${current.author}: "${current.title}"`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (onNotify) {
      onNotify(`✈️ Đã sao chép liên kết Reels của ${current.author}!`);
    }
  }

  function handleAddReelComment(e) {
    e.preventDefault();
    const trimmed = commentDraft.trim();
    if (!trimmed) return;
    setReelComments(prev => ({
      ...prev,
      [current.id]: [
        ...(prev[current.id] || []),
        { id: Date.now(), handle: "bạn", text: trimmed }
      ]
    }));
    setCommentDraft("");
  }

  const displayLikes = current.likes + (isLiked ? 1 : 0);
  const displayComments = current.comments + currentComments.length;

  return (
    <section className="ig-reels-wrap" aria-label="Thước phim Reels">
      <div className="reels-stage glass-card">
        {/* Reel Visual Player */}
        <div
          className={`reel-player theme-${current.theme || "crimson"} ${paused ? "paused" : ""}`}
          onClick={() => setPaused(prev => !prev)}
          onDoubleClick={handleDoubleTap}
        >
          {/* Top Bar */}
          <div className="reel-top-bar" onClick={e => e.stopPropagation()}>
            <span className="reel-badge">🎬 Reels • {activeIdx + 1}/{reels.length}</span>
            <div className="reel-top-controls">
              <button
                type="button"
                className="reel-round-btn"
                onClick={() => setPaused(prev => !prev)}
                aria-label={paused ? "Phát tiếp" : "Tạm dừng"}
                title={paused ? "Phát tiếp" : "Tạm dừng"}
              >
                {paused ? "▶" : "❚❚"}
              </button>
              <button
                type="button"
                className="reel-round-btn"
                onClick={() => setMuted(prev => !prev)}
                aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
                title={muted ? "Bật âm thanh" : "Tắt âm thanh"}
              >
                {muted ? "🔇" : "🔊"}
              </button>
            </div>
          </div>

          {/* Animated Festive Visual Scene */}
          <div className="reel-visual-center">
            <div className="reel-emoji-orbit" aria-hidden="true">
              {current.emojiScene.map((emoji, i) => (
                <span key={i} className={`reel-float-item item-${i + 1}`}>
                  {emoji}
                </span>
              ))}
            </div>
            <h2 className="reel-headline">{current.title}</h2>
            <span className="reel-views-pill">👁️ {current.views} lượt xem</span>
            {paused && <span className="reel-pause-indicator">❚❚ Đã tạm dừng</span>}
          </div>

          {heartBurst && (
            <span className="ig-heart-burst" aria-hidden="true">
              ♥
            </span>
          )}

          {/* Right Vertical Instagram Action Rail */}
          <div className="reel-action-rail" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className={`reel-action-btn ${isLiked ? "liked" : ""}`}
              onClick={handleToggleLike}
              aria-label="Thích Reels"
            >
              <span>{isLiked ? "♥" : "♡"}</span>
              <small>{displayLikes}</small>
            </button>

            <button
              type="button"
              className="reel-action-btn"
              onClick={() => setShowComments(prev => !prev)}
              aria-label="Bình luận Reels"
            >
              <span>💬</span>
              <small>{displayComments}</small>
            </button>

            <button
              type="button"
              className="reel-action-btn"
              onClick={handleShare}
              aria-label="Chia sẻ Reels"
            >
              <span>✈️</span>
              <small>Gửi</small>
            </button>

            <button
              type="button"
              className={`reel-action-btn ${isSaved ? "saved" : ""}`}
              onClick={handleToggleSave}
              aria-label="Lưu Reels"
            >
              <span>{isSaved ? "🔖" : "📑"}</span>
              <small>{isSaved ? "Đã lưu" : "Lưu"}</small>
            </button>
          </div>

          {/* Bottom Author, Caption & Music Ticker */}
          <div className="reel-bottom-info" onClick={e => e.stopPropagation()}>
            <div className="reel-author-row">
              <button
                type="button"
                className="reel-author-btn"
                onClick={() => onOpenAuthorProfile(current.author)}
              >
                <UserAvatar
                  src={current.avatarImage}
                  name={current.author}
                  color={current.avatarColor}
                  className="reel-avatar"
                />
                <strong>@{current.handle}</strong>
              </button>

              <button
                type="button"
                className={`reel-follow-chip ${isFollowing ? "following" : ""}`}
                onClick={() =>
                  onToggleFollow({
                    author: current.author,
                    avatarColor: current.avatarColor
                  })
                }
              >
                {isFollowing ? "Đang theo dõi" : "Theo dõi"}
              </button>
            </div>

            <p className="reel-caption">{current.caption}</p>

            <div className="reel-music-bar">
              <span>🎵</span>
              <span className="reel-music-text">
                {muted ? "Đã tắt âm thanh • " : ""}
                {current.music}
              </span>
            </div>

            {/* Looping progress bar */}
            <div className="reel-progress-track" aria-hidden="true">
              <div
                key={current.id}
                className={`reel-progress-fill ${paused ? "paused" : ""}`}
                style={{ animationDuration: `${current.durationSec}s` }}
              />
            </div>
          </div>

          {/* Slide-up Reel Comments Drawer */}
          {showComments && (
            <div className="reel-comments-drawer" onClick={e => e.stopPropagation()}>
              <div className="reel-drawer-head">
                <strong>💬 Bình luận ({displayComments})</strong>
                <button
                  type="button"
                  className="ig-notice-close"
                  onClick={() => setShowComments(false)}
                >
                  ✕
                </button>
              </div>
              <div className="reel-drawer-list">
                {currentComments.length === 0 ? (
                  <p className="ig-no-comments">Hãy là người đầu tiên bình luận Reels này!</p>
                ) : (
                  currentComments.map(c => (
                    <div key={c.id} className="ig-comment-row">
                      <div className="ig-comment-main">
                        <strong>@{c.handle}</strong> <span>{c.text}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <form className="ig-comment-form" onSubmit={handleAddReelComment}>
                <input
                  type="text"
                  className="ig-comment-input"
                  placeholder="Viết bình luận cho Reels..."
                  value={commentDraft}
                  onChange={e => setCommentDraft(e.target.value)}
                />
                <button
                  type="submit"
                  className="ig-comment-submit"
                  disabled={!commentDraft.trim()}
                >
                  Đăng
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Up / Down Reel Switcher */}
        <div className="reels-nav-controls">
          <button
            type="button"
            className="reel-step-btn"
            onClick={() => {
              setActiveIdx(prev => (prev - 1 + reels.length) % reels.length);
              setShowComments(false);
            }}
            aria-label="Reels trước"
            title="Reels trước (Phím ↑)"
          >
            ▲
          </button>
          <div className="reels-dots" aria-hidden="true">
            {reels.map((r, i) => (
              <span
                key={r.id}
                className={`reel-dot ${i === activeIdx ? "active" : ""}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="reel-step-btn"
            onClick={() => {
              setActiveIdx(prev => (prev + 1) % reels.length);
              setShowComments(false);
            }}
            aria-label="Reels tiếp theo"
            title="Reels tiếp theo (Phím ↓)"
          >
            ▼
          </button>
        </div>
      </div>
    </section>
  );
}

export default ReelsView;
