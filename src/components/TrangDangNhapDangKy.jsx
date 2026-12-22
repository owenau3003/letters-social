import { useRef, useState } from "react";
import AnhDaiDien from "./AnhDaiDien";
import {
  dangKyBangJson,
  dangNhapBangJson,
  taoChuoiJsonAnToan,
  xuatFileTaiKhoanJson
} from "../utils/quanLyTaiKhoanJson";

function taoGoiYHandle(name) {
  return (name || "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);
}

function TrangDangNhapDangKy({
  accounts,
  darkMode,
  onToggleDarkMode,
  onLoginSuccess,
  onRegisterSuccess,
  onImportJsonText
}) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [identifier, setIdentifier] = useState("aulethanhtai");
  const [loginPassword, setLoginPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [handle, setHandle] = useState("");
  const [handleTouched, setHandleTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [showJsonPreview, setShowJsonPreview] = useState(false);
  const importInputRef = useRef(null);

  const quickAccounts = accounts.slice(0, 4);

  function handleLoginSubmit(e) {
    e.preventDefault();
    setError("");
    setInfoMsg("");
    const result = dangNhapBangJson(accounts, identifier, loginPassword);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onLoginSuccess(result.account);
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    setError("");
    setInfoMsg("");
    const result = dangKyBangJson(accounts, {
      fullName,
      handle,
      email,
      studentId,
      password: regPassword,
      confirmPassword
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onRegisterSuccess(result.account, result.nextAccounts);
  }

  function handleQuickFill(acc) {
    setMode("login");
    setIdentifier(acc.handle);
    setLoginPassword(acc.password || "123456");
    setError("");
    setInfoMsg(`Đã điền sẵn tài khoản @${acc.handle} (mật khẩu: ${acc.password || "123456"}).`);
  }

  function handleJsonFileImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const res = onImportJsonText(reader.result);
        if (res && !res.ok) {
          setError(res.error);
          setInfoMsg("");
        } else if (res) {
          setError("");
          setInfoMsg(
            `✅ Đã nhập file JSON thành công (${res.addedCount} tài khoản mới).`
          );
        }
      }
    };
    reader.readAsText(file, "utf-8");
    if (importInputRef.current) importInputRef.current.value = "";
  }

  return (
    <div className="app-shell auth-shell">
      <div className="blossom-layer" aria-hidden="true">
        <span className="petal petal-1">🌸</span>
        <span className="petal petal-2">🌼</span>
        <span className="petal petal-3">🌸</span>
        <span className="petal petal-4">🌼</span>
      </div>

      <div className="auth-container">
        {/* Left Festive Showcase */}
        <section className="auth-showcase glass-card" aria-label="Giới thiệu Letters Social">
          <div className="auth-brand-row">
            <span className="auth-lantern" aria-hidden="true">🏮</span>
            <div>
              <h1 className="auth-brand-title">Letters Social</h1>
              <span className="spring-pill">✦ Tết Đinh Mùi 2027</span>
            </div>
          </div>

          <p className="auth-tagline">
            Mạng xã hội mini phong cách Instagram của lớp Ứng dụng Web — kết nối bạn bè, chia sẻ khoảnh khắc đầu xuân và lưu trữ tài khoản trực tiếp bằng <strong>JSON</strong>.
          </p>

          <ul className="auth-feature-list">
            <li>📸 <strong>Story 24h, Bạn thân & Phát trực tiếp</strong></li>
            <li>🎬 <strong>Thước phim Reels & Khám phá Mosaic</strong></li>
            <li>💬 <strong>Tin nhắn trực tiếp, gửi ảnh & Notes</strong></li>
            <li>📄 <strong>Quản lý tài khoản chuẩn JSON (Xem / Xuất / Nhập)</strong></li>
          </ul>

          <div className="auth-members-preview">
            <div className="auth-avatar-stack">
              {accounts.slice(0, 6).map(acc => (
                <AnhDaiDien
                  key={acc.handle}
                  src={acc.avatarImage}
                  name={acc.fullName}
                  color={acc.avatarColor}
                  className="auth-stack-avatar"
                />
              ))}
            </div>
            <span>
              <strong>{accounts.length} tài khoản</strong> đã sẵn sàng trong <code>taiKhoan.json</code>
            </span>
          </div>
        </section>

        {/* Right Auth Card */}
        <section className="auth-card glass-card" aria-label="Đăng nhập và Đăng ký">
          <div className="auth-card-top">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={`auth-tab-btn ${mode === "login" ? "active" : ""}`}
                onClick={() => {
                  setMode("login");
                  setError("");
                  setInfoMsg("");
                }}
              >
                🔐 Đăng nhập
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                className={`auth-tab-btn ${mode === "register" ? "active" : ""}`}
                onClick={() => {
                  setMode("register");
                  setError("");
                  setInfoMsg("");
                }}
              >
                ✨ Đăng ký
              </button>
            </div>

            <button
              type="button"
              className="mobile-top-icon"
              onClick={onToggleDarkMode}
              title={darkMode ? "Chế độ sáng" : "Chế độ tối"}
              aria-label={darkMode ? "Chế độ sáng" : "Chế độ tối"}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>

          {mode === "login" ? (
            <form className="auth-form" onSubmit={handleLoginSubmit} noValidate>
              <div className="auth-heading">
                <h2>Chào mừng trở lại!</h2>
                <p>Đăng nhập bằng tên người dùng hoặc email trong file JSON</p>
              </div>

              <label className="composer-field">
                <span className="composer-label">Tên đăng nhập (@handle) hoặc Email</span>
                <input
                  type="text"
                  className="composer-input"
                  placeholder="VD: aulethanhtai hoặc tai.501250083@letters.edu.vn"
                  value={identifier}
                  onChange={e => {
                    setIdentifier(e.target.value);
                    if (error) setError("");
                  }}
                  autoComplete="username"
                />
              </label>

              <label className="composer-field">
                <span className="composer-label">Mật khẩu</span>
                <div className="auth-password-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="composer-input"
                    placeholder="Nhập mật khẩu..."
                    value={loginPassword}
                    onChange={e => {
                      setLoginPassword(e.target.value);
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
              {infoMsg && (
                <p className="auth-info-banner" role="status">
                  {infoMsg}
                </p>
              )}

              <button type="submit" className="btn-tet auth-submit-btn">
                🚀 Đăng nhập ngay
              </button>

              {/* Quick Demo Account Selector */}
              <div className="auth-quick-box">
                <span className="auth-quick-label">
                  ⚡ Điền nhanh tài khoản mẫu (mật khẩu mặc định: <code>123456</code>):
                </span>
                <div className="auth-quick-chips">
                  {quickAccounts.map(acc => (
                    <button
                      key={acc.handle}
                      type="button"
                      className={`auth-quick-chip ${
                        identifier.toLowerCase() === acc.handle.toLowerCase()
                          ? "active"
                          : ""
                      }`}
                      onClick={() => handleQuickFill(acc)}
                    >
                      <AnhDaiDien
                        src={acc.avatarImage}
                        name={acc.fullName}
                        color={acc.avatarColor}
                        className="cf-avatar"
                      />
                      <span>@{acc.handle}</span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegisterSubmit} noValidate>
              <div className="auth-heading">
                <h2>Tạo tài khoản mới</h2>
                <p>Tài khoản mới sẽ tự động lưu vào kho dữ liệu JSON</p>
              </div>

              <div className="composer-row-2">
                <label className="composer-field">
                  <span className="composer-label">Họ và tên *</span>
                  <input
                    type="text"
                    className="composer-input"
                    placeholder="VD: Nguyễn Văn An"
                    value={fullName}
                    onChange={e => {
                      const val = e.target.value;
                      setFullName(val);
                      if (!handleTouched) {
                        setHandle(taoGoiYHandle(val));
                      }
                      if (error) setError("");
                    }}
                    maxLength={50}
                  />
                </label>

                <label className="composer-field">
                  <span className="composer-label">Tên đăng nhập (@handle) *</span>
                  <input
                    type="text"
                    className="composer-input"
                    placeholder="VD: nguyenvanan"
                    value={handle}
                    onChange={e => {
                      setHandleTouched(true);
                      setHandle(e.target.value);
                      if (error) setError("");
                    }}
                    maxLength={24}
                  />
                </label>
              </div>

              <div className="composer-row-2">
                <label className="composer-field">
                  <span className="composer-label">Email *</span>
                  <input
                    type="email"
                    className="composer-input"
                    placeholder="an.k25@letters.edu.vn"
                    value={email}
                    onChange={e => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    autoComplete="email"
                  />
                </label>

                <label className="composer-field">
                  <span className="composer-label">MSSV (tùy chọn)</span>
                  <input
                    type="text"
                    className="composer-input"
                    placeholder="VD: 501250199"
                    value={studentId}
                    onChange={e => setStudentId(e.target.value)}
                    maxLength={20}
                  />
                </label>
              </div>

              <div className="composer-row-2">
                <label className="composer-field">
                  <span className="composer-label">Mật khẩu * (≥ 6 ký tự)</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="composer-input"
                    placeholder="Tối thiểu 6 ký tự"
                    value={regPassword}
                    onChange={e => {
                      setRegPassword(e.target.value);
                      if (error) setError("");
                    }}
                    autoComplete="new-password"
                  />
                </label>

                <label className="composer-field">
                  <span className="composer-label">Xác nhận mật khẩu *</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="composer-input"
                    placeholder="Nhập lại mật khẩu"
                    value={confirmPassword}
                    onChange={e => {
                      setConfirmPassword(e.target.value);
                      if (error) setError("");
                    }}
                    autoComplete="new-password"
                  />
                </label>
              </div>

              <label className="auth-show-pass-row">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(prev => !prev)}
                />
                <span>Hiển thị mật khẩu</span>
              </label>

              {error && (
                <p className="composer-error" role="alert">
                  ⚠️ {error}
                </p>
              )}

              <button type="submit" className="btn-tet auth-submit-btn">
                ✨ Đăng ký & Vào Letters Social
              </button>
            </form>
          )}

          {/* JSON Account Manager Footer */}
          <div className="auth-json-footer">
            <div className="auth-json-actions">
              <button
                type="button"
                className="ig-text-link"
                onClick={() => setShowJsonPreview(prev => !prev)}
              >
                {showJsonPreview
                  ? "🔽 Ẩn dữ liệu JSON"
                  : `📄 Xem taiKhoan.json (${accounts.length})`}
              </button>

              <div className="auth-json-btns">
                <button
                  type="button"
                  className="composer-tag-chip"
                  onClick={() => xuatFileTaiKhoanJson(accounts)}
                  title="Tải danh sách tài khoản dạng file .json"
                >
                  ⬇️ Tải JSON
                </button>
                <label className="composer-tag-chip" style={{ cursor: "pointer" }}>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleJsonFileImport}
                    hidden
                  />
                  ⬆️ Nhập JSON
                </label>
              </div>
            </div>

            {showJsonPreview && (
              <pre className="json-code-viewer" aria-label="Xem trước dữ liệu JSON tài khoản">
                {taoChuoiJsonAnToan(accounts, true)}
              </pre>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default TrangDangNhapDangKy;
