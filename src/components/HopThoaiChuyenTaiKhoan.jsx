import { useEffect } from "react";
import UserAvatar from "./AnhDaiDien";

function AccountSwitcherModal({
  accounts,
  activeHandle,
  onSelectAccount,
  onClose
}) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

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

        <p className="switcher-hint">
          Chọn bất kỳ tài khoản nào để trải nghiệm đăng bài, bình luận và nhắn tin dưới góc nhìn của người đó:
        </p>

        <ul className="follow-modal-list">
          {accounts.map(acc => {
            const isCurrent = acc.handle === activeHandle;
            return (
              <li key={acc.handle}>
                <button
                  type="button"
                  className={`switcher-account-row ${isCurrent ? "active" : ""}`}
                  onClick={() => {
                    onSelectAccount(acc);
                    onClose();
                  }}
                >
                  <div className="ig-suggest-user">
                    <UserAvatar
                      src={acc.avatarImage}
                      name={acc.fullName}
                      color={acc.avatarColor || "#b91c1c"}
                      className="ig-suggest-avatar"
                    />
                    <div className="ig-suggest-meta">
                      <strong>
                        {acc.fullName}
                        {acc.isPrimary ? " (Chính)" : ""}
                      </strong>
                      <span>@{acc.handle} • {acc.role || "Thành viên K25"}</span>
                    </div>
                  </div>
                  <span className="switcher-check">
                    {isCurrent ? "✓ Đang dùng" : "Chuyển"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default AccountSwitcherModal;
