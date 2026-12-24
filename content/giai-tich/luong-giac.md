time: 25
# Hình dung
Bạn ngồi trên vòng đu quay. Khi vòng quay đều, độ cao của bạn lên rồi xuống, lên rồi xuống, không bao giờ hết.
Hàm sin chính là độ cao đó. Hàm cos là bạn đang lệch sang phải hay sang trái bao nhiêu.
@sim unit-circle {}
# Bài giảng
### Radian: đo góc bằng độ dài
Lấy một sợi dây dài bằng bán kính, dán nó dọc theo vành tròn. Góc ôm lấy đoạn dây đó là **1 radian**. Cả vòng dài $2\pi$ bán kính, nên cả vòng là $2\pi$ radian.
Giải tích luôn dùng radian. Với radian, cung dài đúng bằng bán kính nhân góc, và các đạo hàm sau này không vướng hệ số lạ.

### Vòng tròn đơn vị
Đi trên vòng tròn bán kính 1, xuất phát từ $(1;0)$, ngược chiều kim đồng hồ một góc $\theta$. Bạn dừng ở điểm $(\cos\theta;\ \sin\theta)$. Đó là định nghĩa. Nó đúng cho mọi góc, kể cả góc âm và góc hơn một vòng.
Vì điểm nằm trên vòng tròn, định lý Pythagoras cho ngay $\cos^2\theta+\sin^2\theta=1$.

### Bốn hàm còn lại
$$\tan\theta=\frac{\sin\theta}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta},\quad \sec\theta=\frac1{\cos\theta},\quad \csc\theta=\frac1{\sin\theta}$$
Số $\tan\theta$ là độ dốc của tia tạo góc $\theta$.

### Sóng: biên độ, chu kỳ, pha
Mọi sóng sin có dạng $y=A\sin\big(B(x-C)\big)+D$.
- $|A|$ là **biên độ**: sóng cao bao nhiêu so với đường giữa.
- $\dfrac{2\pi}{|B|}$ là **chu kỳ**: bao lâu thì lặp lại.
- $C$ là độ dời ngang, $D$ là độ cao của đường giữa.
@sim graph {"title":"Vặn một con sóng","f":["a sin(b (x - c)) + d","sin(x)"],"names":["sóng của bạn","sin x"],"params":{"a":["Biên độ A",0,3,0.1,2],"b":["Nhịp B",0.2,4,0.1,1],"c":["Dời ngang C",-3,3,0.1,0],"d":["Đường giữa D",-2,2,0.1,0]},"view":[-7,7,-4,4]}

### Giải phương trình lượng giác
Sin lặp lại, nên phương trình $\sin x=\frac12$ có vô số nghiệm. Tìm nghiệm trong một vòng trước: $x=\frac{\pi}{6}$ và $x=\frac{5\pi}{6}$. Rồi cộng thêm $2k\pi$.
# Công thức
- **Đổi đơn vị**: $180^\circ=\pi$ rad.
  ~ Quay nửa vòng tại chỗ là $180^\circ$. Đi dọc nửa vòng tròn bán kính 1 thì chân đi được đúng $\pi$.
  > 180^\circ | nửa vòng, đo bằng độ
  > \pi | nửa vòng, đo bằng quãng đi trên vòng tròn bán kính 1
  + d=60[0..360/15]
  = [[d]]^\circ=[[d]]\cdot\frac{\pi}{180}=[[d*pi/180]] | rad
  # -1.6..1.6 -1.15..1.15 bare: circle 0,0,1; param cos(t), sin(t), 0, d*pi/180 @2; line 0,0,1,0; line 0,0,cos(d*pi/180),sin(d*pi/180) @1
- **Độ dài cung**: $s=r\theta$ ($\theta$ tính bằng radian).
  ~ Bánh xe bán kính 30 cm quay 2 rad thì xe đi 60 cm. Radian sinh ra để phép nhân gọn như vậy.
  > r | bán kính
  > \theta | góc quay, bằng radian
  > s | quãng đi trên vành
  + r=2[1..3/0.5] th=1.5[0..6/0.5]
  = s=[[r]]\cdot[[th]]=[[r*th]] | độ dài đoạn tô màu
  # -4.4..4.4 -3.2..3.2 bare: circle 0,0,r; param r*cos(t), r*sin(t), 0, th @3; line 0,0,r,0 @1; line 0,0,r*cos(th),r*sin(th) @1
- **Pythagoras**: $\sin^2\theta+\cos^2\theta=1$; chia cho $\cos^2\theta$ được $\tan^2\theta+1=\sec^2\theta$.
  ~ Thang dài 1 mét dựa tường. Bóng dưới đất dài $\cos\theta$, độ cao trên tường là $\sin\theta$. Pythagoras nối hai số đó.
  > \sin^2\theta | bình phương độ cao
  > \cos^2\theta | bình phương bóng dưới đất
  > 1 | bình phương chiều dài thang
  + d=40[0..90/5]
  = [[sin(d*pi/180)**2]]+[[cos(d*pi/180)**2]]=[[1]] | đổi góc nào cũng ra 1
  # -0.3..1.4 -0.1..1.1 bare: line 0,0,cos(d*pi/180),sin(d*pi/180); line 0,0,cos(d*pi/180),0 @2; line cos(d*pi/180),0,cos(d*pi/180),sin(d*pi/180) @1
- **Góc cộng**: $\sin(a+b)=\sin a\cos b+\cos a\sin b$; $\cos(a+b)=\cos a\cos b-\sin a\sin b$.
  ~ Xoay một góc $a$ rồi xoay tiếp góc $b$ thì bằng xoay một lần $a+b$. Công thức này tính tọa độ sau hai lần xoay.
  > \sin a\cos b | phần cao có từ lần xoay đầu
  > \cos a\sin b | phần cao thêm vào do lần xoay sau
  > \sin a\sin b | phần ngang bị mất đi
  + a=30[0..90/15] b=45[0..90/15]
  = \sin([[a]]^\circ+[[b]]^\circ)=[[sin((a+b)*pi/180)]] | tính thẳng
  = [[sin(a*pi/180)*cos(b*pi/180)]]+[[cos(a*pi/180)*sin(b*pi/180)]]=[[sin((a+b)*pi/180)]] | tính theo công thức
  # -1.6..1.6 -1.15..1.15 bare: circle 0,0,1; line 0,0,1,0; line 0,0,cos(a*pi/180),sin(a*pi/180) @1; line 0,0,cos((a+b)*pi/180),sin((a+b)*pi/180) @2
- **Góc đôi**: $\sin2a=2\sin a\cos a$; $\cos2a=1-2\sin^2a$.
  ~ Ném bóng xa nhất ở góc 45 độ. Lý do là quãng bay theo $\sin2a$, số này lớn nhất khi $2a=90^\circ$.
  > 2\sin a\cos a | góc cộng với $b=a$
  > 1-2\sin^2a | góc cộng, rồi đổi cos theo sin
  + a=30[0..90/5]
  = 2\cdot[[sin(a*pi/180)]]\cdot[[cos(a*pi/180)]]=[[sin(2*a*pi/180)]] | $=\sin[[2*a]]^\circ$
  # 0..90 0..1.2 [góc|sin 2a]: curve sin(2*x*pi/180); dot a,sin(2*a*pi/180) @1
- **Chu kỳ** của $\sin(Bx)$: $\dfrac{2\pi}{|B|}$.
  ~ Đu quay chạy nhanh gấp đôi thì mỗi vòng chỉ mất nửa thời gian. $B$ là tốc độ quay.
  > 2\pi | một vòng của $\sin x$
  > |B| | nhanh gấp mấy lần
  + B=2[1..5]
  = \frac{2\pi}{[[B]]}=[[2*pi/B]] | độ dài một nhịp
  # 0..6.5 -1.4..1.4 [x|]: curve sin(x) @2; curve sin(B*x) @1; line 0,-1.2,2*pi/B,-1.2 @3
# Ví dụ
**Đề.** Một vòng đu quay cao nhất 62 m, thấp nhất 2 m, quay một vòng hết 10 phút. Bạn lên ở điểm thấp nhất. Sau 3 phút bạn ở độ cao nào?

**Bước 1.** Đường giữa $D=(62+2)/2=32$. Biên độ $A=(62-2)/2=30$.

**Bước 2.** Nhịp $B=\dfrac{2\pi}{10}=\dfrac{\pi}{5}$.

**Bước 3.** Xuất phát ở đáy nên dùng trừ cos: $h(t)=32-30\cos\left(\dfrac{\pi t}{5}\right)$.

**Bước 4.** $h(3)=32-30\cos(0.6\pi)\approx32+30\cdot0.309=41.3$ m.
# Ngoài đời
Điện lưới Việt Nam có tần số 50 Hz: điện áp là $u(t)=220\sqrt2\,\sin(100\pi t)$. Biên độ khoảng 311 V, chu kỳ $\frac{1}{50}=0.02$ giây.
Nốt La chuẩn là sóng sin 440 lần mỗi giây. Thủy triều, nhịp tim và độ dài ngày trong năm cũng được mô tả bằng sóng.
# Lỗi hay gặp
- Để máy tính ở chế độ độ khi đề dùng radian.
- Viết $\sin(a+b)=\sin a+\sin b$. Thử $a=b=\frac{\pi}{2}$: vế trái 0, vế phải 2.
- Nhầm $\sin^{-1}x$ (hàm ngược) với $\dfrac{1}{\sin x}$.
- Chỉ lấy một nghiệm của $\sin x=c$ trong một vòng. Thường có hai.
# Câu hỏi
? 1 d=30|45|60|120|135|150|210|240|300
Đổi $[[d]]^\circ$ sang radian.
= d*pi/180
v: 2*pi*(d/360)
k: Nửa vòng là $180^\circ=\pi$ rad. Nhân số độ với $\dfrac{\pi}{180}$.
s: $[[d]]\cdot\dfrac{\pi}{180}=[[d/180]]\,\pi\approx[[d*pi/180]]$ rad.
? 1 r=2..9 t=0.5|0.8|1.2|1.5|2
Cung tròn bán kính $[[r]]$ cm ứng với góc $[[t]]$ rad dài bao nhiêu?
= r*t
u: cm
v: I(x=>hypot(-r*sin(x), r*cos(x)), 0, t)
k: Với radian, độ dài cung là $s=r\theta$.
s: $s=[[r]]\cdot[[t]]=[[r*t]]$ cm.
? 2 p=3|5|8|7 h:=p===3?5:p===5?13:17 q:=sqrt(h*h-p*p)
Góc $\theta$ nhọn có $\sin\theta=\dfrac{[[p]]}{[[h]]}$. Tính $\cos\theta$ và $\tan\theta$.
= q/h ; p/q
l: $\cos\theta$ ; $\tan\theta$
v: [cos(asin(p/h)), tan(asin(p/h))]
k: $\sin^2\theta+\cos^2\theta=1$. Góc nhọn có cos dương. $\tan=\sin/\cos$.
s: $\cos\theta=\sqrt{1-\dfrac{[[p*p]]}{[[h*h]]}}=\sqrt{\dfrac{[[h*h-p*p]]}{[[h*h]]}}\approx[[q/h]]$. Suy ra $\tan\theta\approx[[p/q]]$.
? 2 A=2..6 B=2..5 D=-3..3!0
Sóng $y=[[A]]\sin([[B]]x) [[+D]]$ có giá trị lớn nhất và chu kỳ bằng bao nhiêu?
= A+D ; 2*pi/B
l: Lớn nhất ; Chu kỳ
v: [max(x=>A*sin(B*x)+D,0,2*pi), 2*(root(x=>sin(B*x),0.6*pi/B,1.4*pi/B))]
k: Sin nằm giữa $-1$ và $1$. Chu kỳ là $\dfrac{2\pi}{B}$.
s: Lớn nhất khi sin bằng 1: $[[A]] [[+D]]=[[A+D]]$. Chu kỳ $\dfrac{2\pi}{[[B]]}\approx[[2*pi/B]]$.
? 2
Số nào bằng $\cos2a$ khi $\sin a=\dfrac13$?
* $\dfrac79$
- $\dfrac23$
- $\dfrac89$
- $\dfrac{2\sqrt2}{3}$
v: near(cos(2*asin(1/3)),7/9)
k: $\cos2a=1-2\sin^2a$.
s: $1-2\cdot\dfrac19=\dfrac79$.
? 3 c=0.2|0.3|0.4|0.6|0.7
Tìm hai nghiệm của $\sin x=[[c]]$ trong khoảng $(0;\ 2\pi)$, nghiệm nhỏ trước.
= asin(c) ; pi-asin(c)
l: $x_1$ ; $x_2$
v: [root(x=>sin(x)-c,0,pi/2), root(x=>sin(x)-c,pi/2,pi)]
k: Hai điểm trên vòng tròn có cùng độ cao thì đối xứng qua trục đứng: $x$ và $\pi-x$.
s: $x_1=\arcsin[[c]]\approx[[asin(c)]]$. $x_2=\pi-x_1\approx[[pi-asin(c)]]$.
? 3 m=10..20 A=2..6 t=1..11!3,6,9
Mực nước một cảng dao động đều quanh $[[m]]$ m với biên độ $[[A]]$ m, chu kỳ 12 giờ, cao nhất lúc $t=0$. Mực nước lúc $t=[[t]]$ giờ là bao nhiêu?
= m+A*cos(pi*t/6)
u: m
v: ode((x,y)=>[y[1],-((pi/6)**2)*(y[0]-m)],0,[m+A,0],t)[0]
k: Bắt đầu ở đỉnh thì dùng cos: $h(t)=D+A\cos\left(\dfrac{2\pi}{T}t\right)$.
s: $h(t)=[[m]]+[[A]]\cos\left(\dfrac{\pi t}{6}\right)$. Thay $t=[[t]]$: $h\approx[[m+A*cos(pi*t/6)]]$ m.
