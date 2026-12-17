import { useState } from "react";
import Footer from "./ChanTrang";
import UserAvatar from "./AnhDaiDien";

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SidebarRight({
  userProfile,
  posts,
  users,
  followedAuthors,
  onToggleFollow,
  onOpenUserProfile,
  onOpenMembers,
  onOpenProfile,
  onOpenAccountSwitcher,
  notes,
  onAddNote,
  onToggleNote
}) {
  const [noteInput, setNoteInput] = useState("");

  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const totalComments = posts.reduce(
    (sum, p) => sum + (p.commentList ? p.commentList.length : p.comments ?? 0),
    0
  );

  function handleNoteSubmit(e) {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteInput("");
  }

  return (
    <aside className="ig-right-rail">
      {/* Classic Instagram Top-Right Account Row */}
      <div className="ig-account-card glass-card">
        <div className="ig-account-row">
          <button
            type="button"
            className="ig-account-left ig-suggest-user-btn"
            onClick={onOpenProfile}
          >
            <span className="ig-account-ring" aria-hidden="true">
              {userProfile.avatarImage ? (
                <img
                  src={userProfile.avatarImage}
                  alt={userProfile.fullName}
                  className="ig-account-avatar ig-avatar-cover"
                />
              ) : (
                <span
                  className="ig-account-avatar"
                  style={{ background: userProfile.avatarColor || "#b91c1c" }}
                >
                  {getInitials(userProfile.fullName)}
                </span>
              )}
            </span>
            <div className="ig-account-info">
              <strong>{userProfile.handle}</strong>
              <span>{userProfile.fullName}</span>
              <span className="ig-account-mssv">
                {userProfile.studentId
                  ? `MSSV: ${userProfile.studentId}`
                  : userProfile.role || "Thành viên K25"}
              </span>
            </div>
          </button>
          <button
            type="button"
            className="ig-text-link"
            onClick={onOpenAccountSwitcher}
            title="Chuyển đổi tài khoản"
          >
            Chuyển
          </button>
        </div>

        <div className="ig-mini-stats">
          <div>
            <strong>{posts.length}</strong>
            <span>Bài viết</span>
          </div>
          <div>
            <strong>{totalLikes}</strong>
            <span>Lượt thích</span>
          </div>
          <div>
            <strong>{totalComments}</strong>
            <span>Bình luận</span>
          </div>
        </div>
      </div>

      {/* Classic Instagram "Gợi ý cho bạn" Suggestions (10 members) */}
      <section className="ig-suggest-card glass-card">
        <div className="ig-suggest-head">
          <h3>Thành viên lớp ({users.length})</h3>
          <button
            type="button"
            className="ig-text-link"
            onClick={onOpenMembers}
          >
            Xem tất cả
          </button>
        </div>

        <ul className="ig-suggest-list ig-suggest-scroll">
          {users.map(member => {
            const isFollowing = followedAuthors.includes(member.name);
            return (
              <li key={member.id} className="ig-suggest-item">
                <button
                  type="button"
                  className="ig-suggest-user ig-suggest-user-btn"
                  onClick={() => onOpenUserProfile(member.name)}
                  title={`Xem trang cá nhân ${member.name}`}
                >
                  <UserAvatar
                    src={member.avatarImage}
                    name={member.name}
                    color={member.avatarColor || "#b91c1c"}
                    className="ig-suggest-avatar"
                  />
                  <div className="ig-suggest-meta">
                    <strong>{member.name}</strong>
                    <span>{member.status}</span>
                  </div>
                </button>
                <button
                  type="button"
                  className={`ig-follow-btn ${isFollowing ? "following" : ""}`}
                  onClick={() =>
                    onToggleFollow({
                      author: member.name,
                      avatarColor: member.avatarColor
                    })
                  }
                >
                  {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Compact Spring Notes */}
      <section className="ig-notes-card glass-card">
        <h3 className="ig-notes-title">📝 Ghi chú đầu năm</h3>
        <form className="ig-note-form" onSubmit={handleNoteSubmit}>
          <input
            type="text"
            className="ig-note-input"
            placeholder="Thêm việc cần nhớ..."
            value={noteInput}
            onChange={e => setNoteInput(e.target.value)}
          />
          <button type="submit" className="ig-note-add" aria-label="Thêm ghi chú">
            +
          </button>
        </form>
        <ul className="ig-note-list">
          {notes.map(note => (
            <li key={note.id} className={`ig-note-item ${note.done ? "done" : ""}`}>
              <label>
                <input
                  type="checkbox"
                  checked={note.done}
                  onChange={() => onToggleNote(note.id)}
                />
                <span>{note.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </aside>
  );
}

export default SidebarRight;
