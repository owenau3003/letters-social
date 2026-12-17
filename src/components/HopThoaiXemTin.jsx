import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";

const STORY_REACTIONS = ["❤️", "🔥", "🧧", "👏"];
const STORY_DURATION_MS = 6000;

function StoryModal({
  stories,
  activeIndex,
  onChangeIndex,
  onClose,
  onReact,
  onReply,
  onFilterByAuthor
}) {
  const [replyText, setReplyText] = useState("");
  const [paused, setPaused] = useState(false);
  const [floatingEmoji, setFloatingEmoji] = useState("");

  const current = stories[activeIndex];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < stories.length - 1;

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onChangeIndex(activeIndex - 1);
      if (e.key === "ArrowRight") {
        if (hasNext) onChangeIndex(activeIndex + 1);
        else onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, hasNext, hasPrev, onChangeIndex, onClose]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      if (hasNext) {
        onChangeIndex(activeIndex + 1);
      } else {
        onClose();
      }
    }, STORY_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, hasNext, onChangeIndex, onClose, paused]);

  useEffect(() => {
    if (!floatingEmoji) return;
    const timer = window.setTimeout(() => setFloatingEmoji(""), 900);
    return () => window.clearTimeout(timer);
  }, [floatingEmoji]);

  if (!current) return null;

  function handleQuickReact(emoji) {
    setFloatingEmoji(emoji);
    onReact(current, emoji);
  }

  function handleSendReply(e) {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onReply(current, trimmed);
    setReplyText("");
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Tin của ${current.author}`}
      onClick={onClose}
    >
      <div
        className="ig-story-modal"
        onClick={e => e.stopPropagation()}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Top segmented progress bar */}
        <div className="story-progress-row" aria-hidden="true">
          {stories.map((item, idx) => (
            <div key={item.author} className="story-progress-track">
              <div
                key={`${idx}-${activeIndex}`}
                className={`story-progress-fill ${
                  idx < activeIndex
                    ? "done"
                    : idx === activeIndex
                    ? paused
                      ? "active paused"
                      : "active"
                    : ""
                }`}
              />
            </div>
          ))}
        </div>

        {/* Story Header */}
        <div className="story-modal-header">
          <div className="story-modal-user">
            <UserAvatar
              src={current.avatarImage}
              name={current.author}
              color={current.avatarColor || "#b91c1c"}
              className="story-modal-avatar"
            />
            <div className="story-modal-meta">
              <strong>{current.author}</strong>
              <span>
                @{current.handle || "udw"} • {current.time}
              </span>
            </div>
          </div>

          <div className="story-modal-actions">
            {current.isCloseFriends && (
              <span className="story-cf-pill">💚 Bạn thân</span>
            )}
            <button
              type="button"
              className="story-filter-btn"
              onClick={() => {
                onFilterByAuthor(current.author);
                onClose();
              }}
            >
              Xem bài viết
            </button>
            <button
              type="button"
              className="story-close-btn"
              onClick={onClose}
              aria-label="Đóng tin"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Story Visual Canvas */}
        <div className="story-modal-body">
          {hasPrev && (
            <button
              type="button"
              className="story-nav-btn story-nav-prev"
              onClick={() => onChangeIndex(activeIndex - 1)}
              aria-label="Tin trước"
            >
              ‹
            </button>
          )}

          {current.image ? (
            <div className="story-media-stage">
              <img src={current.image} alt={current.imageAlt || current.content} />
              <div className="story-caption-overlay">
                <span className="story-status-badge">✨ {current.status}</span>
                <p>{current.content}</p>
              </div>
            </div>
          ) : (
            <div className={`story-quote-stage theme-${current.cardTheme || "crimson"}`}>
              <span className="story-status-badge">✨ {current.status}</span>
              <p className="story-quote-text">“{current.content}”</p>
              {current.hashtag && (
                <span className="story-quote-tags">{current.hashtag}</span>
              )}
            </div>
          )}

          {hasNext && (
            <button
              type="button"
              className="story-nav-btn story-nav-next"
              onClick={() => onChangeIndex(activeIndex + 1)}
              aria-label="Tin tiếp theo"
            >
              ›
            </button>
          )}

          {floatingEmoji && (
            <span className="story-floating-emoji" aria-hidden="true">
              {floatingEmoji}
            </span>
          )}
        </div>

        {/* Reply + Quick Emoji Reactions */}
        <div className="story-modal-footer">
          <form className="story-reply-form" onSubmit={handleSendReply}>
            <input
              type="text"
              className="story-reply-input"
              placeholder={`Nhắn cho ${current.shortName || current.author}...`}
              value={replyText}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onChange={e => setReplyText(e.target.value)}
            />
            {replyText.trim() && (
              <button type="submit" className="story-reply-send">
                Gửi
              </button>
            )}
          </form>

          <div className="story-reactions" aria-label="Thả cảm xúc nhanh">
            {STORY_REACTIONS.map(emoji => (
              <button
                key={emoji}
                type="button"
                className="story-react-btn"
                onClick={() => handleQuickReact(emoji)}
                aria-label={`Thả cảm xúc ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoryModal;
