import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";
import { initialNotes, initialPosts, studentInfo } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [activeTab, setActiveTab] = useState("feed");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState("newest");
  const [notes, setNotes] = useState(initialNotes);

  console.log("Render App");

  function handleLike(id) {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  function handleAddNote(text) {
    setNotes(prev => [...prev, { id: Date.now(), text, done: false }]);
  }

  function handleToggleNote(id) {
    setNotes(prev =>
      prev.map(note => (note.id === id ? { ...note, done: !note.done } : note))
    );
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const query = searchQuery.trim().toLowerCase();
  const visiblePosts = posts
    .filter(post => {
      if (filterMode === "withImage" && !post.image) return false;
      if (!query) return true;
      return (
        post.author.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (filterMode === "mostLiked") return b.likes - a.likes;
      return a.id - b.id;
    });

  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);

  return (
    <div className="app-shell">
      <div className="blossom-layer" aria-hidden="true">
        <span className="petal petal-1">🌸</span>
        <span className="petal petal-2">🌼</span>
        <span className="petal petal-3">🌸</span>
        <span className="petal petal-4">🌼</span>
        <span className="petal petal-5">🌸</span>
      </div>

      <div className="app-layout">
        <SidebarLeft
          postCount={posts.length}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        <main className="main-column">
          <Header
            postCount={posts.length}
            showFeed={showFeed}
            onToggleFeed={() => setShowFeed(prev => !prev)}
            activeTab={activeTab}
          />

          {activeTab === "feed" ? (
            <>
              {/* Read-only composer preview (Buổi 6 will enable posting) */}
              <section className="composer-card glass-card" aria-label="Khung đăng bài chờ Buổi 6">
                <textarea
                  className="composer-input"
                  rows={2}
                  disabled
                  placeholder="Tài ơi, đầu xuân hôm nay bạn muốn chia sẻ điều gì? (Form đăng bài sẽ mở ở Buổi 6)"
                />
                <div className="composer-footer">
                  <button type="button" className="btn-ghost" disabled>
                    <span aria-hidden="true">🖼️</span> Chọn ảnh từ máy
                  </button>
                  <button type="button" className="btn-primary btn-disabled" disabled>
                    <span aria-hidden="true">🧧</span> Đăng bài
                  </button>
                </div>
              </section>

              {showFeed ? (
                <NewsFeed posts={visiblePosts} onLike={handleLike} />
              ) : (
                <div className="empty-state glass-card">
                  <span className="empty-icon" aria-hidden="true">🧧</span>
                  <p>
                    Bảng tin đang tạm ẩn. Nhấn <strong>Hiện bảng tin</strong> để mở lại lời chúc đầu năm!
                  </p>
                </div>
              )}
            </>
          ) : (
            <section className="profile-card glass-card">
              <div className="profile-banner">
                <span className="profile-banner-pill">✦ {studentInfo.greeting} ✦</span>
              </div>
              <div className="profile-body">
                <div className="profile-avatar-lg" aria-hidden="true">
                  TT
                </div>
                <h2>{studentInfo.fullName}</h2>
                <p className="profile-handle">
                  {studentInfo.handle} • MSSV: <strong>{studentInfo.studentId}</strong>
                </p>
                <p className="profile-bio">
                  Sinh viên thực hành môn <strong>{studentInfo.course}</strong> — xây dựng mạng xã hội mini <em>Letters Social Mini 1.0</em> với React + Vite theo chủ đề Tết Việt.
                </p>

                <div className="profile-stats">
                  <div className="stat-box">
                    <strong>{posts.length}</strong>
                    <span>Bài viết bảng tin</span>
                  </div>
                  <div className="stat-box">
                    <strong>{totalLikes}</strong>
                    <span>Tổng lượt thích</span>
                  </div>
                  <div className="stat-box">
                    <strong>Buổi 5</strong>
                    <span>React + Vite</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActiveTab("feed")}
                >
                  🏮 Quay lại Bảng tin
                </button>
              </div>
            </section>
          )}
        </main>

        <SidebarRight
          posts={posts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterMode={filterMode}
          onFilterChange={setFilterMode}
          notes={notes}
          onAddNote={handleAddNote}
          onToggleNote={handleToggleNote}
        />
      </div>
    </div>
  );
}

export default App;
