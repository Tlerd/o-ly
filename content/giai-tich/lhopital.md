time: 25
# Hình dung
Hai người chạy đua về vạch 0. Cả hai cùng chạm vạch. Hỏi "ai ngắn hơn ở vạch đích" thì vô nghĩa: $\frac00$. Nhưng ngay **trước** vạch, tỉ lệ khoảng cách còn lại của hai người đúng bằng tỉ lệ **tốc độ** của họ.
Vậy khi gặp $\frac00$, hãy so tốc độ thay vì so vị trí.
@sim limit {"f":"sin(3x)/x","a":0,"view":[-3,3,-1.5,4],"title":"sin(3x)/x khi x tiến tới 0"}
# Bài giảng
### Quy tắc
Nếu $\lim\frac fg$ có dạng $\frac00$ hoặc $\frac\infty\infty$ thì
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$
khi giới hạn bên phải tồn tại. Đây là đạo hàm **riêng từng phần**, không phải quy tắc thương.

### Vì sao đúng
Gần $a$, $f(x)\approx f'(a)(x-a)$ và $g(x)\approx g'(a)(x-a)$. Chia nhau, $(x-a)$ triệt tiêu.

### Các dạng cải trang
- $0\cdot\infty$: viết $f\cdot g=\dfrac f{1/g}$.
- $\infty-\infty$: quy đồng mẫu.
- $1^\infty,\ 0^0,\ \infty^0$: lấy $\ln$, tìm giới hạn của $\ln y$, rồi mũ trả lại.

### Ai lớn nhanh hơn
Áp dụng nhiều lần cho thấy thứ tự: logarit thua lũy thừa, lũy thừa thua hàm mũ. $\dfrac{x^{100}}{e^x}\to0$: hàm mũ luôn thắng, chỉ là đôi khi phải chờ.
# Công thức
- **L'Hôpital**: $\lim\dfrac fg=\lim\dfrac{f'}{g'}$ với dạng $\frac00$, $\frac\infty\infty$.
  ~ Hai người cùng chạy về vạch 0. Ai còn cách vạch bao nhiêu lúc cuối là do tốc độ mỗi người. Vì vậy so tốc độ thay cho so vị trí.
  > \dfrac fg | tỉ số vị trí, đều gần 0 nên không rõ
  > \dfrac{f'}{g'} | tỉ số tốc độ, thường tính được
  + x=0.5[0.01..1/0.01]
  = \frac{e^{2x}-1}{\sin x}=[[(exp(2*x)-1)/sin(x)]] | tại $x=[[x]]$
  = \frac{2e^0}{\cos0}=2 | tỉ số tốc độ tại 0
  # -0.2..1.2 -0.5..5 [x|]: curve exp(2*x)-1 @1; curve sin(x) @2; dot x,exp(2*x)-1 @1; dot x,sin(x) @2
- **Thứ tự tăng trưởng**: $\ln x\ll x^p\ll e^x$ khi $x\to\infty$, $p>0$.
  ~ Rùa, xe đạp và tên lửa. Cho đủ thời gian thì tên lửa ($e^x$) bỏ xa xe đạp ($x^p$), xe đạp bỏ xa rùa ($\ln x$).
  > \ln x | rùa
  > x^p | xe đạp
  > e^x | tên lửa
  + x=5[1..20]
  = [[ln(x)]]\ll[[x*x]]\ll[[exp(x)]] | $\ln x$, $x^2$, $e^x$ tại $x=[[x]]$
  # 0..8 0..60 [x|]: curve ln(x), 0.1, 8 @1; curve x*x @2; curve exp(x) @3
- **Giới hạn cho số e**: $\lim\limits_{x\to\infty}\left(1+\dfrac ax\right)^{bx}=e^{ab}$.
  ~ Lãi 100% một năm, chia ra nhập lãi mỗi tháng, mỗi ngày, mỗi giây. Tiền không tăng vô hạn mà dừng ở $e$ lần gốc.
  > \dfrac ax | lãi mỗi lần, chia nhỏ
  > bx | số lần nhập lãi
  > e^{ab} | mức dừng
  + x=12[1..365]
  = \left(1+\frac1{[[x]]}\right)^{[[x]]}=[[(1+1/x)**x]] | với $a=b=1$; dừng ở 2.7183
  # 0..60 0.5..3 [số lần|gốc × ]: curve (1+1/x)**x, 1, 60; dash 0,2.71828,60,2.71828 @1; dot x,(1+1/x)**x @2
# Ví dụ
**Đề.** Tính $\lim\limits_{x\to0}\dfrac{1-\cos x}{x^2}$ và $\lim\limits_{x\to0^+}x\ln x$.

**Bước 1.** Dạng $\frac00$: $\dfrac{\sin x}{2x}$. Vẫn $\frac00$, làm lần nữa: $\dfrac{\cos x}2\to\dfrac12$.

**Bước 2.** Dạng $0\cdot\infty$: viết $\dfrac{\ln x}{1/x}$, dạng $\frac\infty\infty$.

**Bước 3.** $\dfrac{1/x}{-1/x^2}=-x\to0$.
# Ngoài đời
Lập trình viên so sánh hai thuật toán: một cái chạy $n\ln n$ bước, một cái chạy $n^2$ bước. $\lim\dfrac{n\ln n}{n^2}=\lim\dfrac{\ln n}n=0$. Với một triệu phần tử, cái đầu nhanh hơn khoảng 70 nghìn lần. Đó là lý do hàm sắp xếp có sẵn trong mọi ngôn ngữ thuộc loại $n\ln n$.
# Lỗi hay gặp
- Dùng quy tắc khi không phải dạng vô định. $\lim\limits_{x\to0}\dfrac{x+1}{x+2}=\dfrac12$, không phải 1.
- Dùng quy tắc thương thay vì đạo hàm riêng tử và mẫu.
- Quên mũ trả lại sau khi lấy $\ln$.
- Lặp mãi khi mỗi lần lại phức tạp hơn. Hãy đổi cách viết.
# Câu hỏi
? 1 a=2..9 b=2..9
Tính $\displaystyle\lim_{x\to0}\frac{\sin [[a]]x}{[[b]]x}$.
= a/b
v: lim(x=>sin(a*x)/(b*x),0)
k: Dạng $\frac00$: lấy đạo hàm tử và mẫu.
s: $\dfrac{[[a]]\cos[[a]]x}{[[b]]}\to\dfrac{[[a]]}{[[b]]}\approx[[a/b]]$.
? 1 a=1..5 b=1..5
Tính $\displaystyle\lim_{x\to0}\frac{x+[[a]]}{x+[[2*b]]}$.
= a/(2*b)
v: lim(x=>(x+a)/(x+2*b),0)
k: Kiểm tra dạng vô định trước. Không phải thì thay số.
s: Không phải $\frac00$. Thay $x=0$: $\dfrac{[[a]]}{[[2*b]]}\approx[[a/(2*b)]]$. Dùng L'Hôpital ở đây sẽ ra 1, sai.
? 2 a=2..6
Tính $\displaystyle\lim_{x\to0}\frac{1-\cos [[a]]x}{x^2}$.
= a*a/2
v: lim(x=>2*sin(a*x/2)**2/(x*x),0)
k: Dùng quy tắc hai lần.
s: $\dfrac{[[a]]\sin[[a]]x}{2x}\to\dfrac{[[a*a]]\cos0}2=[[a*a/2]]$.
? 2 a=1..4 b=1..4
Tính $\displaystyle\lim_{x\to\infty}\left(1+\frac{[[a]]}x\right)^{[[b]]x}$.
= exp(a*b)
v: exp(1e6*b*ln(1+a/1e6))
k: Dạng $1^\infty$: lấy logarit.
s: $\ln y=[[b]]x\ln\left(1+\frac{[[a]]}x\right)\to[[a*b]]$. Vậy $y\to e^{[[a*b]]}\approx[[exp(a*b)]]$.
? 2 n=2..5
Tính $\displaystyle\lim_{x\to\infty}\frac{x^{[[n]]}}{e^x}$.
= 0
v: round(1e9*200**n/exp(200))
k: Hàm mũ thắng mọi lũy thừa.
s: Dùng quy tắc $[[n]]$ lần: $\dfrac{[[fact(n)]]}{e^x}\to0$.
? 3 a=2..6
Tính $\displaystyle\lim_{x\to0}\frac{e^{[[a]]x}-1-[[a]]x}{x^2}$.
= a*a/2
v: lim(x=>S(k=>a**k*x**(k-2)/fact(k),2,12),0)
k: Dạng $\frac00$, dùng quy tắc hai lần.
s: $\dfrac{[[a]]e^{[[a]]x}-[[a]]}{2x}\to\dfrac{[[a*a]]}{2}=[[a*a/2]]$.
? 3 a=1..4
Tính $\displaystyle\lim_{x\to0^+}x^{[[a]]x}$.
= 1
v: round(1e3*exp(a*1e-8*ln(1e-8)))/1e3
k: Dạng $0^0$: $\ln y=ax\ln x$.
s: $x\ln x\to0$ nên $\ln y\to0$ và $y\to e^0=1$.
