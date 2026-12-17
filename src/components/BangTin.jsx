import { useEffect } from "react";
import PostCard from "./TheBaiViet";

function NewsFeed({
  posts,
  savedPostIds,
  currentUserFullName,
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

  return (
    <section className="ig-feed" aria-label="Bảng tin Instagram Letters Social">
      {posts.length === 0 ? (
        <div className="ig-empty glass-card">
          <span className="empty-icon" aria-hidden="true">🏮</span>
          <p>Không tìm thấy bài viết phù hợp với bộ lọc hiện tại.</p>
        </div>
      ) : (
        posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            isSaved={savedPostIds.includes(post.id)}
            isOwnPost={
              Boolean(post.isUserCreated) || post.author === currentUserFullName
            }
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
        ))
      )}
    </section>
  );
}

export default NewsFeed;
