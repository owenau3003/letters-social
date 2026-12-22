import { useRef, useState } from "react";
import UserAvatar from "./AnhDaiDien";
import {
  taoChuoiJsonAnToan,
  xuatFileTaiKhoanJson
} from "../utils/quanLyTaiKhoanJson";

function SettingsView({
  userProfile,
  accounts,
  users,
  posts,
  hiddenPostIds,
  closeFriendAuthors,
  isPrivateAccount,
  darkMode,
  autoReplyDm,
  onTogglePrivate,
  onToggleDarkMode,
  onToggleAutoReply,
  onToggleCloseFriend,
  onRestoreArchivedPost,
  onUnhidePost,
  onOpenAccountSwitcher,
  onOpenEditProfile,
  onChangePassword,
  onImportJsonText,
  onLogout,
  onResetDemo
}) {
  const [showJsonData, setShowJsonData] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassFields, setShowPassFields] = useState(false);
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState("");
  const jsonFileRef = useRef(null);
  const archivedPosts = posts.filter(p => p.archived);
  const hiddenPosts = posts.filter(p => hiddenPostIds.includes(p.id));

  function handlePasswordSubmit(e) {
    e.preventDefault();
    setPassError("");
    setPassSuccess("");
    const result = onChangePassword?.({
      currentPassword,
      newPassword,
      confirmPassword
    });
    if (result && !result.ok) {
      setPassError(result.error);
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPassSuccess(
      `✅ Đã đổi mật khẩu cho @${userProfile.handle} và lưu vào taiKhoan.json!`
    );
  }

  function handleJsonImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onImportJsonText?.(reader.result);
      }
    };
    reader.readAsText(file, "utf-8");
    if (jsonFileRef.current) jsonFileRef.current.value = "";
  }

  return (
    <section className="ig-settings glass-card" aria-label="Cài đặt tài khoản">
      <div className="settings-head">
        <div>
          <h1>⚙️ Cài đặt & Quyền riêng tư</h1>
          <p>Tùy chỉnh tài khoản, Bạn thân, Kho lưu trữ và trải nghiệm Letters Social</p>
        </div>
        <button
          type="button"
          className="btn-tet btn-tet-sm"
          onClick={onOpenAccountSwitcher}
        >
          🔄 Chuyển tài khoản
        </button>
      </div>

      {/* Account & Display Switches */}
      <div className="settings-block">
        <h2>👤 Tài khoản & Hiển thị</h2>

        <div className="settings-row">
          <div>
            <strong>Tài khoản đang hoạt động: @{userProfile.handle}</strong>
            <span>
              {userProfile.fullName}
              {userProfile.email ? ` • ${userProfile.email}` : ""}
            </span>
          </div>
          <div className="settings-btn-group">
            <button
              type="button"
              className="profile-secondary-btn"
              onClick={onOpenEditProfile}
            >
              ✏️ Sửa hồ sơ
            </button>
            <button
              type="button"
              className="composer-clear-img"
              onClick={onLogout}
            >
              🚪 Đăng xuất
            </button>
          </div>
        </div>

        <label className="settings-toggle-row">
          <div>
            <strong>🔒 Tài khoản riêng tư</strong>
            <span>Hiển thị biểu tượng khóa riêng tư trên trang cá nhân của bạn</span>
          </div>
          <input
            type="checkbox"
            className="ig-switch"
            checked={isPrivateAccount}
            onChange={onTogglePrivate}
          />
        </label>

        <label className="settings-toggle-row">
          <div>
            <strong>🌙 Chế độ tối (Tết Đêm Giao Thừa)</strong>
            <span>Chuyển giao diện sang nền tối dịu mắt vào ban đêm</span>
          </div>
          <input
            type="checkbox"
            className="ig-switch"
            checked={darkMode}
            onChange={onToggleDarkMode}
          />
        </label>

        <label className="settings-toggle-row">
          <div>
            <strong>💬 Phản hồi mô phỏng trong Tin nhắn</strong>
            <span>Hiển thị trạng thái “Đang nhập...” và bạn bè tự nhắn lại khi trò chuyện</span>
          </div>
          <input
            type="checkbox"
            className="ig-switch"
            checked={autoReplyDm}
            onChange={onToggleAutoReply}
          />
        </label>
      </div>

      {/* Change Password */}
      <div className="settings-block">
        <div className="settings-block-head">
          <h2>🔑 Bảo mật & Đổi mật khẩu</h2>
          <span>
            Thay đổi mật khẩu đăng nhập cho tài khoản <strong>@{userProfile.handle}</strong> (tự động cập nhật vào <code>src/data/taiKhoan.json</code>).
          </span>
        </div>

        <form className="settings-password-form" onSubmit={handlePasswordSubmit} noValidate>
          <label className="composer-field">
            <span className="composer-label">Mật khẩu hiện tại *</span>
            <input
              type={showPassFields ? "text" : "password"}
              className="composer-input"
              placeholder="Nhập mật khẩu hiện tại..."
              value={currentPassword}
              onChange={e => {
                setCurrentPassword(e.target.value);
                if (passError) setPassError("");
                if (passSuccess) setPassSuccess("");
              }}
              autoComplete="current-password"
            />
          </label>

          <div className="settings-pass-grid">
            <label className="composer-field">
              <span className="composer-label">Mật khẩu mới * (≥ 6 ký tự)</span>
              <input
                type={showPassFields ? "text" : "password"}
                className="composer-input"
                placeholder="Nhập mật khẩu mới..."
                value={newPassword}
                onChange={e => {
                  setNewPassword(e.target.value);
                  if (passError) setPassError("");
                  if (passSuccess) setPassSuccess("");
                }}
                autoComplete="new-password"
              />
            </label>

            <label className="composer-field">
              <span className="composer-label">Xác nhận mật khẩu mới *</span>
              <input
                type={showPassFields ? "text" : "password"}
                className="composer-input"
                placeholder="Nhập lại mật khẩu mới..."
                value={confirmPassword}
                onChange={e => {
                  setConfirmPassword(e.target.value);
                  if (passError) setPassError("");
                  if (passSuccess) setPassSuccess("");
                }}
                autoComplete="new-password"
              />
            </label>
          </div>

          <label className="auth-show-pass-row">
            <input
              type="checkbox"
              checked={showPassFields}
              onChange={() => setShowPassFields(prev => !prev)}
            />
            <span>Hiển thị mật khẩu</span>
          </label>

          {passError && (
            <p className="composer-error" role="alert">
              ⚠️ {passError}
            </p>
          )}
          {passSuccess && (
            <p className="settings-pass-success" role="status">
              {passSuccess}
            </p>
          )}

          <div>
            <button type="submit" className="btn-tet btn-tet-sm">
              💾 Cập nhật mật khẩu
            </button>
          </div>
        </form>
      </div>

      {/* JSON Accounts Database Manager */}
      <div className="settings-block">
        <div className="settings-block-head">
          <h2>📄 Quản lý tài khoản bằng JSON ({(accounts || []).length} tài khoản)</h2>
          <span>
            Khi chạy <code>npm run dev</code>, tài khoản mới sẽ tự ghi thẳng vào <code>src/data/taiKhoan.json</code> (và đồng bộ <code>localStorage</code> khi chạy GitHub Pages).
          </span>
        </div>

        <div className="settings-json-actions">
          <button
            type="button"
            className="profile-secondary-btn"
            onClick={() => setShowJsonData(prev => !prev)}
          >
            {showJsonData ? "🔽 Ẩn mã JSON" : "👁️ Xem dữ liệu JSON"}
          </button>
          <button
            type="button"
            className="profile-secondary-btn"
            onClick={() => xuatFileTaiKhoanJson(accounts || [])}
          >
            ⬇️ Xuất file taiKhoan.json
          </button>
          <label className="profile-secondary-btn" style={{ cursor: "pointer" }}>
            <input
              ref={jsonFileRef}
              type="file"
              accept="application/json,.json"
              onChange={handleJsonImport}
              hidden
            />
            ⬆️ Nhập file JSON
          </label>
        </div>

        {showJsonData && (
          <pre className="json-code-viewer" aria-label="Dữ liệu tài khoản dạng JSON">
            {taoChuoiJsonAnToan(accounts || [], true)}
          </pre>
        )}
      </div>

      {/* Close Friends Manager */}
      <div className="settings-block">
        <div className="settings-block-head">
          <h2>💚 Danh sách Bạn thân ({closeFriendAuthors.length})</h2>
          <span>Story Bạn thân sẽ hiện vòng viền màu xanh lá đặc trưng</span>
        </div>

        <div className="close-friends-grid">
          {users.map(user => {
            const isClose = closeFriendAuthors.includes(user.name);
            return (
              <button
                key={user.id}
                type="button"
                className={`close-friend-chip ${isClose ? "active" : ""}`}
                onClick={() => onToggleCloseFriend(user.name)}
              >
                <UserAvatar
                  src={user.avatarImage}
                  name={user.name}
                  color={user.avatarColor}
                  className="cf-avatar"
                />
                <span className="cf-name">{user.shortName}</span>
                <span className="cf-check">{isClose ? "💚" : "+"}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Archived Posts */}
      <div className="settings-block">
        <div className="settings-block-head">
          <h2>📦 Kho lưu trữ bài viết ({archivedPosts.length})</h2>
          <span>Bài viết đã lưu trữ sẽ ẩn khỏi bảng tin nhưng không bị mất</span>
        </div>

        {archivedPosts.length === 0 ? (
          <p className="settings-empty">
            Chưa có bài viết nào trong kho lưu trữ. Bạn có thể lưu trữ bài của mình qua menu <strong>•••</strong>.
          </p>
        ) : (
          <ul className="settings-item-list">
            {archivedPosts.map(post => (
              <li key={post.id} className="settings-post-row">
                <div>
                  <strong>{post.author}</strong>
                  <p>{post.content}</p>
                </div>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={() => onRestoreArchivedPost(post.id)}
                >
                  Khôi phục
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hidden Posts */}
      <div className="settings-block">
        <div className="settings-block-head">
          <h2>🙈 Bài viết đã ẩn ({hiddenPosts.length})</h2>
          <span>Khôi phục các bài viết bạn đã ẩn khỏi bảng tin</span>
        </div>

        {hiddenPosts.length === 0 ? (
          <p className="settings-empty">Không có bài viết nào đang bị ẩn.</p>
        ) : (
          <ul className="settings-item-list">
            {hiddenPosts.map(post => (
              <li key={post.id} className="settings-post-row">
                <div>
                  <strong>{post.author}</strong>
                  <p>{post.content}</p>
                </div>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={() => onUnhidePost(post.id)}
                >
                  Hiện lại
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Danger / Reset Demo */}
      <div className="settings-block settings-danger-zone">
        <div className="settings-row">
          <div>
            <strong>♻️ Khôi phục dữ liệu mẫu mặc định</strong>
            <span>Đưa toàn bộ bài viết, hồ sơ, tin nhắn và bộ sưu tập về trạng thái ban đầu</span>
          </div>
          <button
            type="button"
            className="composer-clear-img"
            onClick={onResetDemo}
          >
            Đặt lại dữ liệu
          </button>
        </div>
      </div>
    </section>
  );
}

export default SettingsView;
