time: 25
# Hình dung
Vẽ đường đi của con kiến lên giấy thì biết nó đi **qua đâu**, nhưng không biết **lúc nào**. Phương trình tham số cho cả hai: tại giờ $t$, kiến ở $(x(t);y(t))$. Đường đi cắt chính nó, quay vòng, đi ngược cũng không sao.
@sim param
# Bài giảng
### Hai đồng hồ, một đường
Một hàm cho $x$, một hàm cho $y$. Đường tròn $x=\cos t,y=\sin t$ không phải đồ thị hàm số, nhưng viết theo tham số thì gọn. Khử $t$ để tìm phương trình quen thuộc, dùng $\cos^2+\sin^2=1$ hoặc giải $t$ theo $x$.

### Độ dốc
Lên bao nhiêu chia sang ngang bao nhiêu, chia cùng một khoảng $dt$:
$$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$$
$y'=0$: tiếp tuyến ngang. $x'=0$: tiếp tuyến đứng.

### Đạo hàm bậc hai
Bẫy lớn: **không** phải $\dfrac{y''}{x''}$. Phải lấy đạo hàm của độ dốc theo $t$, rồi chia $x'(t)$ lần nữa.

### Tốc độ và độ dài
Tốc độ $\sqrt{x'^2+y'^2}$. Độ dài là tích phân của tốc độ. Diện tích dưới đường: $\displaystyle\int y\,x'dt$.

### Đường cycloid
Điểm sơn trên vành bánh xe lăn: $x=r(t-\sin t)$, $y=r(1-\cos t)$. Một nhịp dài đúng $8r$, diện tích $3\pi r^2$, gấp ba diện tích bánh xe.

### Bánh xe lăn bên trong vành
Bánh nhỏ lăn trong một vành lớn thì điểm trên bánh vẽ ra đường **hypocycloid**. Khi vành lớn gấp bốn lần bánh nhỏ, ta được hình ngôi sao bốn cánh **astroid**: $x=a\cos^3t$, $y=a\sin^3t$. Chiều dài cả vòng đúng bằng $6a$.
@sim param {"x":"3 cos(t)^3","y":"3 sin(t)^3","t1":6.283,"t":1,"view":[-5,5,-3.4,3.4],"title":"Ngôi sao bốn cánh astroid"}
# Công thức
- **Độ dốc**: $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$; **bậc hai**: $\dfrac{d^2y}{dx^2}=\dfrac{\frac d{dt}(dy/dx)}{x'(t)}$.
  ~ Kiến bò trên giấy: mỗi giây sang ngang bao nhiêu, lên cao bao nhiêu. Chia hai tốc độ thì ra độ dốc đường nó bò.
  > y'(t) | mỗi giây lên bao nhiêu
  > x'(t) | mỗi giây sang ngang bao nhiêu
  > \frac d{dt}(dy/dx) | độ dốc đổi nhanh cỡ nào theo thời gian
  + t=0.8[0.1..3/0.1]
  = \frac{dy}{dx}=\frac{2\cos[[t]]}{-3\sin[[t]]}=[[0-2*cos(t)/(3*sin(t))]] | với $x=3\cos t$, $y=2\sin t$
  # -4.4..4.4 -3.1..3.1 [x|y]: param 3*cos(t), 2*sin(t), 0, 6.283; vec 3*cos(t),2*sin(t),3*cos(t)-3*sin(t),2*sin(t) @2; vec 3*cos(t)-3*sin(t),2*sin(t),3*cos(t)-3*sin(t),2*sin(t)+2*cos(t) @1; line 3*cos(t),2*sin(t),3*cos(t)-3*sin(t),2*sin(t)+2*cos(t) @3
- **Độ dài**: $L=\displaystyle\int_{t_1}^{t_2}\sqrt{x'^2+y'^2}\,dt$.
  ~ Đồng hồ công tơ mét của con kiến: cộng dồn tốc độ. Tốc độ lấy từ hai hướng bằng Pythagoras.
  > x'^2 | tốc độ ngang, bình phương
  > y'^2 | tốc độ dọc, bình phương
  > dt | một khoảnh khắc
  + r=2[1..3/0.5] t=3[0..6.2/0.2]
  = \sqrt{[[r]]^2}\cdot[[t]]=[[r*t]] | trên đường tròn bán kính $[[r]]$, tốc độ luôn là $[[r]]$
  # -4.4..4.4 -3.2..3.2 bare: circle 0,0,r; dot r*cos(t),r*sin(t) @1
- **Diện tích**: $A=\displaystyle\int y\,x'\,dt$.
  ~ Quét chổi dọc theo đường: mỗi bước quét một dải cao $y$, rộng bằng bước ngang.
  > y | chiều cao dải
  > x'\,dt | bề rộng dải
  + r=1[0.5..1.5/0.5]
  = A=3\pi\cdot[[r]]^2=[[3*pi*r*r]] | dưới một nhịp của điểm trên vành bánh xe bán kính $[[r]]$
  # -0.5..9.9 -2..5.5 bare: param r*(t-sin(t)), r*(1-cos(t)), 0, 6.283 @1; circle pi*r,r,r; line 0,0,9.6,0
- **Mặt tròn xoay quanh trục hoành**: $S=2\pi\displaystyle\int y\sqrt{x'^2+y'^2}\,dt$.
  ~ Xoay con đường của kiến quanh trục nằm ngang, dán giấy lên. Mỗi vòng giấy bán kính $y$.
  > 2\pi | cùng $y$ thành chu vi
  > \sqrt{x'^2+y'^2}\,dt | bề rộng vòng giấy
  + r=1[1..3/0.5]
  = S=4\pi\cdot[[r]]^2=[[4*pi*r*r]] | xoay nửa đường tròn thì ra mặt cầu
  # -4.4..4.4 -3.2..3.2 bare: param r*cos(t), r*sin(t), 0, pi; param r*cos(t), 0-r*sin(t), 0, pi; param 0.5*r+0.2*r*cos(t), 0.866*r*sin(t), 0, 6.283 @1
# Ví dụ
**Đề.** $x=t^2$, $y=t^3-3t$. Tìm tiếp tuyến ngang và độ dốc tại $t=2$.

**Bước 1.** $x'=2t$, $y'=3t^2-3$.

**Bước 2.** Ngang khi $y'=0$: $t=\pm1$, tại $(1;-2)$ và $(1;2)$.

**Bước 3.** Tại $t=2$: $\dfrac{9}{4}=2.25$.
# Ngoài đời
Phông chữ bạn đang đọc được vẽ bằng đường cong Bézier, một loại đường tham số bậc 2 hoặc bậc 3. Mỗi nét chỉ cần vài điểm điều khiển, máy cho $t$ chạy từ 0 tới 1. Vì là công thức chứ không phải ảnh, phóng to bao nhiêu chữ cũng không vỡ. Pierre Bézier dùng nó để thiết kế thân xe Renault.
# Lỗi hay gặp
- Lấy $\dfrac{x'}{y'}$ thay cho $\dfrac{y'}{x'}$.
- $\dfrac{d^2y}{dx^2}=\dfrac{y''}{x''}$: sai.
- Khử $t$ rồi quên miền: có thể chỉ được một phần đường cong.
- Hai đường **cắt** nhau chưa chắc hai vật **gặp** nhau. Phải cùng $t$.
# Câu hỏi
? 1 a=1..4 b=1..5 t=1..3
$x=[[a]]t^2$, $y=t^3+[[b]]t$. Tính $\dfrac{dy}{dx}$ tại $t=[[t]]$.
= (3*t*t+b)/(2*a*t)
v: D(s=>s**3+b*s,t)/D(s=>a*s*s,t)
k: $\frac{dy}{dx}=\frac{y'}{x'}$.
s: $\dfrac{3\cdot[[t*t]]+[[b]]}{2\cdot[[a]]\cdot[[t]]}\approx[[(3*t*t+b)/(2*a*t)]]$.
? 1 a=2..6 b=2..6
$x=[[a]]\cos t$, $y=[[b]]\sin t$. Đường này là gì?
* Elip $\dfrac{x^2}{[[a*a]]}+\dfrac{y^2}{[[b*b]]}=1$
- Elip $\dfrac{x^2}{[[a*a+7]]}+\dfrac{y^2}{[[b*b+7]]}=1$
- Hyperbol $\dfrac{x^2}{[[a*a]]}-\dfrac{y^2}{[[b*b]]}=1$
- Đường thẳng qua gốc
k: Khử $t$ bằng $\cos^2+\sin^2=1$.
s: $\cos t=\dfrac x{[[a]]}$, $\sin t=\dfrac y{[[b]]}$. Bình phương rồi cộng.
? 2 r=1..5
Bánh xe bán kính $[[r]]$: $x=[[r]](t-\sin t)$, $y=[[r]](1-\cos t)$. Tính độ dài một nhịp ($0\le t\le2\pi$).
= 8*r
v: I(t=>r*hypot(1-cos(t),sin(t)),0,2*pi)
k: $1-\cos t=2\sin^2\frac t2$.
s: Tốc độ $2\cdot[[r]]\sin\frac t2$. $\displaystyle\int_0^{2\pi}[[2*r]]\sin\frac t2dt=[[8*r]]$.
? 2 a=1..3 t=1..3
$x=[[a]]t^2$, $y=t^3$. Tính $\dfrac{d^2y}{dx^2}$ tại $t=[[t]]$.
= 3/(4*a*a*t)
v: D(s=>3*s/(2*a),t)/D(s=>a*s*s,t)
k: Lấy đạo hàm của độ dốc theo $t$ rồi chia $x'$.
s: $\dfrac{dy}{dx}=\dfrac{3t}{[[2*a]]}$. Đạo hàm theo $t$ là $\dfrac3{[[2*a]]}$, chia $x'=[[2*a]]t$: $\approx[[3/(4*a*a*t)]]$.
? 2 v=10..30 g=10 k=30|45|60
Ném vật với tốc độ $[[v]]$ m/s, góc $[[k]]°$, $g=10$. $x=vt\cos\theta$, $y=vt\sin\theta-5t^2$. Tính tầm xa.
= v*v*sin(2*k*pi/180)/10
u: m
v: v*cos(k*pi/180)*root(t=>v*t*sin(k*pi/180)-5*t*t,0.1,9)
k: Chạm đất khi $y=0$, rồi thay vào $x$.
s: $t=\dfrac{v\sin\theta}5$. $x=\dfrac{v^2\sin2\theta}{10}\approx[[v*v*sin(2*k*pi/180)/10]]$ m.
? 3 a=1..5 b=1..5
Tính diện tích trong elip $x=[[a]]\cos t$, $y=[[b]]\sin t$.
= pi*a*b
v: abs(I(t=>b*sin(t)*-a*sin(t),0,2*pi))
k: $A=\left|\int y\,x'dt\right|$.
s: $[[a*b]]\displaystyle\int_0^{2\pi}\sin^2t\,dt=[[a*b]]\pi\approx[[pi*a*b]]$.
? 3 a=1..4 b=2..5
Hai xe: xe A ở $(t;\ [[a]]t)$, xe B ở $([[2*b]]-t;\ [[a*b]])$. Chúng va nhau tại $t$ bằng bao nhiêu?
= b
v: root(t=>t-(2*b-t),0,20)
k: Va chạm cần cùng vị trí tại **cùng** $t$.
s: $t=[[2*b]]-t$ cho $t=[[b]]$. Kiểm tra $y$: $[[a]]\cdot[[b]]=[[a*b]]$, khớp.
