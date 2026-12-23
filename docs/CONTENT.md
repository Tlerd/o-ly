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
