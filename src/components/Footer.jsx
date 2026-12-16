import { studentInfo } from "../data/posts";

function Footer() {
  return (
    <footer className="ig-footer">
      <p className="ig-footer-links">
        Buổi 5 • React + Vite • {studentInfo.greeting}
      </p>
      <p className="ig-footer-copy">
        © 2026 {studentInfo.fullName.toUpperCase()} • MSSV {studentInfo.studentId}
      </p>
    </footer>
  );
}

export default Footer;
