import { useState } from "react";
import { studentInfo } from "../data/duLieuMau";

function Footer() {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sentNotice, setSentNotice] = useState("");
  const [error, setError] = useState("");

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const trimmed = feedback.trim();
    if (!trimmed) {
      setError("Vui lòng nhập nội dung góp ý trước khi gửi.");
      return;
    }
    setSentNotice("💌 Cảm ơn góp ý của bạn!");
    setFeedback("");
    setError("");
  }

  return (
    <footer className="ig-footer">
      <div className="footer-feedback-wrap">
        <button
          type="button"
          className="ig-text-link footer-feedback-toggle"
          onClick={() => {
            setShowFeedback(prev => !prev);
            setSentNotice("");
            setError("");
          }}
        >
          {showFeedback ? "🔽 Đóng góp ý" : "💬 Gửi góp ý cải thiện"}
        </button>

        {showFeedback && (
          <form className="footer-feedback-form" onSubmit={handleFeedbackSubmit} noValidate>
            <input
              type="text"
              className="ig-note-input"
              placeholder="Nhập góp ý của bạn..."
              value={feedback}
              onChange={e => {
                setFeedback(e.target.value);
                if (error) setError("");
                if (sentNotice) setSentNotice("");
              }}
              maxLength={160}
            />
            <button type="submit" className="btn-tet btn-tet-sm">
              Gửi
            </button>
          </form>
        )}

        {error && <p className="footer-feedback-err">{error}</p>}
        {sentNotice && <p className="footer-feedback-ok">{sentNotice}</p>}
      </div>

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
