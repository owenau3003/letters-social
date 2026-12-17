import { useEffect, useRef, useState } from "react";

const STORY_THEMES = [
  { id: "crimson", label: "Đỏ son" },
  { id: "gold", label: "Vàng mai" },
  { id: "ivory", label: "Kem đào" }
];

const STORY_STICKERS = [
  "🧧 Chúc Tết 2027",
  "💻 Đang code React",
  "🌸 Du xuân",
  "☕ Cà phê học bài",
  "🎉 Kỷ niệm K25"
];

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

function CreateStoryModal({
  userProfile,
  closeFriendCount,
  onCreateStory,
  onStartOwnLive,
  onClose
}) {
  const [content, setContent] = useState("");
  const [cardTheme, setCardTheme] = useState("crimson");
  const [sticker, setSticker] = useState(STORY_STICKERS[0]);
  const [image, setImage] = useState("");
  const [isCloseFriends, setIsCloseFriends] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp hình ảnh hợp lệ.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Ảnh vượt quá 2MB. Vui lòng chọn ảnh nhỏ hơn.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed && !image) {
      setError("Hãy nhập nội dung tin hoặc chọn một bức ảnh.");
      return;
    }
    onCreateStory({
      content: trimmed || sticker,
      status: sticker,
      cardTheme,
      isCloseFriends,
      image: image || undefined,
      imageAlt: image ? `Tin của ${userProfile.fullName}` : undefined
    });
    onClose();
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Tạo tin 24h"
      onClick={onClose}
    >
      <div className="ig-create-story-modal glass-card" onClick={e => e.stopPropagation()}>
        <div className="edit-modal-head">
          <h2>📸 Tạo tin của bạn (24h)</h2>
          <button
            type="button"
            className="composer-collapse-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        <form className="create-story-layout" onSubmit={handleSubmit}>
          {/* Live Story Preview */}
          <div className={`create-story-preview theme-${cardTheme}`}>
            {isCloseFriends && (
              <span className="story-cf-badge">💚 Bạn thân</span>
            )}
            {image ? (
              <>
                <img src={image} alt="Xem trước tin" className="create-story-img" />
                <div className="create-story-img-overlay">
                  <span className="story-status-badge">{sticker}</span>
                  {content.trim() && <p>{content.trim()}</p>}
                </div>
              </>
            ) : (
              <div className="create-story-text-stage">
                <span className="story-status-badge">{sticker}</span>
                <p>{content.trim() || "Khoảnh khắc đầu xuân Đinh Mùi 2027..."}</p>
                <span>@{userProfile.handle}</span>
              </div>
            )}
          </div>

          {/* Story Controls */}
          <div className="create-story-controls">
            <label className="composer-field">
              <div className="composer-label-row">
                <span className="composer-label">Nội dung tin</span>
                <span className="composer-counter">{content.length}/160</span>
              </div>
              <textarea
                className="composer-textarea"
                rows={3}
                maxLength={160}
                placeholder="Chia sẻ nhanh một khoảnh khắc trong 24 giờ..."
                value={content}
                onChange={e => {
                  setContent(e.target.value);
                  if (error) setError("");
                }}
                autoFocus
              />
            </label>

            <div className="composer-field">
              <span className="composer-label">Nhãn dán cảm xúc</span>
              <div className="composer-quick-tags">
                {STORY_STICKERS.map(item => (
                  <button
                    key={item}
                    type="button"
                    className={`composer-tag-chip ${sticker === item ? "active" : ""}`}
                    onClick={() => setSticker(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="composer-field">
              <span className="composer-label">Ảnh nền hoặc màu thẻ</span>
              <div className="edit-avatar-btns">
                <label className="composer-upload-btn edit-upload-sm">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    hidden
                  />
                  <span>🖼️ Chọn ảnh</span>
                </label>
                {image && (
                  <button
                    type="button"
                    className="composer-clear-img"
                    onClick={() => {
                      setImage("");
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                  >
                    Bỏ ảnh
                  </button>
                )}
              </div>

              {!image && (
                <div className="composer-theme-picker" style={{ marginTop: "6px" }}>
                  {STORY_THEMES.map(theme => (
                    <button
                      key={theme.id}
                      type="button"
                      className={`theme-chip ${cardTheme === theme.id ? "active" : ""}`}
                      onClick={() => setCardTheme(theme.id)}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <label className="close-friend-toggle-bar">
              <div>
                <strong>💚 Chỉ chia sẻ với Bạn thân ({closeFriendCount || 0})</strong>
                <span>Hiển thị vòng xanh lá đặc biệt trên thanh Stories</span>
              </div>
              <input
                type="checkbox"
                className="ig-switch"
                checked={isCloseFriends}
                onChange={() => setIsCloseFriends(prev => !prev)}
              />
            </label>

            {error && (
              <p className="composer-error" role="alert">
                ⚠️ {error}
              </p>
            )}

            <div className="edit-modal-footer">
              {onStartOwnLive && (
                <button
                  type="button"
                  className="btn-live-sm"
                  onClick={() => {
                    onClose();
                    onStartOwnLive();
                  }}
                >
                  🔴 Phát trực tiếp
                </button>
              )}
              <button
                type="button"
                className="composer-secondary-btn"
                onClick={onClose}
              >
                Hủy
              </button>
              <button type="submit" className="btn-tet">
                {isCloseFriends ? "💚 Đăng tin Bạn thân" : "✨ Đăng tin ngay"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateStoryModal;
