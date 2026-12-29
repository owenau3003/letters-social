import duLieuTuongTacMacDinh from "../data/duLieuTuongTac.json";
import { avatarByHandle, initialNotifications, initialPosts } from "../data/duLieuMau";

export const STORAGE_INTERACTIONS_KEY = "letters-social-interactions-v1";
const INTERACTIONS_API_URL = "/api/tuong-tac";
const INITIAL_POST_IDS = new Set(initialPosts.map(p => p.id));

function taoGoiMacDinh() {
  return {
    userCreatedPosts: [],
    postUpdatesById: {},
    deletedPostIds: [],
    notifications: null,
    seenPostIdsByHandle: {}
  };
}

function chuanHoaGoiTuongTac(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return taoGoiMacDinh();
  }
  return {
    userCreatedPosts: Array.isArray(raw.userCreatedPosts)
      ? raw.userCreatedPosts
      : [],
    postUpdatesById:
      raw.postUpdatesById &&
      typeof raw.postUpdatesById === "object" &&
      !Array.isArray(raw.postUpdatesById)
        ? raw.postUpdatesById
        : {},
    deletedPostIds: Array.isArray(raw.deletedPostIds) ? raw.deletedPostIds : [],
    notifications: Array.isArray(raw.notifications) ? raw.notifications : null,
    seenPostIdsByHandle:
      raw.seenPostIdsByHandle &&
      typeof raw.seenPostIdsByHandle === "object" &&
      !Array.isArray(raw.seenPostIdsByHandle)
        ? raw.seenPostIdsByHandle
        : {}
  };
}

function ganAnhChoPost(post) {
  const handle = (post.handle || "").toLowerCase();
  const hasCustomAvatar =
    typeof post.avatarImage === "string" &&
    post.avatarImage.startsWith("data:image/");
  return {
    ...post,
    avatarImage: hasCustomAvatar
      ? post.avatarImage
      : avatarByHandle[handle] || post.avatarImage || "",
    likedByHandles: Array.isArray(post.likedByHandles)
      ? post.likedByHandles
      : [],
    commentList: Array.isArray(post.commentList)
      ? post.commentList.map(c => ({
          ...c,
          likedByHandles: Array.isArray(c.likedByHandles)
            ? c.likedByHandles
            : []
        }))
      : []
  };
}

export function ghepDanhSachBaiViet(bundle) {
  const safe = chuanHoaGoiTuongTac(bundle);
  const deletedSet = new Set(safe.deletedPostIds);

  const mergedInitial = initialPosts
    .filter(p => !deletedSet.has(p.id))
    .map(base => {
      const patch = safe.postUpdatesById[String(base.id)];
      if (!patch || typeof patch !== "object") {
        return ganAnhChoPost(base);
      }
      return ganAnhChoPost({
        ...base,
        ...patch,
        // Giữ nguyên ảnh gốc đã được Vite bundle của bài mẫu
        image: base.image,
        images: base.images,
        avatarImage: base.avatarImage
      });
    });

  const extraUserPosts = safe.userCreatedPosts
    .filter(
      item =>
        item &&
        (typeof item.id === "number" || typeof item.id === "string") &&
        typeof item.content === "string" &&
        !INITIAL_POST_IDS.has(item.id) &&
        !String(item.id).startsWith("api-") &&
        !deletedSet.has(item.id)
    )
    .map(ganAnhChoPost);

  return [...extraUserPosts, ...mergedInitial];
}

export function ghepCapNhatChoBaiApi(apiPosts, bundle) {
  const safe = chuanHoaGoiTuongTac(bundle);
  return (apiPosts || []).map(base => {
    const patch = safe.postUpdatesById[String(base.id)];
    if (!patch || typeof patch !== "object") {
      return ganAnhChoPost(base);
    }
    return ganAnhChoPost({
      ...base,
      ...patch,
      id: base.id,
      isApiPost: true
    });
  });
}

export function ghepDanhSachThongBao(bundle) {
  const safe = chuanHoaGoiTuongTac(bundle);
  const list = Array.isArray(safe.notifications)
    ? safe.notifications
    : initialNotifications;
  return list.map(item => {
    const actorHandle = (item.actorHandle || "").toLowerCase();
    const hasCustomAvatar =
      typeof item.avatarImage === "string" &&
      item.avatarImage.startsWith("data:image/");
    return {
      ...item,
      avatarImage: hasCustomAvatar
        ? item.avatarImage
        : avatarByHandle[actorHandle] || item.avatarImage || ""
    };
  });
}

export function taoGoiTuongTacDeLuu({
  posts,
  notifications,
  seenPostIdsByHandle
}) {
  const currentIds = new Set(posts.map(p => p.id));
  const deletedPostIds = initialPosts
    .filter(p => !currentIds.has(p.id))
    .map(p => p.id);

  const postUpdatesById = {};
  const userCreatedPosts = [];

  for (const post of posts) {
    const cleanComments = (post.commentList || []).map(c => ({
      id: c.id,
      author: c.author,
      handle: c.handle || "",
      text: c.text,
      time: c.time,
      likes: c.likes || 0,
      likedByHandles: Array.isArray(c.likedByHandles) ? c.likedByHandles : [],
      isOwn: Boolean(c.isOwn)
    }));

    const isApiPost = Boolean(post.isApiPost) || String(post.id).startsWith("api-");
    if (INITIAL_POST_IDS.has(post.id) || isApiPost) {
      postUpdatesById[String(post.id)] = {
        author: post.author,
        handle: post.handle,
        shortName: post.shortName,
        content: post.content,
        hashtag: post.hashtag || "",
        topic: post.topic || "Chia sẻ",
        likes: post.likes || 0,
        likedByHandles: Array.isArray(post.likedByHandles)
          ? post.likedByHandles
          : [],
        comments: cleanComments.length,
        commentList: cleanComments,
        pinned: Boolean(post.pinned),
        archived: Boolean(post.archived),
        hideLikes: Boolean(post.hideLikes),
        commentsDisabled: Boolean(post.commentsDisabled),
        poll: post.poll || undefined
      };
    } else {
      userCreatedPosts.push({
        ...post,
        avatarImage:
          typeof post.avatarImage === "string" &&
          post.avatarImage.startsWith("data:image/")
            ? post.avatarImage
            : "",
        likedByHandles: Array.isArray(post.likedByHandles)
          ? post.likedByHandles
          : [],
        comments: cleanComments.length,
        commentList: cleanComments
      });
    }
  }

  const cleanNotifications = (notifications || []).map(n => ({
    id: n.id,
    type: n.type,
    recipientHandle: (n.recipientHandle || "").toLowerCase(),
    actorHandle: (n.actorHandle || "").toLowerCase(),
    actor: n.actor,
    avatarColor: n.avatarColor || "#b91c1c",
    avatarImage:
      typeof n.avatarImage === "string" &&
      n.avatarImage.startsWith("data:image/")
        ? n.avatarImage
        : "",
    message: n.message,
    time: n.time,
    unread: Boolean(n.unread)
  }));

  return {
    userCreatedPosts,
    postUpdatesById,
    deletedPostIds,
    notifications: cleanNotifications,
    seenPostIdsByHandle: seenPostIdsByHandle || {}
  };
}

export function docTuongTacCucBo() {
  try {
    const raw = window.localStorage.getItem(STORAGE_INTERACTIONS_KEY);
    if (raw) {
      return chuanHoaGoiTuongTac(JSON.parse(raw));
    }
  } catch {
    // Ignore storage errors
  }
  return chuanHoaGoiTuongTac(duLieuTuongTacMacDinh);
}

export async function dongBoDocTuongTacTuFileDuAn() {
  try {
    const res = await fetch(INTERACTIONS_API_URL, { cache: "no-store" });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return null;
    const data = await res.json();
    const safe = chuanHoaGoiTuongTac(data);
    try {
      window.localStorage.setItem(
        STORAGE_INTERACTIONS_KEY,
        JSON.stringify(safe)
      );
    } catch {
      // Ignore storage quota errors
    }
    return safe;
  } catch {
    return null;
  }
}

export function luuTuongTacJson(bundle) {
  const safe = chuanHoaGoiTuongTac(bundle);
  const serialized = JSON.stringify(safe, null, 2);

  try {
    window.localStorage.setItem(STORAGE_INTERACTIONS_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }

  if (typeof window !== "undefined" && typeof window.fetch === "function") {
    window
      .fetch(INTERACTIONS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized
      })
      .catch(() => {
        // Ignore on static hosting (GitHub Pages)
      });
  }
}

export function datLaiTuongTacJson() {
  const empty = taoGoiMacDinh();
  try {
    window.localStorage.removeItem(STORAGE_INTERACTIONS_KEY);
  } catch {
    // Ignore storage errors
  }
  luuTuongTacJson(empty);
  return empty;
}
