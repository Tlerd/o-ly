time: 30
# Hình dung
Bạn biết bán kính bánh pizza dao động thế nào. Vậy **diện tích** bánh dao động thế nào? Diện tích là hàm của bán kính, nên nó cũng ngẫu nhiên, nhưng không cùng dáng. Bán kính lệch đều hai bên thì diện tích lại lệch về phía to.
@sim dist {"kind":"lognormal","from":0,"to":2,"title":"X chuẩn, còn e^X thì có dáng này: lệch phải"}
# Bài giảng
### Biến rời rạc
Chỉ đổi nhãn. $Y=X^2$: xác suất của $y=4$ là xác suất $X=2$ cộng xác suất $X=-2$ (nếu có).

### Biến liên tục
Đổi nhãn chưa đủ, vì thước cát bị **kéo giãn**. Chỗ nào giãn thì cát mỏng đi. Với $y=h(x)$ đơn điệu và $x=u(y)$ là hàm ngược:
$$f_Y(y)=f_X(u(y))\,|u'(y)|$$
Hệ số $|u'(y)|$ là độ giãn, y hệt $du$ trong phép đổi biến tích phân.

### Hàm sinh mômen
$M_X(t)=E(e^{tX})$. Nghe trừu tượng, nhưng nó là một chiếc máy: lấy đạo hàm lần thứ $r$ tại $t=0$ thì rơi ra $E(X^r)$.
Vì sao? $e^{tX}=1+tX+\dfrac{t^2X^2}{2!}+\dots$, và mỗi lần lấy đạo hàm rồi cho $t=0$ thì giữ lại đúng một số hạng.

### Hai tính chất đáng tiền
- **Duy nhất**: hai biến có cùng $M(t)$ thì cùng phân phối. Nó như dấu vân tay.
- **Tổng độc lập thành tích**: $M_{X+Y}=M_XM_Y$. Nhân dễ hơn tích chập nhiều. Nhờ vậy chứng minh được tổng hai Poisson là Poisson chỉ trong một dòng.
# Công thức
- **Đổi biến**: $f_Y(y)=f_X(u(y))\,|u'(y)|$.
  ~ Bột trải đều trên tấm cao su. Kéo giãn chỗ nào thì bột chỗ đó mỏng đi. Phải nhân hệ số giãn để tổng bột không đổi.
  > f_X(u(y)) | bột ở chỗ cũ
  > |u'(y)| | bị kéo giãn hay ép lại bao nhiêu
  + y=0.25[0.02..1/0.01]
  = f_Y([[y]])=1\cdot\frac1{2\sqrt{[[y]]}}=[[1/(2*sqrt(y))]] | $X$ đều trên $[0;1]$, $Y=X^2$: dồn về gần 0
  # 0..1.1 0..5 [y|f]: curve 1/(2*sqrt(x)), 0.005, 1 @1; line 0,1,1,1; dot y,1/(2*sqrt(y)) @2
- **Hàm sinh mômen**: $M_X(t)=E(e^{tX})$, $E(X^r)=M_X^{(r)}(0)$.
  ~ Một file nén chứa mọi mômen. Lấy đạo hàm lần 1 thì xả ra trung bình, lần 2 thì ra $E(X^2)$.
  > e^{tX} | gói tất cả lũy thừa của $X$ vào một chỗ
  > M_X^{(r)}(0) | lấy đạo hàm $r$ lần rồi cho $t=0$
  + p=0.3[0..1/0.1]
  = M=[[1-p]]+[[p]]e^t\Rightarrow M'(0)=[[p]] | biến chỉ nhận 0 hoặc 1: ra đúng trung bình
- **Tuyến tính**: $M_{aX+b}(t)=e^{bt}M_X(at)$; **độc lập**: $M_{X+Y}=M_XM_Y$.
  ~ Cộng hai biến độc lập thì hàm gói chỉ cần nhân. Tính bằng cách khác thì phải làm tích phân rất dài.
  > e^{bt} | dời đi $b$
  > M_X(at) | kéo giãn $a$ lần
  > M_XM_Y | cộng biến thành nhân hàm gói
  + a=2[1..5] b=3[1..5]
  = e^{[[a]](e^t-1)}\cdot e^{[[b]](e^t-1)}=e^{[[a+b]](e^t-1)} | hai Poisson cộng lại là Poisson trung bình $[[a+b]]$
- **Bảng nhỏ**: nhị thức $(1-p+pe^t)^n$; Poisson $e^{\lambda(e^t-1)}$; mũ $\dfrac\lambda{\lambda-t}$; chuẩn $e^{\mu t+\sigma^2t^2/2}$.
  ~ Bảng dấu vân tay. Tính ra hàm gói giống dòng nào thì biến đó thuộc họ của dòng đó.
  > (1-p+pe^t)^n | $n$ lần thử nhân nhau
  > \lambda(e^t-1) | dấu vân tay Poisson
  > \dfrac\lambda{\lambda-t} | dấu vân tay của phân phối mũ
  > \mu t+\sigma^2t^2/2 | số mũ bậc hai là chuẩn
  + n=5[1..10] p=0.4[0..1/0.1]
  = M'(0)=[[n]]\cdot[[p]]=[[n*p]] | từ dòng nhị thức xả ra đúng trung bình $np$
# Ví dụ
**Đề.** $X$ đều trên $[0,2]$, $Y=X^2$. Tìm mật độ của $Y$ và $P(Y<1)$.

**Bước 1.** $x=\sqrt y$, $u'(y)=\dfrac1{2\sqrt y}$, với $0<y\le4$.

**Bước 2.** $f_Y(y)=\dfrac12\cdot\dfrac1{2\sqrt y}=\dfrac1{4\sqrt y}$.

**Bước 3.** $P(Y<1)=\displaystyle\int_0^1\frac{dy}{4\sqrt y}=\frac12$. Đúng bằng $P(X<1)$, như phải thế.
# Ngoài đời
Máy tính chỉ sinh được số ngẫu nhiên đều trên $[0,1]$. Muốn mô phỏng thời gian chờ mũ, lấy $X=-\dfrac{\ln U}\lambda$. Đó là phép đổi biến dùng ngược. Mọi trò chơi, mô phỏng giao thông và dự báo tài chính đều dùng mẹo này. Các mô phỏng trong web này cũng vậy.
# Lỗi hay gặp
- Quên hệ số $|u'(y)|$, nên tổng diện tích không còn bằng 1.
- Quên đổi miền: $x\in[0,2]$ thành $y\in[0,4]$.
- Hàm không đơn điệu mà chỉ tính một nhánh.
- Nhân hàm sinh mômen khi hai biến không độc lập.
- Cho rằng $E(X^2)=(E X)^2$.
# Câu hỏi
? 1 a=0.1|0.2 b=0.2|0.3 c=0.1|0.15
$P(X=-2)=[[a]]$, $P(X=2)=[[b]]$, $P(X=3)=[[c]]$, còn lại $X=0$. Đặt $Y=X^2$. Tính $P(Y=4)$.
= a+b
v: S(i=>[-2,2,3][i]**2==4?[a,b,c][i]:0,0,2)
k: Gom mọi $x$ cho cùng một $y$.
s: $Y=4$ khi $X=-2$ hoặc $X=2$: $[[a]]+[[b]]=[[round((a+b)*100)/100]]$.
? 1 l=2..6
$M_X(t)=e^{[[l]](e^t-1)}$. Tính $E(X)$.
= l
v: D(t=>exp(l*(exp(t)-1)),0)
k: $E(X)=M'(0)$.
s: $M'(t)=[[l]]e^te^{[[l]](e^t-1)}$, tại 0 bằng $[[l]]$. Đây là Poisson.
? 2 b=2..5 q=1..3 y:=q
$X$ đều trên $[0,[[b]]]$, $Y=X^2$. Tính mật độ $f_Y([[y]])$.
if: y<b*b
= 1/(2*b*sqrt(y))
v: D(t=>sqrt(t)/b,y)
k: $f_Y(y)=f_X(\sqrt y)\cdot\dfrac1{2\sqrt y}$.
s: $\dfrac1{[[b]]}\cdot\dfrac1{2\sqrt{[[y]]}}\approx[[1/(2*b*sqrt(y))]]$.
? 2 m=1..5 s=1..3
$M_X(t)=e^{[[m]]t+[[s*s]]t^2/2}$. Tính $E(X^2)$.
= m*m+s*s
v: D2(t=>exp(m*t+s*s*t*t/2),0)
k: $E(X^2)=M''(0)$.
s: Đây là chuẩn với $\mu=[[m]]$, $\sigma^2=[[s*s]]$. $E(X^2)=\mu^2+\sigma^2=[[m*m+s*s]]$.
? 2 a=1..4 b=1..4
$X$, $Y$ độc lập, Poisson với trung bình $[[a]]$ và $[[b]]$. Tính $P(X+Y=2)$.
= pois(2,a+b)
v: S(k=>pois(k,a)*pois(2-k,b),0,2)
k: $M_{X+Y}=M_XM_Y$ cho thấy tổng là Poisson với trung bình cộng lại.
s: $\lambda=[[a+b]]$. $\dfrac{e^{-[[a+b]]}[[a+b]]^2}2\approx[[pois(2,a+b)]]$.
? 2
$U$ đều trên $[0,1]$. Biến nào theo phân phối mũ với $\lambda=2$?
* $-\dfrac12\ln U$
- $-2\ln U$
- $e^{-2U}$
- $2U$
v: near(exp(-2*0.7),1-(1-exp(-1.4)))
k: Tìm $P(X>x)$ và so với $e^{-\lambda x}$.
s: $P(-\frac12\ln U>x)=P(U<e^{-2x})=e^{-2x}$. Đúng dạng mũ với $\lambda=2$.
? 3 l=1|2|3 y=1..3
$X$ mũ với $\lambda=[[l]]$, $Y=\sqrt X$. Tính mật độ $f_Y([[y]]/2)$.
= l*y*exp(-l*y*y/4)
v: D(t=>1-exp(-l*t*t),y/2)
k: $x=y^2$, $|u'(y)|=2y$.
s: $f_Y(y)=[[l]]e^{-[[l]]y^2}\cdot2y$. Tại $y=[[y/2]]$: $\approx[[l*y*exp(-l*y*y/4)]]$. Đây là một phân phối Weibull.
