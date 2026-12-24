time: 35
# Hình dung
Vòi nước chảy vào bể. $f(t)$ là tốc độ chảy, $F(t)$ là lượng nước trong bể. Lượng nước tăng nhanh cỡ nào? Đúng bằng tốc độ chảy của vòi lúc đó.
Nghe hiển nhiên, nhưng câu đó nối hai nửa của giải tích: **tích lũy** và **tốc độ** là hai phép ngược nhau.
@sim ftc
# Bài giảng
### Phần 1: đạo hàm của diện tích
Đặt $F(x)=\displaystyle\int_a^xf(t)\,dt$. Nhích mép phải thêm $h$, ta được thêm một dải mỏng cao $f(x)$, rộng $h$. Diện tích thêm khoảng $f(x)h$. Chia cho $h$:
$$F'(x)=f(x)$$

### Phần 2: cách tính tích phân
Nếu $F'=f$ thì
$$\int_a^bf(x)\,dx=F(b)-F(a)$$
Không cần cộng vô số cột nữa. Chỉ cần tìm một nguyên hàm, thay hai số, trừ. Hằng số $C$ tự triệt tiêu.

### Khi cận là một hàm
$\dfrac d{dx}\displaystyle\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$. Quy tắc xích.

### Định lý về thay đổi tổng cộng
$\displaystyle\int_a^bF'(x)\,dx=F(b)-F(a)$: cộng dồn mọi thay đổi nhỏ thì ra tổng thay đổi. Tích phân tốc độ ra quãng dời. Tích phân lưu lượng ra lượng nước. Tích phân công suất ra năng lượng.

### Hàm chẵn, hàm lẻ
Trên $[-a,a]$: hàm lẻ có hai nửa triệt tiêu nhau, tích phân bằng 0. Hàm chẵn thì lấy gấp đôi nửa bên phải.
# Công thức
- **Phần 1**: $\dfrac d{dx}\displaystyle\int_a^xf(t)\,dt=f(x)$.
  ~ Vòi nước đổ vào bể. Nước trong bể tăng nhanh cỡ nào ngay lúc này? Đúng bằng vòi đang chảy mạnh cỡ nào.
  > \int_a^xf(t)\,dt | nước đã có trong bể
  > f(x) | vòi đang chảy mạnh cỡ nào
  > \dfrac d{dx} | nước tăng nhanh cỡ nào
  + x=2[0.2..4/0.1]
  = A([[x]])=[[x+x*x/4]] | diện tích đã tô
  = A'([[x]])=1+\frac{[[x]]}2=[[1+x/2]] | bằng chiều cao mép phải
  # -0.3..4.5 -0.3..3.6 [t|f]: area 1+x/2, 0, x @2; curve 1+x/2; line x,0,x,1+x/2 @1
- **Phần 2**: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ với $F'=f$.
  ~ Đồng hồ xe lúc đi chỉ 1200 km, lúc về chỉ 1500 km. Quãng đường là hiệu hai số, không cần cộng từng mét.
  > F(b) | đồng hồ lúc cuối
  > F(a) | đồng hồ lúc đầu
  > f(x) | tốc độ ở từng lúc
  + a=1[0..2/0.5] b=3[2..4/0.5]
  = [[b]]^2-[[a]]^2=[[b*b-a*a]] | với $f=2x$, $F=x^2$
  # -0.3..4.5 -0.5..9 [x|f]: area 2*x, a, b @1; curve 2*x
- **Cận là hàm**: $\dfrac d{dx}\displaystyle\int_a^{u(x)}f(t)\,dt=f(u)\,u'$.
  ~ Vẫn là bể nước, nhưng kim thời gian chạy nhanh gấp $u'$ lần. Nước cũng lên nhanh gấp chừng đó.
  > f(u) | vòi mạnh cỡ nào tại mép
  > u' | mép chạy nhanh cỡ nào
  + x=1.2[0.5..2/0.1]
  = \cos([[x]]^2)\cdot2\cdot[[x]]=[[cos(x*x)*2*x]] | với $f=\cos t$, $u=x^2$
- **Thay đổi tổng cộng**: $F(b)=F(a)+\displaystyle\int_a^bF'(x)\,dx$.
  ~ Đầu tháng có 5 triệu. Cộng mọi khoản thu chi trong tháng thì ra số cuối tháng.
  > F(a) | số lúc đầu
  > \int_a^bF'(x)\,dx | cộng dồn mọi thay đổi
  + b=4[0..10]
  = 5+\int_0^{[[b]]}2\,dx=5+[[2*b]]=[[5+2*b]] | mỗi tháng để dành 2 triệu
  # 0..10 0..27 [tháng|triệu]: curve 5+2*x; dash 0,5,10,5 @1; line b,5,b,5+2*b @2; dot b,5+2*b @2
# Ví dụ
**Đề.** Tính $\displaystyle\int_1^4\left(3\sqrt x-\frac2x\right)dx$.

**Bước 1.** Nguyên hàm: $2x^{3/2}-2\ln x$.

**Bước 2.** Tại 4: $16-2\ln4$. Tại 1: $2-0$.

**Bước 3.** Hiệu: $14-2\ln4\approx11.23$.
# Ngoài đời
Đập thủy điện ghi lưu lượng nước vào và ra từng giờ. Lấy tích phân của (vào trừ ra) là biết mực nước hồ thay đổi bao nhiêu mà không cần đo cả lòng hồ. Khi sắp có lũ, người vận hành tính trước tích phân này để quyết định xả bao nhiêu, từ mấy giờ.
# Lỗi hay gặp
- Lấy $F(a)-F(b)$.
- Quên nhân $u'(x)$ khi cận trên là hàm.
- Áp định lý qua chỗ hàm bị vô cùng: $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ không phải $-2$.
- Quên ngoặc khi trừ $F(a)$ có nhiều số hạng.
# Câu hỏi
? 1 a=1..5 b=1..5 t=1..3
Tính $\displaystyle\int_0^{[[t]]}([[3*a]]x^2+[[b]])\,dx$.
= a*t**3+b*t
v: I(x=>3*a*x*x+b,0,t)
k: Tìm nguyên hàm rồi lấy $F(b)-F(a)$.
s: $F=[[a]]x^3+[[b]]x$. $F([[t]])-F(0)=[[a*t**3+b*t]]$.
? 1 c=1..5 x=1..4
$F(x)=\displaystyle\int_1^x\sqrt{t^3+[[c]]}\,dt$. Tính $F'([[x]])$.
= sqrt(x**3+c)
v: D(u=>I(t=>sqrt(t**3+c),1,u),x+1e-9,0.01)
k: Phần 1: $F'(x)=f(x)$.
s: Không cần tính tích phân. $F'([[x]])=\sqrt{[[x**3+c]]}\approx[[sqrt(x**3+c)]]$.
? 2 a=1..3 b=2..5
Tính $\displaystyle\int_{[[a]]}^{[[a*b]]}\frac{dx}x$.
= ln(b)
v: I(x=>1/x,a,a*b)
k: $\int\frac1xdx=\ln|x|$.
s: $\ln[[a*b]]-\ln[[a]]=\ln[[b]]\approx[[ln(b)]]$. Chỉ phụ thuộc tỉ số hai cận.
? 2 x=1..3 n=2..3
$G(x)=\displaystyle\int_0^{x^{[[n]]}}\cos t\,dt$. Tính $G'([[x]])$.
= n*x**(n-1)*cos(x**n)
v: D(u=>sin(u**n),x)
k: Cận là hàm: nhân thêm đạo hàm của cận.
s: $G'(x)=\cos(x^{[[n]]})\cdot[[n]]x^{[[n-1]]}$. Tại $[[x]]$: $\approx[[n*x**(n-1)*cos(x**n)]]$.
? 2 q=20|40|60 r=2..5 T=2..6
Bể có $[[q]]$ lít. Nước chảy vào với tốc độ $[[2*r]]t$ lít/phút. Sau $[[T]]$ phút bể có bao nhiêu lít?
= q+r*T*T
u: lít
v: ode(t=>2*r*t,0,q,T)
k: $F(b)=F(a)+\int_a^bF'$.
s: $[[q]]+\displaystyle\int_0^{[[T]]}[[2*r]]t\,dt=[[q]]+[[r]]\cdot[[T*T]]=[[q+r*T*T]]$ lít.
? 2 a=2..5
Tính $\displaystyle\int_{-[[a]]}^{[[a]]}(x^3\cos x+3x^2)\,dx$.
= 2*a**3
v: I(x=>x**3*cos(x)+3*x*x,-a,a)
k: Hàm lẻ trên khoảng đối xứng có tích phân 0.
s: $x^3\cos x$ là lẻ, bỏ đi. Còn $2\displaystyle\int_0^{[[a]]}3x^2dx=[[2*a**3]]$.
? 3 a=1..4
$F(x)=\displaystyle\int_0^x(t^2-[[a*a]])\,dt$ với $x>0$. $F$ nhỏ nhất tại $x$ nào, và giá trị đó bằng bao nhiêu?
= a ; -2*a**3/3
l: $x$ ; $F$
v: (x=>[x,I(t=>t*t-a*a,0,x)])(argmin(x=>x**3/3-a*a*x,0,8))
k: $F'(x)=f(x)$, nên cực trị của $F$ ở chỗ $f$ đổi dấu.
s: $x^2-[[a*a]]=0$ tại $x=[[a]]$, từ âm sang dương: cực tiểu. $F=\dfrac{[[a**3]]}3-[[a**3]]\approx[[-2*a**3/3]]$.
