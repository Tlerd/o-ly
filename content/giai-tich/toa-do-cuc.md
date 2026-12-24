time: 25
# Hình dung
Chỉ đường kiểu bàn cờ: "sang phải 3 ô, lên 4 ô". Chỉ đường kiểu radar: "quay 53 độ, đi thẳng 5 km". Radar, máy bay, tai của bạn đều nghĩ theo kiểu thứ hai: **góc và khoảng cách**. Đó là tọa độ cực.
@sim polar
# Bài giảng
### Đổi qua lại
$x=r\cos\theta$, $y=r\sin\theta$. Ngược lại $r^2=x^2+y^2$, $\tan\theta=\dfrac yx$ (nhớ xem điểm nằm ở góc phần tư nào).
Một điểm có **nhiều** tên: $(r,\theta)$, $(r,\theta+2\pi)$, $(-r,\theta+\pi)$. $r$ âm nghĩa là đi lùi.

### Những đường quen mặt
- $r=a$: đường tròn tâm gốc. $\theta=c$: đường thẳng qua gốc.
- $r=2a\cos\theta$: đường tròn đi qua gốc.
- $r=a(1+\cos\theta)$: hình trái tim (cardioid).
- $r=a\cos n\theta$: hoa hồng, $n$ cánh nếu $n$ lẻ, $2n$ cánh nếu $n$ chẵn.

### Diện tích
Không cắt thành cột mà cắt thành **lát pizza**. Một lát góc $d\theta$ có diện tích $\dfrac12r^2d\theta$:
$$A=\frac12\int_\alpha^\beta r^2\,d\theta$$

Hành tinh dùng đúng công thức này. Trong những khoảng thời gian bằng nhau, nó quét những lát có diện tích bằng nhau.
@video kepler
Giữa hai đường: $\dfrac12\displaystyle\int(r_{ngoài}^2-r_{trong}^2)d\theta$.

### Độ dài
$L=\displaystyle\int\sqrt{r^2+r'^2}\,d\theta$: đi vòng một đoạn $r\,d\theta$ và đi ra một đoạn $dr$, rồi Pythagore.
# Công thức
- **Đổi**: $x=r\cos\theta$, $y=r\sin\theta$, $r^2=x^2+y^2$.
  ~ Chỉ đường kiểu ra-đa: quay về hướng này, đi thẳng từng này mét. Đổi sang bản đồ ô vuông bằng cos và sin.
  > r | đi bao xa
  > \theta | quay bao nhiêu
  > x^2+y^2 | Pythagoras để đổi ngược lại
  + r=3[0..4/0.5] d=50[0..360/10]
  = x=[[r]]\cos[[d]]^\circ=[[r*cos(d*pi/180)]],\ y=[[r]]\sin[[d]]^\circ=[[r*sin(d*pi/180)]] | đổi sang ô vuông
  # -6..6 -4.3..4.3 [x|y]: circle 0,0,r; vec 0,0,r*cos(d*pi/180),r*sin(d*pi/180) @1; dash r*cos(d*pi/180),0,r*cos(d*pi/180),r*sin(d*pi/180) @2
- **Diện tích**: $A=\dfrac12\displaystyle\int_\alpha^\beta r^2\,d\theta$.
  ~ Cắt bánh pizza: mỗi miếng nhọn gần như tam giác, đáy là $r\,d\theta$, cao là $r$. Diện tích là nửa đáy nhân cao.
  > \dfrac12 | miếng nhọn như tam giác
  > r^2\,d\theta | đáy $r\,d\theta$ nhân cao $r$
  + d=90[0..360/15]
  = \frac12\int_0^{[[d]]^\circ}(1+\cos\theta)^2d\theta=[[I((t)=>(1+cos(t))**2,0,d*pi/180)/2]] | phần hình tim đã quét
  # -2.4..3.2 -2..2 bare: param (1+cos(t))*cos(t), (1+cos(t))*sin(t), 0, 6.283; param (1+cos(t))*cos(t), (1+cos(t))*sin(t), 0, d*pi/180 @1; line 0,0,(1+cos(d*pi/180))*cos(d*pi/180),(1+cos(d*pi/180))*sin(d*pi/180) @2
- **Độ dài**: $L=\displaystyle\int_\alpha^\beta\sqrt{r^2+(r')^2}\,d\theta$.
  ~ Vừa quay vừa đi ra xa như đường ốc sên. Mỗi bước có phần quay ngang và phần đi ra, ghép bằng Pythagoras.
  > r^2 | phần quay ngang
  > (r')^2 | phần đi ra xa
  + n=2[0.5..3/0.5]
  = L=\int_0^{[[n*2*pi]]}\sqrt{\theta^2+1}\,d\theta=[[I((t)=>sqrt(t*t+1),0,n*2*pi)]] | đường xoắn $r=\theta$, $[[n]]$ vòng
  # -28..28 -20..20 bare: param t*cos(t), t*sin(t), 0, n*2*pi @1
- **Độ dốc**: coi $x=r\cos\theta$, $y=r\sin\theta$ là tham số theo $\theta$.
  ~ Quên $r$ đi một lát, đổi về $x$ và $y$. Kiến lại bò theo thời gian $\theta$, và ta chia hai tốc độ như cũ.
  > x=r\cos\theta | vị trí ngang theo $\theta$
  > y=r\sin\theta | vị trí dọc theo $\theta$
  + d=60[10..80/10]
  = \frac{dy}{dx}=[[(cos(d*pi/180)+cos(2*d*pi/180))/(0-sin(d*pi/180)-sin(2*d*pi/180))]] | hình tim $r=1+\cos\theta$ tại $[[d]]^\circ$
  # -1.4..3.2 -1.6..1.7 bare: param (1+cos(t))*cos(t), (1+cos(t))*sin(t), 0, 6.283; dot (1+cos(d*pi/180))*cos(d*pi/180),(1+cos(d*pi/180))*sin(d*pi/180) @1
# Ví dụ
**Đề.** Tính diện tích trong hình trái tim $r=1+\cos\theta$.

**Bước 1.** Một vòng: $0\le\theta\le2\pi$.

**Bước 2.** $\dfrac12\displaystyle\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)d\theta$.

**Bước 3.** $\dfrac12(2\pi+0+\pi)=\dfrac{3\pi}2\approx4.71$.
# Ngoài đời
Micro thu âm của ca sĩ có vùng nhạy hình trái tim: $r=1+\cos\theta$. Phía trước nghe rõ nhất, hai bên nghe một nửa, phía sau gần như điếc. Nhờ vậy loa đặt sau micro không bị thu lại và không hú. Hộp micro ghi chữ "cardioid" chính vì phương trình này.
# Lỗi hay gặp
- Quên $\dfrac12$ hoặc quên bình phương $r$.
- Tích phân từ 0 tới $2\pi$ khi đường đã đi hết sau $\pi$, thành ra tính gấp đôi. Ví dụ $r=2\cos\theta$.
- $\theta=\arctan\dfrac yx$ mà không xét góc phần tư.
- Trừ rồi bình phương: $(r_1-r_2)^2$ thay cho $r_1^2-r_2^2$.
# Câu hỏi
? 1 r=2..9 k=30|60|120|150
Đổi điểm cực $r=[[r]]$, $\theta=[[k]]°$ sang tọa độ vuông góc.
= r*cos(k*pi/180) ; r*sin(k*pi/180)
l: $x$ ; $y$
v: mv([[cos(k*pi/180),-sin(k*pi/180)],[sin(k*pi/180),cos(k*pi/180)]],[r,0])
k: $x=r\cos\theta$, $y=r\sin\theta$.
s: $([[r*cos(k*pi/180)]];\ [[r*sin(k*pi/180)]])$.
? 1 a=-5..-1 b=1..5
Đổi điểm $([[a]];[[b]])$ sang tọa độ cực với $r>0$, $0\le\theta<360°$. Tìm $r$ và $\theta$ (độ).
= hypot(a,b) ; 180+atan(b/a)*180/pi
l: $r$ ; $\theta$
v: [norm([a,b]),acos(a/norm([a,b]))*180/pi]
k: Điểm nằm ở góc phần tư thứ hai: cộng 180° vào arctan.
s: $r=\sqrt{[[a*a+b*b]]}\approx[[hypot(a,b)]]$. $\theta=180°+\arctan\dfrac{[[b]]}{[[a]]}\approx[[180+atan(b/a)*180/pi]]°$.
? 2 a=1..5
Tính diện tích trong $r=[[a]](1+\cos\theta)$.
= 1.5*pi*a*a
v: I(t=>(a*(1+cos(t)))**2/2,0,2*pi)
k: $A=\frac12\int r^2d\theta$.
s: $\dfrac{[[a*a]]}2(2\pi+\pi)=\dfrac{3\pi\cdot[[a*a]]}2\approx[[1.5*pi*a*a]]$.
? 2 a=1..5
Tính diện tích trong đường $r=[[2*a]]\cos\theta$.
= pi*a*a
v: I(t=>(2*a*cos(t))**2/2,-pi/2,pi/2)
k: Đường này đi hết một vòng khi $\theta$ chạy một khoảng dài $\pi$.
s: Đây là đường tròn bán kính $[[a]]$: $[[a*a]]\pi\approx[[pi*a*a]]$. Tích phân tới $2\pi$ sẽ ra gấp đôi.
? 2 n=2..7
Hoa $r=\cos([[n]]\theta)$ có bao nhiêu cánh?
= n%2?n:2*n
v: range(0,2*n-1).filter(k=>k%2==0||n%2==0).length
k: $n$ lẻ: $n$ cánh. $n$ chẵn: $2n$ cánh.
s: [[n%2?"Với n lẻ, các cánh có r âm vẽ chồng lên cánh cũ":"Với n chẵn, các cánh có r âm rơi vào chỗ trống"]]: $[[n%2?n:2*n]]$ cánh.
? 3 a=2..5 n=2..4
Tính diện tích **một** cánh của $r=[[a]]\sin([[n]]\theta)$.
= pi*a*a/(4*n)
v: I(t=>(a*sin(n*t))**2/2,0,pi/n)
k: Một cánh nằm giữa hai lần liên tiếp $r=0$.
s: $\dfrac{[[a*a]]}2\displaystyle\int_0^{\pi/[[n]]}\sin^2([[n]]\theta)d\theta=\dfrac{[[a*a]]\pi}{[[4*n]]}\approx[[pi*a*a/(4*n)]]$.
? 3 k=0.1|0.2|0.5 T=1..2
Vỏ ốc $r=e^{[[k]]\theta}$. Tính độ dài từ $\theta=0$ đến $\theta=[[2*T]]\pi$.
= sqrt(1+k*k)/k*(exp(2*k*T*pi)-1)
v: I(t=>hypot(exp(k*t),k*exp(k*t)),0,2*T*pi)
k: $L=\int\sqrt{r^2+r'^2}\,d\theta$.
s: $\sqrt{1+[[k*k]]}\displaystyle\int_0^{[[2*T]]\pi}e^{[[k]]\theta}d\theta\approx[[sqrt(1+k*k)/k*(exp(2*k*T*pi)-1)]]$.
