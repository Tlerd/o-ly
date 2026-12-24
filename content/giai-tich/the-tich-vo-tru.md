time: 20
# Hình dung
Củ hành có nhiều lớp vỏ lồng nhau. Bóc từng lớp, trải phẳng ra: thành một tấm gần như hình chữ nhật. Dài bằng chu vi, cao bằng chiều cao lớp vỏ, dày rất mỏng. Cộng mọi lớp là được cả củ hành.
@story cu-hanh

Giờ tự tay thử:
@sim solid {"f":"2 - x","axis":"y","a":0,"b":2,"n":5,"turn":270,"title":"Quay y = 2 − x quanh trục đứng: các lớp vỏ lồng nhau"}
# Bài giảng
### Một lớp vỏ
Cách trục $x$, cao $f(x)$, dày $dx$. Trải ra: dài $2\pi x$, cao $f(x)$, dày $dx$.
$$V=\int_a^b2\pi x\,f(x)\,dx$$

### Khi nào dùng vỏ, khi nào dùng đĩa
Quay miền $y=f(x)$ quanh **trục tung**. Dùng đĩa phải giải ngược $x$ theo $y$, đôi khi không giải nổi. Dùng vỏ thì giữ nguyên $f(x)$.
Quy tắc nhớ: lát cắt **song song** với trục quay cho vỏ, **vuông góc** với trục quay cho đĩa.

### Trục khác
Quay quanh $x=k$: bán kính là $|x-k|$. Miền giữa hai đường: chiều cao là trên trừ dưới.

### Hai cách phải ra cùng số
Hãy thử cả hai với một bài đơn giản. Đó là cách kiểm tra tốt nhất.
# Công thức
- **Vỏ quanh trục tung**: $V=2\pi\displaystyle\int_a^bx\,f(x)\,dx$.
- **Quanh $x=k$**: $V=2\pi\displaystyle\int_a^b|x-k|\,f(x)\,dx$.
- **Giữa hai đường**: thay $f$ bằng $f-g$.
- **Quanh trục hoành**: $V=2\pi\displaystyle\int_c^dy\,u(y)\,dy$.
# Ví dụ
**Đề.** Quay miền dưới $y=x-x^3$, $0\le x\le1$ quanh trục tung.

**Bước 1.** Muốn dùng đĩa phải giải $y=x-x^3$ theo $x$: rất xấu. Dùng vỏ.

**Bước 2.** $V=2\pi\displaystyle\int_0^1x(x-x^3)dx=2\pi\left(\frac13-\frac15\right)$.

**Bước 3.** $V=\dfrac{4\pi}{15}\approx0.838$.
# Ngoài đời
Dầu chảy trong ống: ở giữa nhanh, sát thành thì gần đứng yên, $v(r)=v_0\left(1-\dfrac{r^2}{R^2}\right)$. Lưu lượng là cộng các vỏ nước lồng nhau: $\displaystyle\int_0^R2\pi r\,v(r)\,dr=\dfrac{\pi R^2v_0}2$. Đúng bằng nửa của "tốc độ ở giữa nhân tiết diện". Mạch máu cũng vậy, nên hẹp mạch một chút là máu tới ít đi rất nhiều.
# Lỗi hay gặp
- Quên thừa số bán kính $x$.
- Dùng cận theo $y$ khi tích phân theo $x$.
- Dùng $\pi$ thay vì $2\pi$.
- Quay quanh $x=k$ mà vẫn lấy bán kính là $x$.
# Câu hỏi
? 1 b=1..4 n=1..3
Quay miền dưới $y=x^{[[n]]}$, $0\le x\le[[b]]$ quanh trục tung. Tính thể tích.
= 2*pi*b**(n+2)/(n+2)
v: pi*b*b*b**n-I(y=>pi*y**(2/n),0,b**n)
k: $V=2\pi\int xf(x)dx$.
s: $2\pi\displaystyle\int_0^{[[b]]}x^{[[n+1]]}dx=\dfrac{2\pi\cdot[[b**(n+2)]]}{[[n+2]]}\approx[[2*pi*b**(n+2)/(n+2)]]$.
? 1
Quay quanh trục tung, lát cắt đứng (song song trục tung) tạo thành hình gì?
* Vỏ trụ
- Đĩa đặc
- Vòng đệm
- Hình nón
k: Lát song song với trục quay cho vỏ, vuông góc cho đĩa.
s: Một đoạn thẳng đứng quay quanh trục đứng vạch ra mặt trụ.
? 2 r=1..5
Dùng vỏ trụ để tính thể tích hình cầu bán kính $[[r]]$.
= 4*pi*r**3/3
v: I(x=>2*pi*x*2*sqrt(abs(r*r-x*x)),0,r)
k: Vỏ cách trục $x$ cao $2\sqrt{r^2-x^2}$.
s: $4\pi\displaystyle\int_0^{[[r]]}x\sqrt{[[r*r]]-x^2}dx=\dfrac{4\pi\cdot[[r**3]]}3\approx[[4*pi*r**3/3]]$.
? 2 k=1..4
Quay miền giữa $y=[[k]]x$ và $y=x^2$ quanh trục tung. Tính thể tích.
= pi*k**4/6
v: I(y=>pi*(y-(y/k)**2),0,k*k)
k: Chiều cao vỏ là trên trừ dưới.
s: $2\pi\displaystyle\int_0^{[[k]]}x([[k]]x-x^2)dx=2\pi\left(\dfrac{[[k**4]]}3-\dfrac{[[k**4]]}4\right)\approx[[pi*k**4/6]]$.
? 2 k=2..5 b=1..2
Quay miền dưới $y=x^2$, $0\le x\le[[b]]$ quanh đường $x=[[k]]$. Tính thể tích.
= 2*pi*(k*b**3/3-b**4/4)
v: I(x=>2*pi*(k-x)*x*x,0,b)
if: k>b
k: Bán kính vỏ là $k-x$.
s: $2\pi\displaystyle\int_0^{[[b]]}([[k]]-x)x^2dx=2\pi\left(\dfrac{[[k*b**3]]}3-\dfrac{[[b**4]]}4\right)\approx[[2*pi*(k*b**3/3-b**4/4)]]$.
? 3 b=1..3
Quay miền dưới $y=e^{-x^2}$, $0\le x\le[[b]]$ quanh trục tung. Tính thể tích.
= pi*(1-exp(-b*b))
v: I(x=>2*pi*x*exp(-x*x),0,b)
k: Thừa số $x$ của vỏ giúp đổi biến được.
s: $u=x^2$: $\pi\displaystyle\int_0^{[[b*b]]}e^{-u}du=\pi(1-e^{-[[b*b]]})\approx[[pi*(1-exp(-b*b))]]$. Dùng đĩa thì khó hơn nhiều.
? 3 R=2..6 v=1..5
Chất lỏng chảy trong ống bán kính $[[R]]$ cm với tốc độ $v(r)=[[v]]\left(1-\dfrac{r^2}{[[R*R]]}\right)$ cm/s. Tính lưu lượng.
= pi*R*R*v/2
u: cm³/s
v: I(r=>2*pi*r*v*(1-r*r/R/R),0,R)
k: Cộng các vành tròn: $\int2\pi r\,v(r)\,dr$.
s: $2\pi\cdot[[v]]\left(\dfrac{[[R*R]]}2-\dfrac{[[R*R]]}4\right)\approx[[pi*R*R*v/2]]$ cm³/s.
