# Ô Ly

Trang web học toán bằng tiếng Việt: giảng bằng lời thường, có mô phỏng để kéo thử, có bài tập và bài kiểm tra.

| Môn | Số bài |
| --- | --- |
| Giải tích | 49 |
| Đại số tuyến tính | 37 |
| Xác suất và thống kê | 43 |

Mỗi bài có: phần hình dung, bài giảng, công thức, ví dụ giải từng bước, chuyện ngoài đời, lỗi hay gặp và 7 câu hỏi. Số liệu trong câu hỏi đổi sau mỗi lần làm.

Bấm vào **bất kỳ công thức nào** trong mục Công thức để xem giải thích: từng ký hiệu một màu, chuyện đời thường, thay số bằng thanh kéo và hình vẽ.

Trang **Phim ngắn** có 14 phim khoảng 20 giây, mỗi phim giải thích một ý bằng chuyện thật. Dừng được từng bước và đổi số.

Mỗi bài kiểm tra có hai phần:

1. **Kiến thức cần**: xem được trước và trong lúc làm.
2. **Đáp án**: lời giải từng câu, mở sau khi nộp.

## Học ngay trên mạng

Mở <https://o-ly.vercel.app>. Tiến độ được lưu theo trình duyệt. Muốn học tiếp trên máy khác thì tạo tài khoản trong mục **Của tôi**.

## Chạy trên máy

Cần [Node.js](https://nodejs.org) 24 trở lên.

```
npm install
npm start
```

Mở <http://localhost:4321>. Dữ liệu học tập nằm ở `data/oly.db` trên máy bạn. Không cần tài khoản. Muốn học tiếp trên máy khác cùng mạng thì tạo tài khoản trong mục **Của tôi**.

Mặc định chỉ máy bạn vào được. Muốn mở cho điện thoại cùng mạng, đặt biến môi trường `HOST=0.0.0.0` trước khi chạy.

## Dùng với Claude (MCP)

Máy chủ MCP cho phép Claude lấy bài học, chuyện đời thường, mô phỏng, phim và câu luyện tập của Ô Ly để giải thích cho bạn. Nếu máy có sách gốc trong `sources/`, Claude đọc được cả sách, kèm ảnh từng trang.

Mở thư mục này bằng Claude Code rồi đồng ý dùng máy chủ `o-ly` (khai báo trong `.mcp.json`). Muốn dùng ở mọi thư mục:

```
claude mcp add --scope user o-ly -- node "<đường dẫn đầy đủ tới o-ly>/server/mcp.ts"
```

Sau đó hỏi bình thường, ví dụ: "Giải thích định lý Bayes như cho em bé, đối chiếu sách gốc".

Máy chủ này chỉ chạy trên máy bạn. Repo và web không chứa sách. Ảnh trang sách cần [Poppler](https://poppler.freedesktop.org) (lệnh `pdftoppm`); thiếu nó thì vẫn đọc được phần chữ.

## Các lệnh khác

| Lệnh | Việc |
| --- | --- |
| `npm run dev` | Chạy khi sửa mã, trang tự tải lại |
| `npm run check` | Kiểm tra nội dung, kiểu dữ liệu và test |
| `node scripts/video.mjs` | Dựng lại các video (cần Google Chrome) |

`npm run check` tính lại đáp án của mọi câu hỏi số bằng một cách độc lập, trên 40 bộ số ngẫu nhiên.

## Cấu trúc

- `content/`: bài học, viết bằng Markdown. Cách viết: `docs/CONTENT.md`.
- `server/`: API (Hono), cơ sở dữ liệu SQLite, bộ sinh đề và chấm bài.
- `web/`: giao diện (React), mô phỏng 2D và 3D (three.js).
- `docs/SYLLABUS.md`: danh sách bài.

## Nguồn tham khảo

Thứ tự chủ đề dựa theo bốn giáo trình. Lời giảng, ví dụ và câu hỏi được viết mới. Repo không chứa sách. Đường bờ biển trong phim về đường bay lấy từ Natural Earth (phạm vi công cộng).

- OpenStax, *Calculus*, tập 1 và 2.
- W. Keith Nicholson, *Linear Algebra with Applications*.
- Douglas C. Montgomery, George C. Runger, *Applied Statistics and Probability for Engineers*.
