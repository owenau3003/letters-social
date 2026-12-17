import UserAvatar from "./AnhDaiDien";

function SuggestedStrip({
  users,
  followedAuthors,
  onToggleFollow,
  onOpenUserProfile,
  onViewAll
}) {
  return (
    <section
      className="ig-mobile-suggest glass-card"
      aria-label="Gợi ý thành viên lớp học"
    >
      <div className="mobile-suggest-head">
        <h2>👥 Gợi ý thành viên ({users.length})</h2>
        <button
          type="button"
          className="ig-text-link"
          onClick={onViewAll}
        >
          Xem tất cả
        </button>
      </div>

      <div className="mobile-suggest-track">
        {users.map(user => {
          const isFollowing = followedAuthors.includes(user.name);
          return (
            <div key={user.id} className="mobile-suggest-card">
              <button
                type="button"
                className="mobile-suggest-profile"
                onClick={() => onOpenUserProfile(user.name)}
                title={`Xem trang cá nhân ${user.name}`}
              >
                <UserAvatar
                  src={user.avatarImage}
                  name={user.name}
                  color={user.avatarColor}
                  className="mobile-suggest-avatar"
                />
                <strong>{user.shortName}</strong>
                <span>@{user.handle}</span>
              </button>
              <button
                type="button"
                className={`mobile-follow-pill ${isFollowing ? "following" : ""}`}
                onClick={() =>
                  onToggleFollow({
                    author: user.name,
                    avatarColor: user.avatarColor
                  })
                }
              >
                {isFollowing ? "Đang theo dõi" : "Theo dõi"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SuggestedStrip;
