# HANDOFF

STATUS: DONE

Đọc: `docs/PLAN.md`, `docs/CONTENT.md`, `docs/SYLLABUS.md`. Kiểm tra: `npm run check`. Chạy: `npm start`, mở http://localhost:4321.
Repo public: https://github.com/Tlerd/o-ly (người dùng yêu cầu tạo và push lên đó, 2026-12-24).

## Bản trên mạng
- https://o-ly.vercel.app, project Vercel `o-ly` (team `group4-s-projects`), database Neon `o-ly-db` gói miễn phí ở Singapore, chỉ nối với production.
- Cập nhật: `vercel deploy --prod --yes`. Vercel chạy `scripts/vercel.ts`: build web, gói `server/vercel.ts` thành một hàm, tạo bảng và ghi bài học vào Postgres. Push lên GitHub chưa tự cập nhật web.
- `server/db.ts` có một giao diện bất đồng bộ cho cả SQLite (trên máy) và Postgres (trên mạng). `server/app.test.ts` chạy mọi test trên cả hai. SQL phải chạy được ở cả hai: bí danh viết hoa cần dấu ngoặc kép, không dùng bí danh trong `HAVING`.
- Khách chỉ có hồ sơ khi ghi lần đầu (đọc thì không).

## Giao diện theo khổ màn hình
- Dưới 60rem (điện thoại, máy tính bảng): thanh menu dưới (`.bar`), ô tìm kiếm ở trên, dải mục của bài dính dưới header. Từ 60rem: menu trên header.
- Từ 56rem: trang môn chia hai cột, trang **Của tôi** có cột tài khoản bên phải. Từ 100rem: chữ to hơn 18%.
- Tài khoản không bắt buộc. Chưa có cách lấy lại mật khẩu.

## Đã xong
- `server/`: DB, API, sinh đề, chấm, `mathlib.ts`; 8 test đạt.
- `scripts/check.ts`: kiểm tra nội dung, tính lại đáp án, sinh `docs/SYLLABUS.md`.
- Text sách ở `sources/*.txt` (không commit). Công thức calc1/calc2 là ảnh: render trang bằng `pypdfium2`.

- FE build được, trang đầu và 43 mô phỏng đã xem trên trình duyệt. `web/src/sims/`: `plot.ts` (vẽ 2D), `three.ts` (3D), `index.tsx` (danh mục, khung điều khiển).
- Trang `/bang` hiện mọi mô phỏng cùng lúc: dùng để kiểm tra nhanh sau khi sửa.

## Cách dùng mô phỏng trong bài
`@sim <id> {json}`: khóa trùng tên thanh trượt hay ô nhập thì đặt giá trị đầu. Khóa chung: `title`, `view:[x0,x1,y0,y1]`, `hide:["k"]`, `range:{"k":[min,max]}`.
`graph` nhận `f:[...]`, `names`, `params:{"a":["nhãn",min,max,bước,đầu]}`. `dist` nhận `kind`, `from`, `to`. `surface` nhận `f`, `r`, `scale`, `params`.

## Tiến độ bài
Số bài đã xong: xem dòng cuối của `npm run check` và ô đã tick trong `docs/SYLLABUS.md`. Commit và push lên `main` sau mỗi đợt bài (người dùng yêu cầu push).
Kiểm tra nhanh vài bài: `node scripts/check.ts 'dai-so/(hang|co-so)'`. Không tham số thì kiểm tra tất cả, khoảng 30 giây.
Danh sách bài đã xong: ô đã tick trong `docs/SYLLABUS.md` (tệp do `npm run check` sinh ra). Bài kế tiếp là bài chưa tick đầu tiên của mỗi môn.
Bài mẫu để theo giọng văn và độ dài: `content/dai-so/khu-gauss.md`, `content/giai-tich/gioi-han.md`.

## Bẫy đã gặp
- `[[...]]` trong lời văn không chứa được mảng có `]]` ở giữa. Đặt biến phụ `r:=...` rồi in `[[r]]`.
- Viết 3 bài một lượt bằng heredoc rồi chạy check: tốn khoảng 2% hạn mức 5 giờ.
- Tham số trong một câu chỉ là `a=2..5`, `a=1|2|3` hoặc `b:=biểu_thức_không_dấu_cách`. Không có dạng `a+2..5`.
- `min`, `max` trong `v:` là cực trị của hàm trên đoạn, không phải `Math.min`.
- Sau khi sửa `web/`, chạy `npx vite build`; server đang chạy tự lấy bản mới.

- MediaRecorder không ghi được khung hình trong Chrome chạy ẩn. `scripts/video.mjs` dùng WebCodecs và tự đóng gói WebM.
- Mã hóa hơn hai video cùng lúc làm nghẽn CPU và quá giờ.

## Video
Cảnh nằm trong `scripts/video.html`, vẽ theo thời gian `t`. Dựng: `node scripts/video.mjs [id]`. Xem ảnh tĩnh trước: `node scripts/video.mjs --still svd 1,6,11` (ghi vào `data/`).
Có 5 video: `svd`, `epicycle`, `euler`, `kepler`, `leo-doc`.

## Bấm công thức là có giải thích (xong)
Người dùng muốn: bấm công thức nào thì công thức đó tự giải thích kiểu video (tô màu, chuyện thật, thay số, hình), không phải làm thêm phim riêng.
Đủ 523 công thức của 129 bài. Đọc và vẽ: `server/explain.ts`. Giao diện: `web/src/formulas.tsx`. Cách viết: cuối `docs/CONTENT.md`.

## Phim ngắn
14 phim chạy trong trang, tua và đổi số được. Trình phát `web/src/stories/index.tsx`, cảnh `scenes.ts`, bút vẽ `pen.ts`, test `server/stories.test.ts`. Cách làm phim mới: cuối `docs/CONTENT.md`.
Ý tưởng cách minh họa rút từ 13 video người dùng gửi; hình, số và lời đều tự làm.
Ứng viên tiếp theo: giới hạn trung tâm, tích phân, chuỗi, trị riêng, khoảng tin cậy.

## Trạng thái (2026-12-24)
Xong 129 bài, 904 câu hỏi. Đã mở cả 129 bài ở khổ 1100 và 375 px: không lỗi công thức, mô phỏng hay tràn ngang. Đã nộp thử bài kiểm tra của cả 129 bài qua API.
Chưa làm: đưa lên máy chủ công khai; đọc soát lời văn từng bài bằng mắt người.
