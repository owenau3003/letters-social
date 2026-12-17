import { useEffect, useRef, useState } from "react";

const AVATAR_COLORS = [
  "#b91c1c",
  "#dc2626",
  "#d97706",
  "#be123c",
  "#991b1b",
  "#a21caf"
];

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function EditProfileModal({ profile, onSave, onClose }) {
  const [fullName, setFullName] = useState(profile.fullName || "");
  const [handle, setHandle] = useState(profile.handle || "");
  const [role, setRole] = useState(profile.role || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [website, setWebsite] = useState(profile.website || "");
  const [avatarColor, setAvatarColor] = useState(profile.avatarColor || "#b91c1c");
  const [avatarImage, setAvatarImage] = useState(profile.avatarImage || "");
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleAvatarFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp ảnh hợp lệ (JPG, PNG, WEBP...).");
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      setError("Ảnh đại diện vượt quá 2MB. Vui lòng chọn ảnh nhỏ hơn.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarImage(reader.result);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanHandle = handle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9._]/g, "");

    if (!cleanName) {
      setError("Vui lòng nhập tên hiển thị.");
      return;
    }
    if (!cleanHandle) {
      setError("Tên người dùng (@handle) chỉ gồm chữ thường, số, dấu chấm hoặc gạch dưới.");
      return;
    }

    const parts = cleanName.split(/\s+/);
    const shortName = parts[parts.length - 1] || cleanName;

    onSave({
      ...profile,
      fullName: cleanName,
      shortName,
      handle: cleanHandle,
      role: role.trim(),
      bio: bio.trim(),
      website: website.trim(),
      avatarColor,
      avatarImage
    });
    onClose();
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa trang cá nhân"
      onClick={onClose}
    >
      <div className="ig-edit-profile-modal glass-card" onClick={e => e.stopPropagation()}>
        <div className="edit-modal-head">
          <h2>✏️ Chỉnh sửa trang cá nhân</h2>
          <button
            type="button"
            className="composer-collapse-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        <form className="edit-profile-form" onSubmit={handleSubmit}>
          {/* Avatar Section */}
          <div className="edit-avatar-row">
            <div className="ig-profile-ring edit-avatar-ring">
              {avatarImage ? (
                <img
                  src={avatarImage}
                  alt={fullName}
                  className="ig-profile-avatar-img"
                />
              ) : (
                <div
                  className="ig-profile-avatar edit-avatar-fallback"
                  style={{ background: avatarColor }}
                >
                  {getInitials(fullName || profile.fullName)}
                </div>
              )}
            </div>

            <div className="edit-avatar-controls">
              <strong>@{handle || profile.handle}</strong>
              <div className="edit-avatar-btns">
                <label className="composer-upload-btn edit-upload-sm">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarFile}
                    hidden
                  />
                  <span>📷 Đổi ảnh đại diện</span>
                </label>
                {avatarImage && (
                  <button
                    type="button"
                    className="composer-clear-img"
                    onClick={() => {
                      setAvatarImage("");
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                  >
                    Gỡ ảnh
                  </button>
                )}
              </div>

              {!avatarImage && (
                <div className="edit-color-swatches" aria-label="Chọn màu nền đại diện">
                  {AVATAR_COLORS.map(color => (
                    <button
                      key={color}
                      type="button"
                      className={`avatar-swatch ${avatarColor === color ? "active" : ""}`}
                      style={{ background: color }}
                      onClick={() => setAvatarColor(color)}
                      aria-label={`Chọn màu ${color}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="composer-row-2">
            <label className="composer-field">
              <span className="composer-label">Tên hiển thị *</span>
              <input
                type="text"
                className="composer-input"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                maxLength={50}
              />
            </label>

            <label className="composer-field">
              <span className="composer-label">Tên người dùng (@handle) *</span>
              <input
                type="text"
                className="composer-input"
                value={handle}
                onChange={e => setHandle(e.target.value)}
                maxLength={24}
              />
            </label>
          </div>

          <div className="composer-row-2">
            <label className="composer-field">
              <span className="composer-label">Danh xưng / Vai trò</span>
              <input
                type="text"
                className="composer-input"
                placeholder="VD: Sinh viên K25 • Frontend React"
                value={role}
                onChange={e => setRole(e.target.value)}
                maxLength={48}
              />
            </label>

            <label className="composer-field">
              <span className="composer-label">Liên kết (Website)</span>
              <input
                type="text"
                className="composer-input"
                placeholder="VD: github.com/aulethanhtai"
                value={website}
                onChange={e => setWebsite(e.target.value)}
                maxLength={80}
              />
            </label>
          </div>

          <label className="composer-field">
            <div className="composer-label-row">
              <span className="composer-label">Tiểu sử (Bio)</span>
              <span className="composer-counter">{bio.length}/150</span>
            </div>
            <textarea
              className="composer-textarea"
              rows={3}
              maxLength={150}
              placeholder="Giới thiệu ngắn về bạn..."
              value={bio}
              onChange={e => setBio(e.target.value)}
            />
          </label>

          {error && (
            <p className="composer-error" role="alert">
              ⚠️ {error}
            </p>
          )}

          <div className="edit-modal-footer">
            <button
              type="button"
              className="composer-secondary-btn"
              onClick={onClose}
            >
              Hủy
            </button>
            <button type="submit" className="btn-tet">
              💾 Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfileModal;
