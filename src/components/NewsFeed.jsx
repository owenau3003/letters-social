import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="ig-feed" aria-label="Bảng tin Instagram Letters Social">
      {posts.length === 0 ? (
        <div className="ig-empty glass-card">
          <span className="empty-icon" aria-hidden="true">🏮</span>
          <p>Không tìm thấy bài viết phù hợp với bộ lọc hiện tại.</p>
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
