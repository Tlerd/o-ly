time: 20
# Hình dung
Dọn bàn ăn: chén ra một bên, sách ra một bên. Phương trình tách biến cũng dọn như vậy: mọi thứ có $y$ sang trái, mọi thứ có $x$ sang phải. Dọn xong thì mỗi bên là một tích phân bình thường.
@sim slope-field {"f":"-t/y","y":3,"view":[-0.2,6,0.05,4],"title":"y' = −t/y: dòng chảy theo cung tròn"}
# Bài giảng
### Cách làm
$\dfrac{dy}{dx}=f(x)g(y)$:
1. Tách: $\dfrac{dy}{g(y)}=f(x)\,dx$.
2. Tích phân hai vế, chỉ cần **một** hằng số $C$.
3. Dùng điều kiện đầu tìm $C$ **ngay**, trước khi biến đổi thêm.
4. Giải ra $y$ nếu được.

### Đừng mất nghiệm
Khi chia cho $g(y)$, ta giả sử $g(y)\ne0$. Những $y$ làm $g(y)=0$ là nghiệm hằng, phải kể riêng.

### Bài toán pha trộn
Bể nước muối: lượng muối $S(t)$.
$$S'=\text{muối vào}-\text{muối ra}$$
Muối ra $=\dfrac{S}{\text{thể tích}}\times\text{tốc độ ra}$. Thể tích không đổi thì phương trình tách biến được.

### Rơi có lực cản
$mv'=mg-kv$. Tốc độ tăng dần tới **vận tốc giới hạn** $\dfrac{mg}k$, nơi lực cản cân bằng trọng lực.
# Công thức
- **Tách biến**: $\displaystyle\int\frac{dy}{g(y)}=\int f(x)\,dx+C$.
  ~ Dọn phòng: đồ của $y$ sang một bên, đồ của $x$ sang bên kia. Xong rồi thì cộng dồn từng bên.
  > \frac{dy}{g(y)} | mọi thứ có $y$
  > f(x)\,dx | mọi thứ có $x$
  > C | gộp hằng số về một bên
  + C=1[-3..3]
  = y'=xy\Rightarrow\frac{dy}y=x\,dx\Rightarrow\ln|y|=\frac{x^2}2+c | dọn rồi cộng dồn
  = y=[[C]]e^{x^2/2} | một đường trong cả họ
  # -2.2..2.2 -9..9 [x|y]: curve C*exp(x*x/2) @1; curve exp(x*x/2); curve 0-exp(x*x/2)
- **Dạng tiến về cân bằng**: $y'=k(L-y)\Rightarrow y=L-(L-y_0)e^{-kt}$.
  ~ Tủ lạnh, ly trà, cục pin sạc: càng gần đích càng đi chậm. Phần còn thiếu co lại theo $e^{-kt}$.
  > L | đích đến
  > L-y_0 | lúc đầu còn thiếu bao nhiêu
  > e^{-kt} | phần thiếu còn lại
  + k=0.5[0.1..2/0.1] t=2[0..10/0.5]
  = 100-(100-20)e^{-[[k*t]]}=[[100-80*exp(-k*t)]] | pin $20\%$, sau $[[t]]$ giờ sạc
  # 0..10 0..110 [giờ|%]: curve 100-80*exp(-k*x); dash 0,100,10,100 @1; line t,100-80*exp(-k*t),t,100 @2; dot t,100-80*exp(-k*t) @3
- **Pha trộn, thể tích $V$, dòng $r$, nồng độ vào $c$**: $S=cV+(S_0-cV)e^{-rt/V}$.
  ~ Pha nước chanh: rót nước ngọt vào bình, vòi bên dưới chảy ra. Lâu dần cả bình ngọt y như nước rót vào.
  > cV | lượng đường khi đã đều như nước vào
  > S_0-cV | lúc đầu lệch bao nhiêu
  > e^{-rt/V} | phần nước cũ còn lại
  + t=20[0..100/5]
  = S=20-20e^{-[[t/20]]}=[[20-20*exp(-t/20)]] | gam; bình 100 lít nước lã, vào 5 lít mỗi phút, 0.2 g mỗi lít
  # 0..100 0..23 [phút|gam]: curve 20-20*exp(-x/20); dash 0,20,100,20 @1; dot t,20-20*exp(-t/20) @2
- **Vận tốc giới hạn**: $v_\infty=\dfrac{mg}k$.
  ~ Nhảy dù: rơi càng nhanh, gió cản càng mạnh. Tới lúc gió cản bằng trọng lượng thì tốc độ đứng yên.
  > mg | trọng lượng kéo xuống
  > k | sức cản của gió
  + m=70[40..100/5] k=14[10..140/2]
  = v_\infty=\frac{[[m]]\cdot9.8}{[[k]]}=[[m*9.8/k]] | m/s; mở dù thì $k$ lớn, rơi chậm
  # 0..30 0..70 [giây|m/s]: curve m*9.8/k*(1-exp(-k*x/m)); dash 0,m*9.8/k,30,m*9.8/k @1
# Ví dụ
**Đề.** Bể 100 lít nước ngọt. Nước muối 0.3 kg/lít chảy vào 5 lít/phút, hỗn hợp chảy ra 5 lít/phút. Sau 20 phút có bao nhiêu muối?

**Bước 1.** $S'=1.5-\dfrac{5S}{100}=0.05(30-S)$.

**Bước 2.** $S=30-30e^{-0.05t}$.

**Bước 3.** $S(20)=30(1-e^{-1})\approx19$ kg. Về lâu dài tiến tới 30 kg.
# Ngoài đời
Phòng họp có khí CO₂ tăng vì người thở. Quạt thông gió thay không khí liên tục. Đó chính là bài bể nước muối: "muối" là CO₂. Kỹ sư dùng công thức này để biết phòng 30 người cần quạt cỡ nào thì nồng độ không vượt mức làm mọi người buồn ngủ.
# Lỗi hay gặp
- Thêm $C$ ở cuối cùng thay vì ngay lúc tích phân. $e^{x}+C$ khác $Ce^x$.
- Tách biến khi vế phải là tổng, như $y'=x+y$. Không tách được.
- Quên nghiệm hằng.
- Trong bài pha trộn, quên chia $S$ cho thể tích.
# Câu hỏi
? 1 a=1..3 c=1..5
$y'=[[2*a]]xy$, $y(0)=[[c]]$. Tính $y(1)$.
= c*exp(a)
v: ode((x,y)=>2*a*x*y,0,c,1)
k: $\dfrac{dy}y=[[2*a]]x\,dx$.
s: $\ln y=[[a]]x^2+\ln[[c]]$, $y=[[c]]e^{[[a]]x^2}$. $y(1)\approx[[c*exp(a)]]$.
? 1
Phương trình nào **không** tách biến được?
* $y'=x+y$
- $y'=xy$
- $y'=e^{x+y}$
- $y'=\dfrac xy$
k: Vế phải phải viết được thành $f(x)g(y)$.
s: $e^{x+y}=e^xe^y$ tách được. Tổng $x+y$ thì không.
? 2 r=2..6 t=1..2
$y'=-\dfrac xy$, $y(0)=[[r]]$. Tính $y([[t]])$.
if: r>t
= sqrt(r*r-t*t)
v: ode((x,y)=>-x/y,0,r,t)
k: $y\,dy=-x\,dx$.
s: $x^2+y^2=[[r*r]]$. $y([[t]])=\sqrt{[[r*r-t*t]]}\approx[[sqrt(r*r-t*t)]]$.
? 2 c=1..4 t=1..3
$y'=y^2$, $y(0)=\dfrac1{[[c+t]]}$. Tính $y([[t]])$.
= 1/c
v: ode((x,y)=>y*y,0,1/(c+t),t)
k: $\dfrac{dy}{y^2}=dx$.
s: $-\dfrac1y=x-[[c+t]]$, nên $y=\dfrac1{[[c+t]]-x}$. $y([[t]])=\dfrac1{[[c]]}\approx[[1/c]]$. Nghiệm nổ tại $x=[[c+t]]$.
? 2 V=100|200|500 r=5|10 c=0.1|0.2|0.5 t=10|20|30
Bể $[[V]]$ lít nước ngọt. Nước muối $[[c]]$ kg/lít vào $[[r]]$ lít/phút, hỗn hợp ra cùng tốc độ. Sau $[[t]]$ phút có bao nhiêu kg muối?
= c*V*(1-exp(-r*t/V))
u: kg
v: ode((x,S)=>c*r-r*S/V,0,0,t)
k: $S'=\text{vào}-\text{ra}$, ra $=\dfrac SV r$.
s: $S=[[c*V]]\left(1-e^{-[[r]]t/[[V]]}\right)$. Tại $[[t]]$: $\approx[[c*V*(1-exp(-r*t/V))]]$ kg.
? 3 m=60|80|100 k=10|12|20 t=2|5
Người nhảy dù $[[m]]$ kg rơi từ trạng thái đứng yên, lực cản $[[k]]v$ (N), $g=9.8$. Tính vận tốc giới hạn và vận tốc sau $[[t]]$ giây.
= 9.8*m/k ; 9.8*m/k*(1-exp(-k*t/m))
l: $v_\infty$ ; $v$
u: m/s
v: [root(v=>9.8*m-k*v,0,1000),ode((x,v)=>9.8-k*v/m,0,0,t)]
k: $mv'=mg-kv$, cân bằng khi $v=\dfrac{mg}k$.
s: $v_\infty=\dfrac{9.8\cdot[[m]]}{[[k]]}=[[9.8*m/k]]$. $v=v_\infty\left(1-e^{-[[k/m]]t}\right)\approx[[9.8*m/k*(1-exp(-k*t/m))]]$ m/s.
? 3 h=1|4|9 k=0.1|0.2|0.5
Nước rò khỏi bể theo Torricelli: $h'=-[[k]]\sqrt h$, $h(0)=[[h]]$ m. Sau bao lâu bể cạn?
= 2*sqrt(h)/k
v: I(y=>1/(k*sqrt(y)),0,h)
k: $\dfrac{dh}{\sqrt h}=-k\,dt$.
s: $2\sqrt h=2\sqrt{[[h]]}-[[k]]t$. Cạn khi $t=\dfrac{[[2*sqrt(h)]]}{[[k]]}=[[2*sqrt(h)/k]]$.
