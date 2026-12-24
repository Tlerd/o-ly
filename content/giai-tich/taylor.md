time: 30
# Hình dung
Bạn bắt chước chữ ký của ai đó. Lần đầu chỉ đúng vị trí. Lần sau đúng cả hướng. Rồi đúng độ cong, rồi độ đổi của độ cong. Bắt chước đủ nhiều **đạo hàm tại một điểm**, bạn chép lại được cả hàm số.
@sim taylor
# Bài giảng
### Đa thức Taylor
Muốn đa thức $T_n$ có mọi đạo hàm tới bậc $n$ khớp với $f$ tại $a$. Hệ số buộc phải là
$$c_k=\frac{f^{(k)}(a)}{k!}$$
$k!$ xuất hiện vì lấy đạo hàm $x^k$ đủ $k$ lần thì ra $k!$. Bậc 1 chính là tiếp tuyến. Tâm $a=0$ gọi là Maclaurin.

### Sai bao nhiêu
$$|R_n(x)|\le\frac{M|x-a|^{n+1}}{(n+1)!}$$
với $M$ chặn đạo hàm bậc $n+1$. Giai thừa ở mẫu lớn cực nhanh, nên với $\sin$, $\cos$, $e^x$ sai số về 0 với **mọi** $x$.

### Năm chuỗi phải thuộc
$e^x$, $\sin x$, $\cos x$, $\dfrac1{1-x}$, $(1+x)^r$. Các chuỗi khác suy ra bằng thay thế, nhân, đạo hàm, tích phân. Đừng lấy đạo hàm $e^{-x^2}$ mười lần: thay $x\to-x^2$ là xong.

### Dùng để làm gì
- Tính giới hạn thay cho L'Hôpital.
- Tích phân hàm không có nguyên hàm đẹp.
- Đơn giản hóa vật lý: $\sin\theta\approx\theta$.

### Công thức Euler
Thay $x=i\theta$ vào $e^x$, tách phần chẵn và lẻ: $e^{i\theta}=\cos\theta+i\sin\theta$. Ba hàm tưởng xa lạ hóa ra là một nhà.

Khó hình dung vì cần ba chiều: trục $\theta$, phần thực, phần ảo. Video xoay cái lò xo đó cho bạn xem.
@video euler

### Giải phương trình vi phân bằng chuỗi
Không đoán được nghiệm thì đặt $y=\sum c_nx^n$, thay vào phương trình, rồi so hệ số từng bậc. Với $y'=y$: hệ số của $x^n$ cho $(n+1)c_{n+1}=c_n$. Vậy $c_n=\dfrac{c_0}{n!}$ và $y=c_0e^x$.

Cách này vẫn chạy khi nghiệm không viết được bằng hàm quen, như $y''=xy$ (phương trình Airy, gặp khi tính ánh sáng quanh cầu vồng).
# Công thức
- **Taylor**: $f(x)=\displaystyle\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$.
  ~ Bắt chước giọng một người: trước hết đúng cao độ, rồi đúng nhịp, rồi đúng cách luyến. Mỗi số hạng làm đa thức giống hàm thêm một nét.
  > f^{(n)}(a) | nét thứ $n$ của hàm tại $a$
  > n! | bù lại vì lấy đạo hàm $n$ lần nhân ra $n!$
  > (x-a)^n | càng xa $a$ càng có tiếng nói
  + N=3[0..12]
  = P_{[[N]]}(2)=[[range(0,N).reduce((s,k)=>s+2**k/fact(k),0)]] | đa thức bậc $[[N]]$ của $e^x$ tại 2; số đúng 7.3891
  # -3..3 -2..10 [x|]: curve exp(x) @2; curve range(0,N).reduce((s,k)=>s+x**k/fact(k),0) @1; dot 0,1 @3
- $e^x=\sum\dfrac{x^n}{n!}$; $\sin x=\sum\dfrac{(-1)^nx^{2n+1}}{(2n+1)!}$; $\cos x=\sum\dfrac{(-1)^nx^{2n}}{(2n)!}$.
  ~ $\sin$ là hàm lẻ nên chỉ dùng mũ lẻ, $\cos$ là hàm chẵn nên chỉ dùng mũ chẵn. Gộp cả hai thì ra $e^x$, chỉ khác dấu.
  > \dfrac{x^n}{n!} | mọi bậc
  > \dfrac{(-1)^nx^{2n+1}}{(2n+1)!} | chỉ bậc lẻ, xen dấu
  > \dfrac{(-1)^nx^{2n}}{(2n)!} | chỉ bậc chẵn, xen dấu
  + N=2[0..8] x=1.5[0..6/0.5]
  = \text{tổng}=[[range(0,N).reduce((s,k)=>s+(k%2?-1:1)*x**(2*k+1)/fact(2*k+1),0)]] | $\sin$ với $[[N+1]]$ số hạng
  = \sin[[x]]=[[sin(x)]] | số đúng
  # -7..7 -2.5..2.5 [x|]: curve sin(x) @2; curve range(0,N).reduce((s,k)=>s+(k%2?-1:1)*x**(2*k+1)/fact(2*k+1),0) @1; dot x,sin(x) @3
- **Nhị thức**: $(1+x)^r=1+rx+\dfrac{r(r-1)}{2!}x^2+\dots$, $|x|<1$.
  ~ Nhẩm $\sqrt{1.02}$: lấy một nửa của 0.02 rồi cộng 1, được 1.01. Số hạng $rx$ chính là mẹo nhẩm đó.
  > rx | phần thêm chính
  > \dfrac{r(r-1)}{2!}x^2 | chỉnh thêm một chút
  + x=0.2[-0.9..0.9/0.1]
  = 1+\frac{[[x]]}2=[[1+x/2]] | nhẩm $\sqrt{[[1+x]]}$
  = [[1+x/2]]-\frac{[[x]]^2}8=[[1+x/2-x*x/8]] | chỉnh thêm
  = \sqrt{[[1+x]]}=[[sqrt(1+x)]] | số đúng
- **Sai số**: $|R_n|\le\dfrac{M|x-a|^{n+1}}{(n+1)!}$.
  ~ Bạn dừng ở nét thứ $n$. Sai số không lớn hơn nét kế tiếp, tính ở mức to nhất có thể.
  > M | nét kế tiếp to nhất cỡ nào
  > |x-a|^{n+1} | càng xa càng sai
  > (n+1)! | thêm một bậc là sai giảm rất mạnh
  + n=5[1..12]
  = \frac{1\cdot1^{[[n+1]]}}{[[n+1]]!}=[[1/fact(n+1)]] | $\sin1$ với $M=1$
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^1e^{-x^2}dx$ gần đúng bằng bốn số hạng.

**Bước 1.** $e^{-x^2}=1-x^2+\dfrac{x^4}2-\dfrac{x^6}6+\dots$

**Bước 2.** Tích phân: $1-\dfrac13+\dfrac1{10}-\dfrac1{42}=0.7429$.

**Bước 3.** Đan dấu, sai số dưới số hạng kế tiếp $\dfrac1{216}\approx0.005$. Giá trị đúng 0.7468.
# Ngoài đời
Einstein viết năng lượng của vật chuyển động là $\dfrac{mc^2}{\sqrt{1-v^2/c^2}}$. Khai triển nhị thức: $mc^2+\dfrac12mv^2+\dfrac38\dfrac{mv^4}{c^2}+\dots$ Số hạng thứ hai là động năng của Newton. Newton không sai: ông chỉ giữ số hạng đầu, và với ô tô thì số hạng sau nhỏ đến mức không đo nổi.
# Lỗi hay gặp
- Quên $k!$ ở mẫu.
- Lấy đạo hàm tại $x$ thay vì tại $a$.
- Dùng độ thay cho radian trong $\sin x\approx x$.
- Dùng đa thức quanh 0 để tính ở rất xa 0.
# Câu hỏi
? 1 k=2..5 n=2..4
Tìm hệ số của $x^{[[n]]}$ trong chuỗi Maclaurin của $e^{[[k]]x}$.
= k**n/fact(n)
v: I(t=>exp(k*cos(t))*cos(k*sin(t)-n*t),0,2*pi)/(2*pi)
k: $c_n=\frac{f^{(n)}(0)}{n!}$, hoặc thay $x\to kx$.
s: $\dfrac{[[k]]^{[[n]]}}{[[n]]!}=\dfrac{[[k**n]]}{[[fact(n)]]}\approx[[k**n/fact(n)]]$.
? 1
Chuỗi $x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\dots$ là của hàm nào?
* $\sin x$
- $\cos x$
- $e^{-x}$
- $\arctan x$
v: near(S(n=>(-1)**n*0.7**(2*n+1)/fact(2*n+1),0,8),sin(0.7))
k: Sin lẻ: chỉ có mũ lẻ, có giai thừa.
s: arctan cũng mũ lẻ nhưng mẫu là $3,5,\dots$ không có giai thừa.
? 2 a=1..4
Viết đa thức Taylor bậc 2 của $\sqrt x$ tại $[[a*a]]$, rồi tính nó tại $x=[[a*a+1]]$.
= a+1/(2*a)-1/(8*a**3)
v: sqrt(a*a)+D(sqrt,a*a)+D2(sqrt,a*a)/2
k: $f+f'(x-a)+\frac{f''}2(x-a)^2$.
s: $[[a]]+\dfrac1{[[2*a]]}-\dfrac1{[[8*a**3]]}\approx[[a+1/(2*a)-1/(8*a**3)]]$. Đúng: $[[sqrt(a*a+1)]]$.
? 2 a=2..5 b=2..5
Dùng chuỗi tính $\lim\limits_{x\to0}\dfrac{\sin([[a]]x)-[[a]]x}{[[b]]x^3}$.
= -(a**3)/(6*b)
v: S(n=>(-1)**n*a**(2*n+1)*1e-4**(2*n-2)/fact(2*n+1),1,5)/b
k: $\sin u=u-\frac{u^3}6+\dots$
s: Tử $\approx-\dfrac{[[a**3]]x^3}6$. Chia $[[b]]x^3$: $-\dfrac{[[a**3]]}{[[6*b]]}\approx[[-(a**3)/(6*b)]]$.
? 2 x=0.1|0.2|0.5 n=2..4
Tính $\cos[[x]]$ bằng đa thức Maclaurin bậc 2. Cận sai số theo số hạng kế tiếp là bao nhiêu?
= 1-x*x/2 ; x**4/24
l: giá trị ; sai số
v: [S(k=>(-1)**k*x**(2*k)/fact(2*k),0,1),x**4/fact(4)]
k: Chuỗi đan dấu: sai số không quá số hạng kế tiếp.
s: $1-\dfrac{[[x]]^2}2=[[1-x*x/2]]$. Số hạng kế: $\dfrac{[[x]]^4}{24}=[[x**4/24]]$.
? 3 b=0.2|0.5|1
Tính $\displaystyle\int_0^{[[b]]}\frac{\sin x}x\,dx$ bằng chuỗi (ít nhất 4 chữ số lẻ).
= S(n=>(-1)**n*b**(2*n+1)/((2*n+1)*fact(2*n+1)),0,8)
v: I(x=>x?sin(x)/x:1,0,b)
k: $\dfrac{\sin x}x=1-\dfrac{x^2}{3!}+\dfrac{x^4}{5!}-\dots$
s: $[[b]]-\dfrac{[[b]]^3}{18}+\dfrac{[[b]]^5}{600}-\dots\approx[[S(n=>(-1)**n*b**(2*n+1)/((2*n+1)*fact(2*n+1)),0,8)]]$.
? 3 r=2..5
Tìm hệ số của $x^2$ trong khai triển $(1+x)^{1/[[r]]}$.
= (1/r)*(1/r-1)/2
v: D2(x=>(1+x)**(1/r),0)/2
k: Hệ số nhị thức $\dfrac{r(r-1)}2$ với số mũ bất kỳ.
s: $\dfrac12\cdot\dfrac1{[[r]]}\left(\dfrac1{[[r]]}-1\right)=[[(1/r)*(1/r-1)/2]]$.
