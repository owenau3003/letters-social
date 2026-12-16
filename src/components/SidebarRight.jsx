import { useState } from "react";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SidebarRight({
  posts,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterChange,
  notes,
  onAddNote,
  onToggleNote
}) {
  const [noteInput, setNoteInput] = useState("");

  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const totalComments = posts.reduce((sum, p) => sum + (p.comments ?? 0), 0);

  function handleNoteSubmit(e) {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteInput("");
  }

  return (
    <aside className="sidebar-right">
      {/* Search & Filter */}
      <section className="widget-card glass-card">
        <h3 className="widget-title">
          <span aria-hidden="true">🔍</span> Tìm kiếm &amp; Lọc bài
        </h3>
        <input
          type="text"
          className="search-input"
          placeholder="Tìm theo tên hoặc nội dung..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
        <div className="filter-chips">
          <button
            type="button"
            className={`chip ${filterMode === "newest" ? "active" : ""}`}
            onClick={() => onFilterChange("newest")}
          >
            Mới nhất
          </button>
          <button
            type="button"
            className={`chip ${filterMode === "mostLiked" ? "active" : ""}`}
            onClick={() => onFilterChange("mostLiked")}
          >
            Nhiều thích
          </button>
          <button
            type="button"
            className={`chip ${filterMode === "withImage" ? "active" : ""}`}
            onClick={() => onFilterChange("withImage")}
          >
            Có ảnh
          </button>
        </div>
      </section>

      {/* Class Members & Live Stats */}
      <section className="widget-card glass-card">
        <h3 className="widget-title">
          <span aria-hidden="true">🏮</span> Thành viên lớp học
        </h3>

        <div className="stats-grid">
          <div className="stat-box">
            <strong>{posts.length}</strong>
            <span>Bài viết</span>
          </div>
          <div className="stat-box">
            <strong>{totalLikes}</strong>
            <span>Lượt thích</span>
          </div>
          <div className="stat-box">
            <strong>{totalComments}</strong>
            <span>Bình luận</span>
          </div>
        </div>

        <ul className="member-list">
          {posts.map(member => (
            <li key={member.id} className="member-item">
              <span
                className="member-avatar"
                style={{ background: member.avatarColor || "#b91c1c" }}
                aria-hidden="true"
              >
                {getInitials(member.author)}
              </span>
              <div className="member-info">
                <strong>{member.author}</strong>
                <span>{member.status || "Thành viên lớp UDW"}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick Spring Notes */}
      <section className="widget-card glass-card">
        <h3 className="widget-title">
          <span aria-hidden="true">📝</span> Ghi chú đầu năm
        </h3>

        <form className="note-form" onSubmit={handleNoteSubmit}>
          <input
            type="text"
            className="note-input"
            placeholder="Thêm việc cần nhớ..."
            value={noteInput}
            onChange={e => setNoteInput(e.target.value)}
          />
          <button type="submit" className="note-add-btn" aria-label="Thêm ghi chú">
            +
          </button>
        </form>

        <ul className="note-list">
          {notes.map(note => (
            <li key={note.id} className={`note-item ${note.done ? "done" : ""}`}>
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
    </aside>
  );
}

export default SidebarRight;
