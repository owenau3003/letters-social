import postReactImg from "../assets/post-react-tet.svg";
import postTetSocialImg from "../assets/post-tet-social.jpg";
import postCafeCodeImg from "../assets/posts/post-cafe-code.jpg";
import post01Lanterns from "../assets/posts/post-01-lanterns.jpg";
import post02AoDai from "../assets/posts/post-02-aodai.jpg";
import post03CoffeeSaigon from "../assets/posts/post-03-coffee-saigon.jpg";
import post04FriendsLaugh from "../assets/posts/post-04-friends-laugh.jpg";
import post05CampusLaptop from "../assets/posts/post-05-campus-laptop.jpg";
import post06RooftopSunset from "../assets/posts/post-06-rooftop-sunset.jpg";
import post07Milktea from "../assets/posts/post-07-milktea.jpg";
import post08Blossoms from "../assets/posts/post-08-blossoms.jpg";
import post09PeachFlower from "../assets/posts/post-09-peach-flower.jpg";
import post10CodingDesk from "../assets/posts/post-10-coding-desk.jpg";
import post11DesignTablet from "../assets/posts/post-11-design-tablet.jpg";
import post12StreetFood from "../assets/posts/post-12-street-food.jpg";
import post13RedEnvelopes from "../assets/posts/post-13-red-envelopes.jpg";
import post14BanhChung from "../assets/posts/post-14-banh-chung.jpg";
import post15FriendsCafe from "../assets/posts/post-15-friends-cafe.jpg";
import post16CityNight from "../assets/posts/post-16-city-night.jpg";
import post17FlowerMarket from "../assets/posts/post-17-flower-market.jpg";
import post18HanoiSpring from "../assets/posts/post-18-hanoi-spring.jpg";

import avatarTai from "../assets/avatars/avatar-tai.jpg";
import avatarMinhAnh from "../assets/avatars/avatar-minhanh.jpg";
import avatarQuocBao from "../assets/avatars/avatar-quocbao.jpg";
import avatarHoaiNam from "../assets/avatars/avatar-hoainam.jpg";
import avatarThuHa from "../assets/avatars/avatar-thuha.jpg";
import avatarGiaHuy from "../assets/avatars/avatar-giahuy.jpg";
import avatarKhanhLinh from "../assets/avatars/avatar-khanhlinh.jpg";
import avatarMinhTuan from "../assets/avatars/avatar-minhtuan.jpg";
import avatarNgocTram from "../assets/avatars/avatar-ngoctram.jpg";
import avatarDucAnh from "../assets/avatars/avatar-ducanh.jpg";
import avatarThaoVy from "../assets/avatars/avatar-thaovy.jpg";

export const avatarByHandle = {
  aulethanhtai: avatarTai,
  "minhanh.dev": avatarMinhAnh,
  "quocbao.k25": avatarQuocBao,
  "hoainam.web": avatarHoaiNam,
  "thuha.ui": avatarThuHa,
  "giahuy.codes": avatarGiaHuy,
  "khanhlinh.design": avatarKhanhLinh,
  "minhtuan.js": avatarMinhTuan,
  "ngoctram.k25": avatarNgocTram,
  "ducanh.vite": avatarDucAnh,
  "thaovy.creative": avatarThaoVy
};

export const POST_TOPICS = ["Tất cả", "Học tập", "Công nghệ", "Chia sẻ"];

export const studentInfo = {
  fullName: "Âu Lê Thành Tài",
  shortName: "Tài",
  studentId: "501250083",
  handle: "aulethanhtai",
  course: "Ứng dụng Web",
  greeting: "Tết Đinh Mùi 2027",
  role: "Sinh viên K25 • Frontend React",
  bio: "Xây dựng Letters Social bằng React + Vite 🏮\nYêu thích giao diện đẹp, responsive mượt mà & đón Tết Đinh Mùi 2027 🌼",
  website: "letters-social.dev/aulethanhtai",
  avatarColor: "#b91c1c",
  avatarImage: avatarTai,
  followersCount: 148
};

export const initialUsers = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    role: "Frontend • React",
    status: "Đang code React đón Tết",
    bio: "Yêu thích React, UI sáng tạo và cà phê sữa đá mỗi sáng.",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    followers: 128
  },
  {
    id: 2,
    name: "Trần Quốc Bảo",
    handle: "quocbao.k25",
    shortName: "Quốc Bảo",
    role: "Component Architect",
    status: "Vừa xong bài lab React",
    bio: "Thích tách component gọn gàng và tối ưu hiệu năng web.",
    avatarColor: "#d97706",
    avatarImage: avatarQuocBao,
    followers: 96
  },
  {
    id: 3,
    name: "Lê Hoài Nam",
    handle: "hoainam.web",
    shortName: "Hoài Nam",
    role: "UI/UX & CSS",
    status: "Cà phê học bài đầu xuân",
    bio: "Mê thiết kế giao diện sạch đẹp, responsive mượt trên mọi thiết bị.",
    avatarColor: "#be123c",
    avatarImage: avatarHoaiNam,
    followers: 114
  },
  {
    id: 4,
    name: "Phạm Thu Hà",
    handle: "thuha.ui",
    shortName: "Thu Hà",
    role: "Design & State",
    status: "Thích hoa đào & luyện State",
    bio: "Đam mê màu sắc Tết Việt, React Hooks và kể chuyện bằng hình ảnh.",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    followers: 162
  },
  {
    id: 5,
    name: "Võ Gia Huy",
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    role: "Fullstack Web",
    status: "Đang học nhóm ở sân trường",
    bio: "Cùng xây dựng Letters Social Mini và khám phá hệ sinh thái Vite.",
    avatarColor: "#991b1b",
    avatarImage: avatarGiaHuy,
    followers: 143
  },
  {
    id: 6,
    name: "Đặng Khánh Linh",
    handle: "khanhlinh.design",
    shortName: "Khánh Linh",
    role: "Visual Designer",
    status: "Vẽ sticker lì xì Đinh Mùi",
    bio: "Thích minh họa SVG, typography tiếng Việt và giao diện kính mờ.",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    followers: 185
  },
  {
    id: 7,
    name: "Hoàng Minh Tuấn",
    handle: "minhtuan.js",
    shortName: "Minh Tuấn",
    role: "JavaScript Dev",
    status: "Đang debug responsive mobile",
    bio: "Code JavaScript ES6+ mỗi ngày, thích làm web app chạy siêu nhanh.",
    avatarColor: "#c2410c",
    avatarImage: avatarMinhTuan,
    followers: 89
  },
  {
    id: 8,
    name: "Bùi Ngọc Trâm",
    handle: "ngoctram.k25",
    shortName: "Ngọc Trâm",
    role: "Product & QA",
    status: "Check từng breakpoint trên iPad",
    bio: "Chú trọng trải nghiệm người dùng trên điện thoại, tablet và laptop.",
    avatarColor: "#a21caf",
    avatarImage: avatarNgocTram,
    followers: 107
  },
  {
    id: 9,
    name: "Ngô Đức Anh",
    handle: "ducanh.vite",
    shortName: "Đức Anh",
    role: "Web Performance",
    status: "Đang deploy lên GitHub Pages",
    bio: "Thích tự động hóa CI/CD, GitHub Actions và tối ưu bundle size.",
    avatarColor: "#b91c1c",
    avatarImage: avatarDucAnh,
    followers: 92
  },
  {
    id: 10,
    name: "Phan Thảo Vy",
    handle: "thaovy.creative",
    shortName: "Thảo Vy",
    role: "Content & Social",
    status: "Chụp ảnh hoa mai đón xuân 2027",
    bio: "Lưu giữ kỷ niệm lớp Ứng dụng Web qua từng bài đăng và câu chuyện.",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    followers: 151
  }
];

export const initialHighlights = [
  {
    id: "hl-1",
    title: "Tết 2027",
    icon: "🧧",
    theme: "crimson",
    caption: "Không khí Tết Đinh Mùi 2027 rực rỡ hoa mai, bánh chưng và những dòng code đầu xuân!",
    date: "Hôm nay"
  },
  {
    id: "hl-2",
    title: "Code React",
    icon: "⚛️",
    theme: "gold",
    caption: "Luyện tập Component, Props, State, Controlled Form và tối ưu giao diện với Vite.",
    date: "Tuần này"
  },
  {
    id: "hl-3",
    title: "Lớp K25",
    icon: "🎓",
    theme: "ivory",
    caption: "10 người bạn cùng nhau xây dựng mạng xã hội mini lớp Ứng dụng Web.",
    date: "Tháng này"
  },
  {
    id: "hl-4",
    title: "Mục tiêu",
    icon: "✨",
    theme: "crimson",
    caption: "Hoàn thiện Letters Social chuẩn Instagram, chạy mượt từ điện thoại tới laptop!",
    date: "2027"
  }
];

export const initialMessages = {
  "minhanh.dev": [
    {
      id: 1,
      sender: "them",
      text: "Chào Tài! Giao diện Letters Social Tết Đinh Mùi 2027 nhìn cuốn quá 🔥",
      time: "08:35"
    },
    {
      id: 2,
      sender: "me",
      text: "Cảm ơn Minh Anh nha! Mình vừa làm thêm trang cá nhân với tin nhắn giống Instagram luôn nè 😄",
      time: "08:37"
    }
  ],
  "thuha.ui": [
    {
      id: 3,
      sender: "them",
      text: "Tài ơi, phần phối màu đỏ son với vàng mai đẹp lắm luôn 🌸",
      time: "11:24"
    }
  ],
  "thaovy.creative": [
    {
      id: 4,
      sender: "them",
      text: "Chúc mừng năm mới Đinh Mùi 2027 nha Tài! 🧧🌼",
      time: "18:18"
    }
  ]
};

export const initialPosts = [
  // === ÂU LÊ THÀNH TÀI (3 bài) ===
  {
    id: 11,
    author: "Âu Lê Thành Tài",
    topic: "Công nghệ",
    handle: "aulethanhtai",
    shortName: "Tài",
    time: "08:10",
    content: "Chào mừng mọi người đến với Letters Social — mạng xã hội mini chủ đề Tết Đinh Mùi 2027! Hôm nay mình đã hoàn thiện phần hiển thị có điều kiện (Conditional Rendering): ẩn/hiện form đăng bài, xem thêm/thu gọn bài dài, lọc theo chủ đề và lọc bài đã thích cực mượt luôn nhé! 🏮✨",
    hashtag: "#LettersSocial #TetDinhMui2027 #ReactVite",
    likes: 16,
    liked: false,
    comments: 2,
    pinned: true,
    isUserCreated: true,
    commentList: [
      {
        id: 1101,
        author: "Nguyễn Minh Anh",
        handle: "minhanh.dev",
        text: "App đẹp chuẩn Instagram luôn Tài ơi! ❤️",
        time: "08:15"
      },
      {
        id: 1102,
        author: "Đặng Khánh Linh",
        handle: "khanhlinh.design",
        text: "Thích nhất mấy cái thẻ chữ Tết với Story có thanh chạy 🧧",
        time: "08:22"
      }
    ],
    status: "Đang nâng cấp Letters Social",
    avatarColor: "#b91c1c",
    avatarImage: avatarTai,
    image: postCafeCodeImg,
    images: [postCafeCodeImg, postTetSocialImg],
    imageAlt: "Hai sinh viên Việt Nam ngồi quán cà phê Sài Gòn cùng code React đón Tết"
  },
  {
    id: 12,
    author: "Âu Lê Thành Tài",
    topic: "Công nghệ",
    handle: "aulethanhtai",
    shortName: "Tài",
    time: "10:45",
    content: "Sáng cuối tuần ra quán cà phê cùng hội bạn K25 hoàn thiện Reels, Story 24h, quản lý tài khoản bằng JSON và chế độ Đêm Giao Thừa. Cảm giác cùng nhau trao đổi từng dòng code React, kiểm tra từng chức năng trước khi nộp bài thật sự rất vui và đáng nhớ! 🌙☕",
    hashtag: "#FrontendDev #LettersSocial #K25",
    likes: 21,
    liked: false,
    comments: 1,
    isUserCreated: true,
    commentList: [
      {
        id: 1201,
        author: "Hoàng Minh Tuấn",
        handle: "minhtuan.js",
        text: "Chuyển qua Dark Mode nhìn sang hết nấc luôn Tài ơi 🔥",
        time: "10:52"
      }
    ],
    status: "Đang nâng cấp Letters Social",
    avatarColor: "#b91c1c",
    avatarImage: avatarTai,
    cardTheme: "gold"
  },
  {
    id: 13,
    author: "Âu Lê Thành Tài",
    topic: "Chia sẻ",
    handle: "aulethanhtai",
    shortName: "Tài",
    time: "19:20",
    content: "Cả lớp chọn xem tụi mình nên tụ tập chụp bộ ảnh Tết ở đâu nhé! 📸🧧",
    hashtag: "#Tet2027 #Poll #K25",
    likes: 19,
    liked: false,
    comments: 1,
    isUserCreated: true,
    poll: {
      question: "Cuối tuần lớp mình đi chụp ảnh Tết ở đâu?",
      options: [
        { id: "tai-opt-1", text: "🌸 Chợ hoa xuân Hồ Thị Kỷ", votes: 9 },
        { id: "tai-opt-2", text: "🏮 Phố lồng đèn Lương Nhữ Học", votes: 11 },
        { id: "tai-opt-3", text: "☕ Quán cà phê decor Tết Quận 1", votes: 6 }
      ],
      votedOptionId: null
    },
    commentList: [
      {
        id: 1301,
        author: "Phan Thảo Vy",
        handle: "thaovy.creative",
        text: "Vote phố lồng đèn buổi tối lên hình bao lung linh luôn ✨",
        time: "19:28"
      }
    ],
    status: "Đang nâng cấp Letters Social",
    avatarColor: "#b91c1c",
    avatarImage: avatarTai,
    image: post01Lanterns,
    imageAlt: "Phố lồng đèn đêm xuân lung linh sắc màu"
  },

  // === 1. NGUYỄN MINH ANH (3 bài) ===
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    topic: "Học tập",
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    time: "08:30",
    content: "Hôm nay bắt đầu học React cùng @aulethanhtai!",
    hashtag: "#ReactJS #Tet2027",
    likes: 14,
    liked: false,
    comments: 2,
    taggedHandles: ["aulethanhtai"],
    commentList: [
      {
        id: 101,
        author: "Phạm Thu Hà",
        handle: "thuha.ui",
        text: "Giao diện Tết xịn quá Minh Anh ơi! 🌸",
        time: "08:42"
      },
      {
        id: 102,
        author: "Trần Quốc Bảo",
        handle: "quocbao.k25",
        text: "Cố lên nha, Vite chạy nhanh thật sự 🔥",
        time: "08:50"
      }
    ],
    status: "Đang code React đón Tết",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    image: postReactImg,
    imageAlt: "Banner đồ họa React + Vite chủ đề Tết Đinh Mùi 2027"
  },
  {
    id: 14,
    author: "Nguyễn Minh Anh",
    topic: "Học tập",
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    time: "12:10",
    content: "Ly cà phê sữa đá + React Hooks buổi trưa là chân ái! Ai đang học bài cùng mình không? ☕💻",
    hashtag: "#CafeCode #ReactHooks #Saigon",
    likes: 18,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 1401,
        author: "Lê Hoài Nam",
        handle: "hoainam.web",
        text: "Quán này ánh sáng đẹp quá, cho xin địa chỉ với Minh Anh!",
        time: "12:25"
      }
    ],
    status: "Đang code React đón Tết",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    image: post03CoffeeSaigon,
    imageFilter: "warm",
    imageAlt: "Ly cà phê sữa đá Sài Gòn buổi trưa"
  },
  {
    id: 15,
    author: "Nguyễn Minh Anh",
    topic: "Học tập",
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    time: "17:40",
    content: "Tip nhỏ cho bạn mới học React: luôn truyền thuộc tính key duy nhất (như post.id) khi render danh sách bằng .map(), và khi dùng Conditional Rendering hãy phân biệt rõ if trước return, toán tử ba ngôi (? :) cho 2 nhánh, và toán tử && khi chỉ cần ẩn/hiện một khối giao diện nhé!",
    hashtag: "#ReactTips #CleanCode #UDW",
    likes: 23,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 1501,
        author: "Bùi Ngọc Trâm",
        handle: "ngoctram.k25",
        text: "Lưu lại liền vào Bộ sưu tập Học React 🔖",
        time: "17:55"
      }
    ],
    status: "Đang code React đón Tết",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    cardTheme: "crimson"
  },

  // === 2. TRẦN QUỐC BẢO (3 bài) ===
  {
    id: 2,
    author: "Trần Quốc Bảo",
    topic: "Học tập",
    handle: "quocbao.k25",
    shortName: "Quốc Bảo",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    hashtag: "#Component #LettersSocial #UDW",
    likes: 7,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 201,
        author: "Lê Hoài Nam",
        handle: "hoainam.web",
        text: "Tách component xong nhìn code gọn hẳn luôn 👏",
        time: "09:28"
      }
    ],
    status: "Vừa xong bài lab React",
    avatarColor: "#d97706",
    avatarImage: avatarQuocBao,
    cardTheme: "crimson"
  },
  {
    id: 16,
    author: "Trần Quốc Bảo",
    topic: "Chia sẻ",
    handle: "quocbao.k25",
    shortName: "Quốc Bảo",
    time: "14:05",
    content: "Hội bạn K25 khoe bao lì xì đỏ rực sân trường trước kỳ nghỉ Tết Đinh Mùi 2027! 🧧🎉",
    hashtag: "#LiXi2027 #Friends #K25",
    likes: 27,
    liked: false,
    comments: 2,
    commentList: [
      {
        id: 1601,
        author: "Võ Gia Huy",
        handle: "giahuy.codes",
        text: "Tấm này ai cười cũng tươi rói luôn 😄",
        time: "14:15"
      },
      {
        id: 1602,
        author: "Nguyễn Minh Anh",
        handle: "minhanh.dev",
        text: "Đầu năm lấy vía may mắn cả năm nha cả nhóm 🧧",
        time: "14:22"
      }
    ],
    status: "Vừa xong bài lab React",
    avatarColor: "#d97706",
    avatarImage: avatarQuocBao,
    image: post04FriendsLaugh,
    imageAlt: "Nhóm bạn đại học cười tươi đầu xuân"
  },
  {
    id: 17,
    author: "Trần Quốc Bảo",
    topic: "Chia sẻ",
    handle: "quocbao.k25",
    shortName: "Quốc Bảo",
    time: "20:10",
    content: "Hoàng hôn rooftop Sài Gòn sau tuần ôn thi căng thẳng — nạp lại năng lượng đón xuân thôi 🌆🥤",
    hashtag: "#Rooftop #Sunset #SaigonChill",
    likes: 19,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 1701,
        author: "Ngô Đức Anh",
        handle: "ducanh.vite",
        text: "View hoàng hôn đỉnh quá Bảo ơi!",
        time: "20:20"
      }
    ],
    status: "Vừa xong bài lab React",
    avatarColor: "#d97706",
    avatarImage: avatarQuocBao,
    image: post06RooftopSunset,
    imageAlt: "Hoàng hôn Sài Gòn rực rỡ từ trên cao"
  },

  // === 3. LÊ HOÀI NAM (3 bài) ===
  {
    id: 3,
    author: "Lê Hoài Nam",
    topic: "Học tập",
    handle: "hoainam.web",
    shortName: "Hoài Nam",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    hashtag: "#ReactProps #CleanUI #Xuan2027",
    likes: 12,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 301,
        author: "Võ Gia Huy",
        handle: "giahuy.codes",
        text: "Chuẩn luôn, truyền dữ liệu xuống PostCard cực mượt!",
        time: "10:15"
      }
    ],
    status: "Cà phê học bài đầu xuân",
    avatarColor: "#be123c",
    avatarImage: avatarHoaiNam,
    cardTheme: "gold"
  },
  {
    id: 18,
    author: "Lê Hoài Nam",
    topic: "Chia sẻ",
    handle: "hoainam.web",
    shortName: "Hoài Nam",
    time: "18:50",
    content: "Dạo phố đèn lồng tối cuối năm — ánh đèn đỏ vàng phản chiếu đẹp đến nao lòng 🏮✨",
    hashtag: "#PhoLongDen #Tet2027 #NightWalk",
    likes: 25,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 1801,
        author: "Phạm Thu Hà",
        handle: "thuha.ui",
        text: "Đúng vibe Tết cổ truyền luôn Nam ơi ❤️",
        time: "19:02"
      }
    ],
    status: "Cà phê học bài đầu xuân",
    avatarColor: "#be123c",
    avatarImage: avatarHoaiNam,
    image: post16CityNight,
    imageAlt: "Ánh đèn phố đêm Sài Gòn nhộn nhịp dịp cuối năm"
  },
  {
    id: 19,
    author: "Lê Hoài Nam",
    topic: "Công nghệ",
    handle: "hoainam.web",
    shortName: "Hoài Nam",
    time: "21:15",
    content: "Bí quyết CSS Grid: dùng `minmax(0, 1fr)` thay vì `1fr` để cột giữa không bao giờ bị bung rộng khi chứa nội dung dài!",
    hashtag: "#CSSTips #Responsive #WebDesign",
    likes: 17,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 1901,
        author: "Hoàng Minh Tuấn",
        handle: "minhtuan.js",
        text: "Quá chuẩn, cứu mình bao nhiêu lần khỏi lỗi tràn ngang mobile 😂",
        time: "21:30"
      }
    ],
    status: "Cà phê học bài đầu xuân",
    avatarColor: "#be123c",
    avatarImage: avatarHoaiNam,
    image: post10CodingDesk,
    imageAlt: "Góc bàn lập trình gọn gàng với laptop và cà phê"
  },

  // === 4. PHẠM THU HÀ (3 bài) ===
  {
    id: 4,
    author: "Phạm Thu Hà",
    topic: "Học tập",
    handle: "thuha.ui",
    shortName: "Thu Hà",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật.",
    hashtag: "#useState #ReRender #LettersSocial",
    likes: 19,
    liked: false,
    comments: 3,
    commentList: [
      {
        id: 401,
        author: "Nguyễn Minh Anh",
        handle: "minhanh.dev",
        text: "Đúng trọng tâm của React luôn nè ❤️",
        time: "11:25"
      },
      {
        id: 402,
        author: "Võ Gia Huy",
        handle: "giahuy.codes",
        text: "Nhớ đừng mutate trực tiếp mảng state nha mọi người!",
        time: "11:32"
      },
      {
        id: 403,
        author: "Âu Lê Thành Tài",
        handle: "aulethanhtai",
        text: "Dùng spread operator `[newPost, ...prev]` là chuẩn bài 🧧",
        time: "11:40",
        isOwn: true
      }
    ],
    status: "Thích hoa đào & luyện State",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    cardTheme: "ivory"
  },
  {
    id: 20,
    author: "Phạm Thu Hà",
    topic: "Chia sẻ",
    handle: "thuha.ui",
    shortName: "Thu Hà",
    time: "15:30",
    content: "Áo dài đỏ xuống chợ hoa xuân cùng Thảo Vy từ sáng sớm — nắng xuân nhẹ nhàng, sắc hoa đào hồng hòa cùng hoa mai vàng rực rỡ khắp con phố. Không khí Tết Đinh Mùi 2027 tràn ngập khắp nơi rồi, chúc cả lớp Ứng dụng Web một năm mới thật rực rỡ và tràn đầy năng lượng! 🌸🌼",
    hashtag: "#AoDai #ChoHoaXuan #TetDinhMui2027",
    likes: 34,
    liked: false,
    comments: 2,
    commentList: [
      {
        id: 2001,
        author: "Phan Thảo Vy",
        handle: "thaovy.creative",
        text: "Hai đứa chụp hơn 100 tấm chọn mãi mới ra bộ này haha 📸💕",
        time: "15:42"
      },
      {
        id: 2002,
        author: "Đặng Khánh Linh",
        handle: "khanhlinh.design",
        text: "Xinh xỉu luôn hai cô gái áo dài ơi 🌸✨",
        time: "15:50"
      }
    ],
    status: "Thích hoa đào & luyện State",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    image: post02AoDai,
    images: [post02AoDai, post09PeachFlower],
    imageAlt: "Áo dài du xuân rực rỡ bên cành hoa đào ngày Tết"
  },
  {
    id: 21,
    author: "Phạm Thu Hà",
    topic: "Chia sẻ",
    handle: "thuha.ui",
    shortName: "Thu Hà",
    time: "19:45",
    content: "Tối nay mình mở phòng Live trò chuyện đón Tết cùng lớp K25 — mọi người nhớ bấm vào vòng tròn LIVE trên đầu bảng tin nha! 🔴✨",
    hashtag: "#InstagramLive #LettersSocial #K25",
    likes: 22,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2101,
        author: "Bùi Ngọc Trâm",
        handle: "ngoctram.k25",
        text: "Đã vào thả tim mỏi tay trong phòng Live của Hà rồi nè ❤️",
        time: "19:52"
      }
    ],
    status: "Thích hoa đào & luyện State",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    cardTheme: "crimson"
  },

  // === 5. VÕ GIA HUY (3 bài) ===
  {
    id: 5,
    author: "Võ Gia Huy",
    topic: "Học tập",
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    hashtag: "#LettersSocialMini #ReactVite #Tet",
    likes: 15,
    liked: false,
    comments: 2,
    commentList: [
      {
        id: 501,
        author: "Trần Quốc Bảo",
        handle: "quocbao.k25",
        text: "Góc học tập Tết có hoa mai với bao lì xì đẹp quá 🌼",
        time: "13:55"
      },
      {
        id: 502,
        author: "Phạm Thu Hà",
        handle: "thuha.ui",
        text: "Chúc cả lớp Tết Đinh Mùi 2027 học tốt nha!",
        time: "14:05"
      }
    ],
    status: "Đang học nhóm ở sân trường",
    avatarColor: "#991b1b",
    avatarImage: avatarGiaHuy,
    image: post14BanhChung,
    imageAlt: "Bánh chưng xanh truyền thống ngày Tết Việt Nam"
  },
  {
    id: 22,
    author: "Võ Gia Huy",
    topic: "Học tập",
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    time: "16:20",
    content: "Buổi học nhóm ngoài sân trường nắng vàng rực rỡ — vừa fix bug vừa bàn ý tưởng tính năng mới 💻☀️",
    hashtag: "#Teamwork #CampusLife #ReactJS",
    likes: 20,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2201,
        author: "Đặng Khánh Linh",
        handle: "khanhlinh.design",
        text: "Ngồi ngoài sân mát rượi code năng suất hẳn luôn 🚀",
        time: "16:35"
      }
    ],
    status: "Đang học nhóm ở sân trường",
    avatarColor: "#991b1b",
    avatarImage: avatarGiaHuy,
    image: post05CampusLaptop,
    imageAlt: "Sinh viên học nhóm trên laptop tại trường"
  },
  {
    id: 23,
    author: "Võ Gia Huy",
    topic: "Công nghệ",
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    time: "21:00",
    content: "LocalStorage giúp ứng dụng lưu lại bài viết, tin nhắn và hồ sơ ngay trên trình duyệt mà chưa cần backend!",
    hashtag: "#WebStorage #JavaScript #DevNotes",
    likes: 13,
    liked: false,
    comments: 0,
    commentList: [],
    status: "Đang học nhóm ở sân trường",
    avatarColor: "#991b1b",
    avatarImage: avatarGiaHuy,
    cardTheme: "gold"
  },

  // === 6. ĐẶNG KHÁNH LINH (3 bài) ===
  {
    id: 6,
    author: "Đặng Khánh Linh",
    topic: "Công nghệ",
    handle: "khanhlinh.design",
    shortName: "Khánh Linh",
    time: "14:20",
    content: "Bảng màu đỏ son & vàng mai giúp giao diện Tết nổi bật nhưng vẫn dịu mắt!",
    hashtag: "#UIDesign #Tet2027 #Glassmorphism",
    likes: 24,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 601,
        author: "Phan Thảo Vy",
        handle: "thaovy.creative",
        text: "Phối màu sang xịn mịn thật sự luôn Linh ơi ✨",
        time: "14:35"
      }
    ],
    status: "Vẽ sticker lì xì Đinh Mùi",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    cardTheme: "crimson"
  },
  {
    id: 24,
    author: "Đặng Khánh Linh",
    topic: "Chia sẻ",
    handle: "khanhlinh.design",
    shortName: "Khánh Linh",
    time: "16:50",
    content: "Hẹn trà sữa cùng hội chị em K25 mừng hoàn thành bản thiết kế UI Letters Social 🧋🌸",
    hashtag: "#MilkTea #GirlsHangout #DesignTeam",
    likes: 29,
    liked: false,
    comments: 2,
    commentList: [
      {
        id: 2401,
        author: "Bùi Ngọc Trâm",
        handle: "ngoctram.k25",
        text: "Trà sữa ít đường nhiều trân châu là số 1 luôn 😋",
        time: "17:02"
      },
      {
        id: 2402,
        author: "Phạm Thu Hà",
        handle: "thuha.ui",
        text: "Lần sau nhớ gọi thêm bánh ngọt nha hội mình!",
        time: "17:10"
      }
    ],
    status: "Vẽ sticker lì xì Đinh Mùi",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    image: post07Milktea,
    imageAlt: "Ly trà sữa thơm ngon mừng hoàn thành dự án"
  },
  {
    id: 25,
    author: "Đặng Khánh Linh",
    topic: "Công nghệ",
    handle: "khanhlinh.design",
    shortName: "Khánh Linh",
    time: "20:30",
    content: "Mẹo thiết kế Glassmorphism đẹp cho web hiện đại: luôn kết hợp backdrop-filter: blur(14px) với nền bán trong suốt và viền sáng mảnh 1px để các thẻ nội dung nổi khối tinh tế trên nền hình Tết, đồng thời kiểm tra độ tương phản chữ thật kỹ cho cả chế độ sáng lẫn chế độ tối nhé! ✨",
    hashtag: "#DesignSystem #CSS #UIUX",
    likes: 19,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2501,
        author: "Âu Lê Thành Tài",
        handle: "aulethanhtai",
        text: "Áp dụng lên cả Light Mode lẫn Dark Mode đều đẹp luôn!",
        time: "20:45"
      }
    ],
    status: "Vẽ sticker lì xì Đinh Mùi",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    image: post11DesignTablet,
    imageAlt: "Góc bàn thiết kế UI/UX cùng sổ tay phác thảo"
  },

  // === 7. HOÀNG MINH TUẤN (3 bài) ===
  {
    id: 7,
    author: "Hoàng Minh Tuấn",
    topic: "Công nghệ",
    handle: "minhtuan.js",
    shortName: "Minh Tuấn",
    time: "15:10",
    content: "Test xong responsive trên cả điện thoại, iPad và laptop — mọi người thích tính năng nào nhất trên Letters Social?",
    hashtag: "#Responsive #Poll #LettersSocial",
    likes: 16,
    liked: false,
    comments: 1,
    poll: {
      question: "Tính năng Instagram nào bạn thích nhất?",
      options: [
        { id: "opt-1", text: "📸 Story 24h & Tin nổi bật", votes: 7 },
        { id: "opt-2", text: "🎬 Thước phim Reels Tết", votes: 5 },
        { id: "opt-3", text: "💬 Tin nhắn & Notes", votes: 4 },
        { id: "opt-4", text: "🌙 Giao diện Đêm Giao Thừa", votes: 6 }
      ],
      votedOptionId: null
    },
    commentList: [
      {
        id: 701,
        author: "Bùi Ngọc Trâm",
        handle: "ngoctram.k25",
        text: "Thanh điều hướng dưới đáy trên điện thoại bấm rất tiện tay 👍",
        time: "15:22"
      }
    ],
    status: "Đang debug responsive mobile",
    avatarColor: "#c2410c",
    avatarImage: avatarMinhTuan,
    cardTheme: "gold"
  },
  {
    id: 26,
    author: "Hoàng Minh Tuấn",
    topic: "Công nghệ",
    handle: "minhtuan.js",
    shortName: "Minh Tuấn",
    time: "18:05",
    content: "Ngồi cùng team tối ưu lại từng thao tác chạm trên màn hình nhỏ 360px — không lệch một pixel nào! 📱⚡",
    hashtag: "#MobileFirst #JavaScript #Frontend",
    likes: 14,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2601,
        author: "Ngô Đức Anh",
        handle: "ducanh.vite",
        text: "Mượt như app native luôn Tuấn ơi 🔥",
        time: "18:20"
      }
    ],
    status: "Đang debug responsive mobile",
    avatarColor: "#c2410c",
    avatarImage: avatarMinhTuan,
    image: post15FriendsCafe,
    imageFilter: "vivid",
    imageAlt: "Bạn bè trò chuyện và tối ưu sản phẩm tại quán cà phê"
  },
  {
    id: 27,
    author: "Hoàng Minh Tuấn",
    topic: "Công nghệ",
    handle: "minhtuan.js",
    shortName: "Minh Tuấn",
    time: "22:00",
    content: "Cảm giác tuyệt vời nhất của dev: chạy `oxlint` ra **0 warnings, 0 errors** và `vite build` xong trong chưa đầy nửa giây! 🚀",
    hashtag: "#DevLife #ViteJS #Oxlint",
    likes: 26,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2701,
        author: "Trần Quốc Bảo",
        handle: "quocbao.k25",
        text: "Cảm giác yên bình nhất quả đất haha 😄",
        time: "22:10"
      }
    ],
    status: "Đang debug responsive mobile",
    avatarColor: "#c2410c",
    avatarImage: avatarMinhTuan,
    cardTheme: "crimson"
  },

  // === 8. BÙI NGỌC TRÂM (3 bài) ===
  {
    id: 8,
    author: "Bùi Ngọc Trâm",
    topic: "Công nghệ",
    handle: "ngoctram.k25",
    shortName: "Ngọc Trâm",
    time: "16:05",
    content: "Double-tap thả tim và xem Story có thanh chạy giống Instagram quá mọi người!",
    hashtag: "#InstagramUI #ReactHooks #UDW",
    likes: 18,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 801,
        author: "Ngô Đức Anh",
        handle: "ducanh.vite",
        text: "Còn có lưu bài viết vào Bộ sưu tập nữa nè 🔖",
        time: "16:18"
      }
    ],
    status: "Check từng breakpoint trên iPad",
    avatarColor: "#a21caf",
    avatarImage: avatarNgocTram,
    cardTheme: "ivory"
  },
  {
    id: 28,
    author: "Bùi Ngọc Trâm",
    topic: "Chia sẻ",
    handle: "ngoctram.k25",
    shortName: "Ngọc Trâm",
    time: "17:30",
    content: "Chiều cuối năm hẹn hội bạn đi ăn vặt chợ đêm & chụp vài tấm kỷ niệm trước khi về quê ăn Tết 🍢✨",
    hashtag: "#NightMarket #K25Memories #Tet2027",
    likes: 24,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 2801,
        author: "Đặng Khánh Linh",
        handle: "khanhlinh.design",
        text: "Đồ ăn chợ đêm nhìn hấp dẫn quá trời luôn Trâm ơi 😍",
        time: "17:45"
      }
    ],
    status: "Check từng breakpoint trên iPad",
    avatarColor: "#a21caf",
    avatarImage: avatarNgocTram,
    image: post12StreetFood,
    imageFilter: "warm",
    imageAlt: "Ẩm thực chợ đêm Việt Nam nhộn nhịp dịp cuối năm"
  },
  {
    id: 29,
    author: "Bùi Ngọc Trâm",
    topic: "Học tập",
    handle: "ngoctram.k25",
    shortName: "Ngọc Trâm",
    time: "20:00",
    content: "Checklist QA hôm nay: ✅ Đăng bài nhiều ảnh ✅ Bộ lọc màu ✅ Bình chọn ✅ Tin nhắn gửi ảnh ✅ Chuyển tài khoản — Pass 100%!",
    hashtag: "#QualityAssurance #ProductDesign #LettersSocial",
    likes: 15,
    liked: false,
    comments: 0,
    commentList: [],
    status: "Check từng breakpoint trên iPad",
    avatarColor: "#a21caf",
    avatarImage: avatarNgocTram,
    cardTheme: "gold"
  },

  // === 9. NGÔ ĐỨC ANH (3 bài) ===
  {
    id: 9,
    author: "Ngô Đức Anh",
    topic: "Công nghệ",
    handle: "ducanh.vite",
    shortName: "Đức Anh",
    time: "17:00",
    content: "Build Vite chưa tới 1 giây, đẩy lên GitHub Pages là cả lớp vào dùng được ngay.",
    hashtag: "#ViteJS #Deploy #WebDev",
    likes: 15,
    liked: false,
    comments: 0,
    commentList: [],
    status: "Đang deploy lên GitHub Pages",
    avatarColor: "#b91c1c",
    avatarImage: avatarDucAnh,
    cardTheme: "crimson"
  },
  {
    id: 30,
    author: "Ngô Đức Anh",
    topic: "Chia sẻ",
    handle: "ducanh.vite",
    shortName: "Đức Anh",
    time: "18:40",
    content: "Tụ tập đầu xuân nhận lì xì cùng anh em lớp Ứng dụng Web — chúc năm Đinh Mùi 2027 không bao giờ gặp bug production! 🧧😂",
    hashtag: "#NoBugs2027 #LiXi #WebDev",
    likes: 22,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 3001,
        author: "Võ Gia Huy",
        handle: "giahuy.codes",
        text: "Lời chúc thiết thực nhất của dân IT luôn đó Đức Anh 🤣",
        time: "18:55"
      }
    ],
    status: "Đang deploy lên GitHub Pages",
    avatarColor: "#b91c1c",
    avatarImage: avatarDucAnh,
    image: post13RedEnvelopes,
    imageAlt: "Bao lì xì đỏ và không khí Tết rộn ràng"
  },
  {
    id: 31,
    author: "Ngô Đức Anh",
    topic: "Công nghệ",
    handle: "ducanh.vite",
    shortName: "Đức Anh",
    time: "21:40",
    content: "Tối ưu ảnh tải `loading=\"lazy\"` và nén bundle Gzip giúp trang mở tức thì kể cả trên 4G!",
    hashtag: "#WebPerformance #Optimization #Vite",
    likes: 11,
    liked: false,
    comments: 0,
    commentList: [],
    status: "Đang deploy lên GitHub Pages",
    avatarColor: "#b91c1c",
    avatarImage: avatarDucAnh,
    cardTheme: "ivory"
  },

  // === 10. PHAN THẢO VY (3 bài) ===
  {
    id: 10,
    author: "Phan Thảo Vy",
    topic: "Chia sẻ",
    handle: "thaovy.creative",
    shortName: "Thảo Vy",
    time: "18:15",
    content: "Chúc cả lớp Ứng dụng Web và @aulethanhtai một năm Đinh Mùi 2027 tràn ngập niềm vui và điểm A+! 🧧🌼",
    hashtag: "#TetDinhMui2027 #LettersSocial #K25",
    likes: 31,
    liked: false,
    comments: 2,
    taggedHandles: ["aulethanhtai"],
    commentList: [
      {
        id: 1001,
        author: "Nguyễn Minh Anh",
        handle: "minhanh.dev",
        text: "Xin vía điểm A+ nha Thảo Vy ơi 🧧✨",
        time: "18:20"
      },
      {
        id: 1002,
        author: "Võ Gia Huy",
        handle: "giahuy.codes",
        text: "Chúc mừng năm mới cả lớp! 🎉",
        time: "18:29"
      }
    ],
    status: "Chụp ảnh hoa mai đón xuân 2027",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    image: post08Blossoms,
    imageAlt: "Cành hoa mai vàng nở rộ đón xuân Đinh Mùi 2027"
  },
  {
    id: 32,
    author: "Phan Thảo Vy",
    topic: "Chia sẻ",
    handle: "thaovy.creative",
    shortName: "Thảo Vy",
    time: "19:30",
    content: "Album kỷ niệm mùa xuân K25: từ chợ hoa Tết đến lễ hội đầu xuân — kéo qua xem đủ 2 tấm nhé! 📸🏮",
    hashtag: "#SpringAlbum #Carousel #Tet2027",
    likes: 28,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 3201,
        author: "Phạm Thu Hà",
        handle: "thuha.ui",
        text: "Tấm nào cũng xinh hết trơn, thích tính năng trượt nhiều ảnh quá!",
        time: "19:45"
      }
    ],
    status: "Chụp ảnh hoa mai đón xuân 2027",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    image: post17FlowerMarket,
    images: [post17FlowerMarket, post18HanoiSpring],
    imageAlt: "Album chợ hoa xuân và lễ hội đầu năm"
  },
  {
    id: 33,
    author: "Phan Thảo Vy",
    topic: "Chia sẻ",
    handle: "thaovy.creative",
    shortName: "Thảo Vy",
    time: "22:15",
    content: "Mỗi dòng code là một lá thư nhỏ, mỗi bức ảnh là một kỷ niệm thanh xuân đáng nhớ cùng lớp Ứng dụng Web 💌🌸",
    hashtag: "#LettersSocial #ThanhXuan #Xuan2027",
    likes: 20,
    liked: false,
    comments: 1,
    commentList: [
      {
        id: 3301,
        author: "Âu Lê Thành Tài",
        handle: "aulethanhtai",
        text: "Caption sâu lắng quá Thảo Vy ơi 🏮❤️",
        time: "22:25"
      }
    ],
    status: "Chụp ảnh hoa mai đón xuân 2027",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    cardTheme: "gold"
  }
];

export const initialNotifications = [
  {
    id: 1,
    type: "like",
    recipientHandle: "aulethanhtai",
    actorHandle: "minhanh.dev",
    actor: "Nguyễn Minh Anh",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    message: "đã thích bình luận của bạn trong bài viết về useState.",
    time: "5 phút trước",
    unread: true
  },
  {
    id: 2,
    type: "follow",
    recipientHandle: "aulethanhtai",
    actorHandle: "thuha.ui",
    actor: "Phạm Thu Hà",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    message: "đã bắt đầu theo dõi bạn.",
    time: "18 phút trước",
    unread: true
  },
  {
    id: 3,
    type: "comment",
    recipientHandle: "aulethanhtai",
    actorHandle: "thaovy.creative",
    actor: "Phan Thảo Vy",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    message: "đã nhắc đến bạn trong lời chúc Tết Đinh Mùi 2027!",
    time: "1 giờ trước",
    unread: false
  }
];

export const initialReels = [
  {
    id: "reel-1",
    author: "Đặng Khánh Linh",
    handle: "khanhlinh.design",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    title: "Biến hình giao diện Tết Đinh Mùi 2027 trong 10 giây ✨",
    caption: "Phối màu Đỏ Son + Vàng Mai + Glassmorphism cực cuốn cho đồ án React! #UIDesign #Tet2027 #Reels",
    music: "Nhạc Xuân Đinh Mùi (Lo-fi Remix) • K25 Studio",
    theme: "crimson",
    emojiScene: ["🏮", "🌸", "🧧", "✨"],
    likes: 42,
    comments: 8,
    views: "1,2K",
    durationSec: 12
  },
  {
    id: "reel-2",
    author: "Nguyễn Minh Anh",
    handle: "minhanh.dev",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    title: "1 phút hiểu ngay React State & Props ⚛️",
    caption: "Tách Component rõ ràng, truyền Props gọn gàng, cập nhật State bất biến! #ReactJS #LettersSocial",
    music: "Coding Beats Đầu Xuân • Vite Radio",
    theme: "gold",
    emojiScene: ["⚛️", "💻", "🔥", "⚡"],
    likes: 67,
    comments: 14,
    views: "2,4K",
    durationSec: 15
  },
  {
    id: "reel-3",
    author: "Phan Thảo Vy",
    handle: "thaovy.creative",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    title: "Góc học tập Tết K25 cực chill cùng hoa mai & lì xì 🌼",
    caption: "Ai đang chạy deadline trước Tết giơ tay nào! Chúc cả lớp năm mới điểm A+ 🧧 #K25 #TetDinhMui2027",
    music: "Xuân Này Con Về (Acoustic) • Thảo Vy",
    theme: "ivory",
    emojiScene: ["🌼", "🧧", "☕", "🎉"],
    likes: 89,
    comments: 19,
    views: "3,1K",
    durationSec: 10
  },
  {
    id: "reel-4",
    author: "Hoàng Minh Tuấn",
    handle: "minhtuan.js",
    avatarColor: "#c2410c",
    avatarImage: avatarMinhTuan,
    title: "Responsive từ iPhone tới iPad & Laptop siêu mượt 📱💻",
    caption: "Test đủ 4 breakpoint: Mobile, Tablet, Laptop và Desktop không hề tràn ngang! #Responsive #CSSGrid",
    music: "Synthwave Night Code • Tuấn JS",
    theme: "crimson",
    emojiScene: ["📱", "💻", "🚀", "🎯"],
    likes: 53,
    comments: 11,
    views: "1,8K",
    durationSec: 14
  }
];

export const initialDmNotes = [
  {
    handle: "minhanh.dev",
    shortName: "Minh Anh",
    avatarColor: "#dc2626",
    avatarImage: avatarMinhAnh,
    note: "Đang code React ☕"
  },
  {
    handle: "thuha.ui",
    shortName: "Thu Hà",
    avatarColor: "#b45309",
    avatarImage: avatarThuHa,
    note: "Hoa đào nở đẹp quá 🌸"
  },
  {
    handle: "khanhlinh.design",
    shortName: "Khánh Linh",
    avatarColor: "#e11d48",
    avatarImage: avatarKhanhLinh,
    note: "Săn lì xì 2027 🧧"
  },
  {
    handle: "giahuy.codes",
    shortName: "Gia Huy",
    avatarColor: "#991b1b",
    avatarImage: avatarGiaHuy,
    note: "Học nhóm ở thư viện 📚"
  },
  {
    handle: "thaovy.creative",
    shortName: "Thảo Vy",
    avatarColor: "#9f1239",
    avatarImage: avatarThaoVy,
    note: "Chúc Tết cả lớp 🌼"
  }
];

export const initialCollections = [
  { id: "col-tet", name: "Tết 2027 🧧", postIds: [10, 20] },
  { id: "col-react", name: "Học React ⚛️", postIds: [1, 15] },
  { id: "col-ui", name: "UI Đẹp ✨", postIds: [11] }
];

export const initialLiveComments = [
  { id: 1, handle: "minhanh.dev", text: "Xin chào phòng Live Tết Đinh Mùi 2027! 🏮" },
  { id: 2, handle: "quocbao.k25", text: "Âm thanh rõ nét luôn mọi người ơi 🔥" },
  { id: 3, handle: "khanhlinh.design", text: "Chúc cả lớp năm mới bình an & điểm cao 🌸" },
  { id: 4, handle: "giahuy.codes", text: "Thả tim liên tục cho buổi Live đầu năm ❤️🧧" },
  { id: 5, handle: "thaovy.creative", text: "Cả lớp K25 đông đủ quá nè 🎉" }
];

export const dmAutoReplies = [
  "Tuyệt vời luôn! Chúc bạn năm mới Đinh Mùi 2027 thật nhiều niềm vui nhé 🧧✨",
  "Mình vừa xem xong, xịn thật sự luôn á! 🔥",
  "Haha chuẩn bài rồi đó 😄 Để lát mình vào thả tim liền!",
  "Cảm ơn bạn nhiều nha 🌸 Hôm nào rảnh đi cà phê code React cùng lớp nhé!",
  "Nghe hợp lý quá, chốt kèo luôn nha 🚀"
];

export const initialNotes = [
  { id: 1, text: "Hoàn thành bài thực hành React + Vite", done: true },
  { id: 2, text: "Quan sát re-render & mount/unmount NewsFeed", done: true },
  { id: 3, text: "Nộp link GitHub Pages lên nhóm lớp", done: false }
];
