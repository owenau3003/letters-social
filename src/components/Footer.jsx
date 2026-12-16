import { studentInfo } from "../data/posts";

function Footer() {
  return (
    <footer className="sidebar-footer">
      <p className="footer-blessing">🌼 Chúc Mừng Năm Mới 2026 🌼</p>
      <p className="footer-meta">
        © 2026 | {studentInfo.fullName} - {studentInfo.studentId}
      </p>
    </footer>
  );
}

export default Footer;
