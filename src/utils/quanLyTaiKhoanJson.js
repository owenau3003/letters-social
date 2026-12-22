import taiKhoanMacDinh from "../data/taiKhoan.json";
import { avatarByHandle, initialUsers, studentInfo } from "../data/duLieuMau";

export const STORAGE_ACCOUNTS_KEY = "letters-social-accounts-json";
export const STORAGE_SESSION_KEY = "letters-social-session-json";
const ACCOUNTS_API_URL = "/api/tai-khoan";

const AVATAR_PALETTE = [
  "#b91c1c",
  "#dc2626",
  "#d97706",
  "#be123c",
  "#c2410c",
  "#9f1239",
  "#a21caf"
];

function chuanHoaHandle(raw) {
  return (raw || "")
    .trim()
    .replace(/^@+/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9._]/g, "")
    .slice(0, 24);
}

function ganAnhMacDinh(account) {
  const hasCustomDataUrl =
    typeof account.avatarImage === "string" &&
    account.avatarImage.startsWith("data:image/");
  return {
    ...account,
    greeting: account.greeting || "Tết Đinh Mùi 2027",
    course: account.course || "Ứng dụng Web",
    avatarImage: hasCustomDataUrl
      ? account.avatarImage
      : avatarByHandle[account.handle] || ""
  };
}

function lamSachDeLuuJson(accounts) {
  return accounts.map(acc => ({
    id: acc.id,
    handle: acc.handle,
    email: acc.email || "",
    password: acc.password || "123456",
    fullName: acc.fullName,
    shortName: acc.shortName,
    studentId: acc.studentId || "",
    course: acc.course || "Ứng dụng Web",
    greeting: acc.greeting || "Tết Đinh Mùi 2027",
    role: acc.role || "",
    bio: acc.bio || "",
    website: acc.website || "",
    avatarColor: acc.avatarColor || "#b91c1c",
    avatarImage:
      typeof acc.avatarImage === "string" &&
      acc.avatarImage.startsWith("data:image/")
        ? acc.avatarImage
        : "",
    followersCount: acc.followersCount ?? 0,
    isPrimary: Boolean(acc.isPrimary),
    createdAt: acc.createdAt || ""
  }));
}

function taoDanhSachGoc11TaiKhoan() {
  const chinh = {
    id: "acc-0",
    handle: studentInfo.handle,
    email: "tai.501250083@letters.edu.vn",
    password: "123456",
    fullName: studentInfo.fullName,
    shortName: studentInfo.shortName,
    studentId: studentInfo.studentId,
    course: studentInfo.course,
    greeting: studentInfo.greeting,
    role: studentInfo.role,
    bio: studentInfo.bio,
    website: studentInfo.website,
    avatarColor: studentInfo.avatarColor,
    avatarImage: "",
    followersCount: studentInfo.followersCount,
    isPrimary: true,
    createdAt: "2026-12-01"
  };

  const lop = initialUsers.map((u, idx) => ({
    id: `acc-${u.id}`,
    handle: u.handle,
    email: `${u.handle.split(".")[0]}@letters.edu.vn`,
    password: "123456",
    fullName: u.name,
    shortName: u.shortName,
    studentId: `501250${String(101 + idx)}`,
    course: "Ứng dụng Web",
    greeting: "Tết Đinh Mùi 2027",
    role: u.role,
    bio: u.bio,
    website: `letters-social.dev/${u.handle}`,
    avatarColor: u.avatarColor,
    avatarImage: "",
    followersCount: u.followers,
    isPrimary: false,
    createdAt: "2026-12-02"
  }));

  return [chinh, ...lop].map(ganAnhMacDinh);
}

export function docDanhSachTaiKhoan() {
  try {
    const raw = window.localStorage.getItem(STORAGE_ACCOUNTS_KEY);
    if (!raw) {
      return taiKhoanMacDinh.map(ganAnhMacDinh);
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return taiKhoanMacDinh.map(ganAnhMacDinh);
    }

    const byHandle = new Map();
    for (const acc of taiKhoanMacDinh) {
      byHandle.set(acc.handle.toLowerCase(), ganAnhMacDinh(acc));
    }
    for (const acc of parsed) {
      if (acc && typeof acc.handle === "string" && acc.handle.trim()) {
        byHandle.set(acc.handle.toLowerCase(), ganAnhMacDinh(acc));
      }
    }
    return [...byHandle.values()];
  } catch {
    return taiKhoanMacDinh.map(ganAnhMacDinh);
  }
}

export async function dongBoDocTuFileDuAn() {
  try {
    const res = await fetch(ACCOUNTS_API_URL, { cache: "no-store" });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;

    const hydrated = data
      .filter(acc => acc && typeof acc.handle === "string" && acc.handle.trim())
      .map(ganAnhMacDinh);

    try {
      window.localStorage.setItem(
        STORAGE_ACCOUNTS_KEY,
        JSON.stringify(lamSachDeLuuJson(hydrated), null, 2)
      );
    } catch {
      // Ignore storage quota errors
    }

    return hydrated;
  } catch {
    // Static build (GitHub Pages) has no dev API; silently fall back to localStorage
    return null;
  }
}

export function luuDanhSachTaiKhoan(accounts) {
  const cleanForJson = lamSachDeLuuJson(accounts);
  const serialized = JSON.stringify(cleanForJson, null, 2);

  try {
    window.localStorage.setItem(STORAGE_ACCOUNTS_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }

  // Ghi trực tiếp vào src/data/taiKhoan.json khi đang chạy local (npm run dev)
  if (typeof window !== "undefined" && typeof window.fetch === "function") {
    window
      .fetch(ACCOUNTS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized
      })
      .catch(() => {
        // Bỏ qua khi deploy tĩnh trên GitHub Pages
      });
  }
}

export function docPhienDangNhap() {
  try {
    const raw = window.localStorage.getItem(STORAGE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.handle === "string" ? parsed : null;
  } catch {
    return null;
  }
}

export function luuPhienDangNhap(handle) {
  try {
    window.localStorage.setItem(
      STORAGE_SESSION_KEY,
      JSON.stringify({
        handle,
        loggedInAt: new Date().toISOString()
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function xoaPhienDangNhap() {
  try {
    window.localStorage.removeItem(STORAGE_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function dangNhapBangJson(accounts, identifier, password) {
  const key = (identifier || "").trim().replace(/^@+/, "").toLowerCase();
  const pass = password || "";

  if (!key) {
    return { ok: false, error: "Vui lòng nhập tên đăng nhập (@handle) hoặc email." };
  }
  if (!pass) {
    return { ok: false, error: "Vui lòng nhập mật khẩu." };
  }

  const found = accounts.find(
    acc =>
      acc.handle.toLowerCase() === key ||
      (acc.email && acc.email.toLowerCase() === key)
  );

  if (!found || found.password !== pass) {
    return {
      ok: false,
      error: "Sai tài khoản hoặc mật khẩu. Vui lòng kiểm tra lại."
    };
  }

  return { ok: true, account: ganAnhMacDinh(found) };
}

export function dangKyBangJson(accounts, form) {
  const fullName = (form.fullName || "").trim();
  const handle = chuanHoaHandle(form.handle || fullName);
  const email = (form.email || "").trim().toLowerCase();
  const password = form.password || "";
  const confirmPassword = form.confirmPassword || "";
  const studentId = (form.studentId || "").trim();
  const role = (form.role || "").trim() || "Thành viên Letters Social";

  if (!fullName || fullName.length < 2) {
    return { ok: false, error: "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)." };
  }
  if (!handle || handle.length < 3) {
    return {
      ok: false,
      error: "Tên đăng nhập (@handle) phải từ 3 ký tự trở lên (chữ thường, số, dấu chấm hoặc gạch dưới)."
    };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Vui lòng nhập địa chỉ email hợp lệ." };
  }
  if (password.length < 6) {
    return { ok: false, error: "Mật khẩu cần ít nhất 6 ký tự." };
  }
  if (password !== confirmPassword) {
    return { ok: false, error: "Mật khẩu xác nhận không khớp." };
  }

  const duplicateHandle = accounts.some(
    acc => acc.handle.toLowerCase() === handle
  );
  if (duplicateHandle) {
    return {
      ok: false,
      error: `Tên đăng nhập @${handle} đã tồn tại trong danh sách JSON.`
    };
  }

  const duplicateEmail = accounts.some(
    acc => acc.email && acc.email.toLowerCase() === email
  );
  if (duplicateEmail) {
    return {
      ok: false,
      error: `Email ${email} đã được đăng ký trước đó.`
    };
  }

  const parts = fullName.split(/\s+/);
  const shortName = parts[parts.length - 1] || fullName;
  const color = AVATAR_PALETTE[accounts.length % AVATAR_PALETTE.length];

  const newAccount = {
    id: `acc-${Date.now()}`,
    handle,
    email,
    password,
    fullName,
    shortName,
    studentId,
    course: "Ứng dụng Web",
    greeting: "Tết Đinh Mùi 2027",
    role,
    bio: "Thành viên mới trên Letters Social • Đón Tết Đinh Mùi 2027 🏮✨",
    website: `letters-social.dev/${handle}`,
    avatarColor: color,
    avatarImage: "",
    followersCount: 1,
    isPrimary: false,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  const nextAccounts = [newAccount, ...accounts];
  luuDanhSachTaiKhoan(nextAccounts);

  return {
    ok: true,
    account: newAccount,
    nextAccounts
  };
}

export function doiMatKhauBangJson(
  accounts,
  handle,
  { currentPassword, newPassword, confirmPassword }
) {
  const cleanHandle = (handle || "").trim().toLowerCase();
  const currentPass = currentPassword || "";
  const nextPass = newPassword || "";
  const confirmPass = confirmPassword || "";

  if (!currentPass) {
    return { ok: false, error: "Vui lòng nhập mật khẩu hiện tại." };
  }

  const target = accounts.find(
    acc => (acc.handle || "").trim().toLowerCase() === cleanHandle
  );
  if (!target) {
    return { ok: false, error: "Không tìm thấy tài khoản hiện tại trong dữ liệu JSON." };
  }

  if (target.password !== currentPass) {
    return { ok: false, error: "Mật khẩu hiện tại chưa chính xác." };
  }

  if (nextPass.length < 6) {
    return { ok: false, error: "Mật khẩu mới cần có ít nhất 6 ký tự." };
  }

  if (nextPass === currentPass) {
    return { ok: false, error: "Mật khẩu mới phải khác mật khẩu hiện tại." };
  }

  if (nextPass !== confirmPass) {
    return { ok: false, error: "Xác nhận mật khẩu mới không khớp." };
  }

  const nextAccounts = accounts.map(acc =>
    (acc.handle || "").trim().toLowerCase() === cleanHandle
      ? { ...acc, password: nextPass }
      : acc
  );
  luuDanhSachTaiKhoan(nextAccounts);

  return {
    ok: true,
    nextAccounts
  };
}

export function xacMinhQuenMatKhauBangJson(accounts, handle, email) {
  const cleanHandle = (handle || "").trim().replace(/^@+/, "").toLowerCase();
  const cleanEmail = (email || "").trim().toLowerCase();

  if (!cleanHandle) {
    return { ok: false, error: "Vui lòng nhập tên đăng nhập (@handle)." };
  }
  if (!cleanEmail) {
    return { ok: false, error: "Vui lòng nhập email đã đăng ký với tài khoản." };
  }

  const found = accounts.find(
    acc =>
      (acc.handle || "").trim().toLowerCase() === cleanHandle &&
      (acc.email || "").trim().toLowerCase() === cleanEmail
  );

  if (!found) {
    return {
      ok: false,
      error: "Tên đăng nhập và email không khớp với bất kỳ tài khoản nào."
    };
  }

  return { ok: true, account: ganAnhMacDinh(found) };
}

export function datLaiMatKhauQuenBangJson(
  accounts,
  handle,
  { newPassword, confirmPassword }
) {
  const cleanHandle = (handle || "").trim().toLowerCase();
  const nextPass = newPassword || "";
  const confirmPass = confirmPassword || "";

  if (nextPass.length < 6) {
    return { ok: false, error: "Mật khẩu mới cần có ít nhất 6 ký tự." };
  }
  if (nextPass !== confirmPass) {
    return { ok: false, error: "Xác nhận mật khẩu mới không khớp." };
  }

  const exists = accounts.some(
    acc => (acc.handle || "").trim().toLowerCase() === cleanHandle
  );
  if (!exists) {
    return { ok: false, error: "Không tìm thấy tài khoản cần đặt lại mật khẩu." };
  }

  const nextAccounts = accounts.map(acc =>
    (acc.handle || "").trim().toLowerCase() === cleanHandle
      ? { ...acc, password: nextPass }
      : acc
  );
  luuDanhSachTaiKhoan(nextAccounts);

  return { ok: true, nextAccounts };
}

export function taoChuoiJsonAnToan(accounts, hidePasswords = false) {
  const sanitized = accounts.map(acc => ({
    id: acc.id,
    handle: acc.handle,
    email: acc.email || "",
    password: hidePasswords ? "******" : acc.password || "123456",
    fullName: acc.fullName,
    shortName: acc.shortName,
    studentId: acc.studentId || "",
    role: acc.role || "",
    bio: acc.bio || "",
    website: acc.website || "",
    avatarColor: acc.avatarColor || "#b91c1c",
    followersCount: acc.followersCount ?? 0,
    createdAt: acc.createdAt || ""
  }));
  return JSON.stringify(sanitized, null, 2);
}

export function xuatFileTaiKhoanJson(accounts) {
  const jsonText = taoChuoiJsonAnToan(accounts, false);
  const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "taiKhoan.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function nhapFileTaiKhoanJson(rawText, existingAccounts) {
  try {
    const parsed = JSON.parse(rawText);
    if (!Array.isArray(parsed)) {
      return { ok: false, error: "File JSON phải là một mảng danh sách tài khoản [...]." };
    }
    const byHandle = new Map(
      existingAccounts.map(acc => [acc.handle.toLowerCase(), acc])
    );
    let addedCount = 0;

    for (const item of parsed) {
      if (!item || typeof item.handle !== "string" || typeof item.fullName !== "string") {
        continue;
      }
      const cleanHandle = chuanHoaHandle(item.handle);
      if (!cleanHandle) continue;
      if (!byHandle.has(cleanHandle)) addedCount += 1;
      byHandle.set(
        cleanHandle,
        ganAnhMacDinh({
          id: item.id || `acc-${Date.now()}-${addedCount}`,
          handle: cleanHandle,
          email: item.email || `${cleanHandle}@letters.edu.vn`,
          password: String(item.password || "123456"),
          fullName: item.fullName.trim(),
          shortName:
            item.shortName ||
            item.fullName.trim().split(/\s+/).slice(-1)[0] ||
            cleanHandle,
          studentId: item.studentId || "",
          role: item.role || "Thành viên Letters Social",
          bio: item.bio || "",
          website: item.website || `letters-social.dev/${cleanHandle}`,
          avatarColor: item.avatarColor || "#b91c1c",
          avatarImage: item.avatarImage || "",
          followersCount: Number(item.followersCount) || 0,
          createdAt: item.createdAt || new Date().toISOString().slice(0, 10)
        })
      );
    }

    const nextAccounts = [...byHandle.values()];
    luuDanhSachTaiKhoan(nextAccounts);
    return { ok: true, nextAccounts, addedCount };
  } catch {
    return { ok: false, error: "File JSON không hợp lệ (lỗi cú pháp JSON)." };
  }
}

export function datLaiTaiKhoanJson() {
  try {
    window.localStorage.removeItem(STORAGE_ACCOUNTS_KEY);
    window.localStorage.removeItem(STORAGE_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
  const fresh = taoDanhSachGoc11TaiKhoan();
  luuDanhSachTaiKhoan(fresh);
  return fresh;
}
