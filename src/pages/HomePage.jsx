import CreatePostForm from "../components/FormTaoBaiViet";
import Header from "../components/ThanhDauBangTin";
import MapView from "../components/MapView";
import NewsFeed from "../components/BangTin";
import SuggestedStrip from "../components/DaiGoiYThanhVien";

export default function HomePage({
  userProfile,
  allAccountsAsMembers,
  allMembers,
  followedAuthors,
  visiblePosts,
  totalCount,
  apiPostCount,
  localPostCount,
  unseenPostCount,
  stories,
  viewedStories,
  closeFriendAuthors,
  selectedAuthor,
  onSelectAuthor,
  selectedTopic,
  onTopicChange,
  likedOnly,
  onLikedOnlyChange,
  hasActiveFilters,
  onResetFilters,
  showCreateForm,
  onToggleCreateForm,
  onOpenCreate,
  onCloseCreateForm,
  onCreatePost,
  showMap,
  onToggleMap,
  selectedLocation,
  onSelectLocation,
  attachedPostLocation,
  onUseLocationForPost,
  onClearLocation,
  loading,
  reloadingApi,
  error,
  onReloadApi,
  sending,
  sendError,
  showFeed,
  onToggleFeed,
  showSearch,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterChange,
  savedPostIds,
  onMarkAllPostsSeen,
  onOpenStory,
  onOpenCreateStory,
  onOpenLive,
  onToggleFollow,
  onOpenUserProfile,
  onViewAllMembers,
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
  onDeletePost,
  onOpenDetail,
  onClickHashtag,
  composerTextareaRef
}) {
  return (
    <>
      {unseenPostCount > 0 && (
        <button
          type="button"
          className="ig-new-posts-pill glass-card"
          onClick={onMarkAllPostsSeen}
        >
          <span>✨ Có {unseenPostCount} bài viết mới chưa xem</span>
          <strong>Nhấn để đánh dấu đã xem ✓</strong>
        </button>
      )}

      <Header
        userProfile={userProfile}
        allUsers={allAccountsAsMembers}
        followedAuthors={followedAuthors}
        onToggleFollow={onToggleFollow}
        onOpenUserProfile={onOpenUserProfile}
        visibleCount={visiblePosts.length}
        totalCount={totalCount}
        apiPostCount={apiPostCount}
        localPostCount={localPostCount}
        loadingApi={loading}
        reloadingApi={reloadingApi}
        onReloadApi={onReloadApi}
        showMap={showMap}
        onToggleMap={onToggleMap}
        stories={stories}
        viewedStories={viewedStories}
        closeFriendAuthors={closeFriendAuthors}
        selectedAuthor={selectedAuthor}
        onSelectAuthor={onSelectAuthor}
        selectedTopic={selectedTopic}
        onTopicChange={onTopicChange}
        likedOnly={likedOnly}
        onLikedOnlyChange={onLikedOnlyChange}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={onResetFilters}
        showCreateForm={showCreateForm}
        onToggleCreateForm={onToggleCreateForm}
        onOpenStory={onOpenStory}
        onOpenCreateStory={onOpenCreateStory}
        onOpenLive={onOpenLive}
        showFeed={showFeed}
        onToggleFeed={onToggleFeed}
        showSearch={showSearch}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        filterMode={filterMode}
        onFilterChange={onFilterChange}
      />

      {showMap && (
        <section
          className="map-panel glass-card"
          aria-label="Bản đồ cộng đồng Letters Social"
        >
          <div className="map-panel-head">
            <div>
              <h2>🗺️ Bản đồ cộng đồng Letters Social</h2>
              <p>Nhấn vào bản đồ hoặc tìm địa điểm để chọn vị trí check-in</p>
            </div>
            <button
              type="button"
              className="composer-collapse-btn"
              onClick={onToggleMap}
              aria-label="Đóng bản đồ"
            >
              ✕
            </button>
          </div>

          <MapView onLocationChange={onSelectLocation} />

          <div className="map-location-bar">
            {selectedLocation ? (
              <>
                <p className="map-coords-text">
                  📍 Đã chọn:{" "}
                  <strong>
                    {selectedLocation.lat.toFixed(5)},{" "}
                    {selectedLocation.lng.toFixed(5)}
                  </strong>
                  {selectedLocation.placeName
                    ? ` — ${selectedLocation.placeName}`
                    : ""}
                </p>
                <button
                  type="button"
                  className="btn-tet btn-tet-sm"
                  onClick={() => onUseLocationForPost(selectedLocation, false)}
                >
                  📌 Sử dụng vị trí này cho bài đăng
                </button>
              </>
            ) : (
              <p className="map-coords-text">
                Nhấn vào bản đồ để chọn vị trí.
              </p>
            )}
          </div>
        </section>
      )}

      {showCreateForm && (
        <CreatePostForm
          key={userProfile.handle}
          userProfile={userProfile}
          isOpen={showCreateForm}
          onOpen={onOpenCreate}
          onClose={onCloseCreateForm}
          onCreatePost={onCreatePost}
          attachedLocation={attachedPostLocation}
          onClearLocation={onClearLocation}
          sending={sending}
          sendError={sendError}
          textareaRef={composerTextareaRef}
        />
      )}

      <SuggestedStrip
        users={allMembers}
        followedAuthors={followedAuthors}
        onToggleFollow={onToggleFollow}
        onOpenUserProfile={onOpenUserProfile}
        onViewAll={onViewAllMembers}
      />

      {loading && (
        <div className="api-status-banner api-loading glass-card" role="status">
          ⏳ Đang tải bài viết từ API...
        </div>
      )}
      {reloadingApi && (
        <div className="api-status-banner api-loading glass-card" role="status">
          🔄 Đang tải lại bài viết từ REST API...
        </div>
      )}
      {error && (
        <div className="api-status-banner api-error glass-card" role="alert">
          ⚠️ {error}. Đang dùng dữ liệu mẫu.
        </div>
      )}

      {showFeed ? (
        <NewsFeed
          posts={visiblePosts}
          savedPostIds={savedPostIds}
          currentUserFullName={userProfile.fullName}
          currentUserHandle={userProfile.handle}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={onResetFilters}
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
          onDelete={onDeletePost}
          onOpenDetail={onOpenDetail}
          onOpenAuthorProfile={onOpenUserProfile}
          onClickHashtag={onClickHashtag}
        />
      ) : (
        <div className="ig-empty glass-card">
          <span className="empty-icon" aria-hidden="true">🧧</span>
          <p>
            Bảng tin đang tạm ẩn. Nhấn <strong>Hiện bảng tin</strong> để mở lại feed đầu xuân!
          </p>
        </div>
      )}
    </>
  );
}
