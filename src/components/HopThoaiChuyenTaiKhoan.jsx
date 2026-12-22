import { useEffect, useState } from "react";
import UserAvatar from "./AnhDaiDien";
import { dangNhapBangJson } from "../utils/quanLyTaiKhoanJson";

function AccountSwitcherModal({
  accounts,
  activeAccount,
  onSelectAccount,
  onGoToRegister,
  onLogout,
  onClose
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const result = dangNhapBangJson(accounts, identifier, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    if (
      activeAccount &&
      result.account.handle.toLowerCase() === activeAccount.handle.toLowerCase()
    ) {
      setError("Bạn đang đăng nhập bằng tài khoản này rồi.");
      return;
    }

    onSelectAccount(result.account);
    onClose();
  }

  return (
    <div
      className="ig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chuyển đổi tài khoản"
      onClick={onClose}
    >
      <div className="ig-follow-modal glass-card" onClick={e => e.stopPropagation()}>
        <div className="edit-modal-head">
          <h2>🔄 Chuyển đổi tài khoản</h2>
          <button
            type="button"
            className="composer-collapse-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        {activeAccount && (
          <div className="switcher-current-card">
            <div className="ig-suggest-user">
              <UserAvatar
                src={activeAccount.avatarImage}
                name={activeAccount.fullName}
                color={activeAccount.avatarColor || "#b91c1c"}
                className="ig-suggest-avatar"
              />
              <div className="ig-suggest-meta">
                <strong>{activeAccount.fullName}</strong>
                <span>
                  @{activeAccount.handle}
                  {activeAccount.email ? ` • ${activeAccount.email}` : ""}
                </span>
              </div>
            </div>
            <span className="switcher-check">✓ Đang dùng</span>
          </div>
        )}

        <p className="switcher-hint">
          Mỗi tài khoản là tài khoản cá nhân riêng biệt. Nhập <strong>tên đăng nhập (hoặc email)</strong> và <strong>mật khẩu</strong> để chuyển sang tài khoản khác:
        </p>

        <form className="switcher-form" onSubmit={handleSubmit} noValidate>
          <label className="composer-field">
            <span className="composer-label">Tên đăng nhập (@handle) hoặc Email</span>
            <input
              type="text"
              className="composer-input"
              placeholder="VD: minhanh.dev hoặc minhanh@letters.edu.vn"
              value={identifier}
              onChange={e => {
                setIdentifier(e.target.value);
                if (error) setError("");
              }}
              autoComplete="username"
              autoFocus
            />
          </label>

          <label className="composer-field">
            <span className="composer-label">Mật khẩu</span>
            <div className="auth-password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                className="composer-input"
                placeholder="Nhập mật khẩu tài khoản..."
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                title={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </label>

          {error && (
            <p className="composer-error" role="alert">
              ⚠️ {error}
            </p>
          )}

          <button type="submit" className="btn-tet auth-submit-btn">
            🔐 Đăng nhập & Chuyển tài khoản
          </button>
        </form>

        <div className="switcher-footer-actions">
          <button
            type="button"
            className="profile-secondary-btn"
            onClick={() => {
              onClose();
              onGoToRegister?.();
            }}
          >
            ✨ Đăng ký tài khoản mới
          </button>
          <button
            type="button"
            className="composer-clear-img"
            onClick={() => {
              onClose();
              onLogout?.();
            }}
          >
            🚪 Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
}

export default AccountSwitcherModal;
