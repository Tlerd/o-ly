time: 25
# Hình dung
Ổ bánh mì cong queo có thể tích bao nhiêu? Cắt thành lát mỏng. Mỗi lát gần như một tấm phẳng: diện tích mặt cắt nhân bề dày. Cộng mọi lát lại. Máy chụp CT đo khối u đúng theo cách này.
@sim solid {"title":"Quay y = √x quanh trục x: mỗi lát là một cái đĩa"}
# Bài giảng
### Công thức gốc
$$V=\int_a^bA(x)\,dx$$
$A(x)$ là diện tích mặt cắt tại $x$. Mọi công thức khác chỉ là cách tính $A(x)$.

### Đĩa
Quay miền dưới $y=f(x)$ quanh trục hoành: mặt cắt là hình tròn bán kính $f(x)$, nên $A=\pi f(x)^2$.

### Vòng đệm
Miền nằm giữa hai đường, không chạm trục quay: mặt cắt là vòng đệm có lỗ. $A=\pi(R^2-r^2)$. Chú ý: bình phương **rồi** trừ, không phải trừ rồi bình phương.

### Quay quanh đường khác
Bán kính là khoảng cách tới **trục quay**. Quay quanh $y=-1$ thì bán kính là $f(x)+1$.

### Không phải vật tròn xoay
Kim tự tháp có mặt cắt vuông. Tính cạnh theo chiều cao bằng tam giác đồng dạng, bình phương, rồi tích phân.
# Công thức
- **Lát cắt**: $V=\displaystyle\int_a^bA(x)\,dx$.
- **Đĩa**: $V=\pi\displaystyle\int_a^bf(x)^2\,dx$.
- **Vòng đệm**: $V=\pi\displaystyle\int_a^b[R(x)^2-r(x)^2]\,dx$.
- **Quanh $y=k$**: thay bán kính bằng $|f(x)-k|$.
# Ví dụ
**Đề.** Quay miền giữa $y=x$ và $y=x^2$ quanh trục hoành.

**Bước 1.** Giao điểm $x=0$, $x=1$. Đường $y=x$ ở xa trục hơn.

**Bước 2.** $R=x$, $r=x^2$.

**Bước 3.** $V=\pi\displaystyle\int_0^1(x^2-x^4)dx=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}\approx0.419$.
# Ngoài đời
Máy CT chụp hàng trăm lát ngang qua cơ thể, mỗi lát cách nhau 1 mm. Bác sĩ khoanh khối u trên từng lát, máy đo diện tích rồi nhân 1 mm và cộng lại. Thể tích đó cho biết thuốc có làm khối u nhỏ đi không, chính xác hơn nhiều so với đo đường kính.
# Lỗi hay gặp
- Viết $\pi(R-r)^2$ thay cho $\pi(R^2-r^2)$.
- Quên bình phương hoặc quên $\pi$.
- Quay quanh trục tung mà vẫn tích phân theo $x$ bằng công thức đĩa.
- Dùng khoảng cách tới trục hoành khi trục quay là đường khác.
# Câu hỏi
? 1 b=1..6
Quay miền dưới $y=\sqrt x$, $0\le x\le[[b]]$ quanh trục hoành. Tính thể tích.
= pi*b*b/2
v: I(x=>pi*sqrt(x)**2,0,b)
k: $V=\pi\int f^2dx$.
s: $\pi\displaystyle\int_0^{[[b]]}x\,dx=\dfrac{[[b*b]]\pi}2\approx[[pi*b*b/2]]$.
? 1 r=1..5 h=2..9
Quay đoạn thẳng $y=\dfrac{[[r]]}{[[h]]}x$, $0\le x\le[[h]]$ quanh trục hoành được hình nón. Tính thể tích.
= pi*r*r*h/3
v: I(x=>pi*(r*x/h)**2,0,h)
k: Đĩa bán kính $\dfrac{rx}h$.
s: $\pi\dfrac{[[r*r]]}{[[h*h]]}\cdot\dfrac{[[h]]^3}3=\dfrac{\pi\cdot[[r*r]]\cdot[[h]]}3\approx[[pi*r*r*h/3]]$. Đúng công thức hình nón.
? 2 k=1..4
Quay miền giữa $y=[[k]]x$ và $y=x^2$ quanh trục hoành. Tính thể tích.
= pi*2*k**5/15
v: I(x=>pi*((k*x)**2-x**4),0,k)
k: Vòng đệm: $\pi\int(R^2-r^2)dx$.
s: $\pi\left(\dfrac{[[k*k]]\cdot[[k**3]]}3-\dfrac{[[k**5]]}5\right)=\dfrac{2\cdot[[k**5]]\pi}{15}\approx[[pi*2*k**5/15]]$.
? 2 a=2..6 h=3..12
Kim tự tháp đáy vuông cạnh $[[a]]$, cao $[[h]]$. Tính thể tích bằng lát cắt.
= a*a*h/3
v: I(z=>(a*(1-z/h))**2,0,h)
k: Mặt cắt vuông có cạnh giảm đều theo chiều cao.
s: Ở khoảng cách $t$ từ đỉnh, cạnh $\dfrac{[[a]]t}{[[h]]}$. $\displaystyle\int_0^{[[h]]}\dfrac{[[a*a]]t^2}{[[h*h]]}dt=\dfrac{[[a*a]]\cdot[[h]]}3=[[a*a*h/3]]$.
? 2 b=1..3 k=1..3
Quay miền dưới $y=x^2$, $0\le x\le[[b]]$, trên $y=0$, quanh đường $y=-[[k]]$. Tính thể tích.
= pi*(b**5/5+2*k*b**3/3)
v: I(x=>pi*((x*x+k)**2-k*k),0,b)
k: Bán kính là khoảng cách tới trục quay: $R=x^2+k$, $r=k$.
s: $\pi\displaystyle\int_0^{[[b]]}(x^4+[[2*k]]x^2)dx=\pi\left(\dfrac{[[b**5]]}5+\dfrac{[[2*k*b**3]]}3\right)\approx[[pi*(b**5/5+2*k*b**3/3)]]$.
? 2
Miền giữa $y=2$ và $y=1$ quay quanh trục hoành trên một đoạn dài 1. Thể tích là
* $3\pi$
- $\pi$
- $2\pi$
- $4\pi$
v: near(I(()=>4-1,0,1),3)
k: $\pi(R^2-r^2)$, không phải $\pi(R-r)^2$.
s: $\pi(4-1)=3\pi$. Ống có lỗ bán kính 1.
? 3 r=3..8 h=1..2
Bát hình bán cầu bán kính $[[r]]$ cm chứa nước sâu $[[h]]$ cm. Tính thể tích nước.
= pi*h*h*(r-h/3)
u: cm³
v: I(z=>pi*(r*r-(r-z)**2),0,h)
k: Ở độ cao $z$ từ đáy, bán kính mặt nước là $\sqrt{r^2-(r-z)^2}$.
s: $\pi\displaystyle\int_0^{[[h]]}([[2*r]]z-z^2)dz=\pi\left([[r*h*h]]-\dfrac{[[h**3]]}3\right)\approx[[pi*h*h*(r-h/3)]]$ cm³.
