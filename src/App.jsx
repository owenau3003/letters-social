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
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState("newest");
  const [showCreateNotice, setShowCreateNotice] = useState(false);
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

  function handleSelectTab(tab) {
    setActiveTab(tab);
    if (tab === "feed") {
      setShowSearch(false);
      setFilterMode("newest");
      setSelectedAuthor(null);
    }
  }

  function handleToggleSearch() {
    setActiveTab("feed");
    setShowSearch(prev => !prev);
  }

  function handleExploreClick() {
    setActiveTab("feed");
    setShowSearch(false);
    setFilterMode(prev => (prev === "mostLiked" ? "newest" : "mostLiked"));
  }

  function handleCreateHint() {
    setActiveTab("feed");
    setShowCreateNotice(prev => !prev);
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const query = searchQuery.trim().toLowerCase();
  const visiblePosts = posts
    .filter(post => {
      if (selectedAuthor && post.author !== selectedAuthor) return false;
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
      </div>

      <div className="ig-layout">
        <SidebarLeft
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          showSearch={showSearch}
          onToggleSearch={handleToggleSearch}
          filterMode={filterMode}
          onExploreClick={handleExploreClick}
          onCreateHint={handleCreateHint}
          postCount={posts.length}
        />

        <main className="ig-center">
          {activeTab === "feed" ? (
            <>
              <Header
                posts={posts}
                selectedAuthor={selectedAuthor}
                onSelectAuthor={setSelectedAuthor}
                showFeed={showFeed}
                onToggleFeed={() => setShowFeed(prev => !prev)}
                showSearch={showSearch}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterMode={filterMode}
                onFilterChange={setFilterMode}
              />

              {showCreateNotice && (
                <div className="ig-notice glass-card" role="status">
                  <span>
                    🧧 Chức năng <strong>Tạo bài viết mới</strong> sẽ được triển khai ở <strong>Buổi 6</strong> (Controlled Form).
                  </span>
                  <button
                    type="button"
                    className="ig-notice-close"
                    onClick={() => setShowCreateNotice(false)}
                    aria-label="Đóng thông báo"
                  >
                    ✕
                  </button>
                </div>
              )}

              {showFeed ? (
                <NewsFeed posts={visiblePosts} onLike={handleLike} />
              ) : (
                <div className="ig-empty glass-card">
                  <span className="empty-icon" aria-hidden="true">🧧</span>
                  <p>
                    Bảng tin đang tạm ẩn. Nhấn <strong>Hiện bảng tin</strong> để mở lại feed đầu xuân!
                  </p>
                </div>
              )}
            </>
          ) : (
            /* Classic Instagram Profile Page with 3-Column Square Grid */
            <section className="ig-profile glass-card">
              <div className="ig-profile-top">
                <div className="ig-profile-ring" aria-hidden="true">
                  <div className="ig-profile-avatar">TT</div>
                </div>

                <div className="ig-profile-details">
                  <div className="ig-profile-handle-row">
                    <h1>{studentInfo.handle}</h1>
                    <span className="spring-pill">✦ {studentInfo.greeting}</span>
                    <button
                      type="button"
                      className="btn-tet btn-tet-sm"
                      onClick={() => handleSelectTab("feed")}
                    >
                      Quay lại bảng tin
                    </button>
                  </div>

                  <div className="ig-profile-counts">
                    <span><strong>{posts.length}</strong> bài viết</span>
                    <span><strong>{totalLikes}</strong> lượt thích</span>
                    <span>MSSV <strong>{studentInfo.studentId}</strong></span>
                  </div>

                  <div className="ig-profile-bio">
                    <strong>{studentInfo.fullName}</strong>
                    <p>
                      Môn {studentInfo.course} — Letters Social Mini 1.0 (React + Vite • Chủ đề Tết Việt).
                    </p>
                  </div>
                </div>
              </div>

              <div className="ig-profile-tabbar">
                <span className="ig-grid-tab active">⊞ BÀI VIẾT</span>
              </div>

              <div className="ig-profile-grid">
                {posts.map(post => (
                  <button
                    key={post.id}
                    type="button"
                    className="ig-grid-tile"
                    onClick={() => handleLike(post.id)}
                    title="Nhấn để Thích bài viết"
                  >
                    {post.image ? (
                      <img src={post.image} alt={post.imageAlt || post.content} />
                    ) : (
                      <div className={`ig-grid-quote theme-${post.cardTheme || "crimson"}`}>
                        <p>{post.content}</p>
                      </div>
                    )}
                    <div className="ig-grid-overlay">
                      <span>♥ {post.likes}</span>
                      <span>💬 {post.comments ?? 0}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </main>

        <SidebarRight
          posts={posts}
          onOpenProfile={() => setActiveTab("profile")}
          notes={notes}
          onAddNote={handleAddNote}
          onToggleNote={handleToggleNote}
        />
      </div>
    </div>
  );
}

export default App;
