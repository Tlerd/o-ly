# HANDOFF

STATUS: IN_PROGRESS

Đọc: `docs/PLAN.md`, `docs/CONTENT.md`, `docs/SYLLABUS.md`. Kiểm tra: `npm run check`. Chạy: `npm start`, mở http://localhost:4321.
Repo public: https://github.com/Tlerd/o-ly (người dùng yêu cầu tạo và push lên đó, 2026-12-24).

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

## Việc tiếp theo
1. Viết bài, xen kẽ ba môn theo thứ tự chương (xem `docs/SYLLABUS.md`). Thêm sim khi bài cần.
2. Video cho phần khó (quay canvas bằng MediaRecorder, máy không có ffmpeg).
3. Kiểm tra trên trình duyệt, điện thoại; README cách chạy.
