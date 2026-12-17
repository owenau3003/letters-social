import { useEffect, useRef, useState } from "react";
import UserAvatar from "./AnhDaiDien";

const MSG_REACTIONS = ["❤️", "😂", "😮", "🔥", "👍"];
const MAX_CHAT_IMG_BYTES = 2 * 1024 * 1024;

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TT";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function MessagesView({
  userProfile,
  users,
  dmNotes,
  myDmNote,
  onSaveMyDmNote,
  messagesByHandle,
  typingHandle,
  activeHandle,
  onSelectHandle,
  onSendMessage,
  onReactMessage,
  onOpenSharedPost,
  onOpenUserProfile
}) {
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(myDmNote || "");
  const [reactPickerMsgId, setReactPickerMsgId] = useState(null);
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(activeHandle));
  const threadEndRef = useRef(null);
  const fileRef = useRef(null);

  const selectedUser =
    users.find(u => u.handle === activeHandle) || users[0] || null;
  const activeThread = selectedUser
    ? messagesByHandle[selectedUser.handle] || []
    : [];
  const isTyping = selectedUser && typingHandle === selectedUser.handle;

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread.length, isTyping, selectedUser?.handle]);

  const q = search.trim().toLowerCase();
  const filteredUsers = users.filter(
    u =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.handle.toLowerCase().includes(q)
  );

  function handleSelectConversation(handle) {
    onSelectHandle(handle);
    setReactPickerMsgId(null);
    setMobileShowThread(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !selectedUser) return;
    onSendMessage(selectedUser.handle, { text: trimmed });
    setDraft("");
  }

  function handleSendHeart() {
    if (!selectedUser) return;
    onSendMessage(selectedUser.handle, { text: "❤️" });
  }

  function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !selectedUser) return;
    if (!file.type.startsWith("image/") || file.size > MAX_CHAT_IMG_BYTES) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onSendMessage(selectedUser.handle, {
          text: "",
          image: reader.result
        });
      }
    };
    reader.readAsDataURL(file);
    if (fileRef.current) fileRef.current.value = "";
  }

  function handleSaveNote(e) {
    e.preventDefault();
    onSaveMyDmNote?.(noteDraft.trim());
    setEditingNote(false);
  }

  const lastMessage = activeThread[activeThread.length - 1];

  return (
    <div className="dm-page-stack">
      {/* Instagram Notes (Floating Thought Bubbles) */}
      <section className="ig-dm-notes glass-card" aria-label="Ghi chú nhanh Instagram Notes">
        <div className="dm-notes-track">
          {/* Your Own Note Bubble */}
          <button
            type="button"
            className="dm-note-card"
            onClick={() => {
              setNoteDraft(myDmNote || "");
              setEditingNote(prev => !prev);
            }}
            title="Cập nhật ghi chú suy nghĩ của bạn"
          >
            <span className="dm-note-bubble mine">
              {myDmNote || "Ghi chú..."}
            </span>
            <span
              className="dm-avatar dm-note-avatar"
              style={{ background: userProfile?.avatarColor || "#b91c1c" }}
            >
              {userProfile?.avatarImage ? (
                <img
                  src={userProfile.avatarImage}
                  alt={userProfile.fullName}
                  className="ig-avatar-cover"
                />
              ) : (
                getInitials(userProfile?.fullName || "TT")
              )}
            </span>
            <span className="dm-note-name">Của bạn</span>
          </button>

          {/* Friends' Floating Notes */}
          {(dmNotes || []).map(item => (
            <button
              key={item.handle}
              type="button"
              className="dm-note-card"
              onClick={() => handleSelectConversation(item.handle)}
              title={`Nhắn tin cho ${item.shortName}`}
            >
              <span className="dm-note-bubble">{item.note}</span>
              <span
                className="dm-avatar dm-note-avatar"
                style={{ background: item.avatarColor }}
              >
                <UserAvatar
                  src={item.avatarImage}
                  name={item.shortName}
                  color={item.avatarColor}
                  className="ig-avatar-cover"
                />
                <span className="dm-online-dot" aria-hidden="true" />
              </span>
              <span className="dm-note-name">{item.shortName}</span>
            </button>
          ))}
        </div>

        {editingNote && (
          <form className="dm-note-editor" onSubmit={handleSaveNote}>
            <input
              type="text"
              className="composer-input"
              maxLength={60}
              placeholder="Chia sẻ suy nghĩ nhanh trong 24h (tối đa 60 ký tự)..."
              value={noteDraft}
              onChange={e => setNoteDraft(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-tet btn-tet-sm">
              Chia sẻ
            </button>
            {myDmNote && (
              <button
                type="button"
                className="composer-secondary-btn"
                onClick={() => {
                  setNoteDraft("");
                  onSaveMyDmNote?.("");
                  setEditingNote(false);
                }}
              >
                Xóa
              </button>
            )}
          </form>
        )}
      </section>

      <section
        className={`ig-messages glass-card ${mobileShowThread ? "mobile-thread-open" : ""}`}
        aria-label="Tin nhắn trực tiếp"
      >
        {/* Left: Conversations List */}
        <div className="dm-sidebar">
          <div className="dm-sidebar-head">
            <h1>💬 Tin nhắn</h1>
            <span>{users.length} bạn bè</span>
          </div>

          <div className="dm-search-wrap">
            <input
              type="text"
              className="ig-search-input dm-search-input"
              placeholder="Tìm cuộc trò chuyện..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <ul className="dm-list">
            {filteredUsers.map(user => {
              const list = messagesByHandle[user.handle] || [];
              const lastMsg = list[list.length - 1];
              const isSelected = selectedUser?.handle === user.handle;
              const previewText = lastMsg
                ? lastMsg.sharedPost
                  ? "✈️ Đã chia sẻ một bài viết"
                  : lastMsg.image
                  ? "🖼️ Đã gửi một ảnh"
                  : `${lastMsg.sender === "me" ? "Bạn: " : ""}${lastMsg.text}`
                : user.status;

              return (
                <li key={user.id}>
                  <button
                    type="button"
                    className={`dm-convo-item ${isSelected ? "active" : ""}`}
                    onClick={() => handleSelectConversation(user.handle)}
                  >
                    <span
                      className="dm-avatar"
                      style={{ background: user.avatarColor }}
                    >
                      <UserAvatar
                        src={user.avatarImage}
                        name={user.name}
                        color={user.avatarColor}
                        className="ig-avatar-cover"
                      />
                      <span className="dm-online-dot" aria-hidden="true" />
                    </span>
                    <div className="dm-convo-meta">
                      <div className="dm-convo-top">
                        <strong>{user.name}</strong>
                        {lastMsg && <span>{lastMsg.time}</span>}
                      </div>
                      <p>{previewText}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Active Chat Thread */}
        <div className="dm-thread-pane">
          {selectedUser ? (
            <>
              <div className="dm-thread-head">
                <button
                  type="button"
                  className="dm-back-btn"
                  onClick={() => setMobileShowThread(false)}
                  aria-label="Quay lại danh sách tin nhắn"
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="dm-thread-user"
                  onClick={() => onOpenUserProfile(selectedUser.name)}
                  title={`Xem trang cá nhân ${selectedUser.name}`}
                >
                  <UserAvatar
                    src={selectedUser.avatarImage}
                    name={selectedUser.name}
                    color={selectedUser.avatarColor}
                    className="dm-avatar dm-avatar-sm"
                  />
                  <div className="dm-thread-user-info">
                    <strong>{selectedUser.name}</strong>
                    <span>
                      @{selectedUser.handle} •{" "}
                      {isTyping ? "Đang nhập..." : "Đang hoạt động"}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className="ig-text-link"
                  onClick={() => onOpenUserProfile(selectedUser.name)}
                >
                  Hồ sơ
                </button>
              </div>

              <div className="dm-messages-scroll">
                {activeThread.length === 0 ? (
                  <div className="dm-empty-thread">
                    <UserAvatar
                      src={selectedUser.avatarImage}
                      name={selectedUser.name}
                      color={selectedUser.avatarColor}
                      className="dm-avatar dm-avatar-lg"
                    />
                    <strong>{selectedUser.name}</strong>
                    <p>@{selectedUser.handle} • {selectedUser.role}</p>
                    <span>
                      Hãy gửi lời chào đầu xuân Đinh Mùi 2027 cho {selectedUser.shortName} nhé!
                    </span>
                  </div>
                ) : (
                  activeThread.map(msg => {
                    const showPicker = reactPickerMsgId === msg.id;
                    return (
                      <div
                        key={msg.id}
                        className={`dm-bubble-row ${msg.sender === "me" ? "mine" : "theirs"}`}
                      >
                        <div className="dm-bubble-wrap">
                          <div
                            className="dm-bubble"
                            onDoubleClick={() =>
                              onReactMessage?.(selectedUser.handle, msg.id, "❤️")
                            }
                          >
                            {msg.image && (
                              <img
                                src={msg.image}
                                alt="Ảnh trong tin nhắn"
                                className="dm-bubble-img"
                              />
                            )}

                            {msg.sharedPost && (
                              <button
                                type="button"
                                className="dm-shared-post-card"
                                onClick={() => onOpenSharedPost?.(msg.sharedPost.id)}
                              >
                                <span className="dm-shared-post-author">
                                  📌 @{msg.sharedPost.handle}
                                </span>
                                <p>{msg.sharedPost.content}</p>
                                <span className="dm-shared-post-cta">
                                  Nhấn để xem bài viết →
                                </span>
                              </button>
                            )}

                            {msg.text && <span>{msg.text}</span>}
                            <time>{msg.time}</time>
                          </div>

                          {msg.reaction && (
                            <span className="dm-msg-reaction" title="Cảm xúc">
                              {msg.reaction}
                            </span>
                          )}

                          <button
                            type="button"
                            className="dm-react-trigger"
                            onClick={() =>
                              setReactPickerMsgId(prev =>
                                prev === msg.id ? null : msg.id
                              )
                            }
                            aria-label="Thả cảm xúc tin nhắn"
                            title="Thả cảm xúc"
                          >
                            ☺
                          </button>

                          {showPicker && (
                            <div className="dm-react-popover glass-card">
                              {MSG_REACTIONS.map(emoji => (
                                <button
                                  key={emoji}
                                  type="button"
                                  onClick={() => {
                                    onReactMessage?.(
                                      selectedUser.handle,
                                      msg.id,
                                      emoji
                                    );
                                    setReactPickerMsgId(null);
                                  }}
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}

                {isTyping && (
                  <div className="dm-bubble-row theirs">
                    <div className="dm-bubble dm-typing-bubble">
                      <span>{selectedUser.shortName} đang nhập...</span>
                    </div>
                  </div>
                )}

                {lastMessage?.sender === "me" && !isTyping && (
                  <div className="dm-seen-indicator">✓ Đã xem</div>
                )}

                <div ref={threadEndRef} />
              </div>

              <form className="dm-input-bar" onSubmit={handleSubmit}>
                <label
                  className="dm-img-btn"
                  title="Gửi ảnh trong tin nhắn"
                  aria-label="Gửi ảnh"
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    hidden
                  />
                  🖼️
                </label>

                <input
                  type="text"
                  className="dm-text-input"
                  placeholder={`Nhắn tin cho ${selectedUser.shortName}...`}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  maxLength={300}
                />
                {draft.trim() ? (
                  <button type="submit" className="btn-tet btn-tet-sm">
                    Gửi
                  </button>
                ) : (
                  <button
                    type="button"
                    className="dm-heart-btn"
                    onClick={handleSendHeart}
                    aria-label="Gửi trái tim"
                    title="Thả tim nhanh"
                  >
                    ❤️
                  </button>
                )}
              </form>
            </>
          ) : (
            <div className="dm-empty-thread">
              <p>Chọn một cuộc trò chuyện để bắt đầu nhắn tin.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default MessagesView;
