import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed" aria-label="Danh sách bài viết">
      {posts.length === 0 ? (
        <div className="empty-state glass-card">
          <span className="empty-icon" aria-hidden="true">🏮</span>
          <p>Không tìm thấy bài viết nào khớp với bộ lọc hiện tại.</p>
        </div>
      ) : (
        posts.map(post => (
          <PostCard key={post.id} post={post} onLike={onLike} />
        ))
      )}
    </section>
  );
}

export default NewsFeed;
