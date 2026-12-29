import { useRef, useState } from "react";
import { studentInfo } from "../data/duLieuMau";

const QUOTE_THEMES = [
  { id: "crimson", label: "Đỏ son", swatch: "linear-gradient(135deg, #7f1d1d, #dc2626)" },
  { id: "gold", label: "Vàng mai", swatch: "linear-gradient(135deg, #fef3c7, #f59e0b)" },
  { id: "ivory", label: "Kem đào", swatch: "linear-gradient(135deg, #fffbeb, #fecaca)" }
];

const PHOTO_FILTERS = [
  { id: "none", label: "Gốc" },
  { id: "warm", label: "Ấm áp" },
  { id: "vintage", label: "Hoài cổ" },
  { id: "vivid", label: "Rực rỡ" },
  { id: "mono", label: "Đen trắng" }
];

const QUICK_HASHTAGS = ["#LettersSocial", "#ReactJS", "#Tet2027", "#UDW"];
const MAX_CONTENT_LENGTH = 500;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_IMAGES = 5;

function toHandle(name) {
  const normalized = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);
  return normalized || "thanhvien";
}

function toShortName(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 2) return name.trim();
  return parts.slice(-2).join(" ");
}

function normalizeHashtags(raw) {
  const tokens = raw
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(tag => (tag.startsWith("#") ? tag : `#${tag}`));
  return tokens.join(" ");
}

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function CreatePostForm({
  userProfile,
  isOpen,
  onOpen,
  onClose,
  onCreatePost,
  attachedLocation = null,
  onClearLocation,
  sending = false,
  sendError = "",
  textareaRef
}) {
  const activeProfile = userProfile || studentInfo;
  const [author, setAuthor] = useState(activeProfile.fullName);
  const [topic, setTopic] = useState("Chia sẻ");
  const [content, setContent] = useState("");
  const [hashtag, setHashtag] = useState("#LettersSocial #Tet2027");
  const [postType, setPostType] = useState("quote"); // "quote" | "image"
  const [cardTheme, setCardTheme] = useState("crimson");
  const [imageUrl, setImageUrl] = useState("");
  const [attachedImages, setAttachedImages] = useState([]);
  const [imageFilter, setImageFilter] = useState("none");
  const [imageError, setImageError] = useState("");
  const [includePoll, setIncludePoll] = useState(false);
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState(["", ""]);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const previewImages = imageUrl.trim()
    ? [...attachedImages, imageUrl.trim()]
    : attachedImages;

  function handleAddQuickTag(tag) {
    setHashtag(prev => {
      const existing = prev
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      if (existing.some(item => item.toLowerCase() === tag.toLowerCase())) {
        return prev;
      }
      return existing.length ? `${existing.join(" ")} ${tag}` : tag;
    });
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = MAX_IMAGES - attachedImages.length;
    if (remaining <= 0) {
      setImageError(`Tối đa ${MAX_IMAGES} ảnh cho mỗi bài viết.`);
      return;
    }

    const toProcess = files.slice(0, remaining);
    for (const file of toProcess) {
      if (!file.type.startsWith("image/")) {
        setImageError("Vui lòng chỉ chọn tệp hình ảnh (JPG, PNG, WEBP, GIF...).");
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        setImageError("Có ảnh vượt quá 2MB. Vui lòng chọn ảnh nhỏ hơn.");
        continue;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAttachedImages(prev =>
            prev.length < MAX_IMAGES ? [...prev, reader.result] : prev
          );
          setImageError("");
        }
      };
      reader.readAsDataURL(file);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleAddUrlImage() {
    const trimmed = imageUrl.trim();
    if (!trimmed) return;
    if (attachedImages.length >= MAX_IMAGES) {
      setImageError(`Tối đa ${MAX_IMAGES} ảnh cho mỗi bài viết.`);
      return;
    }
    setAttachedImages(prev => [...prev, trimmed]);
    setImageUrl("");
    setImageError("");
  }

  function handleRemoveImage(index) {
    setAttachedImages(prev => prev.filter((_, idx) => idx !== index));
    setImageError("");
  }

  function handleClearImages() {
    setAttachedImages([]);
    setImageUrl("");
    setImageFilter("none");
    setImageError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function resetForm() {
    setTopic("Chia sẻ");
    setContent("");
    setHashtag("#LettersSocial #Tet2027");
    setPostType("quote");
    setCardTheme("crimson");
    setIncludePoll(false);
    setPollQuestion("");
    setPollOptions(["", ""]);
    handleClearImages();
    setError("");
  }

  function handlePollOptionChange(index, value) {
    setPollOptions(prev => prev.map((opt, idx) => (idx === index ? value : opt)));
  }

  function handleAddPollOption() {
    if (pollOptions.length >= 4) return;
    setPollOptions(prev => [...prev, ""]);
  }

  function handleRemovePollOption(index) {
    if (pollOptions.length <= 2) return;
    setPollOptions(prev => prev.filter((_, idx) => idx !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const trimmedContent = content.trim();
    const trimmedAuthor = author.trim() || activeProfile.fullName;

    if (!trimmedContent) {
      setError("Vui lòng nhập nội dung bài viết trước khi đăng.");
      textareaRef?.current?.focus();
      return;
    }

    if (postType === "image" && previewImages.length === 0) {
      setError("Vui lòng tải ảnh lên, dán đường dẫn ảnh, hoặc chuyển sang Thẻ chữ Tết.");
      return;
    }

    if (postType === "image" && imageError) {
      setError("Ảnh hiện tại chưa hợp lệ. Vui lòng kiểm tra lại hoặc xóa ảnh lỗi.");
      return;
    }

    let createdPoll;
    if (includePoll) {
      const validOpts = pollOptions.map(o => o.trim()).filter(Boolean);
      if (validOpts.length < 2) {
        setError("Bình chọn cần ít nhất 2 lựa chọn.");
        return;
      }
      createdPoll = {
        question: pollQuestion.trim() || trimmedContent,
        options: validOpts.map((text, idx) => ({
          id: `opt-${Date.now()}-${idx}`,
          text,
          votes: 0
        })),
        votedOptionId: null
      };
    }

    const isDefaultStudent =
      trimmedAuthor.toLowerCase() === activeProfile.fullName.toLowerCase();

    const now = new Date();
    const time = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });

    // Buổi 8 (Bài 3 + Nâng cao B): await POST API và chỉ reset Form khi gửi thành công
    const result = await onCreatePost({
      author: trimmedAuthor,
      topic,
      handle: isDefaultStudent ? activeProfile.handle : toHandle(trimmedAuthor),
      shortName: isDefaultStudent ? activeProfile.shortName : toShortName(trimmedAuthor),
      time,
      content: trimmedContent,
      hashtag: normalizeHashtags(hashtag),
      status: "Vừa đăng bài mới trên Letters Social",
      avatarColor: isDefaultStudent
        ? activeProfile.avatarColor || "#b91c1c"
        : "#c2410c",
      avatarImage: isDefaultStudent ? activeProfile.avatarImage || "" : "",
      ...(createdPoll ? { poll: createdPoll } : {}),
      ...(postType === "image" && previewImages.length > 0
        ? {
            image: previewImages[0],
            images: previewImages,
            imageFilter,
            imageAlt: `Ảnh bài viết của ${trimmedAuthor}`
          }
        : {
            cardTheme
          })
    });

    if (result?.ok !== false) {
      resetForm();
    }
  }

  function handleKeyDown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      handleSubmit(e);
    }
  }

  if (!isOpen) {
    return (
      <section className="ig-composer-collapsed glass-card" aria-label="Tạo bài viết nhanh">
        <div className="composer-collapsed-row">
          <span className="ig-mini-ring" aria-hidden="true">
            {activeProfile.avatarImage ? (
              <img
                src={activeProfile.avatarImage}
                alt={activeProfile.fullName}
                className="ig-post-avatar ig-avatar-cover"
              />
            ) : (
              <span
                className="ig-post-avatar story-avatar-self"
                style={
                  activeProfile.avatarColor
                    ? { background: activeProfile.avatarColor }
                    : undefined
                }
              >
                {getInitials(author || activeProfile.fullName)}
              </span>
            )}
          </span>
          <button
            type="button"
            className="composer-prompt-btn"
            onClick={onOpen}
          >
            {activeProfile.shortName} ơi, bạn muốn chia sẻ điều gì đầu xuân?
          </button>
        </div>

        <div className="composer-quick-actions">
          <button
            type="button"
            className="composer-quick-btn"
            onClick={() => {
              setPostType("quote");
              onOpen();
            }}
          >
            🎨 Thẻ chữ Tết
          </button>
          <button
            type="button"
            className="composer-quick-btn"
            onClick={() => {
              setPostType("image");
              onOpen();
            }}
          >
            🖼️ Album ảnh + Filter
          </button>
          <button
            type="button"
            className="composer-quick-btn"
            onClick={() => {
              setIncludePoll(true);
              onOpen();
            }}
          >
            📊 Bình chọn
          </button>
          <button
            type="button"
            className="btn-tet btn-tet-sm"
            onClick={onOpen}
          >
            ✍️ Viết bài
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="ig-composer glass-card" aria-label="Tạo bài viết mới">
      <div className="composer-header">
        <div className="composer-user">
          <span className="ig-mini-ring" aria-hidden="true">
            {activeProfile.avatarImage ? (
              <img
                src={activeProfile.avatarImage}
                alt={activeProfile.fullName}
                className="ig-post-avatar ig-avatar-cover"
              />
            ) : (
              <span
                className="ig-post-avatar story-avatar-self"
                style={
                  activeProfile.avatarColor
                    ? { background: activeProfile.avatarColor }
                    : undefined
                }
              >
                {getInitials(author || activeProfile.fullName)}
              </span>
            )}
          </span>
          <div>
            <h2>Tạo bài viết mới</h2>
            <p>Chia sẻ cảm nghĩ hoặc album ảnh kèm bộ lọc màu Instagram</p>
          </div>
        </div>
        <button
          type="button"
          className="composer-collapse-btn"
          onClick={onClose}
          aria-label="Thu gọn khung đăng bài"
          title="Thu gọn"
        >
          ✕
        </button>
      </div>

      <form className="composer-form" onSubmit={handleSubmit} noValidate>
        <div className="composer-row-3">
          <label className="composer-field">
            <span className="composer-label">Người đăng</span>
            <input
              type="text"
              className="composer-input"
              value={author}
              onChange={e => setAuthor(e.target.value)}
              placeholder={activeProfile.fullName}
              maxLength={60}
            />
          </label>

          <label className="composer-field">
            <span className="composer-label">Chủ đề</span>
            <select
              className="composer-input"
              value={topic}
              onChange={e => setTopic(e.target.value)}
            >
              <option value="Học tập">Học tập</option>
              <option value="Công nghệ">Công nghệ</option>
              <option value="Chia sẻ">Chia sẻ</option>
            </select>
          </label>

          <label className="composer-field">
            <span className="composer-label">Hashtag</span>
            <input
              type="text"
              className="composer-input"
              value={hashtag}
              onChange={e => setHashtag(e.target.value)}
              placeholder="#ReactJS #LettersSocial #Tet2027"
              maxLength={120}
            />
          </label>
        </div>

        <label className="composer-field">
          <div className="composer-label-row">
            <span className="composer-label">Nội dung bài viết *</span>
            <span className="composer-counter">
              {content.length}/{MAX_CONTENT_LENGTH}
            </span>
          </div>
          <textarea
            ref={textareaRef}
            className="composer-textarea"
            rows={3}
            maxLength={MAX_CONTENT_LENGTH}
            placeholder="Viết cảm nghĩ đầu năm, gắn thẻ @minhanh.dev, hoặc chia sẻ ảnh..."
            value={content}
            onChange={e => {
              setContent(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
          />
        </label>

        <div className="composer-quick-tags" aria-label="Hashtag gợi ý">
          <span className="composer-tags-hint">Gợi ý:</span>
          {QUICK_HASHTAGS.map(tag => (
            <button
              key={tag}
              type="button"
              className="composer-tag-chip"
              onClick={() => handleAddQuickTag(tag)}
            >
              + {tag}
            </button>
          ))}
        </div>

        {/* Mode switch: Quote Card vs Photo/Carousel Post */}
        <div className="composer-mode-bar">
          <div className="composer-mode-tabs" role="tablist" aria-label="Kiểu hiển thị bài viết">
            <button
              type="button"
              role="tab"
              aria-selected={postType === "quote"}
              className={`composer-mode-btn ${postType === "quote" ? "active" : ""}`}
              onClick={() => {
                setPostType("quote");
                setError("");
              }}
            >
              🎨 Thẻ chữ Tết
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={postType === "image"}
              className={`composer-mode-btn ${postType === "image" ? "active" : ""}`}
              onClick={() => {
                setPostType("image");
                setError("");
              }}
            >
              🖼️ Ảnh / Album ({previewImages.length}/{MAX_IMAGES})
            </button>
            <button
              type="button"
              className={`composer-mode-btn ${includePoll ? "active" : ""}`}
              onClick={() => {
                setIncludePoll(prev => !prev);
                setError("");
              }}
            >
              📊 {includePoll ? "Đang có Bình chọn" : "+ Bình chọn"}
            </button>
          </div>

          {postType === "quote" && (
            <div className="composer-theme-picker" aria-label="Chọn màu nền thẻ Tết">
              {QUOTE_THEMES.map(theme => (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-chip ${cardTheme === theme.id ? "active" : ""}`}
                  onClick={() => setCardTheme(theme.id)}
                  title={`Nền ${theme.label}`}
                >
                  <span
                    className="theme-dot"
                    style={{ background: theme.swatch }}
                    aria-hidden="true"
                  />
                  <span>{theme.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Multi-Image + Instagram Filters Panel */}
        {postType === "image" && (
          <div className="composer-image-panel">
            <div className="composer-image-inputs">
              <label className="composer-upload-btn">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  hidden
                />
                <span>📁 Thêm ảnh ({attachedImages.length}/{MAX_IMAGES})</span>
              </label>

              <input
                type="url"
                className="composer-input"
                placeholder="Hoặc dán URL ảnh (https://...)"
                value={imageUrl}
                onChange={e => {
                  setImageUrl(e.target.value);
                  setImageError("");
                  if (error) setError("");
                }}
              />

              {imageUrl.trim() && (
                <button
                  type="button"
                  className="composer-secondary-btn"
                  onClick={handleAddUrlImage}
                >
                  + Thêm URL
                </button>
              )}

              {previewImages.length > 0 && (
                <button
                  type="button"
                  className="composer-clear-img"
                  onClick={handleClearImages}
                >
                  Xóa hết
                </button>
              )}
            </div>

            {imageError && (
              <p className="composer-error" role="alert">{imageError}</p>
            )}

            {/* Instagram Color Filters */}
            {previewImages.length > 0 && (
              <>
                <div className="composer-filter-bar" aria-label="Bộ lọc màu ảnh Instagram">
                  <span className="composer-tags-hint">✨ Bộ lọc màu:</span>
                  {PHOTO_FILTERS.map(f => (
                    <button
                      key={f.id}
                      type="button"
                      className={`theme-chip ${imageFilter === f.id ? "active" : ""}`}
                      onClick={() => setImageFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="composer-preview-strip">
                  {previewImages.map((src, idx) => (
                    <div key={`${idx}-${src.slice(0, 24)}`} className="composer-preview-thumb">
                      <img
                        src={src}
                        alt={`Xem trước ảnh ${idx + 1}`}
                        className={imageFilter !== "none" ? `filter-${imageFilter}` : ""}
                        onError={() =>
                          setImageError("Có đường dẫn ảnh không tải được. Vui lòng kiểm tra lại URL.")
                        }
                      />
                      <span className="thumb-index">
                        {idx + 1}/{previewImages.length}
                      </span>
                      {idx < attachedImages.length && (
                        <button
                          type="button"
                          className="thumb-remove-btn"
                          onClick={() => handleRemoveImage(idx)}
                          aria-label={`Xóa ảnh ${idx + 1}`}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Optional Poll Creator */}
        {includePoll && (
          <div className="composer-poll-panel">
            <div className="composer-label-row">
              <span className="composer-label">📊 Câu hỏi bình chọn</span>
              <button
                type="button"
                className="ig-comment-reply-btn"
                onClick={() => setIncludePoll(false)}
              >
                Gỡ bình chọn
              </button>
            </div>
            <input
              type="text"
              className="composer-input"
              placeholder="Câu hỏi bình chọn (để trống sẽ lấy nội dung bài viết)..."
              value={pollQuestion}
              onChange={e => setPollQuestion(e.target.value)}
              maxLength={120}
            />
            <div className="composer-poll-options">
              {pollOptions.map((opt, idx) => (
                <div key={idx} className="poll-opt-input-row">
                  <input
                    type="text"
                    className="composer-input"
                    placeholder={`Lựa chọn ${idx + 1}...`}
                    value={opt}
                    onChange={e => handlePollOptionChange(idx, e.target.value)}
                    maxLength={70}
                  />
                  {pollOptions.length > 2 && (
                    <button
                      type="button"
                      className="ig-comment-del"
                      onClick={() => handleRemovePollOption(idx)}
                      aria-label={`Xóa lựa chọn ${idx + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            {pollOptions.length < 4 && (
              <button
                type="button"
                className="composer-tag-chip"
                onClick={handleAddPollOption}
              >
                + Thêm lựa chọn ({pollOptions.length}/4)
              </button>
            )}
          </div>
        )}

        {/* Live Quote Card Preview when typing */}
        {postType === "quote" && content.trim() && (
          <div className={`composer-quote-preview theme-${cardTheme}`} aria-label="Xem trước thẻ bài viết">
            <span className="quote-ornament-top">✦ Xem trước • Tết Đinh Mùi 2027 ✦</span>
            <p>“{content.trim()}”</p>
            <span>— {author.trim() || activeProfile.fullName} —</span>
          </div>
        )}

        {attachedLocation && (
          <div className="composer-location-chip" role="status">
            <span>
              📍 Đính kèm vị trí:{" "}
              <strong>
                {attachedLocation.lat.toFixed(5)}, {attachedLocation.lng.toFixed(5)}
              </strong>
              {attachedLocation.placeName ? ` • ${attachedLocation.placeName}` : ""}
            </span>
            {onClearLocation && (
              <button
                type="button"
                className="ig-comment-reply-btn"
                onClick={onClearLocation}
              >
                ✕ Gỡ vị trí
              </button>
            )}
          </div>
        )}

        {sending && (
          <p className="composer-sending-banner" role="status">
            ⏳ Đang gửi bài viết lên REST API...
          </p>
        )}

        {sendError && (
          <p className="composer-error" role="alert">
            ⚠️ {sendError} (Nội dung biểu mẫu được giữ nguyên để bạn thử lại)
          </p>
        )}

        {error && (
          <p className="composer-error" role="alert">
            ⚠️ {error}
          </p>
        )}

        <div className="composer-footer">
          <span className="composer-shortcut-hint">
            Mẹo: Nhấn <strong>Ctrl + Enter</strong> để đăng nhanh
          </span>
          <div className="composer-submit-group">
            <button
              type="button"
              className="composer-secondary-btn"
              onClick={resetForm}
              disabled={sending || (!content && previewImages.length === 0)}
            >
              Làm mới
            </button>
            <button type="submit" className="btn-tet" disabled={sending}>
              {sending ? "⏳ Đang gửi..." : "🚀 Đăng bài"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default CreatePostForm;
