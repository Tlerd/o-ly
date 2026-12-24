time: 30
# Hình dung
Bạn nhận hóa đơn bằng yên Nhật. Khó ước lượng quá, nên đổi hết sang đồng rồi mới tính. Khi đổi, phải đổi **mọi thứ**: từng món, và cả tờ tiền dùng để trả.
Đổi biến trong tích phân cũng vậy: đổi hàm, đổi $dx$, và đổi cả hai cận.
@sim area {"f":"2x e^(-x^2)","g":"0","a":0,"b":2,"x":0.7,"view":[-0.5,3,-0.2,1.1],"title":"Diện tích dưới 2x·e^(−x²) từ 0 đến 2 bằng diện tích dưới e^(−u) từ 0 đến 4"}
# Bài giảng
### Quy tắc xích đọc ngược
$\big(F(g(x))\big)'=f(g(x))g'(x)$. Vậy khi trong tích phân có một hàm **và đạo hàm của nó** đứng cạnh, đặt $u=g(x)$, $du=g'(x)dx$:
$$\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$$

### Cách chọn $u$
- Thứ nằm trong ngoặc, trong căn, trên mũ, hoặc dưới mẫu.
- Đạo hàm của nó (sai khác một hằng số) phải có sẵn bên ngoài.

### Thiếu hằng số thì sao
$\int x\cos(x^2)dx$: $du=2x\,dx$, nên $x\,dx=\dfrac{du}2$. Hằng số thì chuyển qua lại được. Biến $x$ thì **không** được kéo ra ngoài tích phân.

### Tích phân xác định
Đổi luôn cận: khi $x=a$ thì $u=g(a)$, khi $x=b$ thì $u=g(b)$. Sau đó quên $x$ đi, không cần đổi ngược.

### Khi còn sót x
$\int x\sqrt{x+1}\,dx$: đặt $u=x+1$ thì $x=u-1$. Thay nốt.
# Công thức
- **Đổi biến**: $\displaystyle\int f(g(x))g'(x)\,dx=\int f(u)\,du$.
  ~ Đổi tiền đô sang đồng rồi mới cộng. Cộng xong ra cùng giá trị, miễn là đổi luôn cả đơn vị từng tờ.
  > g(x) | cụm rối, đặt tên lại là $u$
  > g'(x)\,dx | tỉ giá, biến thành $du$
  + k=2[1..5]
  = u=x^2+[[k]],\ du=2x\,dx | với $\int2x(x^2+[[k]])^3dx$
  = \int u^3du=\frac{(x^2+[[k]])^4}4+C | thay lại $u$
- **Đổi cận**: $\displaystyle\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$.
  ~ Đổi sang đồng thì mức đầu và mức cuối cũng phải ghi bằng đồng.
  > g(a) | mức đầu theo đơn vị mới
  > g(b) | mức cuối theo đơn vị mới
  + b=2[1..3/0.5]
  = u=x^2:\ 0\to[[b*b]] | với $\int_0^{[[b]]}2xe^{x^2}dx$
  = \int_0^{[[b*b]]}e^udu=[[exp(b*b)-1]] | không cần đổi về $x$
- **Trong là $ax+b$**: $\displaystyle\int f(ax+b)\,dx=\dfrac1aF(ax+b)+C$.
  ~ Nén đồ thị theo chiều ngang $a$ lần thì diện tích cũng nhỏ đi $a$ lần.
  > ax+b | trong là đường thẳng
  > \dfrac1a | bù lại phần bị nén
  + a=2[1..5]
  = \int\cos([[a]]x)dx=\frac1{[[a]]}\sin([[a]]x)+C | thử lại bằng đạo hàm
  # 0..3.3 -1.3..1.3 [x|]: area cos(x), 0, 1.5708 @2; area cos(a*x), 0, 1.5708/a @1; curve cos(a*x)
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^2x\sqrt{2x^2+1}\,dx$.

**Bước 1.** $u=2x^2+1$, $du=4x\,dx$, nên $x\,dx=\dfrac{du}4$.

**Bước 2.** $x=0\to u=1$; $x=2\to u=9$.

**Bước 3.** $\dfrac14\displaystyle\int_1^9u^{1/2}du=\dfrac14\cdot\dfrac23(27-1)=\dfrac{13}3\approx4.33$.
# Ngoài đời
Bác sĩ X-quang biết tia bị cơ thể hấp thụ theo độ sâu tính bằng cm, còn máy ghi theo thời gian tính bằng mili giây. Muốn cộng liều, họ đổi biến từ thời gian sang độ sâu. Hệ số $du=g'(x)dx$ chính là tốc độ quét của máy. Quên hệ số đó là tính sai liều.
# Lỗi hay gặp
- Đổi biến mà giữ nguyên cận cũ.
- Quên đổi $dx$ thành $du$.
- Để lẫn $x$ và $u$ trong cùng một tích phân.
- Kéo $x$ ra ngoài dấu tích phân để bù phần thiếu.
# Câu hỏi
? 1 a=2..5 b=1..4 n=2..4
Tính $\displaystyle\int_0^1([[a]]x+[[b]])^{[[n]]}\,dx$.
= ((a+b)**(n+1)-b**(n+1))/(a*(n+1))
v: I(x=>(a*x+b)**n,0,1)
k: $u=ax+b$, $dx=\dfrac{du}a$.
s: $\dfrac1{[[a]]}\displaystyle\int_{[[b]]}^{[[a+b]]}u^{[[n]]}du=\dfrac{[[(a+b)**(n+1)]]-[[b**(n+1)]]}{[[a*(n+1)]]}\approx[[((a+b)**(n+1)-b**(n+1))/(a*(n+1))]]$.
? 1
Với $\displaystyle\int x^2\sin(x^3+1)\,dx$, nên đặt $u$ là gì?
* $x^3+1$
- $x^2$
- $\sin(x^3+1)$
- $x^2\sin(x^3+1)$
k: Chọn thứ nằm bên trong, có đạo hàm nằm sẵn bên ngoài.
s: $du=3x^2dx$, và $x^2dx$ có sẵn. Còn $\dfrac13\int\sin u\,du$.
? 2 b=1..3 c=1..5
Tính $\displaystyle\int_0^{[[b]]}\frac{2x}{x^2+[[c]]}\,dx$.
= ln((b*b+c)/c)
v: I(x=>2*x/(x*x+c),0,b)
k: Tử là đạo hàm của mẫu: ra logarit.
s: $u=x^2+[[c]]$: $\displaystyle\int_{[[c]]}^{[[b*b+c]]}\dfrac{du}u=\ln\dfrac{[[b*b+c]]}{[[c]]}\approx[[ln((b*b+c)/c)]]$.
? 2 a=1..4 b=1..2
Tính $\displaystyle\int_0^{[[b]]}xe^{-[[a]]x^2}dx$.
= (1-exp(-a*b*b))/(2*a)
v: I(x=>x*exp(-a*x*x),0,b)
k: $u=-ax^2$, $du=-2ax\,dx$.
s: $\dfrac1{[[2*a]]}\left(1-e^{-[[a*b*b]]}\right)\approx[[(1-exp(-a*b*b))/(2*a)]]$.
? 2 n=2..6
Tính $\displaystyle\int_0^{\pi/2}\sin^{[[n]]}x\cos x\,dx$.
= 1/(n+1)
v: I(x=>sin(x)**n*cos(x),0,pi/2)
k: $u=\sin x$, $du=\cos x\,dx$.
s: $\displaystyle\int_0^1u^{[[n]]}du=\dfrac1{[[n+1]]}\approx[[1/(n+1)]]$.
? 2 p=3..9 a=2..4
Biết $\displaystyle\int_0^{[[2*a]]}f(u)\,du=[[p]]$. Tính $\displaystyle\int_0^2f([[a]]x)\,dx$.
= p/a
v: I(x=>p/(2*a),0,2)
k: $u=ax$, đổi cả cận.
s: $dx=\dfrac{du}{[[a]]}$, cận trên thành $[[2*a]]$. Kết quả $\dfrac{[[p]]}{[[a]]}\approx[[p/a]]$.
? 3 b=3|8|15
Tính $\displaystyle\int_0^{[[b]]}x\sqrt{x+1}\,dx$.
= 2/5*((b+1)**2.5-1)-2/3*((b+1)**1.5-1)
v: I(x=>x*sqrt(x+1),0,b)
k: $u=x+1$, còn sót $x=u-1$.
s: $\displaystyle\int_1^{[[b+1]]}(u-1)\sqrt u\,du=\left[\dfrac25u^{5/2}-\dfrac23u^{3/2}\right]_1^{[[b+1]]}\approx[[2/5*((b+1)**2.5-1)-2/3*((b+1)**1.5-1)]]$.
