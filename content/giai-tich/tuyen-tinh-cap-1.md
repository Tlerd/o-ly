time: 20
# Hình dung
Vế trái $y'+py$ **gần giống** đạo hàm của một tích, chỉ thiếu một chút. Nhân cả phương trình với đúng một hàm, nó **thành** đạo hàm của một tích. Rồi chỉ việc tích phân. Hàm đó gọi là **thừa số tích phân**, như con ốc cuối cùng làm cả cái máy khớp vào nhau.
@sim slope-field {"f":"sin(t) - y","y":3,"view":[-0.5,14,-2,4],"title":"y' + y = sin t: mọi đường nhập vào cùng một nhịp"}
# Bài giảng
### Dạng chuẩn
$$y'+p(x)y=q(x)$$
Hệ số của $y'$ phải bằng 1. Chưa phải thì chia trước.

### Tìm thừa số
Muốn $\mu y'+\mu py=(\mu y)'=\mu y'+\mu'y$ thì cần $\mu'=\mu p$, nên
$$\mu=e^{\int p\,dx}$$

### Giải
$(\mu y)'=\mu q$, nên $y=\dfrac1\mu\left(\displaystyle\int\mu q\,dx+C\right)$. Hằng số $C$ nằm **trong** ngoặc, rồi mới chia $\mu$.

### Hai phần của nghiệm
Phần có $C$ là phản ứng **tạm thời**, thường tắt dần. Phần còn lại là trạng thái **lâu dài**, do $q$ quyết định.

### Khi nào dùng
Tách biến được thì tách, nhanh hơn. Không tách được mà $y$ và $y'$ chỉ xuất hiện bậc nhất thì dùng cách này. Ví dụ bể pha trộn có thể tích **thay đổi**.
# Công thức
- **Thừa số tích phân**: $\mu(x)=e^{\int p(x)dx}$.
  ~ Hai vế đang rời rạc. Nhân cả hai với một "keo dán" $\mu$ thì vế trái dính lại thành đúng một đạo hàm.
  > p(x) | hệ số đứng trước $y$
  > \mu(x) | keo dán
  + p=2[1..4]
  = \mu=e^{\int[[p]]dx}=e^{[[p]]x} | với $y'+[[p]]y=q$
  = (e^{[[p]]x}y)'=e^{[[p]]x}y'+[[p]]e^{[[p]]x}y | dính thành một cục
- **Nghiệm**: $y=\dfrac1{\mu}\left(\displaystyle\int\mu q\,dx+C\right)$.
  ~ Dán xong thì cộng dồn hai vế, rồi gỡ keo ra bằng cách chia lại cho $\mu$.
  > \int\mu q\,dx | cộng dồn vế phải
  > \dfrac1{\mu} | gỡ keo
  > C | tùy lúc bắt đầu
  + C=3[-4..4]
  = y=e^{-2x}(\int6e^{2x}dx+C)=3[[+C]]e^{-2x} | với $y'+2y=6$; đường nào rồi cũng về 3
  # 0..3 -2..8 [x|y]: curve 3+C*exp(-2*x) @1; dash 0,3,3,3
- **Mạch RL**: $LI'+RI=E\Rightarrow I=\dfrac ER\left(1-e^{-Rt/L}\right)$ nếu $I(0)=0$.
  ~ Bật quạt: dòng điện không lên ngay mà tăng dần, vì cuộn dây "lì". Sau một lúc thì đạt mức ổn định.
  > \dfrac ER | mức ổn định
  > e^{-Rt/L} | phần còn thiếu
  > LI' | cuộn dây chống lại thay đổi
  + L=2[1..5] t=1[0..5/0.5]
  = I=\frac{12}4(1-e^{-4\cdot[[t]]/[[L]]})=[[3*(1-exp(-4*t/L))]] | ampe, $E=12$, $R=4$
  # 0..5 0..3.5 [giây|ampe]: curve 3*(1-exp(-4*x/L)); dash 0,3,5,3 @1; dot t,3*(1-exp(-4*t/L)) @2
# Ví dụ
**Đề.** Giải $xy'+2y=4x^2$ với $y(1)=3$, $x>0$.

**Bước 1.** Chia $x$: $y'+\dfrac2xy=4x$. $\mu=e^{2\ln x}=x^2$.

**Bước 2.** $(x^2y)'=4x^3$, nên $x^2y=x^4+C$.

**Bước 3.** $y(1)=3$: $C=2$. $y=x^2+\dfrac2{x^2}$.
# Ngoài đời
Bật đèn có cuộn cảm: dòng điện không nhảy ngay lên mức cuối mà bò lên theo $1-e^{-Rt/L}$. Tỉ số $\dfrac LR$ là hằng số thời gian. Sau 3 lần khoảng đó, dòng đạt 95%. Kỹ sư nhìn con số này để biết rơ le đóng mất bao lâu, và cần chờ bao lâu mới an toàn để ngắt.
# Lỗi hay gặp
- Quên đưa hệ số của $y'$ về 1.
- Quên nhân $\mu$ vào vế phải.
- Đặt $C$ sau khi đã chia $\mu$.
- Không rút gọn $e^{2\ln x}=x^2$.
# Câu hỏi
? 1 n=2..5
Thừa số tích phân của $xy'+[[n]]y=x^3$ ($x>0$) là gì?
* $x^{[[n]]}$
- $e^{[[n]]x}$
- $[[n]]\ln x$
- $x^{-[[n]]}$
v: near(D(x=>x**n,2)/2**n,n/2)
k: Đưa về dạng chuẩn rồi lấy $e^{\int p}$.
s: $p=\dfrac{[[n]]}x$. $\mu=e^{[[n]]\ln x}=x^{[[n]]}$.
? 1 a=1..4 b=1..9 t=1|0.5
$y'+[[a]]y=[[a*b]]$, $y(0)=0$. Tính $y([[t]])$.
= b*(1-exp(-a*t))
v: ode((x,y)=>a*b-a*y,0,0,t)
k: $\mu=e^{ax}$, hoặc tách biến.
s: $y=[[b]](1-e^{-[[a]]x})$. $y([[t]])\approx[[b*(1-exp(-a*t))]]$.
? 2 a=2..5 c=1..4
$y'+[[a]]y=e^{-x}$, $y(0)=[[c]]$. Tính $y(1)$.
= exp(-1)/(a-1)+(c-1/(a-1))*exp(-a)
v: ode((x,y)=>exp(-x)-a*y,0,c,1)
k: $\mu=e^{[[a]]x}$, $(\mu y)'=e^{[[a-1]]x}$.
s: $y=\dfrac{e^{-x}}{[[a-1]]}+Ce^{-[[a]]x}$, $C=[[c]]-\dfrac1{[[a-1]]}=[[c-1/(a-1)]]$. $y(1)\approx[[exp(-1)/(a-1)+(c-1/(a-1))*exp(-a)]]$.
? 2 n=1..3 c=2..6
$xy'+[[n]]y=[[n+1]]x$, $y(1)=[[c]]$. Tính $y(2)$.
= 2+(c-1)/2**n
v: ode((x,y)=>(n+1)-n*y/x,1,c,2)
k: $\mu=x^{[[n]]}$.
s: $(x^{[[n]]}y)'=[[n+1]]x^{[[n]]}$, $x^{[[n]]}y=x^{[[n+1]]}+C$, $C=[[c-1]]$. $y(2)=2+\dfrac{[[c-1]]}{[[2**n]]}=[[2+(c-1)/2**n]]$.
? 2 E=6|12|24 R=2|3|4 L=1|2|4 t=0.5|1|2
Mạch RL: $E=[[E]]$ V, $R=[[R]]$ Ω, $L=[[L]]$ H, $I(0)=0$. Tính dòng điện sau $[[t]]$ giây.
= E/R*(1-exp(-R*t/L))
u: A
v: ode((x,i)=>(E-R*i)/L,0,0,t)
k: $LI'+RI=E$.
s: $\dfrac{[[E]]}{[[R]]}\left(1-e^{-[[R*t/L]]}\right)\approx[[E/R*(1-exp(-R*t/L))]]$ A.
? 3 a=1..3 k=2..4
$y'-\dfrac{y}{x}=[[a]]x$, $y(1)=[[k]]$, $x>0$. Tính $y(3)$.
= 9*a+3*(k-a)
v: ode((x,y)=>y/x+a*x,1,k,3)
k: $\mu=\dfrac1x$.
s: $\left(\dfrac yx\right)'=[[a]]$, $y=[[a]]x^2+Cx$, $C=[[k-a]]$. $y(3)=[[9*a]] [[+3*(k-a)]]=[[9*a+3*(k-a)]]$.
? 3 V=100|200 c=0.1|0.2 t=10|20|50
Bể có $[[V]]$ lít nước ngọt. Nước muối $[[c]]$ kg/lít vào 4 lít/phút, hỗn hợp ra 2 lít/phút. Sau $[[t]]$ phút có bao nhiêu kg muối?
= c*((V+2*t)-V*V/(V+2*t))
u: kg
v: ode((x,S)=>4*c-2*S/(V+2*x),0,0,t)
k: Thể tích đổi: $V+2t$, nên $\mu=V+2t$.
s: $S'+\dfrac{2S}{[[V]]+2t}=[[4*c]]$. $(([[V]]+2t)S)'=[[4*c]]([[V]]+2t)$. $S=[[c]]\left([[V+2*t]]-\dfrac{[[V*V]]}{[[V+2*t]]}\right)\approx[[c*((V+2*t)-V*V/(V+2*t))]]$ kg.
