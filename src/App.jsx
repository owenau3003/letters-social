import { useEffect, useMemo, useRef, useState } from "react";
import AccountSwitcherModal from "./components/HopThoaiChuyenTaiKhoan";
import CreatePostForm from "./components/FormTaoBaiViet";
import CreateStoryModal from "./components/HopThoaiTaoTin";
import EditProfileModal from "./components/HopThoaiSuaHoSo";
import ExploreView from "./components/TrangKhamPha";
import FollowListModal from "./components/HopThoaiTheoDoi";
import Header from "./components/ThanhDauBangTin";
import LiveModal from "./components/HopThoaiPhatTrucTiep";
import MapView from "./components/MapView";
import MembersView from "./components/TrangThanhVien";
import MessagesView from "./components/TrangTinNhan";
import NewsFeed from "./components/BangTin";
import PostDetailModal from "./components/HopThoaiChiTietBaiViet";
import ProfileView from "./components/TrangCaNhan";
import ReelsView from "./components/TrangReels";
import SettingsView from "./components/TrangCaiDat";
import SharePostModal from "./components/HopThoaiChiaSeBaiViet";
import SidebarLeft from "./components/ThanhBenTrai";
import SidebarRight from "./components/ThanhBenPhai";
import StoryModal from "./components/HopThoaiXemTin";
import SuggestedStrip from "./components/DaiGoiYThanhVien";
import TrangDangNhapDangKy from "./components/TrangDangNhapDangKy";
import UserAvatar from "./components/AnhDaiDien";
import {
  datLaiTaiKhoanJson,
  docDanhSachTaiKhoan,
  docPhienDangNhap,
  doiMatKhauBangJson,
  dongBoDocTuFileDuAn,
  luuDanhSachTaiKhoan,
  luuPhienDangNhap,
  nhapFileTaiKhoanJson,
  xoaPhienDangNhap
} from "./utils/quanLyTaiKhoanJson";
import {
  datLaiTuongTacJson,
  docTuongTacCucBo,
  dongBoDocTuongTacTuFileDuAn,
  ghepCapNhatChoBaiApi,
  ghepDanhSachBaiViet,
  ghepDanhSachThongBao,
  luuTuongTacJson,
  STORAGE_INTERACTIONS_KEY,
  taoGoiTuongTacDeLuu
} from "./utils/quanLyTuongTacJson";
import { getPosts, sendPost } from "./services/postService";
import {
  dmAutoReplies,
  initialCollections,
  initialDmNotes,
  initialHighlights,
  initialMessages,
  initialNotes,
  initialNotifications,
  initialPosts,
  initialReels,
  initialUsers,
  studentInfo
} from "./data/duLieuMau";

const STORAGE_KEYS = {
  userPosts: "letters-social-user-posts",
  savedIds: "letters-social-saved-ids",
  collections: "letters-social-collections",
  followedAuthors: "letters-social-followed-authors",
  closeFriends: "letters-social-close-friends",
  profile: "letters-social-profile",
  highlights: "letters-social-highlights",
  messages: "letters-social-messages",
  userStories: "letters-social-user-stories",
  dmNote: "letters-social-my-dm-note",
  theme: "letters-social-theme",
  privateAccount: "letters-social-private",
  notifications: "letters-social-notifications",
  seenPosts: "letters-social-seen-posts"
};

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function formatNowTime() {
  return new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.theme) === "dark";
    } catch {
      return false;
    }
  });
  const [accounts, setAccounts] = useState(docDanhSachTaiKhoan);
  const [sessionHandle, setSessionHandle] = useState(
    () => docPhienDangNhap()?.handle || null
  );
  const [authInitialMode, setAuthInitialMode] = useState("login");
  const [isPrivateAccount, setIsPrivateAccount] = useState(() =>
    Boolean(loadJson(STORAGE_KEYS.privateAccount, false))
  );
  const [autoReplyDm, setAutoReplyDm] = useState(true);
  const [initialInteractions] = useState(docTuongTacCucBo);
  const [posts, setPosts] = useState(() =>
    ghepDanhSachBaiViet(initialInteractions)
  );
  const [hiddenPostIds, setHiddenPostIds] = useState([]);
  const [userStories, setUserStories] = useState(() =>
    loadJson(STORAGE_KEYS.userStories, [])
  );
  const [savedPostIds, setSavedPostIds] = useState(() =>
    loadJson(STORAGE_KEYS.savedIds, [1, 10])
  );
  const [collections, setCollections] = useState(() =>
    loadJson(STORAGE_KEYS.collections, initialCollections)
  );
  const [followedAuthors, setFollowedAuthors] = useState(() =>
    loadJson(STORAGE_KEYS.followedAuthors, [
      "Nguyễn Minh Anh",
      "Phạm Thu Hà",
      "Đặng Khánh Linh",
      "Phan Thảo Vy"
    ])
  );
  const [closeFriendAuthors, setCloseFriendAuthors] = useState(() =>
    loadJson(STORAGE_KEYS.closeFriends, [
      "Nguyễn Minh Anh",
      "Phạm Thu Hà",
      "Phan Thảo Vy"
    ])
  );
  const [highlights, setHighlights] = useState(() =>
    loadJson(STORAGE_KEYS.highlights, initialHighlights)
  );
  const [messagesByHandle, setMessagesByHandle] = useState(() =>
    loadJson(STORAGE_KEYS.messages, initialMessages)
  );
  const [typingHandle, setTypingHandle] = useState(null);
  const [myDmNote, setMyDmNote] = useState(() =>
    loadJson(STORAGE_KEYS.dmNote, "Đang hoàn thiện Letters Social 🏮")
  );
  const [activeDmHandle, setActiveDmHandle] = useState("minhanh.dev");
  const [notifications, setNotifications] = useState(() =>
    ghepDanhSachThongBao(initialInteractions)
  );
  const [seenPostIdsByHandle, setSeenPostIdsByHandle] = useState(
    () => initialInteractions.seenPostIdsByHandle || {}
  );
  const canPersistInteractionsRef = useRef(false);
  const skipNextInteractionSaveRef = useRef(false);
  const [showFeed, setShowFeed] = useState(true);
  const [activeTab, setActiveTab] = useState("feed"); // "feed" | "explore" | "reels" | "members" | "messages" | "notifications" | "profile" | "settings"
  const [exploreTag, setExploreTag] = useState("");
  const [viewingProfileAuthor, setViewingProfileAuthor] = useState(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showCreateStory, setShowCreateStory] = useState(false);
  const [showAccountSwitcher, setShowAccountSwitcher] = useState(false);
  const [shareModalPost, setShareModalPost] = useState(null);
  const [liveModalState, setLiveModalState] = useState(null); // null | { isOwnLive: boolean }
  const [followListMode, setFollowListMode] = useState(null);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState("newest");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [attachedPostLocation, setAttachedPostLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloadingApi, setReloadingApi] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [viewedStories, setViewedStories] = useState([]);
  const [detailPostId, setDetailPostId] = useState(null);
  const composerTextareaRef = useRef(null);
  const replyCounterRef = useRef(0);

  console.log("Render App");

  const loggedInAccount = useMemo(() => {
    if (!sessionHandle) return null;
    return (
      accounts.find(
        acc => acc.handle.toLowerCase() === sessionHandle.toLowerCase()
      ) || null
    );
  }, [accounts, sessionHandle]);

  const userProfile = loggedInAccount || accounts[0] || studentInfo;

  const allSwitchableAccounts = accounts;

  const allAccountsAsMembers = useMemo(() => {
    const byHandle = new Map();
    for (const u of initialUsers) {
      byHandle.set(u.handle.toLowerCase(), u);
    }
    for (const acc of accounts) {
      const key = acc.handle.toLowerCase();
      if (!byHandle.has(key)) {
        byHandle.set(key, {
          id: acc.id,
          name: acc.fullName,
          handle: acc.handle,
          shortName: acc.shortName || acc.fullName,
          role: acc.role || "Thành viên mới",
          status: acc.bio || "Thành viên Letters Social ✨",
          bio: acc.bio || "Thành viên trên Letters Social.",
          avatarColor: acc.avatarColor || "#b91c1c",
          avatarImage: acc.avatarImage || "",
          followers: acc.followersCount || 1
        });
      } else {
        const existing = byHandle.get(key);
        byHandle.set(key, {
          ...existing,
          name: acc.fullName,
          role: acc.role || existing.role,
          bio: acc.bio || existing.bio,
          avatarColor: acc.avatarColor || existing.avatarColor,
          avatarImage: acc.avatarImage || existing.avatarImage
        });
      }
    }
    return [...byHandle.values()];
  }, [accounts]);

  const allMembers = useMemo(() => {
    const activeLower = (userProfile.handle || "").toLowerCase();
    return allAccountsAsMembers.filter(
      u => (u.handle || "").toLowerCase() !== activeLower
    );
  }, [allAccountsAsMembers, userProfile.handle]);

  const stories = useMemo(() => {
    const combined = [];
    const seen = new Set();

    for (const st of userStories) {
      const key = st.storyKey || `user-story-${st.id}`;
      combined.push({ ...st, storyKey: key });
      seen.add(st.author);
    }

    for (const post of posts) {
      if (post.archived) continue;
      if (!seen.has(post.author)) {
        seen.add(post.author);
        combined.push({ ...post, storyKey: post.author });
      }
    }
    return combined;
  }, [posts, userStories]);

  function markAllPostsSeenFor(handle, extraIds = []) {
    const clean = (handle || "").trim().toLowerCase();
    if (!clean) return;
    canPersistInteractionsRef.current = true;
    setSeenPostIdsByHandle(prev => {
      const existing = Array.isArray(prev[clean])
        ? prev[clean]
        : initialPosts.map(p => p.id);
      const merged = [
        ...new Set([...existing, ...posts.map(p => p.id), ...extraIds])
      ];
      return { ...prev, [clean]: merged };
    });
  }

  function markPostSeen(postId) {
    const clean = (userProfile.handle || "").trim().toLowerCase();
    if (!clean || postId == null) return;
    canPersistInteractionsRef.current = true;
    setSeenPostIdsByHandle(prev => {
      const existing = Array.isArray(prev[clean])
        ? prev[clean]
        : initialPosts.map(p => p.id);
      if (existing.includes(postId)) return prev;
      return { ...prev, [clean]: [...existing, postId] };
    });
  }

  function handleOpenDetail(postId) {
    markPostSeen(postId);
    setDetailPostId(postId);
  }

  function pushNotification({ type, recipientHandle, message }) {
    const cleanRecipient = (recipientHandle || "").trim().toLowerCase();
    const cleanActor = (userProfile.handle || "").trim().toLowerCase();
    // Chuẩn Facebook / Instagram: tự tương tác bài của mình thì không tạo thông báo
    if (!cleanRecipient || cleanRecipient === cleanActor) return;
    canPersistInteractionsRef.current = true;

    setNotifications(prev => [
      {
        id: Date.now() + Math.floor(Math.random() * 1000),
        type,
        recipientHandle: cleanRecipient,
        actorHandle: cleanActor,
        actor: userProfile.fullName,
        avatarColor: userProfile.avatarColor || "#b91c1c",
        avatarImage: userProfile.avatarImage || "",
        message,
        time: formatNowTime(),
        unread: true
      },
      ...prev
    ]);
  }

  function handleLoginSuccess(account) {
    setSessionHandle(account.handle);
    luuPhienDangNhap(account.handle);
    setViewingProfileAuthor(null);
    setActiveTab("feed");
    if (activeDmHandle.toLowerCase() === account.handle.toLowerCase()) {
      const nextContact = allAccountsAsMembers.find(
        u => u.handle.toLowerCase() !== account.handle.toLowerCase()
      );
      if (nextContact) setActiveDmHandle(nextContact.handle);
    }
    setStatusMessage(`👋 Chào mừng ${account.fullName} (@${account.handle}) trở lại!`);
  }

  function handleRegisterSuccess(account, nextAccounts) {
    setAccounts(nextAccounts);
    setSessionHandle(account.handle);
    luuPhienDangNhap(account.handle);
    setViewingProfileAuthor(null);
    setActiveTab("feed");
    setStatusMessage(`🎉 Đăng ký thành công! Đã lưu @${account.handle} vào dữ liệu JSON.`);
  }

  function handleLogout() {
    xoaPhienDangNhap();
    setAuthInitialMode("login");
    setSessionHandle(null);
    setViewingProfileAuthor(null);
    setShowEditProfile(false);
    setShowAccountSwitcher(false);
    setShowCreateStory(false);
    setShareModalPost(null);
    setLiveModalState(null);
    setDetailPostId(null);
    setStatusMessage("");
  }

  function handleGoToRegister() {
    xoaPhienDangNhap();
    setAuthInitialMode("register");
    setSessionHandle(null);
    setViewingProfileAuthor(null);
    setShowEditProfile(false);
    setShowAccountSwitcher(false);
    setShowCreateStory(false);
    setShareModalPost(null);
    setLiveModalState(null);
    setDetailPostId(null);
    setStatusMessage("");
  }

  function handleChangePassword(form) {
    const res = doiMatKhauBangJson(accounts, userProfile.handle, form);
    if (!res.ok) return res;
    setAccounts(res.nextAccounts);
    setStatusMessage(`🔑 Đã đổi mật khẩu cho @${userProfile.handle} thành công!`);
    return res;
  }

  function handleImportAccountsJson(rawText) {
    const res = nhapFileTaiKhoanJson(rawText, accounts);
    if (res.ok) {
      setAccounts(res.nextAccounts);
      setStatusMessage(
        `📄 Đã nhập file JSON thành công (${res.addedCount} tài khoản mới, tổng ${res.nextAccounts.length}).`
      );
    } else {
      setStatusMessage(`⚠️ ${res.error}`);
    }
    return res;
  }

  function handleSelectAccount(account) {
    setSessionHandle(account.handle);
    luuPhienDangNhap(account.handle);
    setViewingProfileAuthor(null);
    if (activeDmHandle.toLowerCase() === account.handle.toLowerCase()) {
      const nextContact = allAccountsAsMembers.find(
        u => u.handle.toLowerCase() !== account.handle.toLowerCase()
      );
      if (nextContact) setActiveDmHandle(nextContact.handle);
    }
    setStatusMessage(`🔐 Đã đăng nhập & chuyển sang tài khoản ${account.fullName} (@${account.handle})!`);
  }

  function handleCreateStory(storyInput) {
    const newStory = {
      id: Date.now(),
      storyKey: `user-story-${Date.now()}`,
      author: userProfile.fullName,
      handle: userProfile.handle,
      shortName: storyInput.isCloseFriends
        ? `${userProfile.shortName} 💚`
        : `${userProfile.shortName} (Mới)`,
      avatarColor: userProfile.avatarColor || "#b91c1c",
      avatarImage: userProfile.avatarImage || "",
      time: formatNowTime(),
      ...storyInput,
      isCustomStory: true
    };
    setUserStories(prev => [newStory, ...prev]);
    setStatusMessage(
      storyInput.isCloseFriends
        ? "💚 Đã đăng Tin Bạn thân (vòng xanh lá)!"
        : "📸 Đã đăng Tin 24h mới lên đầu bảng tin!"
    );
  }

  function handleSaveProfile(updated) {
    const prevName = userProfile.fullName;
    const prevHandle = userProfile.handle;
    setAccounts(prev => {
      const next = prev.map(acc =>
        acc.handle.toLowerCase() === prevHandle.toLowerCase()
          ? { ...acc, ...updated }
          : acc
      );
      luuDanhSachTaiKhoan(next);
      return next;
    });
    if (updated.handle !== prevHandle) {
      setSessionHandle(updated.handle);
      luuPhienDangNhap(updated.handle);
    }
    setPosts(prev =>
      prev.map(post =>
        post.author === prevName ||
        (post.handle && post.handle.toLowerCase() === prevHandle.toLowerCase())
          ? {
              ...post,
              author: updated.fullName,
              handle: updated.handle,
              shortName: updated.shortName,
              avatarColor: updated.avatarColor || post.avatarColor,
              avatarImage: updated.avatarImage || post.avatarImage
            }
          : post
      )
    );
    setStatusMessage("✅ Đã cập nhật hồ sơ và lưu vào JSON!");
  }

  function handleAddHighlight(hl) {
    setHighlights(prev => [{ ...hl, id: `hl-${Date.now()}` }, ...prev]);
    setStatusMessage(`✨ Đã thêm Tin nổi bật "${hl.title}" lên trang cá nhân!`);
  }

  function handleDeleteHighlight(id) {
    setHighlights(prev => prev.filter(item => item.id !== id));
    setStatusMessage("🗑️ Đã xóa Tin nổi bật.");
  }

  function handleAddCollection(name) {
    const newCol = { id: `col-${Date.now()}`, name, postIds: [] };
    setCollections(prev => [...prev, newCol]);
    setStatusMessage(`🗂️ Đã tạo bộ sưu tập "${name}"!`);
  }

  function handleTogglePostCollection(postId, targetColId) {
    setCollections(prev =>
      prev.map(col => {
        const without = col.postIds.filter(id => id !== postId);
        if (col.id === targetColId) {
          return { ...col, postIds: [...without, postId] };
        }
        return { ...col, postIds: without };
      })
    );
    const colName = collections.find(c => c.id === targetColId)?.name;
    setStatusMessage(
      colName
        ? `🗂️ Đã chuyển bài viết vào bộ sưu tập "${colName}"!`
        : "🗂️ Đã gỡ bài viết khỏi bộ sưu tập."
    );
  }

  function handleTogglePin(postId) {
    canPersistInteractionsRef.current = true;
    let nextPinned = false;
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        nextPinned = !post.pinned;
        return { ...post, pinned: nextPinned };
      })
    );
    setStatusMessage(
      nextPinned
        ? "📌 Đã ghim bài viết lên đầu trang cá nhân!"
        : "📌 Đã bỏ ghim bài viết."
    );
  }

  function handleToggleHideLikes(postId) {
    canPersistInteractionsRef.current = true;
    let nextHidden = false;
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        nextHidden = !post.hideLikes;
        return { ...post, hideLikes: nextHidden };
      })
    );
    setStatusMessage(
      nextHidden
        ? "🙈 Đã ẩn số lượt thích trên bài viết."
        : "👁️ Đã hiện lại số lượt thích trên bài viết."
    );
  }

  function handleToggleDisableComments(postId) {
    canPersistInteractionsRef.current = true;
    let nextDisabled = false;
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        nextDisabled = !post.commentsDisabled;
        return { ...post, commentsDisabled: nextDisabled };
      })
    );
    setStatusMessage(
      nextDisabled
        ? "🚫 Đã tắt tính năng bình luận cho bài viết."
        : "💬 Đã bật lại tính năng bình luận cho bài viết."
    );
  }

  function handleArchivePost(postId) {
    canPersistInteractionsRef.current = true;
    setPosts(prev =>
      prev.map(post => (post.id === postId ? { ...post, archived: true } : post))
    );
    setStatusMessage("📦 Đã lưu trữ bài viết! Bạn có thể khôi phục trong ⚙️ Cài đặt.");
  }

  function handleRestoreArchivedPost(postId) {
    canPersistInteractionsRef.current = true;
    setPosts(prev =>
      prev.map(post => (post.id === postId ? { ...post, archived: false } : post))
    );
    setStatusMessage("✨ Đã khôi phục bài viết lên bảng tin!");
  }

  function handleVotePoll(postId, optionId) {
    canPersistInteractionsRef.current = true;
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId || !post.poll) return post;
        const prevVote = post.poll.votedOptionId;
        if (prevVote === optionId) return post;
        const nextOptions = post.poll.options.map(opt => {
          if (opt.id === optionId) return { ...opt, votes: (opt.votes || 0) + 1 };
          if (opt.id === prevVote) return { ...opt, votes: Math.max(0, (opt.votes || 0) - 1) };
          return opt;
        });
        return {
          ...post,
          poll: {
            ...post.poll,
            options: nextOptions,
            votedOptionId: optionId
          }
        };
      })
    );
  }

  function handleEditPost(postId, newContent, newHashtag) {
    canPersistInteractionsRef.current = true;
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, content: newContent, hashtag: newHashtag }
          : post
      )
    );
    setStatusMessage("✏️ Đã cập nhật nội dung bài viết!");
  }

  function handleHidePost(postId) {
    setHiddenPostIds(prev => (prev.includes(postId) ? prev : [...prev, postId]));
    setStatusMessage("🙈 Đã ẩn bài viết. Bạn có thể hiện lại trong ⚙️ Cài đặt.");
  }

  function handleUnhidePost(postId) {
    setHiddenPostIds(prev => prev.filter(id => id !== postId));
    setStatusMessage("👁️ Đã hiện lại bài viết trên bảng tin.");
  }

  function handleToggleCloseFriend(authorName) {
    setCloseFriendAuthors(prev =>
      prev.includes(authorName)
        ? prev.filter(n => n !== authorName)
        : [...prev, authorName]
    );
  }

  function handleClickHashtag(tag) {
    setExploreTag(tag);
    setActiveTab("explore");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSendMessage(handle, payload) {
    const normalized =
      typeof payload === "string" ? { text: payload } : payload;
    const newMsg = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      sender: "me",
      text: normalized.text || "",
      image: normalized.image || undefined,
      sharedPost: normalized.sharedPost || undefined,
      time: formatNowTime()
    };
    setMessagesByHandle(prev => ({
      ...prev,
      [handle]: [...(prev[handle] || []), newMsg]
    }));

    if (autoReplyDm) {
      setTypingHandle(handle);
      const replyText =
        dmAutoReplies[replyCounterRef.current % dmAutoReplies.length];
      replyCounterRef.current += 1;
      window.setTimeout(() => {
        setTypingHandle(prev => (prev === handle ? null : prev));
        setMessagesByHandle(prev => ({
          ...prev,
          [handle]: [
            ...(prev[handle] || []),
            {
              id: Date.now() + Math.floor(Math.random() * 1000),
              sender: "them",
              text: replyText,
              time: formatNowTime()
            }
          ]
        }));
      }, 1300);
    }
  }

  function handleReactMessage(handle, msgId, emoji) {
    setMessagesByHandle(prev => ({
      ...prev,
      [handle]: (prev[handle] || []).map(msg =>
        msg.id === msgId
          ? { ...msg, reaction: msg.reaction === emoji ? "" : emoji }
          : msg
      )
    }));
  }

  function handleSendPostToUser(user, post, note) {
    handleSendMessage(user.handle, {
      text: note || "",
      sharedPost: {
        id: post.id,
        handle: post.handle || "udw",
        author: post.author,
        content: post.content
      }
    });
    setStatusMessage(`✈️ Đã gửi bài viết cho ${user.name} qua Tin nhắn!`);
  }

  function handleOpenDirectMessage(handle) {
    setActiveDmHandle(handle);
    setActiveTab("messages");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOpenUserProfile(authorName) {
    if (
      !authorName ||
      authorName === userProfile.fullName ||
      authorName === userProfile.handle
    ) {
      setViewingProfileAuthor(null);
    } else {
      setViewingProfileAuthor(authorName);
    }
    setActiveTab("profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleShareProfile(profile) {
    const shareUrl = `Letters Social • ${profile.fullName} (@${profile.handle})`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setStatusMessage(`🔗 Đã sao chép liên kết trang cá nhân @${profile.handle}!`);
  }

  function handleCopyPostLink(post) {
    const shareText = `${post.author} (@${post.handle || "udw"}): "${post.content}" ${post.hashtag || ""}`.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    setStatusMessage(`🔗 Đã sao chép nội dung bài viết của ${post.author}!`);
  }

  function handleToggleLike(id) {
    canPersistInteractionsRef.current = true;
    markPostSeen(id);
    const target = posts.find(p => p.id === id);
    if (!target) return;
    const actorLower = (userProfile.handle || "").trim().toLowerCase();
    const prevLikedBy = Array.isArray(target.likedByHandles)
      ? target.likedByHandles
      : [];
    const alreadyLiked = prevLikedBy.includes(actorLower);
    const willLike = !alreadyLiked;

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== id) return post;
        const list = Array.isArray(post.likedByHandles) ? post.likedByHandles : [];
        const nextLikedBy = willLike
          ? [...new Set([...list, actorLower])]
          : list.filter(h => h !== actorLower);
        return {
          ...post,
          likedByHandles: nextLikedBy,
          liked: willLike,
          likes: Math.max(0, post.likes + (willLike ? 1 : -1))
        };
      })
    );

    if (willLike) {
      pushNotification({
        type: "like",
        recipientHandle: target.handle,
        message: "đã thích bài viết của bạn."
      });
    }
  }

  function handleDoubleTapLike(id) {
    canPersistInteractionsRef.current = true;
    markPostSeen(id);
    const target = posts.find(p => p.id === id);
    const actorLower = (userProfile.handle || "").trim().toLowerCase();
    const prevLikedBy = Array.isArray(target?.likedByHandles)
      ? target.likedByHandles
      : [];
    if (!target || prevLikedBy.includes(actorLower)) return;

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== id) return post;
        const list = Array.isArray(post.likedByHandles) ? post.likedByHandles : [];
        return {
          ...post,
          likedByHandles: [...new Set([...list, actorLower])],
          liked: true,
          likes: post.likes + 1
        };
      })
    );
    pushNotification({
      type: "like",
      recipientHandle: target.handle,
      message: "đã thả tim bài viết của bạn."
    });
  }

  function handleToggleSave(id) {
    markPostSeen(id);
    const isCurrentlySaved = savedPostIds.includes(id);
    setSavedPostIds(prev =>
      isCurrentlySaved ? prev.filter(item => item !== id) : [id, ...prev]
    );
    setStatusMessage(
      isCurrentlySaved
        ? "📑 Đã bỏ lưu bài viết khỏi bộ sưu tập."
        : "🔖 Đã lưu bài viết vào Trang cá nhân → Đã lưu!"
    );
  }

  function handleAddComment(postId, text) {
    canPersistInteractionsRef.current = true;
    markPostSeen(postId);
    const target = posts.find(p => p.id === postId);
    const newComment = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      author: userProfile.fullName,
      handle: userProfile.handle,
      text,
      time: formatNowTime(),
      likes: 0,
      likedByHandles: [],
      liked: false,
      isOwn: true
    };

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        const nextList = [...(post.commentList || []), newComment];
        return {
          ...post,
          commentList: nextList,
          comments: nextList.length
        };
      })
    );

    if (target) {
      pushNotification({
        type: "comment",
        recipientHandle: target.handle,
        message: `đã bình luận bài viết của bạn: "${text}"`
      });
    }
  }

  function handleToggleCommentLike(postId, commentId) {
    canPersistInteractionsRef.current = true;
    const targetPost = posts.find(p => p.id === postId);
    const targetComment = targetPost?.commentList?.find(c => c.id === commentId);
    const actorLower = (userProfile.handle || "").trim().toLowerCase();
    const prevLikedBy = Array.isArray(targetComment?.likedByHandles)
      ? targetComment.likedByHandles
      : [];
    const willLike = targetComment ? !prevLikedBy.includes(actorLower) : false;

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        return {
          ...post,
          commentList: (post.commentList || []).map(comment => {
            if (comment.id !== commentId) return comment;
            const list = Array.isArray(comment.likedByHandles)
              ? comment.likedByHandles
              : [];
            const nextLiked = !list.includes(actorLower);
            const nextLikedBy = nextLiked
              ? [...new Set([...list, actorLower])]
              : list.filter(h => h !== actorLower);
            return {
              ...comment,
              likedByHandles: nextLikedBy,
              liked: nextLiked,
              likes: Math.max(0, (comment.likes || 0) + (nextLiked ? 1 : -1))
            };
          })
        };
      })
    );

    if (willLike && targetComment?.handle) {
      pushNotification({
        type: "like",
        recipientHandle: targetComment.handle,
        message: `đã thích bình luận của bạn: "${targetComment.text}"`
      });
    }
  }

  function handleDeleteComment(postId, commentId) {
    canPersistInteractionsRef.current = true;
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        const nextList = (post.commentList || []).filter(c => c.id !== commentId);
        return {
          ...post,
          commentList: nextList,
          comments: nextList.length
        };
      })
    );
  }

  async function handleCreatePost(newPostData) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPostData);

      canPersistInteractionsRef.current = true;
      const nextId = `local-${Date.now()}`;
      const newPost = {
        ...newPostData,
        id: nextId,
        ...(attachedPostLocation ? { location: attachedPostLocation } : {}),
        likes: 0,
        likedByHandles: [],
        liked: false,
        comments: 0,
        commentList: [],
        pinned: false,
        archived: false,
        isUserCreated: true
      };
      setPosts(prev => [newPost, ...prev]);
      setAttachedPostLocation(null);
      markAllPostsSeenFor(userProfile.handle, [nextId]);
      setActiveTab("feed");
      setShowFeed(true);
      setShowCreateForm(false);
      setSelectedAuthor(null);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setSearchQuery("");
      setFilterMode("newest");
      setStatusMessage("🎉 Đã gửi bài viết lên REST API và đăng lên bảng tin!");
      return { ok: true };
    } catch (err) {
      const msg = err?.message || "Gửi bài viết thất bại";
      setSendError(msg);
      return { ok: false, error: msg };
    } finally {
      setSending(false);
    }
  }

  async function handleReloadApi() {
    if (loading || reloadingApi) return;
    try {
      setReloadingApi(true);
      setError("");
      const apiPosts = await getPosts();
      const latestBundle = docTuongTacCucBo();
      const patchedApiPosts = ghepCapNhatChoBaiApi(apiPosts, latestBundle);
      let addedCount = 0;
      setPosts(current => {
        const existingIds = new Set(current.map(p => p.id));
        const freshApiPosts = patchedApiPosts.filter(p => !existingIds.has(p.id));
        addedCount = freshApiPosts.length;
        return [...current, ...freshApiPosts];
      });
      setStatusMessage(
        addedCount > 0
          ? `🌐 Đã tải thêm ${addedCount} bài viết từ REST API!`
          : `🌐 Đã tải lại ${patchedApiPosts.length} bài viết từ REST API (không trùng lặp)!`
      );
    } catch (err) {
      setError(err?.message || "Không tải được bài viết");
    } finally {
      setReloadingApi(false);
    }
  }

  function handleDeletePost(id) {
    canPersistInteractionsRef.current = true;
    setPosts(prev => prev.filter(post => post.id !== id));
    setSavedPostIds(prev => prev.filter(savedId => savedId !== id));
    setStatusMessage("🗑️ Đã xóa bài viết khỏi bảng tin.");
  }

  function handleToggleFollow(member) {
    const isFollowing = followedAuthors.includes(member.author);
    setFollowedAuthors(prev =>
      isFollowing
        ? prev.filter(name => name !== member.author)
        : [...prev, member.author]
    );
    if (!isFollowing) {
      const targetUser = allAccountsAsMembers.find(u => u.name === member.author);
      if (targetUser?.handle) {
        pushNotification({
          type: "follow",
          recipientHandle: targetUser.handle,
          message: "đã bắt đầu theo dõi bạn."
        });
      }
      setStatusMessage(`✨ Bạn đã theo dõi ${member.author}!`);
    }
  }

  function handleOpenStory(index) {
    setActiveStoryIndex(index);
    const story = stories[index];
    const key = story?.storyKey || story?.author;
    if (key && !viewedStories.includes(key)) {
      setViewedStories(prev => [...prev, key]);
    }
  }

  function handleChangeStoryIndex(nextIndex) {
    setActiveStoryIndex(nextIndex);
    const story = stories[nextIndex];
    const key = story?.storyKey || story?.author;
    if (key && !viewedStories.includes(key)) {
      setViewedStories(prev => [...prev, key]);
    }
  }

  function handleStoryReact(story, emoji) {
    setStatusMessage(`Đã thả ${emoji} vào tin của ${story.author}!`);
    pushNotification({
      type: "like",
      recipientHandle: story.handle,
      message: `đã thả cảm xúc ${emoji} vào tin của bạn.`
    });
  }

  function handleStoryReply(story, text) {
    if (!story.isCustomStory) {
      handleAddComment(story.id, `[Trả lời tin] ${text}`);
    } else if (story.handle) {
      handleSendMessage(story.handle, { text: `[Trả lời tin] ${text}` });
    }
    setStatusMessage(`💬 Đã gửi tin nhắn trả lời tin của ${story.author}!`);
  }

  function handleAddNote(text) {
    setNotes(prev => [...prev, { id: Date.now(), text, done: false }]);
  }

  function handleToggleNote(id) {
    setNotes(prev =>
      prev.map(note => (note.id === id ? { ...note, done: !note.done } : note))
    );
  }

  function handleResetDemo() {
    try {
      for (const key of Object.values(STORAGE_KEYS)) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage errors
    }
    const resetAccounts = datLaiTaiKhoanJson();
    setAccounts(resetAccounts);
    setSessionHandle("aulethanhtai");
    luuPhienDangNhap("aulethanhtai");
    skipNextInteractionSaveRef.current = true;
    datLaiTuongTacJson();
    setPosts(ghepDanhSachBaiViet(null));
    setHiddenPostIds([]);
    setUserStories([]);
    setSavedPostIds([1, 10]);
    setCollections(initialCollections);
    setFollowedAuthors([
      "Nguyễn Minh Anh",
      "Phạm Thu Hà",
      "Đặng Khánh Linh",
      "Phan Thảo Vy"
    ]);
    setCloseFriendAuthors(["Nguyễn Minh Anh", "Phạm Thu Hà", "Phan Thảo Vy"]);
    setHighlights(initialHighlights);
    setMessagesByHandle(initialMessages);
    setMyDmNote("Đang hoàn thiện Letters Social 🏮");
    setNotifications(initialNotifications);
    setSeenPostIdsByHandle({});
    setIsPrivateAccount(false);
    setDarkMode(false);
    setActiveTab("feed");
    setStatusMessage("♻️ Đã khôi phục toàn bộ dữ liệu mẫu mặc định!");
  }

  function handleSelectTab(tab) {
    setActiveTab(tab);
    if (tab === "feed") {
      markAllPostsSeenFor(userProfile.handle);
      setShowSearch(false);
      setShowCreateForm(false);
      setFilterMode("newest");
      setSelectedAuthor(null);
    } else if (tab === "explore") {
      setExploreTag("");
    } else if (tab === "profile") {
      setViewingProfileAuthor(null);
    } else if (tab === "notifications") {
      canPersistInteractionsRef.current = true;
      const myHandle = (userProfile.handle || "").toLowerCase();
      setNotifications(prev =>
        prev.map(item =>
          (item.recipientHandle || "aulethanhtai").toLowerCase() === myHandle
            ? { ...item, unread: false }
            : item
        )
      );
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleSearch() {
    setActiveTab("feed");
    setShowSearch(prev => !prev);
  }

  function handleOpenCreate() {
    setActiveTab("feed");
    setShowCreateForm(true);
    setTimeout(() => {
      composerTextareaRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      composerTextareaRef.current?.focus();
    }, 60);
  }

  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSelectedAuthor(null);
    setSearchQuery("");
    setFilterMode("newest");
  }

  function handleSelectTopic(topic) {
    setActiveTab("feed");
    setShowFeed(true);
    setSelectedTopic(topic);
  }

  function handleSelectAuthorFromAnywhere(author) {
    setActiveTab("feed");
    setShowFeed(true);
    setSelectedAuthor(author);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    document.title = "Letters Social";
  }, []);

  useEffect(() => {
    let active = true;

    function apDungTuongTacDongBo(bundle) {
      if (!active || !bundle) return;
      const hasFileContent =
        (bundle.userCreatedPosts && bundle.userCreatedPosts.length > 0) ||
        (bundle.postUpdatesById &&
          Object.keys(bundle.postUpdatesById).length > 0) ||
        (bundle.deletedPostIds && bundle.deletedPostIds.length > 0) ||
        Array.isArray(bundle.notifications) ||
        (bundle.seenPostIdsByHandle &&
          Object.keys(bundle.seenPostIdsByHandle).length > 0);
      if (!hasFileContent) return;

      skipNextInteractionSaveRef.current = true;
      setPosts(prev => {
        const localMerged = ghepDanhSachBaiViet(bundle);
        const currentApiPosts = prev.filter(
          p => Boolean(p.isApiPost) || String(p.id).startsWith("api-")
        );
        const patchedApi = ghepCapNhatChoBaiApi(currentApiPosts, bundle);
        const localIds = new Set(localMerged.map(p => p.id));
        return [
          ...localMerged,
          ...patchedApi.filter(p => !localIds.has(p.id))
        ];
      });
      setNotifications(ghepDanhSachThongBao(bundle));
      setSeenPostIdsByHandle(bundle.seenPostIdsByHandle || {});
    }

    function dongBoTatCa() {
      dongBoDocTuFileDuAn().then(fileAccounts => {
        if (active && Array.isArray(fileAccounts) && fileAccounts.length > 0) {
          setAccounts(fileAccounts);
        }
      });
      dongBoDocTuongTacTuFileDuAn().then(bundle => {
        if (!active) return;
        apDungTuongTacDongBo(bundle);
        canPersistInteractionsRef.current = true;
      });
    }

    dongBoTatCa();

    function onWindowFocus() {
      dongBoTatCa();
    }

    function onStorage(e) {
      if (e.key === STORAGE_INTERACTIONS_KEY && e.newValue) {
        try {
          apDungTuongTacDongBo(JSON.parse(e.newValue));
        } catch {
          // Ignore parse errors
        }
      }
    }

    window.addEventListener("focus", onWindowFocus);
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("focus", onWindowFocus);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Buổi 8 (Bài 2): Gọi GET REST API khi mount bằng AbortController, giữ nguyên bài mẫu
  useEffect(() => {
    const controller = new AbortController();
    async function loadPostsFromApi() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        const latestBundle = docTuongTacCucBo();
        const patchedApiPosts = ghepCapNhatChoBaiApi(apiPosts, latestBundle);
        setPosts(current => {
          const existingIds = new Set(current.map(p => p.id));
          const freshApiPosts = patchedApiPosts.filter(
            p => !existingIds.has(p.id)
          );
          return [...current, ...freshApiPosts];
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Không tải được bài viết");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    loadPostsFromApi();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, darkMode ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    if (skipNextInteractionSaveRef.current) {
      skipNextInteractionSaveRef.current = false;
      return;
    }
    if (!canPersistInteractionsRef.current) return;
    const bundle = taoGoiTuongTacDeLuu({
      posts,
      notifications,
      seenPostIdsByHandle
    });
    luuTuongTacJson(bundle);
  }, [posts, notifications, seenPostIdsByHandle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedPostIds));
      window.localStorage.setItem(STORAGE_KEYS.collections, JSON.stringify(collections));
      window.localStorage.setItem(STORAGE_KEYS.followedAuthors, JSON.stringify(followedAuthors));
      window.localStorage.setItem(STORAGE_KEYS.closeFriends, JSON.stringify(closeFriendAuthors));
      window.localStorage.setItem(STORAGE_KEYS.highlights, JSON.stringify(highlights));
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messagesByHandle));
      window.localStorage.setItem(STORAGE_KEYS.userStories, JSON.stringify(userStories));
      window.localStorage.setItem(STORAGE_KEYS.dmNote, JSON.stringify(myDmNote));
      window.localStorage.setItem(STORAGE_KEYS.privateAccount, JSON.stringify(isPrivateAccount));
    } catch {
      // Ignore storage errors
    }
  }, [
    savedPostIds,
    collections,
    followedAuthors,
    closeFriendAuthors,
    highlights,
    messagesByHandle,
    userStories,
    myDmNote,
    isPrivateAccount
  ]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(""), 3500);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const myHandleLower = (userProfile.handle || "").toLowerCase();

  const postsWithUserState = useMemo(() => {
    return posts.map(post => {
      const likedByHandles = Array.isArray(post.likedByHandles)
        ? post.likedByHandles
        : [];
      const liked = Boolean(myHandleLower && likedByHandles.includes(myHandleLower));
      const commentList = (post.commentList || []).map(comment => {
        const cLikedBy = Array.isArray(comment.likedByHandles)
          ? comment.likedByHandles
          : [];
        const cIsOwn =
          (Boolean(comment.handle) &&
            comment.handle.toLowerCase() === myHandleLower) ||
          comment.author === userProfile.fullName;
        return {
          ...comment,
          likedByHandles: cLikedBy,
          liked: Boolean(myHandleLower && cLikedBy.includes(myHandleLower)),
          isOwn: cIsOwn
        };
      });
      return {
        ...post,
        likedByHandles,
        liked,
        commentList,
        comments: commentList.length
      };
    });
  }, [posts, myHandleLower, userProfile.fullName]);

  const query = searchQuery.trim().toLowerCase();
  const nonArchivedPosts = postsWithUserState.filter(post => !post.archived);
  const apiPostCount = nonArchivedPosts.filter(
    post => Boolean(post.isApiPost) || String(post.id).startsWith("api-")
  ).length;
  const localPostCount = nonArchivedPosts.length - apiPostCount;
  const filteredPosts = nonArchivedPosts.filter(post => {
    if (hiddenPostIds.includes(post.id)) return false;
    if (selectedTopic !== "Tất cả" && post.topic !== selectedTopic) return false;
    if (likedOnly && !post.liked) return false;
    if (selectedAuthor && post.author !== selectedAuthor) return false;
    if (filterMode === "withImage" && !post.image && !(post.images && post.images.length)) {
      return false;
    }
    if (filterMode === "following" && !followedAuthors.includes(post.author)) {
      return false;
    }
    if (!query) return true;
    const cleanHandleQuery = query.replace(/^@+/, "");
    return (
      post.author.toLowerCase().includes(query) ||
      (post.handle || "").toLowerCase().includes(cleanHandleQuery) ||
      post.content.toLowerCase().includes(query) ||
      (post.hashtag || "").toLowerCase().includes(query)
    );
  });

  const hasActiveFilters =
    selectedTopic !== "Tất cả" ||
    likedOnly ||
    Boolean(selectedAuthor) ||
    Boolean(query) ||
    filterMode !== "newest";

  const visiblePosts =
    filterMode === "mostLiked"
      ? [...filteredPosts].sort((a, b) => b.likes - a.likes)
      : filteredPosts;

  const mySeenPostIdSet = useMemo(() => {
    const savedList = seenPostIdsByHandle[myHandleLower];
    if (Array.isArray(savedList)) return new Set(savedList);
    return new Set(initialPosts.map(p => p.id));
  }, [seenPostIdsByHandle, myHandleLower]);

  const unseenPostCount = useMemo(() => {
    return nonArchivedPosts.filter(post => {
      if (hiddenPostIds.includes(post.id)) return false;
      if (Boolean(post.isApiPost) || String(post.id).startsWith("api-")) {
        return false;
      }
      const isMyPost =
        (post.handle || "").toLowerCase() === myHandleLower ||
        post.author === userProfile.fullName;
      if (isMyPost) return false;
      return !mySeenPostIdSet.has(post.id);
    }).length;
  }, [nonArchivedPosts, hiddenPostIds, myHandleLower, userProfile.fullName, mySeenPostIdSet]);

  const myNotifications = notifications.filter(
    item =>
      (item.recipientHandle || "aulethanhtai").toLowerCase() === myHandleLower &&
      (item.actorHandle || "").toLowerCase() !== myHandleLower
  );
  const unreadNotifications = myNotifications.filter(n => n.unread).length;
  const detailPost =
    detailPostId !== null
      ? postsWithUserState.find(p => p.id === detailPostId) || null
      : null;

  const viewedMember = viewingProfileAuthor
    ? allAccountsAsMembers.find(
        u =>
          u.name === viewingProfileAuthor ||
          (u.handle || "").toLowerCase() === viewingProfileAuthor.toLowerCase()
      )
    : null;

  const activeProfileData = viewedMember
    ? {
        id: viewedMember.id,
        fullName: viewedMember.name,
        shortName: viewedMember.shortName,
        handle: viewedMember.handle,
        role: viewedMember.role,
        bio: viewedMember.bio,
        status: viewedMember.status,
        website: `letters-social.dev/${viewedMember.handle}`,
        avatarColor: viewedMember.avatarColor,
        avatarImage: viewedMember.avatarImage,
        followers: viewedMember.followers
      }
    : userProfile;

  const isViewingOwnProfile = !viewedMember;

  const followModalUsers =
    followListMode === "following"
      ? allMembers.filter(u => followedAuthors.includes(u.name))
      : allMembers;

  const liveHostProfile = liveModalState?.isOwnLive
    ? userProfile
    : {
        fullName: "Phạm Thu Hà",
        handle: "thuha.ui",
        avatarColor: "#b45309",
        avatarImage: initialUsers[3]?.avatarImage
      };

  if (!loggedInAccount) {
    return (
      <TrangDangNhapDangKy
        key={authInitialMode}
        accounts={accounts}
        initialMode={authInitialMode}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(prev => !prev)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
        onResetPasswordSuccess={nextAccounts => setAccounts(nextAccounts)}
        onImportJsonText={handleImportAccountsJson}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="blossom-layer" aria-hidden="true">
        <span className="petal petal-1">🌸</span>
        <span className="petal petal-2">🌼</span>
        <span className="petal petal-3">🌸</span>
        <span className="petal petal-4">🌼</span>
      </div>

      {/* Native Instagram Mobile Top App Bar (<= 767px) */}
      <div className="ig-mobile-topbar glass-card">
        <button
          type="button"
          className="mobile-brand-btn"
          onClick={() => handleSelectTab("feed")}
        >
          <span aria-hidden="true">🏮</span>
          <span className="mobile-brand-script">Letters Social</span>
        </button>

        <div className="mobile-topbar-actions">
          <button
            type="button"
            className="mobile-top-icon"
            onClick={() => setDarkMode(prev => !prev)}
            aria-label={darkMode ? "Giao diện sáng" : "Giao diện tối"}
            title={darkMode ? "Giao diện sáng" : "Giao diện tối"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            type="button"
            className={`mobile-top-icon ${showSearch ? "active" : ""}`}
            onClick={handleToggleSearch}
            aria-label="Tìm kiếm"
            title="Tìm kiếm"
          >
            🔍
          </button>
          <button
            type="button"
            className={`mobile-top-icon ${activeTab === "notifications" ? "active" : ""}`}
            onClick={() => handleSelectTab("notifications")}
            aria-label="Thông báo"
            title="Thông báo"
          >
            🔔
            {unreadNotifications > 0 && (
              <span className="mobile-unread-dot">{unreadNotifications}</span>
            )}
          </button>
          <button
            type="button"
            className={`mobile-top-icon ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => handleSelectTab("messages")}
            aria-label="Tin nhắn"
            title="Tin nhắn"
          >
            💬
          </button>
          <button
            type="button"
            className={`mobile-top-icon ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => handleSelectTab("settings")}
            aria-label="Cài đặt"
            title="Cài đặt"
          >
            ⚙️
          </button>
        </div>
      </div>

      <div className="ig-layout">
        <SidebarLeft
          userProfile={userProfile}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          showSearch={showSearch}
          onToggleSearch={handleToggleSearch}
          showCreateForm={showCreateForm}
          onOpenCreate={handleOpenCreate}
          unseenPostCount={unseenPostCount}
          memberCount={allMembers.length}
          unreadNotifications={unreadNotifications}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(prev => !prev)}
          onLogout={handleLogout}
        />

        <main className="ig-center">
          {statusMessage && (
            <div className="ig-notice ig-notice-success glass-card" role="status">
              <span>{statusMessage}</span>
              <button
                type="button"
                className="ig-notice-close"
                onClick={() => setStatusMessage("")}
                aria-label="Đóng thông báo"
              >
                ✕
              </button>
            </div>
          )}

          {activeTab === "feed" && (
            <>
              {unseenPostCount > 0 && (
                <button
                  type="button"
                  className="ig-new-posts-pill glass-card"
                  onClick={() => {
                    markAllPostsSeenFor(userProfile.handle);
                    setShowFeed(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <span>✨ Có {unseenPostCount} bài viết mới chưa xem</span>
                  <strong>Nhấn để đánh dấu đã xem ✓</strong>
                </button>
              )}

              <Header
                userProfile={userProfile}
                allUsers={allAccountsAsMembers}
                followedAuthors={followedAuthors}
                onToggleFollow={handleToggleFollow}
                onOpenUserProfile={handleOpenUserProfile}
                visibleCount={visiblePosts.length}
                totalCount={nonArchivedPosts.length}
                apiPostCount={apiPostCount}
                localPostCount={localPostCount}
                loadingApi={loading}
                reloadingApi={reloadingApi}
                onReloadApi={handleReloadApi}
                showMap={showMap}
                onToggleMap={() => setShowMap(v => !v)}
                stories={stories}
                viewedStories={viewedStories}
                closeFriendAuthors={closeFriendAuthors}
                selectedAuthor={selectedAuthor}
                onSelectAuthor={setSelectedAuthor}
                selectedTopic={selectedTopic}
                onTopicChange={setSelectedTopic}
                likedOnly={likedOnly}
                onLikedOnlyChange={setLikedOnly}
                hasActiveFilters={hasActiveFilters}
                onResetFilters={handleResetFilters}
                showCreateForm={showCreateForm}
                onToggleCreateForm={() => {
                  setSendError("");
                  setShowCreateForm(v => !v);
                }}
                onOpenStory={handleOpenStory}
                onOpenCreateStory={() => setShowCreateStory(true)}
                onOpenLive={isOwn => setLiveModalState({ isOwnLive: Boolean(isOwn) })}
                showFeed={showFeed}
                onToggleFeed={() => setShowFeed(prev => !prev)}
                showSearch={showSearch}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterMode={filterMode}
                onFilterChange={setFilterMode}
              />

              {/* Bài 2 + Bài 4 + Bài tập mở rộng (Buổi 9): Bản đồ Mapbox & gắn vị trí */}
              {showMap && (
                <section className="map-panel glass-card" aria-label="Bản đồ cộng đồng Letters Social">
                  <div className="map-panel-head">
                    <div>
                      <h2>🗺️ Bản đồ cộng đồng Letters Social</h2>
                      <p>Nhấn vào bản đồ hoặc tìm địa điểm để chọn vị trí check-in</p>
                    </div>
                    <button
                      type="button"
                      className="composer-collapse-btn"
                      onClick={() => setShowMap(false)}
                      aria-label="Đóng bản đồ"
                    >
                      ✕
                    </button>
                  </div>

                  <MapView onLocationChange={setSelectedLocation} />

                  <div className="map-location-bar">
                    {selectedLocation ? (
                      <>
                        <p className="map-coords-text">
                          📍 Đã chọn:{" "}
                          <strong>
                            {selectedLocation.lat.toFixed(5)},{" "}
                            {selectedLocation.lng.toFixed(5)}
                          </strong>
                          {selectedLocation.placeName
                            ? ` — ${selectedLocation.placeName}`
                            : ""}
                        </p>
                        <button
                          type="button"
                          className="btn-tet btn-tet-sm"
                          onClick={() => {
                            setAttachedPostLocation(selectedLocation);
                            setShowCreateForm(true);
                            setStatusMessage(
                              "📍 Đã gắn vị trí đã chọn vào biểu mẫu tạo bài viết!"
                            );
                            setTimeout(() => {
                              composerTextareaRef.current?.scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                              });
                              composerTextareaRef.current?.focus();
                            }, 60);
                          }}
                        >
                          📌 Sử dụng vị trí này cho bài đăng
                        </button>
                      </>
                    ) : (
                      <p className="map-coords-text">
                        Nhấn vào bản đồ để chọn vị trí.
                      </p>
                    )}
                  </div>
                </section>
              )}

              {/* Bài 2 (Buổi 7) + Bài 3 / Nâng cao B (Buổi 8): Biểu mẫu POST API */}
              {showCreateForm && (
                <CreatePostForm
                  key={userProfile.handle}
                  userProfile={userProfile}
                  isOpen={showCreateForm}
                  onOpen={handleOpenCreate}
                  onClose={() => {
                    setSendError("");
                    setShowCreateForm(false);
                  }}
                  onCreatePost={handleCreatePost}
                  attachedLocation={attachedPostLocation}
                  onClearLocation={() => setAttachedPostLocation(null)}
                  sending={sending}
                  sendError={sendError}
                  textareaRef={composerTextareaRef}
                />
              )}

              <SuggestedStrip
                users={allMembers}
                followedAuthors={followedAuthors}
                onToggleFollow={handleToggleFollow}
                onOpenUserProfile={handleOpenUserProfile}
                onViewAll={() => handleSelectTab("members")}
              />

              {/* Buổi 8 (Bài 2 + Nâng cao A): Trạng thái Loading / Error của REST API */}
              {loading && (
                <div className="api-status-banner api-loading glass-card" role="status">
                  ⏳ Đang tải bài viết từ API...
                </div>
              )}
              {reloadingApi && (
                <div className="api-status-banner api-loading glass-card" role="status">
                  🔄 Đang tải lại bài viết từ REST API...
                </div>
              )}
              {error && (
                <div className="api-status-banner api-error glass-card" role="alert">
                  ⚠️ {error}. Đang dùng dữ liệu mẫu.
                </div>
              )}

              {showFeed ? (
                <NewsFeed
                  posts={visiblePosts}
                  savedPostIds={savedPostIds}
                  currentUserFullName={userProfile.fullName}
                  currentUserHandle={userProfile.handle}
                  hasActiveFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
                  onSelectTopic={handleSelectTopic}
                  onToggleLike={handleToggleLike}
                  onDoubleTapLike={handleDoubleTapLike}
                  onToggleSave={handleToggleSave}
                  onTogglePin={handleTogglePin}
                  onToggleHideLikes={handleToggleHideLikes}
                  onToggleDisableComments={handleToggleDisableComments}
                  onArchivePost={handleArchivePost}
                  onHidePost={handleHidePost}
                  onVotePoll={handleVotePoll}
                  onShare={post => setShareModalPost(post)}
                  onAddComment={handleAddComment}
                  onToggleCommentLike={handleToggleCommentLike}
                  onDeleteComment={handleDeleteComment}
                  onDelete={handleDeletePost}
                  onOpenDetail={handleOpenDetail}
                  onOpenAuthorProfile={handleOpenUserProfile}
                  onClickHashtag={handleClickHashtag}
                />
              ) : (
                <div className="ig-empty glass-card">
                  <span className="empty-icon" aria-hidden="true">🧧</span>
                  <p>
                    Bảng tin đang tạm ẩn. Nhấn <strong>Hiện bảng tin</strong> để mở lại feed đầu xuân!
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === "explore" && (
            <ExploreView
              key={exploreTag}
              posts={nonArchivedPosts}
              users={allAccountsAsMembers}
              currentHandle={userProfile.handle}
              followedAuthors={followedAuthors}
              onToggleFollow={handleToggleFollow}
              initialTag={exploreTag}
              onClearInitialTag={() => setExploreTag("")}
              onOpenDetail={handleOpenDetail}
              onOpenAuthorProfile={handleOpenUserProfile}
            />
          )}

          {activeTab === "reels" && (
            <ReelsView
              reels={initialReels}
              followedAuthors={followedAuthors}
              onToggleFollow={handleToggleFollow}
              onOpenAuthorProfile={handleOpenUserProfile}
              onNotify={setStatusMessage}
            />
          )}

          {activeTab === "members" && (
            <MembersView
              users={allMembers}
              posts={nonArchivedPosts}
              followedAuthors={followedAuthors}
              onToggleFollow={handleToggleFollow}
              onSelectAuthor={handleSelectAuthorFromAnywhere}
              onOpenUserProfile={handleOpenUserProfile}
            />
          )}

          {activeTab === "messages" && (
            <MessagesView
              userProfile={userProfile}
              users={allMembers}
              dmNotes={initialDmNotes}
              myDmNote={myDmNote}
              onSaveMyDmNote={val => {
                setMyDmNote(val);
                setStatusMessage(
                  val ? "💭 Đã cập nhật ghi chú Instagram Notes!" : "🗑️ Đã xóa ghi chú."
                );
              }}
              messagesByHandle={messagesByHandle}
              typingHandle={typingHandle}
              activeHandle={activeDmHandle}
              onSelectHandle={setActiveDmHandle}
              onSendMessage={handleSendMessage}
              onReactMessage={handleReactMessage}
              onOpenSharedPost={setDetailPostId}
              onOpenUserProfile={handleOpenUserProfile}
            />
          )}

          {activeTab === "notifications" && (
            <section className="ig-notifications glass-card" aria-label="Thông báo hoạt động">
              <div className="ig-notif-header">
                <div>
                  <h1>🔔 Thông báo hoạt động</h1>
                  <p>Theo dõi lượt thích, bình luận, theo dõi và bài viết mới</p>
                </div>
                {myNotifications.length > 0 && (
                  <button
                    type="button"
                    className="composer-secondary-btn"
                    onClick={() => {
                      canPersistInteractionsRef.current = true;
                      setNotifications(prev =>
                        prev.filter(
                          item =>
                            (item.recipientHandle || "aulethanhtai").toLowerCase() !==
                            myHandleLower
                        )
                      );
                    }}
                  >
                    Xóa tất cả
                  </button>
                )}
              </div>

              {myNotifications.length === 0 ? (
                <div className="ig-notif-empty">
                  <span className="empty-icon" aria-hidden="true">🔕</span>
                  <p>
                    Chưa có thông báo mới cho @{userProfile.handle}. Khi người khác thích, bình luận hoặc theo dõi bạn, thông báo sẽ hiện ở đây!
                  </p>
                </div>
              ) : (
                <ul className="ig-notif-list">
                  {myNotifications.map(item => (
                    <li key={item.id} className="ig-notif-item">
                      <UserAvatar
                        src={item.avatarImage}
                        name={item.actor}
                        color={item.avatarColor || "#b91c1c"}
                        className="ig-notif-avatar"
                      />
                      <div className="ig-notif-content">
                        <p>
                          <strong>{item.actor}</strong> {item.message}
                        </p>
                        <span>{item.time}</span>
                      </div>
                      <span className="ig-notif-kind" aria-hidden="true">
                        {item.type === "like"
                          ? "❤️"
                          : item.type === "comment"
                          ? "💬"
                          : item.type === "follow"
                          ? "👤"
                          : "📝"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {activeTab === "profile" && (
            <ProfileView
              isOwnProfile={isViewingOwnProfile}
              isPrivateAccount={isPrivateAccount}
              profile={activeProfileData}
              allUsers={allMembers}
              posts={postsWithUserState}
              savedPostIds={savedPostIds}
              collections={collections}
              followedAuthors={followedAuthors}
              highlights={highlights}
              onAddHighlight={handleAddHighlight}
              onDeleteHighlight={handleDeleteHighlight}
              onAddCollection={handleAddCollection}
              onTogglePostCollection={handleTogglePostCollection}
              onEditProfile={() => setShowEditProfile(true)}
              onOpenSettings={() => handleSelectTab("settings")}
              onOpenAccountSwitcher={() => setShowAccountSwitcher(true)}
              onLogout={handleLogout}
              onShareProfile={handleShareProfile}
              onOpenCreate={handleOpenCreate}
              onToggleFollow={handleToggleFollow}
              onOpenMessage={handleOpenDirectMessage}
              onBackToOwnProfile={() => setViewingProfileAuthor(null)}
              onOpenFollowList={setFollowListMode}
              onOpenDetail={handleOpenDetail}
              onTogglePin={handleTogglePin}
            />
          )}

          {activeTab === "settings" && (
            <SettingsView
              key={userProfile.handle}
              userProfile={userProfile}
              accounts={accounts}
              users={allMembers}
              posts={postsWithUserState}
              hiddenPostIds={hiddenPostIds}
              closeFriendAuthors={closeFriendAuthors}
              isPrivateAccount={isPrivateAccount}
              darkMode={darkMode}
              autoReplyDm={autoReplyDm}
              onTogglePrivate={() => setIsPrivateAccount(prev => !prev)}
              onToggleDarkMode={() => setDarkMode(prev => !prev)}
              onToggleAutoReply={() => setAutoReplyDm(prev => !prev)}
              onToggleCloseFriend={handleToggleCloseFriend}
              onRestoreArchivedPost={handleRestoreArchivedPost}
              onUnhidePost={handleUnhidePost}
              onOpenAccountSwitcher={() => setShowAccountSwitcher(true)}
              onOpenEditProfile={() => setShowEditProfile(true)}
              onChangePassword={handleChangePassword}
              onImportJsonText={handleImportAccountsJson}
              onLogout={handleLogout}
              onResetDemo={handleResetDemo}
            />
          )}
        </main>

        <SidebarRight
          userProfile={userProfile}
          posts={nonArchivedPosts}
          users={allMembers}
          followedAuthors={followedAuthors}
          onToggleFollow={handleToggleFollow}
          onOpenUserProfile={handleOpenUserProfile}
          onOpenMembers={() => handleSelectTab("members")}
          onOpenProfile={() => handleSelectTab("profile")}
          onOpenAccountSwitcher={() => setShowAccountSwitcher(true)}
          notes={notes}
          onAddNote={handleAddNote}
          onToggleNote={handleToggleNote}
        />
      </div>

      {/* Instagram Story Viewer Modal */}
      {activeStoryIndex !== null && (
        <StoryModal
          stories={stories}
          activeIndex={activeStoryIndex}
          onChangeIndex={handleChangeStoryIndex}
          onClose={() => setActiveStoryIndex(null)}
          onReact={handleStoryReact}
          onReply={handleStoryReply}
          onFilterByAuthor={handleSelectAuthorFromAnywhere}
        />
      )}

      {/* Instagram Create 24h Story Modal */}
      {showCreateStory && (
        <CreateStoryModal
          userProfile={userProfile}
          closeFriendCount={closeFriendAuthors.length}
          onCreateStory={handleCreateStory}
          onStartOwnLive={() => setLiveModalState({ isOwnLive: true })}
          onClose={() => setShowCreateStory(false)}
        />
      )}

      {/* Instagram LIVE Broadcast Modal */}
      {liveModalState && (
        <LiveModal
          hostProfile={liveHostProfile}
          viewerProfile={userProfile}
          isOwnLive={liveModalState.isOwnLive}
          onClose={() => setLiveModalState(null)}
        />
      )}

      {/* Instagram Direct Share Post Modal */}
      {shareModalPost && (
        <SharePostModal
          post={shareModalPost}
          users={allMembers}
          onSendPostToUser={handleSendPostToUser}
          onCopyLink={handleCopyPostLink}
          onClose={() => setShareModalPost(null)}
        />
      )}

      {/* Instagram Account Switcher Modal */}
      {showAccountSwitcher && (
        <AccountSwitcherModal
          accounts={allSwitchableAccounts}
          activeAccount={userProfile}
          onSelectAccount={handleSelectAccount}
          onGoToRegister={handleGoToRegister}
          onLogout={handleLogout}
          onClose={() => setShowAccountSwitcher(false)}
        />
      )}

      {/* Instagram Post Detail Lightbox Modal */}
      {detailPost && (
        <PostDetailModal
          post={detailPost}
          isSaved={savedPostIds.includes(detailPost.id)}
          isOwnPost={
            (Boolean(detailPost.handle) &&
              detailPost.handle.toLowerCase() === myHandleLower) ||
            detailPost.author === userProfile.fullName
          }
          onClose={() => setDetailPostId(null)}
          onToggleLike={handleToggleLike}
          onDoubleTapLike={handleDoubleTapLike}
          onToggleSave={handleToggleSave}
          onTogglePin={handleTogglePin}
          onEditPost={handleEditPost}
          onShare={post => {
            setDetailPostId(null);
            setShareModalPost(post);
          }}
          onAddComment={handleAddComment}
          onToggleCommentLike={handleToggleCommentLike}
          onDeleteComment={handleDeleteComment}
          onDeletePost={handleDeletePost}
          onOpenAuthorProfile={handleOpenUserProfile}
        />
      )}

      {/* Instagram Edit Profile Modal */}
      {showEditProfile && (
        <EditProfileModal
          profile={userProfile}
          onSave={handleSaveProfile}
          onClose={() => setShowEditProfile(false)}
        />
      )}

      {/* Instagram Followers / Following Modal */}
      {followListMode && (
        <FollowListModal
          title={
            followListMode === "following" ? "Đang theo dõi" : "Người theo dõi"
          }
          users={followModalUsers}
          followedAuthors={followedAuthors}
          onToggleFollow={handleToggleFollow}
          onSelectProfile={handleOpenUserProfile}
          onClose={() => setFollowListMode(null)}
        />
      )}
    </div>
  );
}

export default App;
