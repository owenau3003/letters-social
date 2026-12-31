import { Link, useNavigate } from "react-router-dom";
import CreatePostForm from "../components/FormTaoBaiViet";

export default function CreatePostPage({
  userProfile,
  onAddPost,
  attachedLocation,
  onClearLocation,
  sending,
  sendError,
  textareaRef
}) {
  const navigate = useNavigate();

  return (
    <section className="spa-page-stack" aria-label="Trang đăng bài mới">
      <div className="spa-page-banner glass-card">
        <div>
          <h1>✍️ Đăng bài mới</h1>
          <p>
            Soạn bài viết, chọn chủ đề, thêm ảnh hoặc đính kèm vị trí từ{" "}
            <Link to="/map" className="spa-inline-link">
              Bản đồ (/map)
            </Link>
            . Sau khi đăng thành công sẽ tự quay về Bảng tin.
          </p>
        </div>
        <div className="spa-banner-actions">
          <Link to="/map" className="profile-secondary-btn spa-link-btn">
            🗺️ {attachedLocation ? "Đổi vị trí" : "Chọn vị trí"}
          </Link>
          <Link to="/" className="profile-secondary-btn spa-link-btn">
            ← Về bảng tin
          </Link>
        </div>
      </div>

      <CreatePostForm
        key={userProfile.handle}
        userProfile={userProfile}
        isOpen={true}
        onOpen={() => {}}
        onClose={() => navigate("/")}
        onCreatePost={onAddPost}
        attachedLocation={attachedLocation}
        onClearLocation={onClearLocation}
        sending={sending}
        sendError={sendError}
        textareaRef={textareaRef}
      />
    </section>
  );
}
