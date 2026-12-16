import { useState } from "react";
import { studentInfo } from "../data/posts";
import Footer from "./Footer";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SidebarRight({
  posts,
  onOpenProfile,
  notes,
  onAddNote,
  onToggleNote
}) {
  const [followedIds, setFollowedIds] = useState([1, 4]);
  const [noteInput, setNoteInput] = useState("");

  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const totalComments = posts.reduce((sum, p) => sum + (p.comments ?? 0), 0);

  function toggleFollow(id) {
    setFollowedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  }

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
          <div className="ig-account-left">
            <span className="ig-account-ring" aria-hidden="true">
              <span className="ig-account-avatar">TT</span>
            </span>
            <div className="ig-account-info">
              <strong>{studentInfo.handle}</strong>
              <span>{studentInfo.fullName}</span>
              <span className="ig-account-mssv">MSSV: {studentInfo.studentId}</span>
            </div>
          </div>
          <button
            type="button"
            className="ig-text-link"
            onClick={onOpenProfile}
          >
            Hồ sơ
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

      {/* Classic Instagram "Gợi ý cho bạn" Suggestions */}
      <section className="ig-suggest-card glass-card">
        <div className="ig-suggest-head">
          <h3>Gợi ý lớp Ứng dụng Web</h3>
          <span>{posts.length} thành viên</span>
        </div>

        <ul className="ig-suggest-list">
          {posts.map(member => {
            const isFollowing = followedIds.includes(member.id);
            return (
              <li key={member.id} className="ig-suggest-item">
                <div className="ig-suggest-user">
                  <span
                    className="ig-suggest-avatar"
                    style={{ background: member.avatarColor || "#b91c1c" }}
                    aria-hidden="true"
                  >
                    {getInitials(member.author)}
                  </span>
                  <div className="ig-suggest-meta">
                    <strong>{member.author}</strong>
                    <span>{member.status}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={`ig-follow-btn ${isFollowing ? "following" : ""}`}
                  onClick={() => toggleFollow(member.id)}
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
