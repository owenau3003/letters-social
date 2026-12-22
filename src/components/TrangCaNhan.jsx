import { useState } from "react";

const HIGHLIGHT_ICONS = ["🧧", "🌸", "🌼", "💻", "📸", "☕", "🎓", "✨"];
const HIGHLIGHT_THEMES = [
  { id: "crimson", label: "Đỏ son" },
  { id: "gold", label: "Vàng mai" },
  { id: "ivory", label: "Kem đào" }
];

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function ProfileView({
  isOwnProfile,
  isPrivateAccount,
  profile,
  allUsers,
  posts,
  savedPostIds,
  collections,
  followedAuthors,
  highlights,
  onAddHighlight,
  onDeleteHighlight,
  onAddCollection,
  onTogglePostCollection,
  onEditProfile,
  onOpenSettings,
  onOpenAccountSwitcher,
  onLogout,
  onShareProfile,
  onOpenCreate,
  onToggleFollow,
  onOpenMessage,
  onBackToOwnProfile,
  onOpenFollowList,
  onOpenDetail,
  onTogglePin
}) {
  const [profileTab, setProfileTab] = useState("posts"); // "posts" | "saved" | "liked" | "tagged"
  const [activeCollectionId, setActiveCollectionId] = useState("all");
  const [showAddCol, setShowAddCol] = useState(false);
  const [newColName, setNewColName] = useState("");
  const [activeHighlight, setActiveHighlight] = useState(null);
  const [showAddHighlight, setShowAddHighlight] = useState(false);
  const [hlTitle, setHlTitle] = useState("");
  const [hlCaption, setHlCaption] = useState("");
  const [hlIcon, setHlIcon] = useState("🧧");
  const [hlTheme, setHlTheme] = useState("crimson");

  const activePosts = posts.filter(p => !p.archived);
  const ownPosts = activePosts
    .filter(
      post =>
        post.author === profile.fullName ||
        (post.handle && post.handle === profile.handle)
    )
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  const savedPosts = activePosts.filter(post => savedPostIds.includes(post.id));
  const activeCollection = (collections || []).find(
    c => c.id === activeCollectionId
  );
  const filteredSavedPosts = activeCollection
    ? savedPosts.filter(p => activeCollection.postIds.includes(p.id))
    : savedPosts;
  const likedPosts = activePosts.filter(post => post.liked);
  const taggedPosts = activePosts.filter(
    post =>
      (Array.isArray(post.taggedHandles) &&
        post.taggedHandles.includes(profile.handle)) ||
      post.content.toLowerCase().includes(`@${profile.handle.toLowerCase()}`)
  );

  const effectiveTab =
    !isOwnProfile && (profileTab === "saved" || profileTab === "liked")
      ? "posts"
      : profileTab;

  const gridPosts =
    effectiveTab === "saved"
      ? filteredSavedPosts
      : effectiveTab === "liked"
      ? likedPosts
      : effectiveTab === "tagged"
      ? taggedPosts
      : ownPosts;

  const isFollowingViewed =
    !isOwnProfile && followedAuthors.includes(profile.fullName);

  const followersDisplay = isOwnProfile
    ? profile.followersCount || 148
    : (profile.followers || 100) + (isFollowingViewed ? 1 : 0);

  const followingDisplay = isOwnProfile
    ? followedAuthors.length
    : Math.max(4, Math.min(allUsers.length, (profile.id || 3) + 3));

  const profileHighlights = isOwnProfile
    ? highlights
    : [
        {
          id: `user-hl-${profile.handle}-1`,
          title: "Trạng thái",
          icon: "✨",
          theme: "crimson",
          caption: profile.status || profile.bio,
          date: "Gần đây"
        },
        {
          id: `user-hl-${profile.handle}-2`,
          title: "Vai trò",
          icon: "💻",
          theme: "gold",
          caption: `${profile.fullName} — ${profile.role || "Thành viên lớp Ứng dụng Web"}.`,
          date: "K25"
        }
      ];

  function handleCreateHighlight(e) {
    e.preventDefault();
    const trimmedTitle = hlTitle.trim();
    const trimmedCaption = hlCaption.trim();
    if (!trimmedTitle) return;
    onAddHighlight({
      title: trimmedTitle,
      icon: hlIcon,
      theme: hlTheme,
      caption: trimmedCaption || `Khoảnh khắc nổi bật "${trimmedTitle}" trên Letters Social.`,
      date: "Vừa xong",
      isCustom: true
    });
    setHlTitle("");
    setHlCaption("");
    setHlIcon("🧧");
    setHlTheme("crimson");
    setShowAddHighlight(false);
  }

  return (
    <section className="ig-profile glass-card" aria-label={`Trang cá nhân ${profile.fullName}`}>
      {!isOwnProfile && (
        <div className="profile-visitor-bar">
          <button
            type="button"
            className="ig-text-link"
            onClick={onBackToOwnProfile}
          >
            ← Trang cá nhân của bạn
          </button>
          <span className="profile-visitor-handle">@{profile.handle}</span>
        </div>
      )}

      {/* Instagram Profile Header */}
      <div className="ig-profile-top">
        <div className="ig-profile-ring" aria-hidden="true">
          {profile.avatarImage ? (
            <img
              src={profile.avatarImage}
              alt={profile.fullName}
              className="ig-profile-avatar-img"
            />
          ) : (
            <div
              className="ig-profile-avatar"
              style={
                profile.avatarColor
                  ? { background: profile.avatarColor }
                  : undefined
              }
            >
              {getInitials(profile.fullName)}
            </div>
          )}
        </div>

        <div className="ig-profile-details">
          <div className="ig-profile-handle-row">
            <h1>
              {isOwnProfile && isPrivateAccount ? "🔒 " : ""}
              {profile.handle}
            </h1>
            <span className="profile-verified" title="Thành viên xác thực lớp UDW" aria-label="Đã xác thực">
              ✓
            </span>
            {profile.role && <span className="spring-pill">✦ {profile.role}</span>}
          </div>

          {/* Instagram Action Row */}
          <div className="profile-action-row">
            {isOwnProfile ? (
              <>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={onEditProfile}
                >
                  ✏️ Sửa hồ sơ
                </button>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={onOpenAccountSwitcher}
                  title="Chuyển đổi tài khoản"
                >
                  🔄 Chuyển
                </button>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={onOpenSettings}
                  title="Cài đặt & Lưu trữ"
                >
                  ⚙️ Cài đặt
                </button>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={() => onShareProfile(profile)}
                >
                  🔗 Chia sẻ
                </button>
                <button
                  type="button"
                  className="btn-tet btn-tet-sm"
                  onClick={onOpenCreate}
                >
                  ➕ Đăng bài
                </button>
                <button
                  type="button"
                  className="composer-clear-img"
                  onClick={onLogout}
                  title="Đăng xuất khỏi tài khoản"
                >
                  🚪 Đăng xuất
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className={`btn-tet btn-tet-sm ${isFollowingViewed ? "btn-following-state" : ""}`}
                  onClick={() =>
                    onToggleFollow({
                      author: profile.fullName,
                      avatarColor: profile.avatarColor
                    })
                  }
                >
                  {isFollowingViewed ? "✓ Đang theo dõi" : "+ Theo dõi"}
                </button>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={() => onOpenMessage(profile.handle)}
                >
                  💬 Nhắn tin
                </button>
                <button
                  type="button"
                  className="profile-secondary-btn"
                  onClick={() => onShareProfile(profile)}
                >
                  🔗 Chia sẻ
                </button>
              </>
            )}
          </div>

          {/* Clickable Stats Row */}
          <div className="ig-profile-counts">
            <span className="profile-stat-static">
              <strong>{ownPosts.length}</strong> bài viết
            </span>
            <button
              type="button"
              className="profile-stat-btn"
              onClick={() => onOpenFollowList("followers")}
            >
              <strong>{followersDisplay}</strong> người theo dõi
            </button>
            <button
              type="button"
              className="profile-stat-btn"
              onClick={() => onOpenFollowList("following")}
            >
              <strong>{followingDisplay}</strong> đang theo dõi
            </button>
          </div>

          {/* Bio, Website & Student ID */}
          <div className="ig-profile-bio">
            <strong>
              {profile.fullName}
              {isOwnProfile && profile.studentId ? ` • MSSV ${profile.studentId}` : ""}
            </strong>
            {profile.bio && (
              <p className="profile-bio-text">{profile.bio}</p>
            )}
            {profile.website && (
              <span className="profile-website">🔗 {profile.website}</span>
            )}
          </div>
        </div>
      </div>

      {/* Instagram Story Highlights Strip */}
      <div className="ig-highlights-section" aria-label="Tin nổi bật">
        <div className="ig-highlights-row">
          {profileHighlights.map(item => (
            <button
              key={item.id}
              type="button"
              className="highlight-item"
              onClick={() => setActiveHighlight(item)}
            >
              <span className={`highlight-ring theme-${item.theme || "crimson"}`}>
                <span className="highlight-circle">{item.icon}</span>
              </span>
              <span className="highlight-title">{item.title}</span>
            </button>
          ))}

          {isOwnProfile && (
            <button
              type="button"
              className="highlight-item"
              onClick={() => setShowAddHighlight(prev => !prev)}
            >
              <span className="highlight-ring highlight-ring-new">
                <span className="highlight-circle highlight-circle-new">+</span>
              </span>
              <span className="highlight-title">Mới</span>
            </button>
          )}
        </div>

        {/* Inline Add Highlight Creator */}
        {isOwnProfile && showAddHighlight && (
          <form className="highlight-creator" onSubmit={handleCreateHighlight}>
            <div className="highlight-creator-head">
              <strong>✨ Thêm Tin nổi bật mới</strong>
              <button
                type="button"
                className="ig-notice-close"
                onClick={() => setShowAddHighlight(false)}
                aria-label="Đóng"
              >
                ✕
              </button>
            </div>

            <div className="highlight-emoji-picker">
              {HIGHLIGHT_ICONS.map(icon => (
                <button
                  key={icon}
                  type="button"
                  className={`hl-emoji-btn ${hlIcon === icon ? "active" : ""}`}
                  onClick={() => setHlIcon(icon)}
                >
                  {icon}
                </button>
              ))}
            </div>

            <div className="composer-row-2">
              <input
                type="text"
                className="composer-input"
                placeholder="Tên tin nổi bật (VD: Du xuân)..."
                value={hlTitle}
                onChange={e => setHlTitle(e.target.value)}
                maxLength={18}
                required
              />
              <div className="composer-theme-picker">
                {HIGHLIGHT_THEMES.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    className={`theme-chip ${hlTheme === t.id ? "active" : ""}`}
                    onClick={() => setHlTheme(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              className="composer-input"
              placeholder="Mô tả ngắn cho tin nổi bật..."
              value={hlCaption}
              onChange={e => setHlCaption(e.target.value)}
              maxLength={140}
            />

            <div className="highlight-creator-actions">
              <button
                type="button"
                className="composer-secondary-btn"
                onClick={() => setShowAddHighlight(false)}
              >
                Hủy
              </button>
              <button
                type="submit"
                className="btn-tet btn-tet-sm"
                disabled={!hlTitle.trim()}
              >
                + Lưu tin nổi bật
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Instagram 4-Tab Bar */}
      <div className="ig-profile-tabbar" role="tablist" aria-label="Mục trang cá nhân">
        <button
          type="button"
          role="tab"
          aria-selected={effectiveTab === "posts"}
          className={`ig-grid-tab ${effectiveTab === "posts" ? "active" : ""}`}
          onClick={() => setProfileTab("posts")}
        >
          ⊞ BÀI VIẾT ({ownPosts.length})
        </button>

        {isOwnProfile && (
          <>
            <button
              type="button"
              role="tab"
              aria-selected={effectiveTab === "saved"}
              className={`ig-grid-tab ${effectiveTab === "saved" ? "active" : ""}`}
              onClick={() => setProfileTab("saved")}
            >
              🔖 ĐÃ LƯU ({savedPosts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={effectiveTab === "liked"}
              className={`ig-grid-tab ${effectiveTab === "liked" ? "active" : ""}`}
              onClick={() => setProfileTab("liked")}
            >
              ♥ ĐÃ THÍCH ({likedPosts.length})
            </button>
          </>
        )}

        <button
          type="button"
          role="tab"
          aria-selected={effectiveTab === "tagged"}
          className={`ig-grid-tab ${effectiveTab === "tagged" ? "active" : ""}`}
          onClick={() => setProfileTab("tagged")}
        >
          🏷️ GẮN THẺ ({taggedPosts.length})
        </button>
      </div>

      {/* Saved Collections Bar (only on Saved tab) */}
      {isOwnProfile && effectiveTab === "saved" && (
        <div className="collections-bar">
          <div className="filter-pills">
            <button
              type="button"
              className={`pill-btn ${activeCollectionId === "all" ? "active" : ""}`}
              onClick={() => setActiveCollectionId("all")}
            >
              Tất cả ({savedPosts.length})
            </button>
            {(collections || []).map(col => {
              const count = savedPosts.filter(p =>
                col.postIds.includes(p.id)
              ).length;
              return (
                <button
                  key={col.id}
                  type="button"
                  className={`pill-btn ${activeCollectionId === col.id ? "active" : ""}`}
                  onClick={() => setActiveCollectionId(col.id)}
                >
                  🗂️ {col.name} ({count})
                </button>
              );
            })}
            <button
              type="button"
              className="composer-tag-chip"
              onClick={() => setShowAddCol(prev => !prev)}
            >
              + Bộ sưu tập mới
            </button>
          </div>

          {showAddCol && (
            <form
              className="dm-note-editor"
              onSubmit={e => {
                e.preventDefault();
                const trimmed = newColName.trim();
                if (!trimmed) return;
                onAddCollection?.(trimmed);
                setNewColName("");
                setShowAddCol(false);
              }}
            >
              <input
                type="text"
                className="composer-input"
                placeholder="Tên bộ sưu tập (VD: Ảnh Tết đẹp)..."
                value={newColName}
                onChange={e => setNewColName(e.target.value)}
                maxLength={28}
                autoFocus
              />
              <button type="submit" className="btn-tet btn-tet-sm">
                Tạo
              </button>
            </form>
          )}
        </div>
      )}

      {/* 3-Column Square Grid */}
      {gridPosts.length === 0 ? (
        <div className="ig-notif-empty">
          <span className="empty-icon" aria-hidden="true">
            {effectiveTab === "saved"
              ? "🔖"
              : effectiveTab === "liked"
              ? "♡"
              : effectiveTab === "tagged"
              ? "🏷️"
              : "📷"}
          </span>
          <p>
            {effectiveTab === "saved"
              ? "Bạn chưa lưu bài viết nào. Nhấn Lưu ở bảng tin để gom về bộ sưu tập!"
              : effectiveTab === "liked"
              ? "Bạn chưa thả tim bài viết nào. Hãy thả tim các bài viết yêu thích nhé!"
              : effectiveTab === "tagged"
              ? `Chưa có bài viết nào gắn thẻ @${profile.handle}.`
              : "Chưa có bài viết nào trên trang cá nhân này."}
          </p>
          {isOwnProfile && effectiveTab === "posts" && (
            <button
              type="button"
              className="btn-tet btn-tet-sm"
              style={{ marginTop: "12px" }}
              onClick={onOpenCreate}
            >
              ➕ Tạo bài viết đầu tiên
            </button>
          )}
        </div>
      ) : (
        <div className="ig-profile-grid">
          {gridPosts.map(post => (
            <div key={post.id} className="ig-grid-tile-wrap">
              <button
                type="button"
                className="ig-grid-tile"
                onClick={() => onOpenDetail(post.id)}
                title="Nhấn để xem chi tiết & bình luận"
              >
                {post.image ? (
                  <img src={post.image} alt={post.imageAlt || post.content} />
                ) : (
                  <div className={`ig-grid-quote theme-${post.cardTheme || "crimson"}`}>
                    <p>{post.content}</p>
                  </div>
                )}

                {post.pinned && effectiveTab === "posts" && (
                  <span className="ig-grid-pin-badge" title="Bài viết đã ghim">
                    📌
                  </span>
                )}

                <div className="ig-grid-overlay">
                  <span>♥ {post.likes}</span>
                  <span>
                    💬 {post.commentList ? post.commentList.length : post.comments ?? 0}
                  </span>
                </div>
              </button>

              {isOwnProfile && effectiveTab === "posts" && (
                <button
                  type="button"
                  className={`ig-tile-pin-toggle ${post.pinned ? "pinned" : ""}`}
                  onClick={e => {
                    e.stopPropagation();
                    onTogglePin(post.id);
                  }}
                  title={post.pinned ? "Bỏ ghim khỏi đầu trang" : "Ghim lên đầu trang cá nhân"}
                  aria-label={post.pinned ? "Bỏ ghim bài viết" : "Ghim bài viết"}
                >
                  📌
                </button>
              )}

              {isOwnProfile && effectiveTab === "saved" && (collections || []).length > 0 && (
                <select
                  className="ig-tile-col-select"
                  aria-label="Chọn bộ sưu tập"
                  value={
                    (collections || []).find(c => c.postIds.includes(post.id))?.id || ""
                  }
                  onChange={e => onTogglePostCollection?.(post.id, e.target.value)}
                >
                  <option value="">🗂️ Thư mục...</option>
                  {(collections || []).map(col => (
                    <option key={col.id} value={col.id}>
                      {col.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Highlight Lightbox Popup */}
      {activeHighlight && (
        <div
          className="ig-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Tin nổi bật ${activeHighlight.title}`}
          onClick={() => setActiveHighlight(null)}
        >
          <div
            className={`ig-highlight-modal theme-${activeHighlight.theme || "crimson"}`}
            onClick={e => e.stopPropagation()}
          >
            <div className="hl-modal-top">
              <span className="hl-modal-pill">
                {activeHighlight.icon} {activeHighlight.title} • {activeHighlight.date}
              </span>
              <div className="hl-modal-actions">
                {isOwnProfile && activeHighlight.isCustom && (
                  <button
                    type="button"
                    className="story-filter-btn"
                    onClick={() => {
                      onDeleteHighlight(activeHighlight.id);
                      setActiveHighlight(null);
                    }}
                  >
                    Xóa tin
                  </button>
                )}
                <button
                  type="button"
                  className="story-close-btn"
                  onClick={() => setActiveHighlight(null)}
                  aria-label="Đóng"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="hl-modal-body">
              <span className="hl-modal-big-icon" aria-hidden="true">
                {activeHighlight.icon}
              </span>
              <h3>{activeHighlight.title}</h3>
              <p>{activeHighlight.caption}</p>
              <span className="hl-modal-author">— @{profile.handle} —</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProfileView;
