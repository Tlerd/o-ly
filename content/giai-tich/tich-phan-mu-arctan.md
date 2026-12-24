time: 25
# Hình dung
Trong bếp có ba cái khuôn: khuôn mũ, khuôn logarit, khuôn lượng giác ngược. Bột nào cũng nhào về một trong ba khuôn. Việc của bạn là nhìn **mẫu số** và **số mũ** để biết lấy khuôn nào.
@sim ftc {"f":"1/(1+t^2)","view":[-0.5,8,-0.4,2],"title":"Cộng dồn 1/(1+t²): đường hồng là arctan, không bao giờ vượt π/2"}
# Bài giảng
### Khuôn mũ
$\displaystyle\int e^{ax}dx=\dfrac1ae^{ax}+C$. Gặp $e^{\text{cái gì đó}}$, đặt $u$ là cái gì đó.

### Khuôn logarit
Tử là đạo hàm của mẫu: $\displaystyle\int\dfrac{u'}udx=\ln|u|+C$. Nhờ khuôn này ta có $\displaystyle\int\tan x\,dx=-\ln|\cos x|+C$.

### Khuôn arctan và arcsin
Mẫu là **tổng** bình phương $a^2+x^2$: arctan. Mẫu là **căn của hiệu** $\sqrt{a^2-x^2}$: arcsin. Phân biệt hai mẫu này là xong một nửa.

### Hoàn thành bình phương
$x^2+4x+13=(x+2)^2+9$. Vậy $\displaystyle\int\dfrac{dx}{x^2+4x+13}=\dfrac13\arctan\dfrac{x+2}3+C$.

### Tử có x và có hằng số
Tách đôi. $\dfrac{2x+3}{x^2+9}=\dfrac{2x}{x^2+9}+\dfrac3{x^2+9}$: phần đầu ra logarit, phần sau ra arctan.
# Công thức
- $\displaystyle\int e^{ax}\,dx=\dfrac{e^{ax}}a+C$; $\displaystyle\int b^x\,dx=\dfrac{b^x}{\ln b}+C$.
  ~ Đạo hàm nhân thêm $a$ ra ngoài, nên đi ngược phải chia cho $a$.
  > \dfrac{e^{ax}}a | chia cho hệ số trong mũ
  > \ln b | với cơ số $b$ thì $a=\ln b$
  + a=1[0.5..2/0.5] b=1[0..2/0.5]
  = \int_0^{[[b]]}e^{[[a]]x}dx=\frac{e^{[[a*b]]}-1}{[[a]]}=[[(exp(a*b)-1)/a]] | diện tích phần tô
  # -0.5..2.2 -0.5..9 [x|]: area exp(a*x), 0, b @1; curve exp(a*x)
- $\displaystyle\int\dfrac{u'}u\,dx=\ln|u|+C$.
  ~ Tử đúng là tốc độ của mẫu. Vậy đây là "tăng bao nhiêu phần của chính nó", cộng dồn thì ra $\ln$.
  > u' | tốc độ của mẫu
  > u | mẫu
  + b=2[0..4]
  = \int_0^{[[b]]}\frac{2x}{x^2+1}dx=\ln[[b*b+1]]=[[ln(b*b+1)]] | $u=x^2+1$
- $\displaystyle\int\dfrac{dx}{a^2+x^2}=\dfrac1a\arctan\dfrac xa+C$.
  ~ Đường cong hình quả đồi này phóng to $a$ lần thì nguyên hàm vẫn là một góc.
  > \dfrac1a | bù lại khi phóng to
  > \dfrac xa | đo theo đơn vị $a$
  + a=2[1..4] b=2[0..6]
  = \frac1{[[a]]}\arctan\frac{[[b]]}{[[a]]}=[[atan(b/a)/a]] | diện tích từ 0 tới $[[b]]$
  # -1..6 -0.1..1.1 [x|]: area 1/(a*a+x*x), 0, b @1; curve 1/(a*a+x*x)
- $\displaystyle\int\dfrac{dx}{\sqrt{a^2-x^2}}=\arcsin\dfrac xa+C$.
  ~ Trên vòng tròn bán kính $a$, đây là góc ứng với độ cao $x$.
  > \sqrt{a^2-x^2} | cạnh còn lại của tam giác
  > \dfrac xa | độ cao so với bán kính
  + a=2[1..3] x=1[0..1]
  = \arcsin\frac{[[x]]}{[[a]]}=[[asin(x/a)]] | rad
  # -3.4..3.4 -0.3..4.2 bare: param a*cos(t), a*sin(t), 0, pi; line -a,0,a,0; line 0,0,sqrt(a*a-x*x),x @1; line sqrt(a*a-x*x),0,sqrt(a*a-x*x),x @2
- $\displaystyle\int\dfrac{dx}{x\sqrt{x^2-a^2}}=\dfrac1a\operatorname{arcsec}\dfrac{|x|}a+C$.
  ~ Cùng họ với hai cái trên: cũng là một góc, lần này $x$ là cạnh huyền và $a$ là cạnh kề.
  > \sqrt{x^2-a^2} | cạnh đối của tam giác
  > \dfrac{|x|}a | cạnh huyền chia cạnh kề
  + a=1[1..3] x=4[3..8]
  = \frac1{[[a]]}\arccos\frac{[[a]]}{[[x]]}=[[acos(a/x)/a]] | arcsec là arccos của số lật ngược
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^3\frac{2x+3}{x^2+9}\,dx$.

**Bước 1.** Tách: $\displaystyle\int_0^3\frac{2x}{x^2+9}dx+\int_0^3\frac{3}{x^2+9}dx$.

**Bước 2.** Phần đầu: $\ln18-\ln9=\ln2$.

**Bước 3.** Phần sau: $3\cdot\dfrac13\arctan1=\dfrac\pi4$.

**Bước 4.** Tổng: $\ln2+\dfrac\pi4\approx1.479$.
# Ngoài đời
Một cái giếng dầu có sản lượng giảm 10% mỗi năm: $q(t)=q_0e^{-0.105t}$. Tổng dầu lấy được trong 20 năm là một tích phân mũ. Công ty tính số đó **trước khi** khoan để biết có lãi không. Dù bơm mãi mãi, tổng cũng không vượt quá $\dfrac{q_0}{0.105}$.
# Lỗi hay gặp
- Quên hệ số $\dfrac1a$ ở khuôn arctan. Khuôn arcsin thì không có hệ số đó.
- Dùng logarit cho $\displaystyle\int\frac{dx}{x^2+1}$. Tử phải là đạo hàm của mẫu mới được.
- Quên trị tuyệt đối trong $\ln|u|$.
- Chia sai khi hoàn thành bình phương.
# Câu hỏi
? 1 a=2..5 b=1..2
Tính $\displaystyle\int_0^{[[b]]}e^{-[[a]]x}dx$.
= (1-exp(-a*b))/a
v: I(x=>exp(-a*x),0,b)
k: $\int e^{kx}dx=\dfrac{e^{kx}}k$.
s: $\dfrac{1-e^{-[[a*b]]}}{[[a]]}\approx[[(1-exp(-a*b))/a]]$.
? 1 a=2..6
Tính $\displaystyle\int_0^{[[a]]}\frac{dx}{x^2+[[a*a]]}$.
= pi/(4*a)
v: I(x=>1/(x*x+a*a),0,a)
k: $\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa$.
s: $\dfrac1{[[a]]}\arctan1=\dfrac\pi{[[4*a]]}\approx[[pi/(4*a)]]$.
? 2 a=2..8
Tính $\displaystyle\int_0^{[[a]]/2}\frac{dx}{\sqrt{[[a*a]]-x^2}}$.
= pi/6
v: I(x=>1/sqrt(a*a-x*x),0,a/2)
k: $\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa$.
s: $\arcsin\dfrac12-0=\dfrac\pi6\approx[[pi/6]]$. Không phụ thuộc $a$.
? 2
$\displaystyle\int\frac{x}{x^2+1}\,dx$ bằng gì?
* $\dfrac12\ln(x^2+1)+C$
- $\arctan x+C$
- $x\arctan x+C$
- $\ln(x^2+1)+C$
v: near(D(x=>0.5*ln(x*x+1),1.3),1.3/(1.3**2+1))
k: Tử tỉ lệ với đạo hàm của mẫu: khuôn logarit.
s: $u=x^2+1$, $du=2x\,dx$, còn $\dfrac12\int\dfrac{du}u$.
? 2 t=1|2 b=2..5
Tính $\displaystyle\int_0^{[[t]]}[[b]]^x\,dx$.
= (b**t-1)/ln(b)
v: I(x=>b**x,0,t)
k: $\int b^xdx=\dfrac{b^x}{\ln b}$.
s: $\dfrac{[[b**t]]-1}{\ln[[b]]}\approx[[(b**t-1)/ln(b)]]$.
? 3 h=1..4 a=2..4
Tính $\displaystyle\int_{-[[h]]}^{[[a-h]]}\frac{dx}{x^2+[[2*h]]x+[[h*h+a*a]]}$.
= pi/(4*a)
v: I(x=>1/(x*x+2*h*x+h*h+a*a),-h,a-h)
k: Hoàn thành bình phương trước.
s: Mẫu là $(x+[[h]])^2+[[a*a]]$. Đặt $u=x+[[h]]$: $\displaystyle\int_0^{[[a]]}\dfrac{du}{u^2+[[a*a]]}=\dfrac\pi{[[4*a]]}\approx[[pi/(4*a)]]$.
? 3 a=1..3 c=1..5
Tính $\displaystyle\int_0^{[[a]]}\frac{2x+[[c]]}{x^2+[[a*a]]}\,dx$.
= ln(2)+c*pi/(4*a)
v: I(x=>(2*x+c)/(x*x+a*a),0,a)
k: Tách thành khuôn logarit và khuôn arctan.
s: $\ln\dfrac{[[2*a*a]]}{[[a*a]]}+\dfrac{[[c]]}{[[a]]}\cdot\dfrac\pi4\approx[[ln(2)+c*pi/(4*a)]]$.
