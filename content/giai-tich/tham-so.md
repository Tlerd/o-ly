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
# Công thức
- **Độ dốc**: $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$; **bậc hai**: $\dfrac{d^2y}{dx^2}=\dfrac{\frac d{dt}(dy/dx)}{x'(t)}$.
- **Độ dài**: $L=\displaystyle\int_{t_1}^{t_2}\sqrt{x'^2+y'^2}\,dt$.
- **Diện tích**: $A=\displaystyle\int y\,x'\,dt$.
- **Mặt tròn xoay quanh trục hoành**: $S=2\pi\displaystyle\int y\sqrt{x'^2+y'^2}\,dt$.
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
