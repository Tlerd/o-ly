time: 30
# Hình dung
Sin và cos là cặp đôi: đạo hàm của người này là người kia. Nếu tách được **một** người ra đứng riêng làm $du$, cả đám còn lại đổi hết sang người kia. Còn khi gặp $\sqrt{a^2-x^2}$, hãy nhìn thấy một **tam giác vuông** đang trốn trong đó.
@sim unit-circle {"t":50}
# Bài giảng
### Tích của sin và cos
- Có mũ **lẻ**: tách một thừa số ra làm $du$, đổi phần chẵn còn lại bằng $\sin^2+\cos^2=1$.
- Cả hai mũ **chẵn**: hạ bậc, $\sin^2x=\dfrac{1-\cos2x}2$, $\cos^2x=\dfrac{1+\cos2x}2$.

### Tan và sec
Có $\sec^2x$ thì $u=\tan x$. Có $\sec x\tan x$ thì $u=\sec x$. Dùng $1+\tan^2=\sec^2$.

### Tích có góc khác nhau
$\sin ax\cos bx$: đổi tích thành tổng.

### Thế lượng giác
| Thấy | Đặt | Vì |
|---|---|---|
| $\sqrt{a^2-x^2}$ | $x=a\sin\theta$ | $1-\sin^2=\cos^2$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan\theta$ | $1+\tan^2=\sec^2$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec\theta$ | $\sec^2-1=\tan^2$ |

Căn biến mất, còn lại tích phân lượng giác. Xong thì vẽ tam giác vuông để đổi $\theta$ về $x$. Có cận thì đổi cận luôn, khỏi quay về.

### Kiểm tra trước đã
$\int x\sqrt{4-x^2}\,dx$ chỉ cần $u=4-x^2$. Đừng dùng búa tạ đập ruồi.
# Công thức
- **Hạ bậc**: $\sin^2x=\frac12(1-\cos2x)$, $\cos^2x=\frac12(1+\cos2x)$.
- $\displaystyle\int\sec x\,dx=\ln|\sec x+\tan x|+C$; $\displaystyle\int\sec^3x\,dx=\frac12(\sec x\tan x+\ln|\sec x+\tan x|)+C$.
- **Tích thành tổng**: $\sin a\cos b=\frac12[\sin(a+b)+\sin(a-b)]$.
- **Rút gọn**: $\displaystyle\int\sin^nx\,dx=-\frac{\sin^{n-1}x\cos x}n+\frac{n-1}n\int\sin^{n-2}x\,dx$.
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^3\sqrt{9-x^2}\,dx$ bằng thế lượng giác.

**Bước 1.** $x=3\sin\theta$, $dx=3\cos\theta\,d\theta$. Cận: $0\to0$, $3\to\frac\pi2$.

**Bước 2.** $\displaystyle\int_0^{\pi/2}3\cos\theta\cdot3\cos\theta\,d\theta=9\int_0^{\pi/2}\frac{1+\cos2\theta}2d\theta$.

**Bước 3.** $\dfrac{9\pi}4$, đúng một phần tư hình tròn bán kính 3.
# Ngoài đời
Điện trong nhà là sóng sin, $V=311\sin(100\pi t)$. Trung bình của $\sin$ bằng 0, nhưng bóng đèn vẫn sáng vì công suất phụ thuộc $V^2$. Trung bình của $\sin^2$ trên một chu kỳ là $\frac12$ (hạ bậc!). Căn của trung bình đó là $\dfrac{311}{\sqrt2}=220$ V, con số ghi trên ổ điện.
# Lỗi hay gặp
- Hạ bậc sai dấu: $\sin^2$ đi với dấu trừ.
- Đặt $x=a\sin\theta$ mà quên đổi $dx$.
- Quên đổi $\theta$ về $x$ trong tích phân không cận.
- Dùng thế lượng giác khi đổi biến thường đã đủ.
# Câu hỏi
? 1 n=2..5
Tính $\displaystyle\int_0^{\pi/2}\cos^3x\,\sin^{[[n]]}x\,dx$.
= 1/(n+1)-1/(n+3)
v: I(x=>cos(x)**3*sin(x)**n,0,pi/2)
k: Mũ của cos lẻ: tách một $\cos x$ làm $du$.
s: $u=\sin x$: $\displaystyle\int_0^1(1-u^2)u^{[[n]]}du=\dfrac1{[[n+1]]}-\dfrac1{[[n+3]]}\approx[[1/(n+1)-1/(n+3)]]$.
? 1 a=1..4
Tính $\displaystyle\int_0^{\pi}\sin^2([[a]]x)\,dx$.
= pi/2
v: I(x=>sin(a*x)**2,0,pi)
k: Hạ bậc: $\sin^2=\frac12(1-\cos2u)$.
s: $\dfrac12\displaystyle\int_0^\pi(1-\cos[[2*a]]x)dx=\dfrac\pi2$. Phần cos có tích phân 0.
? 2 r=2..6
Tính $\displaystyle\int_0^{[[r]]}x^2\sqrt{[[r*r]]-x^2}\,dx$.
= pi*r**4/16
v: I(x=>x*x*sqrt(abs(r*r-x*x)),0,r)
k: $x=a\sin\theta$.
s: $[[r**4]]\displaystyle\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta=\dfrac{[[r**4]]}4\int_0^{\pi/2}\sin^22\theta\,d\theta=\dfrac{[[r**4]]\pi}{16}\approx[[pi*r**4/16]]$.
? 2
Với $\displaystyle\int\frac{dx}{(x^2+9)^{3/2}}$, nên đặt
* $x=3\tan\theta$
- $x=3\sin\theta$
- $x=3\sec\theta$
- $u=x^2+9$
k: Tổng bình phương thì dùng tan.
s: $x^2+9=9\sec^2\theta$, căn biến mất. $u=x^2+9$ không được vì thiếu $x\,dx$.
? 2 a=1..4
Tính $\displaystyle\int_0^{[[a]]}\frac{dx}{(x^2+[[a*a]])^{3/2}}$.
= 1/(a*a*sqrt(2))
v: I(x=>(x*x+a*a)**-1.5,0,a)
k: $x=a\tan\theta$, $dx=a\sec^2\theta\,d\theta$.
s: $\dfrac1{[[a*a]]}\displaystyle\int_0^{\pi/4}\cos\theta\,d\theta=\dfrac{\sqrt2/2}{[[a*a]]}\approx[[1/(a*a*sqrt(2))]]$.
? 3 m=1..4 n=1..4
Tính $\displaystyle\int_0^{2\pi}\sin([[m]]x)\sin([[n]]x)\,dx$.
= m==n?pi:0
v: round(1e6*I(x=>sin(m*x)*sin(n*x),0,2*pi))/1e6
k: $\sin a\sin b=\frac12[\cos(a-b)-\cos(a+b)]$.
s: $\dfrac12\displaystyle\int_0^{2\pi}(\cos[[m-n]]x-\cos[[m+n]]x)dx$. Cos của bội khác 0 cho 0, còn $\cos0=1$ cho $\pi$. Kết quả $[[m==n?pi:0]]$. Đây là nền của chuỗi Fourier.
? 3 a=3|5|8 b:=a==3?5:a==5?13:17 c:=a==3?4:a==5?12:15
Tính $\displaystyle\int_{[[a]]}^{[[b]]}\frac{\sqrt{x^2-[[a*a]]}}{x}\,dx$.
= c-a*acos(a/b)
v: I(x=>sqrt(abs(x*x-a*a))/x,a,b)
k: $x=a\sec\theta$, $\sqrt{x^2-a^2}=a\tan\theta$.
s: $[[a]]\displaystyle\int\tan^2\theta\,d\theta=[[a]](\tan\theta-\theta)$. Tại $x=[[b]]$: $\tan\theta=\dfrac{[[c]]}{[[a]]}$. Kết quả $[[c]]-[[a]]\arccos\dfrac{[[a]]}{[[b]]}\approx[[c-a*acos(a/b)]]$.
