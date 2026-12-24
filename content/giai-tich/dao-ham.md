time: 30
# Hình dung
Bạn lái xe và nhìn đồng hồ tốc độ. Kim chỉ 40 km/h **ngay lúc này**, dù bạn chưa đi hết một giờ nào cả.
Đạo hàm là chiếc đồng hồ tốc độ cho mọi thứ biến đổi. Nó trả lời: ngay chỗ này, đang thay đổi nhanh cỡ nào?
@story toc-ke

Giờ tự tay thử:
@sim tangent {}
# Bài giảng
### Từ hai điểm về một điểm
Chọn hai điểm trên đồ thị, cách nhau $h$. Đường nối chúng là **cát tuyến**, có độ dốc
$$\frac{f(a+h)-f(a)}{h}$$
Kéo $h$ về 0 ở bảng trên. Đường hồng xoay dần rồi nằm chồng lên đường vàng. Đường vàng là **tiếp tuyến**. Độ dốc của nó là **đạo hàm** của $f$ tại $a$:
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$$

### Ba cách hiểu cùng một số
- Hình học: độ dốc của tiếp tuyến.
- Vật lý: tốc độ tức thời.
- Đời thường: tăng đầu vào thêm một chút thì đầu ra đổi gấp bao nhiêu lần chút đó.

### Đạo hàm cũng là một hàm
Ở mỗi $x$ có một độ dốc riêng. Gom chúng lại được hàm $f'(x)$. Chỗ $f$ đi lên, $f'>0$. Chỗ $f$ đi xuống, $f'<0$. Ở đỉnh và đáy trơn, $f'=0$.
@sim derivative {}

### Chỗ nào không có đạo hàm
- Chỗ gãy góc, như $|x|$ tại 0: bên trái dốc $-1$, bên phải dốc $1$.
- Chỗ đứt.
- Chỗ tiếp tuyến dựng đứng, như $\sqrt[3]x$ tại 0.

**Có đạo hàm thì liên tục.** Chiều ngược lại sai: $|x|$ liên tục tại 0 mà không có đạo hàm ở đó.

### Ký hiệu
$f'(x)$, $\dfrac{dy}{dx}$, $\dfrac{d}{dx}f(x)$ đều là một thứ. Lấy đạo hàm lần nữa được $f''(x)$: tốc độ thay đổi của tốc độ, tức **gia tốc**.
# Công thức
- **Định nghĩa**: $f'(x)=\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$.
- **Dạng khác**: $f'(a)=\displaystyle\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$.
- **Tiếp tuyến tại $a$**: $y=f(a)+f'(a)(x-a)$.
- **Đơn vị**: đơn vị của $y$ chia đơn vị của $x$.
# Ví dụ
**Đề.** Dùng định nghĩa để tính đạo hàm của $f(x)=x^2$, rồi viết tiếp tuyến tại $x=3$.

**Bước 1.** $\dfrac{(x+h)^2-x^2}{h}=\dfrac{2xh+h^2}{h}=2x+h$.

**Bước 2.** Cho $h\to0$: $f'(x)=2x$.

**Bước 3.** Tại $x=3$: $f(3)=9$, $f'(3)=6$.

**Bước 4.** Tiếp tuyến: $y=9+6(x-3)=6x-9$.
# Ngoài đời
Nhà máy làm 1000 áo tốn 80 triệu, làm 1001 áo tốn thêm 65 nghìn. Con số 65 nghìn là **chi phí biên**, gần bằng $C'(1000)$. Nếu bán được trên 65 nghìn một áo thì nên làm thêm.
Trên bản đồ dịch bệnh, "số ca mới mỗi ngày" là đạo hàm của tổng số ca. "Đỉnh dịch" là lúc đạo hàm đó lớn nhất.
# Lỗi hay gặp
- Thay $h=0$ trước khi rút gọn, được $\frac00$.
- Viết $f(x+h)=f(x)+h$. Phải thay cả $x+h$ vào công thức.
- Nhầm $f'(a)$ (độ dốc) với $f(a)$ (độ cao).
- Nghĩ liên tục là đủ để có đạo hàm.
# Câu hỏi
? 1 a=1..5 t=-4..4
Dùng định nghĩa, tính $f'([[t]])$ với $f(x)=[[a]]x^2$.
= 2*a*t
v: D(x=>a*x*x,t)
k: $f'(a)$ là giới hạn của $\dfrac{f(a+h)-f(a)}{h}$ khi $h\to0$.
s: $\dfrac{[[a]](x+h)^2-[[a]]x^2}{h}=[[2*a]]x+[[a]]h\to[[2*a]]x$. Tại $x=[[t]]$: $[[2*a*t]]$.
? 1 p=1..5 y=-5..9 m=-4..4!0 x=6..8
Đồ thị $f$ đi qua $([[p]];\ [[y]])$ và $f'([[p]])=[[m]]$. Tiếp tuyến tại đó có $y$ bằng bao nhiêu khi $x=[[x]]$?
= y+m*(x-p)
v: solve([[1,p],[0,1]],[y,m]).reduce((b,k)=>b+k*x)
k: Tiếp tuyến: $y=f(a)+f'(a)(x-a)$.
s: $y=[[y]]+([[m]])([[x]]-[[p]])=[[y+m*(x-p)]]$.
? 2 a=2..5 h=0.1|0.5|1
Cho $f(x)=x^2$. Tính độ dốc cát tuyến từ $x=[[a]]$ đến $x=[[a+h]]$, và độ dốc tiếp tuyến tại $x=[[a]]$.
= 2*a+h ; 2*a
l: Cát tuyến ; Tiếp tuyến
v: [((a+h)**2-a*a)/h, D(x=>x*x,a)]
k: Cát tuyến dùng $h$ cụ thể. Tiếp tuyến là giới hạn khi $h\to0$.
s: Cát tuyến: $2\cdot[[a]]+[[h]]=[[2*a+h]]$. Cho $h\to0$ được $[[2*a]]$.
? 2 a=1..5
Dùng định nghĩa, tính $f'([[a]])$ với $f(x)=\dfrac1x$.
= -1/(a*a)
v: D(x=>1/x,a)
k: Quy đồng tử số rồi rút gọn $h$.
s: $\dfrac1h\left(\dfrac1{x+h}-\dfrac1x\right)=\dfrac{-1}{x(x+h)}\to-\dfrac1{x^2}$. Tại $[[a]]$: $-\dfrac1{[[a*a]]}\approx[[-1/(a*a)]]$.
? 2
Trên một đoạn, đồ thị $f$ đi lên, và càng lúc càng thoải. Trên đoạn đó $f'$ thế nào?
* Dương và giảm dần
- Dương và tăng dần
- Âm và tăng dần
- Âm và giảm dần
v: D(sqrt,1)>D(sqrt,4) && D(sqrt,4)>0
k: $f'$ là độ dốc. Đi lên thì dốc dương. Thoải dần thì độ dốc nhỏ dần.
s: Ví dụ $\sqrt x$: tại 1 dốc 0.5, tại 4 dốc 0.25. Dương và giảm.
? 3 a=1..4 b=1..6
Tìm $m$ và $n$ để $f(x)=\begin{cases}x^2+[[b]],&x\le[[a]]\\mx+n,&x>[[a]]\end{cases}$ có đạo hàm tại $x=[[a]]$.
= 2*a ; b-a*a
l: $m$ ; $n$
v: solve([[1,0],[a,1]],[D(x=>x*x+b,a),a*a+b])
k: Phải nối liền (liên tục) và nối trơn (hai độ dốc bằng nhau).
s: Độ dốc trái là $[[2*a]]$, nên $m=[[2*a]]$. Liên tục: $[[a*a+b]]=[[2*a]]\cdot[[a]]+n$, nên $n=[[b-a*a]]$.
? 3
Hàm nào liên tục tại $0$ nhưng **không** có đạo hàm tại $0$?
* $|x|$
- $x|x|$
- $\dfrac1x$
- $x^3$
v: abs(D(x=>abs(x),0.01)-D(x=>abs(x),-0.01))>1.9
k: Gãy góc: độ dốc trái và phải khác nhau.
s: $|x|$ có dốc trái $-1$, dốc phải $1$. $x|x|$ trơn với đạo hàm 0. $\frac1x$ không liên tục tại 0.
