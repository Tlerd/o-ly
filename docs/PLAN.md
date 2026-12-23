# Plan: Ô Ly, web học toán đại học

## Yêu cầu gốc của người dùng (2026-12-24)

Nguồn: `calculus-volume-1`, `calculus-volume-2`, `Nicholson-OpenLAWA-2021A`, `Montgomery (2014)`. Tệp PDF không nằm trong repo.

- Web có đủ FE, BE, database. Đọc hết nội dung sách; chỗ khó đọc thì chụp ảnh trang.
- Giải thích như giảng viên, kiểu ELI5, có ví dụ thực tế sát nội dung hoặc công thức.
- Có mô phỏng tương tác, có 3D khi cần, có video khi mô phỏng quá khó.
- Có bài tập và bài kiểm tra. Mỗi bài kiểm tra có hai phần: kiến thức cần cho bài, và đáp án.
- Plan ở mức effort extra, làm ở mức medium. Hết token thì hẹn giờ mở lại. Có file handoff.

## Quyết định

| Việc | Chọn | Lý do |
|---|---|---|
| Môn học | 3 môn: Giải tích, Đại số tuyến tính, Xác suất thống kê | "1 và 2 là chung" hiểu là hai tập Calculus. Tập 2 chương 1-2 lặp lại tập 1 chương 5-6 |
| Bài học | Mỗi bài gộp 1-4 mục sách gần nhau; `sections` ghi rõ mục nào | Phủ mọi mục sách, tránh bài vụn |
| Nội dung | Tự viết bằng tiếng Việt; bài tập tự soạn | Montgomery có bản quyền: chỉ theo thứ tự chủ đề, không chép câu chữ hay đề bài |
| BE | Node 26 chạy thẳng `.ts`, Hono, `node:sqlite` | Không cần bước build hay thư viện native trên Windows |
| FE | Vite, React, TypeScript, KaTeX, three.js | |
| Tài khoản | Khách tự có hồ sơ qua cookie; đặt tên và mật khẩu để giữ tiến độ | Vào học ngay |
| Đề bài | Có tham số ngẫu nhiên; server sinh đề và chấm | Luyện không hết bài; đáp án không lộ ra FE |
| Swarm | Chưa dùng | Giới hạn là hạn mức 5 giờ, nhiều agent chỉ làm cạn nhanh hơn |

## Database (SQLite, `data/oly.db`)

- `users(id, name UNIQUE NULL, pass_hash NULL, created_at)`; `sessions(token_hash, user_id, expires_at)`
- `courses`, `chapters`, `lessons(id, course_id, chapter_no, pos, title, sections, minutes, sim, body)`, `questions(id, lesson_id, pos, kind, spec)`: nạp từ `content/` khi server khởi động
- `progress(user_id, lesson_id, read_at, best, box, due_at)`: `box` và `due_at` cho lịch ôn giãn cách (1, 3, 7, 14, 30 ngày)
- `tests(id, user_id, scope, title, created_at, submitted_at, minutes, score)`; `answers(id, test_id NULL, user_id, question_id, seed, given, correct, at)`

## API

`GET /api/me`, `POST /api/register|login|logout`, `GET /api/courses`, `GET /api/lessons/:id`, `POST /api/lessons/:id/read`,
`GET /api/lessons/:id/practice` (sinh đề), `POST /api/check` (chấm, trả kiến thức cần và lời giải),
`POST /api/tests` (tạo đề theo bài, chương hoặc môn), `GET /api/tests/:id`, `POST /api/tests/:id/submit`, `GET /api/dashboard`, `GET /api/search?q=`.

## Định dạng bài học

Xem `docs/CONTENT.md`. Mỗi bài: Hình dung (ELI5), Bài giảng, Công thức, Ví dụ giải mẫu, Ngoài đời, Lỗi hay gặp, 6+ câu hỏi.
Mỗi câu hỏi số có `v:` tính lại đáp án bằng cách độc lập (tích phân số, mô phỏng, định nghĩa). `npm run check` chạy 40 bộ tham số cho mỗi câu.

## Giao diện

Vở ô ly và bảng xanh. Chữ mực tím `#3D2C8D`, giấy trắng lạnh `#FBFBFE`, kẻ ô `#CFD3F2`, bút đỏ `#D3222A` chỉ dùng để chấm và cho lề, bảng `#17483B`, phấn vàng `#FFD95A`.
Mô phỏng luôn nằm trên "bảng"; phần làm bài luôn nằm trên "giấy ô ly"; lời giảng nằm trên giấy trắng. Font: Andika (chữ sách vỡ lòng) cho nội dung, Bricolage Grotesque cho tiêu đề.
Hero: bảng xanh có tiếp tuyến kéo được.

## Danh sách bài

Danh sách và trạng thái nằm trong `docs/SYLLABUS.md`.
