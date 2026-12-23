# HANDOFF

STATUS: IN_PROGRESS

Đọc: `docs/PLAN.md`, `docs/CONTENT.md`, `docs/SYLLABUS.md`. Kiểm tra: `npm run check`. Chạy: `npm start`, mở http://localhost:4321.
Repo public: https://github.com/Tlerd/o-ly (người dùng yêu cầu tạo và push lên đó, 2026-12-24).

## Đã xong
- `server/`: DB, API, sinh đề, chấm, `mathlib.ts`; 8 test đạt.
- `scripts/check.ts`: kiểm tra nội dung, tính lại đáp án, sinh `docs/SYLLABUS.md`.
- Text sách ở `sources/*.txt` (không commit). Công thức calc1/calc2 là ảnh: render trang bằng `pypdfium2`.

## Đang dở
- FE đã viết `web/src/{main,Quiz,ui,api,expr}` và `style.css`, CHƯA build, CHƯA mở thử.
- Thiếu `web/src/sims/index.tsx`, nên FE chưa build được. `ui.tsx` cần default export nhận `{id, config}`.
  Registry phải có mỗi sim ở thụt lề 2 dấu cách, dạng `  'id': {`, vì `check.ts` đọc theo mẫu đó. Cần sim `hero` (tiếp tuyến kéo được, trang đầu).

## Việc tiếp theo
1. Khung mô phỏng 2D (canvas) và 3D (three.js), sim `hero`; build; mở trình duyệt.
2. Viết 129 bài, xen kẽ ba môn theo thứ tự chương. Thêm sim khi bài cần.
3. Video cho phần khó (quay canvas bằng MediaRecorder, máy không có ffmpeg).
4. Kiểm tra trên trình duyệt, điện thoại; README cách chạy.
