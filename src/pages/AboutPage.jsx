import { Link } from "react-router-dom";
import UserAvatar from "../components/AnhDaiDien";
import { studentInfo } from "../data/duLieuMau";

const TECH_STACK = [
  "React 19",
  "Vite 8",
  "React Router DOM (SPA)",
  "REST API (GET/POST)",
  "Mapbox GL JS + Geocoder",
  "JSON Local Persistence",
  "CSS3 Glassmorphism & Responsive"
];

const MILESTONES = [
  {
    step: "Buổi 5",
    title: "Component, Props, State & useEffect",
    desc: "Xây dựng kiến trúc component chuẩn và giao diện Letters Social chủ đề Tết Đinh Mùi 2027."
  },
  {
    step: "Buổi 6",
    title: "Form & Validation",
    desc: "Biểu mẫu tạo bài viết nâng cao (thẻ chữ Tết, album nhiều ảnh, bộ lọc màu, bình chọn) và góp ý."
  },
  {
    step: "Buổi 7",
    title: "Conditional Rendering & Bộ lọc",
    desc: "Ẩn/hiện biểu mẫu, Xem thêm/Thu gọn bài dài, lọc theo chủ đề, lọc bài đã thích và đếm X/Y."
  },
  {
    step: "Buổi 8",
    title: "Kết nối REST API",
    desc: "Tải bài viết bằng GET (AbortController), gửi bài bằng POST, Loading/Error và nút Tải lại không trùng ID."
  },
  {
    step: "Buổi 9",
    title: "Tích hợp Mapbox GL & Geocoder",
    desc: "Chọn vị trí trực tiếp trên bản đồ TP.HCM, tìm kiếm địa điểm và đính kèm tọa độ vào bài viết."
  },
  {
    step: "Buổi 10",
    title: "React Router & Single Page Application (5.0)",
    desc: "Điều hướng nhiều URL (/, /create, /map, /profile, /about, /help) không tải lại trang và giữ nguyên State."
  }
];

export default function AboutPage({ totalPosts = 0, totalAccounts = 0 }) {
  return (
    <section className="spa-page-stack" aria-label="Giới thiệu nhà phát triển và ứng dụng">
      {/* Developer Personal Profile Card */}
      <div className="about-dev-card glass-card">
        <div className="about-dev-hero">
          <span className="about-avatar-ring">
            <UserAvatar
              src={studentInfo.avatarImage}
              name={studentInfo.fullName}
              color={studentInfo.avatarColor}
              className="about-dev-avatar"
            />
          </span>

          <div className="about-dev-info">
            <span className="spring-pill">👨‍💻 Nhà phát triển • Letters Social 5.0</span>
            <h1>{studentInfo.fullName}</h1>
            <p className="about-dev-meta">
              <strong>MSSV:</strong> {studentInfo.studentId} •{" "}
              <strong>Handle:</strong> @{studentInfo.handle} •{" "}
              <strong>Môn:</strong> {studentInfo.course} (K25)
            </p>
            <p className="about-dev-bio">
              Sinh viên K25 đam mê lập trình giao diện hiện đại với React + Vite,
              tối ưu trải nghiệm người dùng chuẩn mạng xã hội Instagram trên cả
              điện thoại, tablet và máy tính.
            </p>

            <div className="about-dev-links">
              <a
                href="https://github.com/owenau3003/letters-social"
                target="_blank"
                rel="noreferrer"
                className="btn-tet btn-tet-sm spa-link-btn"
              >
                🔗 GitHub Dự án
              </a>
              <Link to="/profile" className="profile-secondary-btn spa-link-btn">
                👤 Xem trang cá nhân
              </Link>
              <Link to="/help" className="profile-secondary-btn spa-link-btn">
                ❓ Hướng dẫn & FAQ
              </Link>
            </div>
          </div>
        </div>

        <div className="about-stats-row">
          <div className="about-stat-box">
            <strong>5.0</strong>
            <span>Phiên bản SPA</span>
          </div>
          <div className="about-stat-box">
            <strong>{totalPosts}</strong>
            <span>Bài viết đang hiển thị</span>
          </div>
          <div className="about-stat-box">
            <strong>{totalAccounts}</strong>
            <span>Tài khoản JSON</span>
          </div>
          <div className="about-stat-box">
            <strong>6+</strong>
            <span>Tuyến đường Router</span>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="about-section-card glass-card">
        <h2>🛠️ Công nghệ & Kiến thức đã áp dụng</h2>
        <p>
          Letters Social Mini là dự án thực hành môn <strong>Ứng dụng Web</strong>{" "}
          bằng React. Đã học và tích hợp đầy đủ: Component, Props, State, Form,
          Conditional Rendering, useEffect, REST API, Mapbox và React Router.
        </p>
        <div className="about-tech-chips">
          {TECH_STACK.map(tech => (
            <span key={tech} className="about-tech-chip">
              ✦ {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Evolution Timeline */}
      <div className="about-section-card glass-card">
        <h2>🚀 Hành trình nâng cấp (Letters Social 1.0 → 5.0)</h2>
        <ul className="about-timeline">
          {MILESTONES.map(item => (
            <li key={item.step} className="about-timeline-item">
              <span className="about-step-badge">{item.step}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
