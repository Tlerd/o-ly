time: 25
# Hình dung
Bước một nửa quãng đường tới tường, rồi nửa phần còn lại, rồi nửa nữa. Vô số bước, mà tổng chỉ bằng đúng khoảng cách tới tường. Vậy cộng vô hạn thứ vẫn có thể ra **hữu hạn**, miễn là chúng nhỏ đi đủ nhanh.
@sim ftc {"f":"1/t^2","a":1,"view":[0.5,20,-0.3,1.6],"x":4,"title":"Diện tích dưới 1/t² từ 1: kéo mãi sang phải vẫn không vượt 1"}
# Bài giảng
### Hai kiểu suy rộng
- **Khoảng vô hạn**: $\displaystyle\int_a^\infty f=\lim_{t\to\infty}\int_a^tf$.
- **Hàm vọt lên vô cùng** ở một điểm: lùi lại một chút rồi lấy giới hạn.

Giới hạn hữu hạn thì **hội tụ**. Không thì **phân kỳ**.

### Bài toán chìa khóa
$\displaystyle\int_1^\infty\frac{dx}{x^p}$ hội tụ khi $p>1$, bằng $\dfrac1{p-1}$. Với $p=1$: $\ln t\to\infty$, phân kỳ. $\dfrac1x$ giảm về 0, nhưng **không đủ nhanh**.
Gần 0 thì ngược lại: $\displaystyle\int_0^1\frac{dx}{x^p}$ hội tụ khi $p<1$.

### So sánh
Không tính được thì so: $0\le f\le g$ và $\int g$ hội tụ thì $\int f$ hội tụ. $\int f$ phân kỳ thì $\int g$ phân kỳ. Nhờ vậy biết $\displaystyle\int_1^\infty e^{-x^2}dx$ hội tụ, vì $e^{-x^2}\le e^{-x}$.

### Bẫy giấu giữa đoạn
$\displaystyle\int_{-1}^1\frac{dx}{x^2}$ trông vô hại, nhưng nổ tại 0. Phải tách tại 0. Nó phân kỳ, không phải $-2$.
# Công thức
- $\displaystyle\int_1^\infty\frac{dx}{x^p}=\frac1{p-1}$ khi $p>1$, phân kỳ khi $p\le1$.
- $\displaystyle\int_0^1\frac{dx}{x^p}=\frac1{1-p}$ khi $p<1$, phân kỳ khi $p\ge1$.
- $\displaystyle\int_0^\infty e^{-ax}dx=\frac1a$, $a>0$.
- $\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^2}=\pi$; $\displaystyle\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$.
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^\infty xe^{-2x}dx$.

**Bước 1.** Từng phần: $\displaystyle\int_0^txe^{-2x}dx=\left[-\frac x2e^{-2x}-\frac14e^{-2x}\right]_0^t$.

**Bước 2.** $t\to\infty$: $te^{-2t}\to0$ (L'Hôpital).

**Bước 3.** Kết quả $\dfrac14$.
# Ngoài đời
Muốn tàu bay thoát hẳn Trái Đất phải nâng nó ra vô cực. Lực hút giảm theo $\dfrac1{r^2}$, nên công $\displaystyle\int_R^\infty\frac{GMm}{r^2}dr=\frac{GMm}R$ là **hữu hạn**. Cho nó bằng động năng thì ra vận tốc thoát, khoảng 11.2 km/s. Nếu lực hút giảm theo $\dfrac1r$, tích phân phân kỳ và không ai rời được Trái Đất.
# Lỗi hay gặp
- Nghĩ $f\to0$ là đủ để hội tụ.
- Không để ý điểm nổ giữa đoạn.
- Cộng $\infty-\infty=0$. Mỗi nửa phải hội tụ riêng.
- Lẫn điều kiện của $p$ ở vô cùng với ở 0.
# Câu hỏi
? 1 p=2..6
Tính $\displaystyle\int_1^\infty\frac{dx}{x^{[[p]]}}$.
= 1/(p-1)
v: I(x=>x**-p,1,inf)
k: Hội tụ khi $p>1$, bằng $\frac1{p-1}$.
s: $\lim\limits_{t\to\infty}\dfrac{1-t^{[[1-p]]}}{[[p-1]]}=\dfrac1{[[p-1]]}\approx[[1/(p-1)]]$.
? 1 a=2..9 c=1..9
Tính $\displaystyle\int_0^\infty[[c]]e^{-[[a]]x}dx$.
= c/a
v: I(x=>c*exp(-a*x),0,inf)
k: $\int_0^\infty e^{-ax}dx=\frac1a$.
s: $\dfrac{[[c]]}{[[a]]}\approx[[c/a]]$.
? 1
Tích phân nào **phân kỳ**?
* $\displaystyle\int_1^\infty\frac{dx}{\sqrt x}$
- $\displaystyle\int_1^\infty\frac{dx}{x^2}$
- $\displaystyle\int_0^1\frac{dx}{\sqrt x}$
- $\displaystyle\int_0^\infty e^{-x}dx$
k: Ở vô cùng cần $p>1$, gần 0 cần $p<1$.
s: $p=\frac12$ ở vô cùng: $2\sqrt t\to\infty$.
? 2 b=1..9
Tính $\displaystyle\int_0^{[[b]]}\frac{dx}{\sqrt x}$.
= 2*sqrt(b)
v: I(x=>1/sqrt(x),0,b)
k: Hàm nổ tại 0, nhưng $p=\frac12<1$ nên hội tụ.
s: $\lim\limits_{t\to0^+}\left(2\sqrt{[[b]]}-2\sqrt t\right)=2\sqrt{[[b]]}\approx[[2*sqrt(b)]]$.
? 2 a=1..6
Tính $\displaystyle\int_0^\infty\frac{dx}{x^2+[[a*a]]}$.
= pi/(2*a)
v: I(x=>1/(x*x+a*a),0,inf)
k: arctan tiến tới $\frac\pi2$.
s: $\dfrac1{[[a]]}\cdot\dfrac\pi2\approx[[pi/(2*a)]]$.
? 2 a=1..4 n=1..3
Tính $\displaystyle\int_0^\infty x^{[[n]]}e^{-[[a]]x}dx$.
= fact(n)/a**(n+1)
v: I(x=>x**n*exp(-a*x),0,inf)
k: Từng phần $n$ lần: $\dfrac{n!}{a^{n+1}}$.
s: $\dfrac{[[n]]!}{[[a]]^{[[n+1]]}}=\dfrac{[[fact(n)]]}{[[a**(n+1)]]}\approx[[fact(n)/a**(n+1)]]$.
? 3 p=2..4 e=0.1|0.05|0.01
Tìm $t$ nhỏ nhất để phần đuôi $\displaystyle\int_t^\infty\frac{dx}{x^{[[p]]}}$ không quá $[[e]]$.
= (1/((p-1)*e))**(1/(p-1))
v: root(t=>I(x=>x**-p,t,inf)-e,1,150)
k: Đuôi bằng $\dfrac{t^{1-p}}{p-1}$.
s: $\dfrac1{[[p-1]]t^{[[p-1]]}}=[[e]]$, nên $t=\left(\dfrac1{[[(p-1)*e]]}\right)^{1/[[p-1]]}\approx[[(1/((p-1)*e))**(1/(p-1))]]$.
