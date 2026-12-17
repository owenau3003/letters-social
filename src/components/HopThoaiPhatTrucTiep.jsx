import { useEffect, useRef, useState } from "react";
import { initialLiveComments } from "../data/duLieuMau";
import UserAvatar from "./AnhDaiDien";

const LIVE_HEARTS = ["❤️", "🧧", "🌸", "🔥", "🎉"];
const AUTO_STREAM_LINES = [
  { handle: "hoainam.web", text: "Giao diện Live xịn như Instagram thật luôn! ✨" },
  { handle: "minhtuan.js", text: "Mọi người đang ăn Tết vui không nè? 🌼" },
  { handle: "ngoctram.k25", text: "Thả tim liên tục cho cả lớp K25 ❤️" },
  { handle: "ducanh.vite", text: "Chúc mừng năm mới Đinh Mùi 2027! 🧧" },
  { handle: "thuha.ui", text: "Màu sắc Đỏ Son - Vàng Mai quá đỉnh luôn!" }
];

function LiveModal({ hostProfile, viewerProfile, isOwnLive, onClose }) {
  const [viewers, setViewers] = useState(isOwnLive ? 19 : 48);
  const [seconds, setSeconds] = useState(0);
  const [comments, setComments] = useState(initialLiveComments.slice(0, 3));
  const [draft, setDraft] = useState("");
  const [bursts, setBursts] = useState([]);
  const autoIdxRef = useRef(0);
  const listEndRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const clock = window.setInterval(() => {
      setSeconds(prev => prev + 1);
      setViewers(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(12, prev + delta);
      });
    }, 1000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    const stream = window.setInterval(() => {
      const next = AUTO_STREAM_LINES[autoIdxRef.current % AUTO_STREAM_LINES.length];
      autoIdxRef.current += 1;
      setComments(prev => [
        ...prev.slice(-14),
        { id: Date.now() + autoIdxRef.current, ...next }
      ]);
    }, 3600);
    return () => window.clearInterval(stream);
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments.length]);

  function spawnHeart(emoji) {
    const id = Date.now() + Math.random();
    const offset = Math.floor(Math.random() * 34) - 17;
    setBursts(prev => [...prev.slice(-8), { id, emoji, offset }]);
    window.setTimeout(() => {
      setBursts(prev => prev.filter(item => item.id !== id));
    }, 1100);
  }

  function handleSendComment(e) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setComments(prev => [
      ...prev.slice(-14),
      {
        id: Date.now(),
        handle: viewerProfile.handle,
        text: trimmed,
        isOwn: true
      }
    ]);
    setDraft("");
    spawnHeart("❤️");
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Phát trực tiếp Instagram Live"
      onClick={onClose}
    >
      <div className="ig-live-modal" onClick={e => e.stopPropagation()}>
        {/* Live Top Header */}
        <div className="live-top-bar">
          <div className="live-host-info">
            <UserAvatar
              src={hostProfile.avatarImage}
              name={hostProfile.fullName}
              color={hostProfile.avatarColor || "#b91c1c"}
              className="story-modal-avatar"
            />
            <div className="story-modal-meta">
              <strong>@{hostProfile.handle}</strong>
              <span>{isOwnLive ? "Bạn đang phát trực tiếp" : "Trò chuyện đón Tết 2027"}</span>
            </div>
          </div>

          <div className="live-status-group">
            <span className="live-pill">● TRỰC TIẾP</span>
            <span className="live-viewer-pill">👁️ {viewers}</span>
            <span className="live-timer-pill">{mm}:{ss}</span>
            <button
              type="button"
              className="story-close-btn"
              onClick={onClose}
              aria-label="Thoát phát trực tiếp"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Animated Festive Live Stage */}
        <div className="live-stage-center">
          <div className="live-pulse-ring" aria-hidden="true">
            <UserAvatar
              src={hostProfile.avatarImage}
              name={hostProfile.fullName}
              color={hostProfile.avatarColor || "#b91c1c"}
              className="live-big-avatar"
            />
          </div>
          <h2>
            {isOwnLive
              ? "🏮 Phòng Live Đầu Xuân Của Bạn"
              : `🏮 ${hostProfile.fullName} đang phát trực tiếp`}
          </h2>
          <p>
            Giao lưu Tết Đinh Mùi 2027 • Chia sẻ kinh nghiệm code React + Vite cùng lớp K25 ✨
          </p>
        </div>

        {/* Floating Live Hearts */}
        <div className="live-burst-layer" aria-hidden="true">
          {bursts.map(b => (
            <span
              key={b.id}
              className="live-burst-item"
              style={{ right: `${22 + b.offset}px` }}
            >
              {b.emoji}
            </span>
          ))}
        </div>

        {/* Live Comments Overlay + Input */}
        <div className="live-bottom-overlay">
          <div className="live-comments-stream">
            {comments.map(c => (
              <div key={c.id} className={`live-comment-line ${c.isOwn ? "own" : ""}`}>
                <strong>@{c.handle}</strong> <span>{c.text}</span>
              </div>
            ))}
            <div ref={listEndRef} />
          </div>

          <div className="live-input-row">
            <form className="story-reply-form" onSubmit={handleSendComment}>
              <input
                type="text"
                className="story-reply-input"
                placeholder="Bình luận trực tiếp..."
                value={draft}
                onChange={e => setDraft(e.target.value)}
                maxLength={140}
              />
              {draft.trim() && (
                <button type="submit" className="story-reply-send">
                  Gửi
                </button>
              )}
            </form>

            <div className="story-reactions">
              {LIVE_HEARTS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  className="story-react-btn"
                  onClick={() => spawnHeart(emoji)}
                  aria-label={`Thả ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveModal;
