time: 25
# Hình dung
Muốn biết giá một rổ hàng, bạn không cân cả rổ. Bạn xem giá từng món rồi cộng lại.
Giới hạn cũng tách ra được như vậy. Tính từng mảnh, rồi cộng, nhân, chia các kết quả. Chỉ có một mảnh gây rắc rối: khi mẫu số về 0.
@sim limit {"f":"(sqrt(x+4)-2)/x","a":0,"view":[-3,3,-0.2,0.6],"title":"Tử và mẫu cùng về 0, tỉ số lại về 1/4"}
# Bài giảng
### Luật tách mảnh
Nếu $\lim f$ và $\lim g$ đều là số, thì giới hạn của tổng, hiệu, tích bằng tổng, hiệu, tích các giới hạn. Với thương cũng vậy, **miễn là** giới hạn của mẫu khác 0.
Hệ quả: với đa thức, chỉ cần **thay số vào**. Với phân thức có mẫu khác 0, cũng thay số vào.

### Khi gặp $\frac00$
Dạng $\frac00$ nói rằng cả tử và mẫu cùng chứa một thừa số đang về 0. Việc cần làm là lôi thừa số đó ra và rút gọn.
1. **Phân tích nhân tử**: $\dfrac{x^2-9}{x-3}=x+3$.
2. **Nhân liên hợp** khi có căn: $\dfrac{\sqrt{x+4}-2}{x}\cdot\dfrac{\sqrt{x+4}+2}{\sqrt{x+4}+2}=\dfrac{1}{\sqrt{x+4}+2}$.
3. **Quy đồng** khi có phân số trong phân số.

Rút gọn được phép, vì giới hạn không xét đúng điểm $x=a$.

### Khi gặp $\frac{c}{0}$ với $c\ne0$
Đây không phải $\frac00$. Độ lớn sẽ ra vô cực. Xét dấu của mẫu ở từng phía để biết $+\infty$ hay $-\infty$.

### Định lý kẹp
Bạn đi giữa hai người bảo vệ. Cả hai cùng vào một căn phòng, thì bạn cũng phải vào phòng đó.
Nếu $g(x)\le f(x)\le h(x)$ và $g,h$ cùng tiến về $L$, thì $f$ cũng tiến về $L$. Ví dụ $-x^2\le x^2\sin\frac1x\le x^2$, nên $x^2\sin\frac1x\to0$.
@sim graph {"title":"Bị kẹp giữa hai parabol","f":["x^2 sin(1/x)","x^2","0-x^2"],"names":["giữa","trên","dưới"],"view":[-0.6,0.6,-0.25,0.25],"x":0.3}

### Giới hạn quan trọng nhất của lượng giác
Kẹp diện tích hình quạt giữa hai tam giác, ta được
$$\lim_{\theta\to0}\frac{\sin\theta}{\theta}=1$$
Với góc nhỏ tính bằng radian, $\sin\theta$ gần bằng chính $\theta$.
# Công thức
- **Tổng, tích**: $\lim(f\pm g)=\lim f\pm\lim g$; $\lim(fg)=\lim f\cdot\lim g$.
  ~ Cân túi táo gần 2 kg, túi cam gần 3 kg. Cân chung thì gần 5 kg. Giới hạn cũng cộng, trừ, nhân từng phần như vậy.
  > \lim f\pm\lim g | tính riêng rồi cộng hoặc trừ
  > \lim f\cdot\lim g | tính riêng rồi nhân
  + a=2[1..5] b=3[1..5]
  = [[a]]+[[b]]=[[a+b]],\quad[[a]]\cdot[[b]]=[[a*b]] | khi $f\to[[a]]$, $g\to[[b]]$
- **Thương**: $\lim\dfrac fg=\dfrac{\lim f}{\lim g}$ khi $\lim g\ne0$.
  ~ Tiền gần 100 nghìn chia cho gần 4 người thì mỗi người gần 25 nghìn. Chỉ cần số người không tiến về 0.
  > \lim f | tử tiến tới đâu
  > \lim g | mẫu tiến tới đâu, phải khác 0
  + a=100[20..200/20] b=4[1..10]
  = \frac{[[a]]}{[[b]]}=[[a/b]] | chia hai giới hạn
- **Kẹp**: $g\le f\le h$ và $\lim g=\lim h=L$ thì $\lim f=L$.
  ~ Hai chú cảnh sát kẹp một người ở giữa cùng đi vào đồn. Người ở giữa chắc chắn cũng vào đồn.
  > g | người đi dưới
  > h | người đi trên
  > f | người bị kẹp ở giữa
  > L | nơi cả ba tới
  + x=0.5[0.05..1/0.05]
  = -[[x**2]]\le[[x*x*sin(1/x)]]\le[[x**2]] | với $f=x^2\sin\frac1x$
  # -1..1 -1..1 [x|]: curve x*x @2; curve -x*x @1; curve x*x*sin(1/x) @3; dot x,x*x*sin(1/x) @3
- **Lượng giác**: $\displaystyle\lim_{\theta\to0}\frac{\sin\theta}\theta=1$; $\displaystyle\lim_{\theta\to0}\frac{1-\cos\theta}{\theta}=0$.
  ~ Cung tròn rất ngắn trông thẳng như dây cung. Vì thế với góc nhỏ, $\sin\theta$ gần bằng $\theta$.
  > \sin\theta | độ cao của điểm trên vòng tròn
  > \theta | độ dài cung đi được
  > 1-\cos\theta | phần lõm vào, nhỏ hơn cung rất nhiều
  + t=0.8[0.05..1.5/0.05]
  = \frac{[[sin(t)]]}{[[t]]}=[[sin(t)/t]] | kéo góc về 0 thì tiến tới 1
  # -0.3..1.7 -0.15..1.28 bare: circle 0,0,1; line 0,0,1,0; line 0,0,cos(t),sin(t); line cos(t),0,cos(t),sin(t) @1
# Ví dụ
**Đề.** Tính $\displaystyle\lim_{x\to0}\frac{\sin5x}{\sin2x}$.

**Bước 1.** Thay $x=0$ được $\frac00$. Phải làm tiếp.

**Bước 2.** Tạo dạng $\frac{\sin u}{u}$: $\dfrac{\sin5x}{\sin2x}=\dfrac{\sin5x}{5x}\cdot\dfrac{2x}{\sin2x}\cdot\dfrac{5x}{2x}$.

**Bước 3.** Hai phân số đầu tiến về 1. Phân số cuối bằng $\dfrac52$.

**Trả lời.** $\dfrac52$.
# Ngoài đời
Con lắc đồng hồ có phương trình chứa $\sin\theta$, rất khó giải. Kỹ sư thay $\sin\theta$ bằng $\theta$ khi góc nhỏ. Với $\theta=0.1$ rad (khoảng $5.7^\circ$), $\sin0.1\approx0.09983$: sai chưa đến 0.2%. Từ đó có công thức chu kỳ $2\pi\sqrt{l/g}$.
# Lỗi hay gặp
- Tách $\lim\frac fg$ khi mẫu về 0. Luật thương không áp dụng.
- Rút gọn các số hạng thay vì các thừa số: $\dfrac{x+3}{x}\ne3$.
- Dùng $\dfrac{\sin x}{x}\to1$ với góc tính bằng độ.
- Dùng $\dfrac{\sin x}{x}\to1$ khi $x$ không tiến về 0.
# Câu hỏi
? 1 a=1..4 b=-5..5!0 c=2..6 t=1..3
Tính $\displaystyle\lim_{x\to[[t]]}\frac{[[a]]x^2 [[+b]]x}{x+[[c]]}$.
= (a*t*t+b*t)/(t+c)
v: lim(x=>(a*x*x+b*x)/(x+c),t)
k: Mẫu có giới hạn khác 0 thì được thay số trực tiếp.
s: Mẫu: $[[t+c]]\ne0$. Tử: $[[a*t*t+b*t]]$. Kết quả $\dfrac{[[a*t*t+b*t]]}{[[t+c]]}\approx[[(a*t*t+b*t)/(t+c)]]$.
? 1 p=1..6 q=-5..5!0
if: p!==q && p!==-q
Tính $\displaystyle\lim_{x\to[[p]]}\frac{x^2 [[+(-(p+q))]]x [[+(p*q)]]}{x-[[p]]}$.
= p-q
v: lim(x=>(x*x-(p+q)*x+p*q)/(x-p),p)
k: $\frac00$: tử có nhân tử $x-a$. Phân tích rồi rút gọn.
s: Tử $=(x-[[p]])(x [[+(-q)]])$. Còn lại $x [[+(-q)]]\to[[p-q]]$.
? 2 a=2..7
Tính $\displaystyle\lim_{x\to0}\frac{\sqrt{x+[[a*a]]}-[[a]]}{x}$.
= 1/(2*a)
v: lim(x=>(sqrt(x+a*a)-a)/x,0)
k: Có căn và gặp $\frac00$ thì nhân tử và mẫu với biểu thức liên hợp.
s: Nhân liên hợp: $\dfrac{x}{x(\sqrt{x+[[a*a]]}+[[a]])}=\dfrac1{\sqrt{x+[[a*a]]}+[[a]]}\to\dfrac1{[[2*a]]}$.
? 2 a=2..9 b=2..9
if: a!==b
Tính $\displaystyle\lim_{x\to0}\frac{\sin[[a]]x}{[[b]]x}$.
= a/b
v: lim(x=>sin(a*x)/(b*x),0)
k: $\dfrac{\sin u}{u}\to1$ khi $u\to0$. Nhân và chia để tạo đúng $u$.
s: $\dfrac{\sin[[a]]x}{[[a]]x}\cdot\dfrac{[[a]]}{[[b]]}\to\dfrac{[[a]]}{[[b]]}\approx[[a/b]]$.
? 2 a=2..6
Với mọi $x$ gần 0, $[[a]]-x^2\le f(x)\le[[a]]+x^2$. Tính $\displaystyle\lim_{x\to0}f(x)$.
= a
v: (lim(x=>a-x*x,0)+lim(x=>a+x*x,0))/2
k: Định lý kẹp: hai hàm chặn cùng tiến về $L$ thì hàm ở giữa cũng vậy.
s: Cả hai hàm chặn tiến về $[[a]]$, nên $f(x)\to[[a]]$.
? 3 a=2..6
Tính $\displaystyle\lim_{x\to[[a]]}\frac{\frac1x-\frac1{[[a]]}}{x-[[a]]}$.
= -1/(a*a)
v: lim(x=>(1/x-1/a)/(x-a),a)
k: Phân số trong phân số thì quy đồng trước, rồi rút gọn $x-a$.
s: Tử $=\dfrac{[[a]]-x}{[[a]]x}$. Chia cho $x-[[a]]$ được $-\dfrac1{[[a]]x}\to-\dfrac1{[[a*a]]}\approx[[-1/(a*a)]]$.
? 3
Tính $\displaystyle\lim_{x\to2^+}\frac{x-5}{x-2}$.
* $-\infty$
- $+\infty$
- $\dfrac52$
- $0$
v: (2+1e-7-5)/(1e-7) < -1e6
k: Tử tiến về số khác 0, mẫu về 0: kết quả là vô cực. Xét dấu.
s: Tử gần $-3$ (âm). Mẫu dương và rất nhỏ. Thương âm và lớn vô hạn: $-\infty$.
