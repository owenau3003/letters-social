import { useEffect } from "react";
import PostCard from "./TheBaiViet";

function NewsFeed({
  posts,
  savedPostIds,
  currentUserFullName,
  currentUserHandle,
  hasActiveFilters,
  onResetFilters,
  onSelectTopic,
  onToggleLike,
  onDoubleTapLike,
  onToggleSave,
  onTogglePin,
  onToggleHideLikes,
  onToggleDisableComments,
  onArchivePost,
  onHidePost,
  onVotePoll,
  onShare,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
  onDelete,
  onOpenDetail,
  onOpenAuthorProfile,
  onClickHashtag
}) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  // Bài 1 (Buổi 7): Conditional Rendering bằng câu lệnh if trước return
  if (posts.length === 0) {
    return (
      <div className="empty-feed ig-empty glass-card" role="status">
        <span className="empty-icon" aria-hidden="true">🏮</span>
        <p className="empty-feed-text">
          {hasActiveFilters
            ? "Không có bài viết nào phù hợp với bộ lọc hiện tại."
            : "Chưa có bài viết nào. Hãy đăng bài đầu tiên!"}
        </p>
        {hasActiveFilters && onResetFilters && (
          <button
            type="button"
            className="btn-tet btn-tet-sm"
            style={{ marginTop: "12px" }}
            onClick={onResetFilters}
          >
            ✕ Xóa bộ lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="ig-feed news-feed" aria-label="Bảng tin Instagram Letters Social">
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          isSaved={savedPostIds.includes(post.id)}
          isOwnPost={
            (Boolean(post.handle) &&
              Boolean(currentUserHandle) &&
              post.handle.toLowerCase() === currentUserHandle.toLowerCase()) ||
            post.author === currentUserFullName
          }
          onSelectTopic={onSelectTopic}
          onToggleLike={onToggleLike}
          onDoubleTapLike={onDoubleTapLike}
          onToggleSave={onToggleSave}
          onTogglePin={onTogglePin}
          onToggleHideLikes={onToggleHideLikes}
          onToggleDisableComments={onToggleDisableComments}
          onArchivePost={onArchivePost}
          onHidePost={onHidePost}
          onVotePoll={onVotePoll}
          onShare={onShare}
          onAddComment={onAddComment}
          onToggleCommentLike={onToggleCommentLike}
          onDeleteComment={onDeleteComment}
          onDelete={onDelete}
          onOpenDetail={onOpenDetail}
          onOpenAuthorProfile={onOpenAuthorProfile}
          onClickHashtag={onClickHashtag}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
