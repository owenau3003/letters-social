function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function UserAvatar({
  src,
  name,
  color = "#b91c1c",
  className = "",
  alt
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt || name || "Ảnh đại diện"}
        className={`${className} ig-avatar-cover`.trim()}
        loading="lazy"
      />
    );
  }

  return (
    <span
      className={className}
      style={{ background: color }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}

export default UserAvatar;
