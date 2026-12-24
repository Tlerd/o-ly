# Định dạng nội dung

- `content/syllabus.txt`: danh sách môn (`@`), chương (`#`), bài (`slug | tên | mục sách`).
- `content/<môn>/<slug>.md`: một bài học. Bài chưa có tệp thì web ghi "đang soạn".

## Tệp bài học

```
time: 25
# Hình dung
Ví von đời thường, không công thức (ELI5).
@sim tangent {"f":"x^2/4","x":1}
# Bài giảng
Lời giảng của giảng viên. Markdown và KaTeX: $...$ trong dòng, $$...$$ riêng dòng.
# Công thức
Gạch đầu dòng: **Tên**: $công thức$. Nói bằng lời.
# Ví dụ
Bài giải mẫu từng bước.
# Ngoài đời
Ứng dụng thật, có con số.
# Lỗi hay gặp
# Câu hỏi
? 1 a=2..6 b=-3..3!0
Tính $f'([[b]])$ với $f(x)=[[a]]x^2$.
= 2*a*b
v: D(x=>a*x*x, b)
k: Kiến thức cần cho câu này.
s: Lời giải từng bước, dùng [[2*a]].
? 2
Câu trắc nghiệm?
* Đáp án đúng
- Đáp án sai
- Đáp án sai
k: ...
s: ...
```

## Quy tắc

- `? <mức 1-3> <tham số>`: `a=2..6` số nguyên, `b=-3..3!0` bỏ số 0, `p=0.1|0.25` danh sách, `n:=a*b` tính từ biến khác.
- `if: a!=b` điều kiện; `[[biểu thức]]` in giá trị; `[[+b]]` in kèm dấu cộng hoặc trừ.
- `= x` đáp án số; `= x ; y` nhiều ô; `l: x ; y` nhãn các ô; `u: m/s` đơn vị; `a: $\frac{\pi}{2}$` dạng đẹp của đáp án.
- `v:` tính lại đáp án bằng cách độc lập với `=`. Bắt buộc cho câu số. Với câu trắc nghiệm, `v:` là biểu thức đúng/sai kiểm chứng.
- Hàm có sẵn trong biểu thức: `server/mathlib.ts`.
- `@sim <id> {json}` và `@video <id>` đứng riêng một dòng, ở mọi phần trừ Câu hỏi. Danh sách: `web/src/sims/index.tsx`.
- Tối thiểu 6 câu mỗi bài, đủ 3 mức. Không chép câu chữ hoặc đề bài của sách.

## Phim ngắn

`@story <id>` đặt một phim ngắn vào bài. Danh sách và mã: `web/src/stories/scenes.ts`. Mọi phim hiện ở trang `/phim`.

Quy tắc khi làm phim mới:

- Kể một chuyện thật (hóa đơn, chuyến bay, xét nghiệm), không bắt đầu bằng x và y.
- Mỗi phim một ý, 4 tới 9 bước, khoảng 20 giây. Mỗi bước một câu ngắn.
- Công thức và hình dùng cùng một màu cho cùng một thứ. Số trong công thức chạy theo hình.
- Có một thứ đứng yên để mắt bám vào, ví dụ giao điểm hai đường.
- Cho người học đổi số (`params`, `choices` hoặc `seed`).
- Hàm `draw(p, v, k, t)` chỉ phụ thuộc đầu vào. `k(j)` là tiến độ của bước `j`, từ 0 tới 1. Khung vẽ luôn là 560 x 400.

## Giải thích công thức

Mỗi gạch đầu dòng trong `# Công thức` phải có giải thích, thụt 2 dấu cách. Người học bấm vào công thức thì giải thích hiện ra từng bước. Công thức đó nằm ở chỗ khác trong bài thì cũng bấm được.

```
- **Tiếp tuyến tại $a$**: $y=f(a)+f'(a)(x-a)$.
  ~ Phóng to đồ thị đủ gần thì đường cong trông như đường thẳng.
  > f(a) | độ cao tại chỗ chạm
  > f'(a) | độ dốc tại chỗ chạm
  + a=1[-2..2/0.5]
  = y=[[a*a]][[+2*a]](x[[+(-a)]]) | với $f(x)=x^2$
  # -3..3 -2..6 [x|y]: curve x**2; curve a*a+2*a*(x-a) @2; dot a,a*a @1
```

- `~` chuyện đời thường, một tới ba câu. Bắt buộc.
- `>` mẩu TeX và ý nghĩa. Bắt buộc. Mỗi mẩu một màu. Mẩu phải có nguyên văn trong công thức. Mẩu dài được tô trước, nên không chọn hai mẩu chồng lên nhau.
- `+` thanh kéo: `tên=giá trị[nhỏ..lớn/bước]`.
- `=` bước thay số. `[[ ]]` là biểu thức JavaScript, dùng được mọi hàm trong `server/mathlib.ts`. `[[+x]]` in kèm dấu.
- `#` hình nhỏ: `x0..x1 y0..y1 [tên trục|tên trục]:` rồi các nét. Ghi `bare` để bỏ trục. `@1` tới `@6` là màu của mẩu thứ mấy.
- Các nét: `curve`, `param`, `area`, `bars`, `sum`, `dots`, `dot`, `line`, `dash`, `vec`, `poly`, `circle`, `text`. Xem `server/explain.ts`.

`npm run check` thử mọi thanh kéo ở hai đầu và báo lỗi nếu ra NaN, thiếu giải thích hoặc sai KaTeX. Viết nhiều một lúc thì dùng `node scripts/notes.ts <tệp>`.
