time: 25
# Hình dung
Ba bánh răng ăn khớp. Bánh thứ nhất quay một vòng thì bánh thứ hai quay 3 vòng. Bánh thứ hai quay một vòng thì bánh thứ ba quay 2 vòng. Vậy bánh thứ nhất quay một vòng, bánh thứ ba quay $3\cdot2=6$ vòng.
Các tốc độ nối tiếp nhau thì **nhân** với nhau. Đó là toàn bộ quy tắc xích.
@sim derivative {"f":"sin(x^2)","view":[-3.2,3.2,-5,5],"title":"sin(x²): càng xa gốc, máy trong chạy càng nhanh"}
# Bài giảng
Hàm hợp $y=f(g(x))$ là hai máy nối nhau. Đặt $u=g(x)$ là thứ chạy giữa hai máy. Khi $x$ nhích một chút, $u$ nhích gấp $g'(x)$ lần. Khi $u$ nhích, $y$ nhích gấp $f'(u)$ lần. Vậy
$$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx},\qquad\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$

### Cách làm: bóc hành từ ngoài vào
1. Lớp ngoài cùng là gì? Lấy đạo hàm của nó, **giữ nguyên** bên trong.
2. Nhân với đạo hàm của bên trong.
3. Bên trong còn lớp nữa thì lặp lại.

Ví dụ $y=(3x+1)^5$. Lớp ngoài là mũ 5: $5(3x+1)^4$. Lớp trong cho $3$. Kết quả $15(3x+1)^4$.

### Ba lớp
$y=\sin^2(4x)=[\sin(4x)]^2$. Mũ 2: $2\sin(4x)$. Rồi sin: $\cos(4x)$. Rồi $4x$: $4$. Nhân lại: $8\sin(4x)\cos(4x)$.

### Kết hợp với quy tắc khác
Hỏi "phép tính **cuối cùng** là gì?". Nếu là nhân thì bắt đầu bằng quy tắc tích. Nếu là áp một hàm lên cả cụm thì bắt đầu bằng quy tắc xích.
# Công thức
- **Quy tắc xích**: $[f(g(x))]'=f'(g(x))\,g'(x)$.
- **Leibniz**: $\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}$.
- **Lũy thừa của hàm**: $(u^n)'=nu^{n-1}u'$.
- **Lượng giác**: $(\sin u)'=u'\cos u$; $(\cos u)'=-u'\sin u$; $(\tan u)'=u'\sec^2u$.
- **Căn**: $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.
# Ví dụ
**Đề.** Tính đạo hàm của $y=x\sqrt{x^2+9}$ tại $x=4$.

**Bước 1.** Phép cuối là nhân: $y'=1\cdot\sqrt{x^2+9}+x\cdot(\sqrt{x^2+9})'$.

**Bước 2.** Quy tắc xích: $(\sqrt{x^2+9})'=\dfrac{2x}{2\sqrt{x^2+9}}=\dfrac x{\sqrt{x^2+9}}$.

**Bước 3.** Tại $x=4$: $\sqrt{25}=5$, nên $y'=5+4\cdot\dfrac45=8.2$.
# Ngoài đời
Leo núi, cứ lên 100 m thì nhiệt độ giảm khoảng 0.65 °C. Bạn leo 400 m mỗi giờ. Nhiệt độ quanh bạn đổi $-0.0065\cdot400=-2.6$ °C mỗi giờ.
Máy học dùng quy tắc xích qua hàng trăm lớp để biết cần chỉnh mỗi trọng số về phía nào. Thuật toán đó tên là **lan truyền ngược**.
# Lỗi hay gặp
- Quên nhân với đạo hàm bên trong: $(\sin3x)'$ là $3\cos3x$.
- Thay luôn bên trong bằng đạo hàm của nó: viết $\cos(3)$ thay vì $3\cos(3x)$.
- Nhầm $\sin^2x$ với $\sin(x^2)$.
- Dừng sau hai lớp khi còn lớp thứ ba.
# Câu hỏi
? 1 a=2..5 b=-3..3!0 n=3..5 t=0..1
Cho $f(x)=([[a]]x [[+b]])^{[[n]]}$. Tính $f'([[t]])$.
= n*a*(a*t+b)**(n-1)
v: D(x=>(a*x+b)**n,t)
k: $(u^n)'=nu^{n-1}u'$.
s: $f'(x)=[[n]]([[a]]x [[+b]])^{[[n-1]]}\cdot[[a]]$. Tại $x=[[t]]$: $[[n*a]]\cdot([[a*t+b]])^{[[n-1]]}=[[n*a*(a*t+b)**(n-1)]]$.
? 1 a=2..7
Đạo hàm của $\cos([[a]]x)$ là gì?
* $-[[a]]\sin([[a]]x)$
- $-\sin([[a]]x)$
- $[[a]]\sin([[a]]x)$
- $-\sin([[a]])$
v: near(D(x=>cos(a*x),0.3),-a*sin(a*0.3))
k: Đạo hàm lớp ngoài, giữ bên trong, nhân đạo hàm bên trong.
s: Ngoài: $-\sin([[a]]x)$. Trong: $[[a]]$. Nhân lại.
? 2 a=1..4 c=1..9 t=1..4
Cho $f(x)=\sqrt{[[a]]x^2+[[c]]}$. Tính $f'([[t]])$.
= a*t/sqrt(a*t*t+c)
v: D(x=>sqrt(a*x*x+c),t)
k: $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.
s: $f'(x)=\dfrac{[[2*a]]x}{2\sqrt{[[a]]x^2+[[c]]}}$. Tại $[[t]]$: $\dfrac{[[a*t]]}{\sqrt{[[a*t*t+c]]}}\approx[[a*t/sqrt(a*t*t+c)]]$.
? 2 a=1..5 b=-4..4!0 c=-5..5!0
Biết $g(1)=[[a]]$, $g'(1)=[[b]]$, $f'([[a]])=[[c]]$. Tính $(f\circ g)'(1)$.
= b*c
v: D(x=>c*((a+b*(x-1))-a),1)
k: $(f\circ g)'(x)=f'(g(x))\,g'(x)$. Đạo hàm ngoài lấy tại $g(x)$, không phải tại $x$.
s: $f'(g(1))g'(1)=f'([[a]])\cdot([[b]])=[[c]]\cdot([[b]])=[[b*c]]$.
? 2 r=2..9 v=0.1|0.2|0.5
Bong bóng hình cầu có bán kính $[[r]]$ cm, bán kính đang tăng $[[v]]$ cm/s. Thể tích tăng nhanh cỡ nào?
= 4*pi*r*r*v
u: cm³/s
v: D(t=>4/3*pi*(r+v*t)**3,0)
k: $\dfrac{dV}{dt}=\dfrac{dV}{dr}\cdot\dfrac{dr}{dt}$ với $V=\frac43\pi r^3$.
s: $4\pi r^2\cdot r'=4\pi\cdot[[r*r]]\cdot[[v]]\approx[[4*pi*r*r*v]]$ cm³/s.
? 3 a=2..4 t=0.2|0.3|0.5
Cho $f(x)=\sin^3([[a]]x)$. Tính $f'([[t]])$.
= 3*a*sin(a*t)**2*cos(a*t)
v: D(x=>sin(a*x)**3,t)
k: Ba lớp: mũ 3, sin, rồi $ax$. Nhân ba đạo hàm.
s: $f'(x)=3\sin^2([[a]]x)\cdot\cos([[a]]x)\cdot[[a]]$. Tại $[[t]]$: $\approx[[3*a*sin(a*t)**2*cos(a*t)]]$.
? 3 a=1..3 b=1..3
Cho $f(x)=x^2([[a]]x-[[b]])^4$. Tìm hoành độ $x$ nằm giữa $0$ và $\dfrac{[[b]]}{[[a]]}$ mà tiếp tuyến nằm ngang.
= b/(3*a)
v: argmax(x=>x*x*(a*x-b)**4,0,b/a)
k: Dùng quy tắc tích và quy tắc xích, rồi đặt nhân tử chung và cho $f'=0$.
s: $f'=2x([[a]]x-[[b]])^4+x^2\cdot4\cdot[[a]]([[a]]x-[[b]])^3=2x([[a]]x-[[b]])^3([[3*a]]x-[[b]])$. Nghiệm nằm giữa là $x=\dfrac{[[b]]}{[[3*a]]}\approx[[b/(3*a)]]$.
