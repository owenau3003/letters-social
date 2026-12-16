import postReactImg from "../assets/post-react-tet.svg";
import postTetSocialImg from "../assets/post-tet-social.jpg";

export const studentInfo = {
  fullName: "Âu Lê Thành Tài",
  shortName: "TÀI",
  studentId: "501250083",
  handle: "@aulethanhtai",
  course: "Ứng dụng Web • Buổi 5",
  className: "K25 • Letters Social Mini 1.0",
  greeting: "Chúc Mừng Năm Mới • Xuân Bính Ngọ 2026"
};

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    time: "08:30",
    content: "Hôm nay bắt đầu học React!",
    likes: 4,
    comments: 2,
    status: "Đang code React đón Tết",
    avatarColor: "#dc2626",
    image: postReactImg,
    imageAlt: "Banner đồ họa React + Vite chủ đề Tết Xuân Bính Ngọ 2026"
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    likes: 7,
    comments: 1,
    status: "Vừa xong bài lab Buổi 5",
    avatarColor: "#d97706"
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    likes: 2,
    comments: 1,
    status: "Cà phê học bài đầu xuân",
    avatarColor: "#be123c"
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật.",
    likes: 9,
    comments: 3,
    status: "Thích hoa đào & luyện State",
    avatarColor: "#b45309"
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    likes: 3,
    comments: 2,
    status: "Đang học nhóm ở sân trường",
    avatarColor: "#991b1b",
    image: postTetSocialImg,
    imageAlt: "Bàn học Tết với laptop, bao lì xì đỏ và cành hoa mai vàng"
  }
];

export const initialNotes = [
  { id: 1, text: "Hoàn thành bài thực hành React + Vite", done: true },
  { id: 2, text: "Quan sát re-render & mount/unmount NewsFeed", done: true },
  { id: 3, text: "Kiểm tra tiêu đề tab & giao diện Tết", done: false }
];
