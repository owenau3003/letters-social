import { studentInfo } from "../data/duLieuMau";

function Footer() {
  return (
    <footer className="ig-footer">
      <p className="ig-footer-links">
        React + Vite • {studentInfo.greeting}
      </p>
      <p className="ig-footer-copy">
        © 2027 {studentInfo.fullName.toUpperCase()} • MSSV {studentInfo.studentId}
      </p>
    </footer>
  );
}

export default Footer;
