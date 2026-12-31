import { Link } from "react-router-dom";

const QUICK_GUIDES = [
  {
    icon: "🏠",
    title: "Trang chủ (/)",
    desc: "Xem Bảng tin, lọc bài theo Chủ đề, lọc Chỉ xem bài đã thích, tải lại bài từ REST API và tương tác Like / Bình luận."
  },
  {
    icon: "✍️",
    title: "Đăng bài (/create)",
    desc: "Tạo bài viết mới kèm Validation, gửi POST tới REST API, hỗ trợ album nhiều ảnh, bộ lọc màu, bình chọn và đính kèm vị trí."
  },
  {
    icon: "🗺️",
    title: "Bản đồ (/map)",
    desc: "Dùng Mapbox GL JS + Geocoder để click chọn tọa độ hoặc tìm địa điểm, sau đó gắn trực tiếp vào bài viết mới."
  },
  {
    icon: "🔐",
    title: "Tài khoản & Bảo mật",
    desc: "Mỗi tài khoản là tài khoản cá nhân độc lập có mật khẩu riêng trong taiKhoan.json; hỗ trợ Đổi mật khẩu (Cài đặt) và Quên mật khẩu (OTP 6 số)."
  }
];

const FAQ_ITEMS = [
  {
    q: "Chuyển từ /map sang /create có giữ nguyên vị trí vừa chọn không?",
    a: "Có! Vì state vị trí (selectedLocation / attachedPostLocation) được lưu ở component cha App.jsx. Khi bạn chọn tọa độ ở /map rồi chuyển sang /create bằng React Router, App không bị unmount nên tọa độ vẫn được giữ nguyên và tự động gắn vào bài viết mới."
  },
  {
    q: "Vì sao Refresh (F5) toàn trang sẽ làm mất bài viết mới nếu chỉ dùng React State chưa có Database?",
    a: "React State nằm trong bộ nhớ RAM của tab trình duyệt. Khi tải lại toàn bộ trang (F5), trình duyệt khởi tạo lại cây ứng dụng từ đầu và JSONPlaceholder chỉ mô phỏng phản hồi POST chứ không lưu thật vào máy chủ. Trong Letters Social 5.0, dự án có bổ sung lưu cục bộ bằng localStorage và duLieuTuongTac.json để giữ dữ liệu khi demo."
  },
  {
    q: "Vì sao chuyển giữa các trang /, /create, /map không bị mất lượt Like?",
    a: "Nhờ kiến trúc Single Page Application (SPA) với React Router: chỉ nội dung bên trong <Routes> thay đổi theo URL, còn state posts trong App.jsx vẫn được giữ nguyên."
  },
  {
    q: "Bản đồ báo chưa cấu hình VITE_MAPBOX_TOKEN thì xử lý thế nào?",
    a: "Mở file .env.local ở thư mục gốc dự án, dán Mapbox Public Token (bắt đầu bằng pk.) vào dòng VITE_MAPBOX_TOKEN=... rồi khởi động lại npm run dev (hoặc thêm Repository Secret VITE_MAPBOX_TOKEN cho GitHub Pages)."
  }
];

export default function HelpPage() {
  return (
    <section className="spa-page-stack" aria-label="Trang Trợ giúp và Hỏi đáp">
      <div className="spa-page-banner glass-card">
        <div>
          <h1>❓ Trung tâm Trợ giúp & Hỏi đáp</h1>
          <p>
            Hướng dẫn sử dụng Letters Social 5.0 (SPA) và giải đáp kiến thức
            React Router, REST API & Mapbox.
          </p>
        </div>
        <div className="spa-banner-actions">
          <Link to="/" className="btn-tet btn-tet-sm spa-link-btn">
            🏠 Về Trang chủ
          </Link>
          <Link to="/about" className="profile-secondary-btn spa-link-btn">
            👨‍💻 Về nhà phát triển
          </Link>
        </div>
      </div>

      <div className="about-section-card glass-card">
        <h2>📌 Hướng dẫn nhanh các tuyến đường (Routes)</h2>
        <div className="help-guide-grid">
          {QUICK_GUIDES.map(item => (
            <div key={item.title} className="help-guide-item">
              <span className="help-guide-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section-card glass-card">
        <h2>💡 Câu hỏi thường gặp (FAQ)</h2>
        <div className="help-faq-list">
          {FAQ_ITEMS.map(item => (
            <article key={item.q} className="help-faq-card">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
