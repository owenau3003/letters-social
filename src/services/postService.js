const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();

  // Ánh xạ dữ liệu JSONPlaceholder về đúng cấu trúc PostCard của Letters Social
  return data.map(item => ({
    id: `api-${item.id}`,
    isApiPost: true,
    author: `Thành viên ${item.userId}`,
    handle: `thanhvien.${item.userId}`,
    shortName: `TV ${item.userId}`,
    topic: "Công nghệ",
    time: "Từ API",
    content: item.body,
    hashtag: "#RestAPI #JSONPlaceholder #LettersSocial",
    likes: 0,
    liked: false,
    likedByHandles: [],
    comments: 0,
    commentList: [],
    avatarColor: "#d97706",
    avatarImage: "",
    cardTheme: "gold",
    status: "Bài viết tải từ REST API"
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic || "Chia sẻ",
      body: post.content,
      userId: 1
    })
  });
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json();
}
