time: 30
# Hình dung
Rải một ký cát dọc theo thước kẻ. Chỗ dày, chỗ mỏng. Hỏi "đúng tại vạch 3.000... có bao nhiêu cát?" thì câu trả lời là 0, vì một vạch không có bề rộng. Hỏi "từ vạch 3 đến vạch 4 có bao nhiêu cát?" thì mới có nghĩa.
Biến liên tục cũng vậy: xác suất nằm trên **khoảng**, và là diện tích dưới đường mật độ.
@sim dist {"kind":"uniform","from":2,"to":4}
# Bài giảng
### Mật độ
$f(x)\ge0$ và tổng diện tích bằng 1. Xác suất là diện tích:
$$P(a\le X\le b)=\int_a^bf(x)\,dx$$
$f(x)$ **không phải** xác suất. Nó có thể lớn hơn 1, miễn là diện tích tổng bằng 1. Vì $P(X=a)=0$, dấu $\le$ hay $<$ cho cùng kết quả.

### Phân phối tích lũy
$F(x)=P(X\le x)$ là lượng cát từ đầu thước tới $x$. Nó đi từ 0 lên 1 và không bao giờ giảm. Theo định lý cơ bản của giải tích, $f=F'$.

### Trung bình và phương sai
Trung bình là điểm thăng bằng của thước cát: thay tổng bằng tích phân. Phương sai cũng vậy: $V(X)=E(X^2)-\mu^2$.

### Phân phối đều
Cát rải bằng phẳng từ $a$ đến $b$. Chiều cao phải là $\dfrac1{b-a}$. Xác suất chỉ là tỉ lệ độ dài. Trung bình ở chính giữa.
# Công thức
- **Xác suất**: $P(a\le X\le b)=\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.
  ~ Mưa rải trên đường. Lượng mưa rơi xuống một đoạn là diện tích phía trên đoạn đó. Rơi đúng một điểm thì bằng 0.
  > f(x) | mưa dày cỡ nào tại $x$
  > \int_a^b | gom cả đoạn
  > F(b)-F(a) | gom tới $b$ trừ gom tới $a$
  + a=1[0..2/0.1] b=3[2..6/0.1]
  = P([[a]]\le X\le[[b]])=[[exp(-a/2)-exp(-b/2)]] | với $f=\frac12e^{-x/2}$
  # 0..8 0..0.55 [x|f]: area 0.5*exp(-x/2), a, b @1; curve 0.5*exp(-x/2)
- **Tích lũy**: $F(x)=\displaystyle\int_{-\infty}^xf(u)\,du$, $f(x)=F'(x)$.
  ~ $F$ là nước đã đầy trong thùng tính tới lúc này. $f$ là vòi đang chảy mạnh cỡ nào.
  > F(x) | đã gom được bao nhiêu
  > f(u)\,du | thêm từng chút
  > F'(x) | đang tăng nhanh cỡ nào
  + x=2[0..8/0.1]
  = F([[x]])=1-e^{-[[x/2]]}=[[1-exp(-x/2)]] | với $f=\frac12e^{-x/2}$
  # 0..8 0..1.1 [x|]: area 0.5*exp(-x/2), 0, x @2; curve 0.5*exp(-x/2) @2; curve 1-exp(-x/2) @1; dot x,1-exp(-x/2) @1
- **Trung bình**: $\mu=\displaystyle\int xf(x)\,dx$; $E[h(X)]=\displaystyle\int h(x)f(x)\,dx$.
  ~ Cắt tấm bìa theo hình mật độ rồi đặt lên ngón tay. Chỗ thăng bằng là trung bình.
  > x | vị trí
  > f(x)\,dx | nặng bao nhiêu tại đó
  > h(x) | nếu cần trung bình của thứ khác, thay vào đây
  + b=4[1..8]
  = \mu=\int_0^{[[b]]}x\cdot\frac{2x}{[[b*b]]}dx=\frac23\cdot[[b]]=[[2*b/3]] | với $f=\frac{2x}{[[b*b]]}$
  # -0.4..8.4 -0.3..2.2 [x|f]: area 2*x/(b*b), 0, b @2; curve 2*x/(b*b), 0, b; dot 2*b/3,-0.08 @1
- **Phương sai**: $\sigma^2=\displaystyle\int x^2f(x)\,dx-\mu^2$.
  ~ Trung bình của bình phương trừ bình phương của trung bình, y như trường hợp rời rạc, chỉ thay tổng bằng diện tích.
  > \int x^2f(x)\,dx | trung bình của $X^2$
  > \mu^2 | bình phương trung bình
  + b=4[1..8]
  = \frac{[[b]]^2}{2}-\left(\frac{2\cdot[[b]]}3\right)^2=[[b*b/2-4*b*b/9]] | với $f=\frac{2x}{[[b*b]]}$ trên $[0;[[b]]]$
- **Đều trên $[a,b]$**: $f=\dfrac1{b-a}$, $\mu=\dfrac{a+b}2$, $\sigma^2=\dfrac{(b-a)^2}{12}$.
  ~ Xe buýt cứ 10 phút một chuyến, bạn ra bến lúc bất kỳ. Chờ bao lâu cũng như nhau, trung bình 5 phút.
  > \dfrac1{b-a} | mọi chỗ cao bằng nhau
  > \dfrac{a+b}2 | chính giữa
  > 12 | luôn chia 12 với phân phối đều
  + a=0[0..5] b=10[6..20]
  = \mu=[[(a+b)/2]],\ \sigma=\sqrt{\frac{[[b-a]]^2}{12}}=[[(b-a)/sqrt(12)]] | phút
  # -1..21 0..0.3 [phút|f]: poly a,0,a,1/(b-a),b,1/(b-a),b,0 @1; dash (a+b)/2,0,(a+b)/2,1/(b-a) @2
# Ví dụ
**Đề.** $f(x)=cx^2$ với $0\le x\le3$. Tìm $c$, $P(X>2)$ và trung bình.

**Bước 1.** $\displaystyle\int_0^3cx^2dx=9c=1$, nên $c=\dfrac19$.

**Bước 2.** $P(X>2)=\dfrac19\cdot\dfrac{27-8}3=\dfrac{19}{27}\approx0.704$.

**Bước 3.** $\mu=\dfrac19\cdot\dfrac{81}4=2.25$. Lệch về bên phải, đúng vì mật độ dày ở đó.
# Ngoài đời
Xe buýt cứ 12 phút một chuyến, bạn ra bến lúc bất kỳ. Thời gian chờ là đều trên $[0,12]$: trung bình 6 phút, xác suất chờ quá 9 phút là $\dfrac3{12}=25\%$.
Khi làm tròn số đo tới 0.1, sai số làm tròn gần như đều trên $[-0.05;0.05]$, độ lệch chuẩn $\dfrac{0.1}{\sqrt{12}}\approx0.029$. Phòng thí nghiệm ghi con số này vào bảng sai số.
# Lỗi hay gặp
- Coi $f(a)$ là $P(X=a)$.
- Lấy tích phân ngoài vùng có mật độ.
- Quên trừ $\mu^2$ khi tính phương sai.
- Với biến rời rạc thì $<$ và $\le$ khác nhau. Đừng mang thói quen của biến liên tục sang.
# Câu hỏi
? 1 a=0..3 w=4..10 p=1..2 q=1..2
$X$ đều trên đoạn từ $[[a]]$ đến $[[a+w]]$. Tính $P([[a+p]]\le X\le[[a+p+q]])$.
= q/w
v: I(()=>1/w,a+p,a+p+q)
k: Phân phối đều: xác suất là tỉ lệ độ dài.
s: $\dfrac{[[q]]}{[[w]]}\approx[[q/w]]$.
? 1 b=2..5 n=1..3
$f(x)=cx^{[[n]]}$ với $0\le x\le[[b]]$. Tìm $c$.
= (n+1)/b**(n+1)
v: 1/I(x=>x**n,0,b)
k: Tổng diện tích dưới mật độ bằng 1.
s: $c\cdot\dfrac{[[b]]^{[[n+1]]}}{[[n+1]]}=1$, nên $c=\dfrac{[[n+1]]}{[[b**(n+1)]]}\approx[[(n+1)/b**(n+1)]]$.
? 2 a=0..5 w=2..12
$X$ đều trên đoạn từ $[[a]]$ đến $[[a+w]]$. Tính trung bình và độ lệch chuẩn.
= a+w/2 ; w/sqrt(12)
l: $\mu$ ; $\sigma$
v: [I(x=>x/w,a,a+w),sqrt(I(x=>(x-a-w/2)**2/w,a,a+w))]
k: $\mu=\dfrac{a+b}2$, $\sigma=\dfrac{b-a}{\sqrt{12}}$.
s: $\mu=[[a+w/2]]$, $\sigma=\dfrac{[[w]]}{\sqrt{12}}\approx[[w/sqrt(12)]]$.
? 2 b=2..6
$f(x)=\dfrac{2x}{[[b*b]]}$ với $0\le x\le[[b]]$. Tính trung bình và phương sai.
= 2*b/3 ; b*b/18
l: $\mu$ ; $\sigma^2$
v: [I(x=>x*2*x/b**2,0,b),I(x=>(x-2*b/3)**2*2*x/b**2,0,b)]
k: $\mu=\int xf\,dx$, $\sigma^2=\int x^2f\,dx-\mu^2$.
s: $\mu=\dfrac{2\cdot[[b]]}3\approx[[2*b/3]]$. $E(X^2)=\dfrac{[[b*b]]}2$. $\sigma^2=\dfrac{[[b*b]]}2-\dfrac{[[4*b*b]]}9\approx[[b*b/18]]$.
? 2 k=1..4 x=1..3
$F(x)=1-\dfrac{1}{(1+x)^{[[k]]}}$ với $x\ge0$. Tính mật độ $f([[x]])$.
= k/(1+x)**(k+1)
v: D(t=>1-(1+t)**(-k),x)
k: $f=F'$.
s: $f(x)=\dfrac{[[k]]}{(1+x)^{[[k+1]]}}$, tại $[[x]]$: $[[k/(1+x)**(k+1)]]$.
? 2
$X$ liên tục, $f(2)=1.5$. Phát biểu nào đúng?
* Hoàn toàn có thể, vì mật độ không phải là xác suất
- Không thể, vì xác suất không vượt quá 1
- $P(X=2)=1.5$
- $P(X\le2)=1.5$
v: near(I(()=>1.5,1.5,2.1666666667),1)
k: Chỉ diện tích dưới $f$ mới là xác suất.
s: Ví dụ phân phối đều trên một đoạn dài $\frac23$ có mật độ 1.5 mà diện tích vẫn bằng 1.
? 3 b=2..5 q=0.25|0.5|0.9
$f(x)=\dfrac{3x^2}{[[b**3]]}$ với $0\le x\le[[b]]$. Tìm $x$ sao cho $P(X\le x)=[[q]]$.
= b*cbrt(q)
v: root(x=>I(t=>3*t*t/b**3,0,x)-q,1e-3,b)
k: Tìm $F$ rồi giải $F(x)=q$.
s: $F(x)=\dfrac{x^3}{[[b**3]]}=[[q]]$, nên $x=[[b]]\sqrt[3]{[[q]]}\approx[[b*cbrt(q)]]$.
