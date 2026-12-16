import postReactImg from "../assets/post-react-tet.svg";
import postTetSocialImg from "../assets/post-tet-social.jpg";

export const studentInfo = {
  fullName: "Âu Lê Thành Tài",
  shortName: "Tài",
  studentId: "501250083",
  handle: "aulethanhtai",
  course: "Ứng dụng Web • Buổi 5",
  greeting: "Xuân Bính Ngọ 2026"
};

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    time: "08:30",
    content: "Hôm nay bắt đầu học React!",
    hashtag: "#ReactJS #Buoi5 #Tet2026",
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
    handle: "quocbao.k25",
    shortName: "Quốc Bảo",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    hashtag: "#Component #LettersSocial #UDW",
    likes: 7,
    comments: 1,
    status: "Vừa xong bài lab Buổi 5",
    avatarColor: "#d97706",
    cardTheme: "crimson"
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "hoainam.web",
    shortName: "Hoài Nam",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    hashtag: "#ReactProps #CleanUI #Xuan2026",
    likes: 2,
    comments: 1,
    status: "Cà phê học bài đầu xuân",
    avatarColor: "#be123c",
    cardTheme: "gold"
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    handle: "thuha.ui",
    shortName: "Thu Hà",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật.",
    hashtag: "#useState #ReRender #LettersSocial",
    likes: 9,
    comments: 3,
    status: "Thích hoa đào & luyện State",
    avatarColor: "#b45309",
    cardTheme: "ivory"
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    hashtag: "#LettersSocialMini #ReactVite #Tet",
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
  { id: 3, text: "Nộp link GitHub Pages lên nhóm lớp", done: false }
];
