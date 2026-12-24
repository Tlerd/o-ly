time: 20
# Hình dung
Đo con đường ngoằn ngoèo trên bản đồ: đặt nhiều cây tăm ngắn nối đuôi nhau dọc theo đường rồi đếm tăm. Tăm càng ngắn càng sát đường cong.
@sim arc
# Bài giảng
### Một cây tăm
Đi ngang $dx$, lên $dy$. Pythagore: dài $\sqrt{dx^2+dy^2}=\sqrt{1+f'(x)^2}\,dx$. Cộng lại:
$$L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$$
Đường nằm ngang: $f'=0$, dài đúng $b-a$. Càng dốc càng dài.

### Tin không vui
Căn bậc hai làm hầu hết tích phân này không có đáp án đẹp. Bài trong sách được chọn để biểu thức dưới căn là bình phương hoàn hảo. Ngoài đời thì tính bằng số.

### Diện tích mặt tròn xoay
Quay cây tăm quanh trục hoành: nó vạch ra một dải ruy băng. Chu vi $2\pi f(x)$, bề rộng là chiều dài cây tăm (**không phải** $dx$):
$$S=\int_a^b2\pi f(x)\sqrt{1+[f'(x)]^2}\,dx$$

### Chiếc kèn kỳ lạ
Quay $y=\dfrac1x$ từ 1 tới vô cùng: thể tích hữu hạn ($\pi$) mà diện tích mặt vô hạn. Đổ đầy sơn được, nhưng không đủ sơn để quét. Mâu thuẫn chỉ là bề ngoài: lớp sơn ngoài đời có bề dày, còn cái kèn thì hẹp dần tới 0.
# Công thức
- **Độ dài**: $L=\displaystyle\int_a^b\sqrt{1+(y')^2}\,dx$; theo $y$: $\displaystyle\int_c^d\sqrt{1+(x')^2}\,dy$.
  ~ Đo con đường ngoằn ngoèo: chia thành đoạn thẳng ngắn. Mỗi đoạn là cạnh huyền của tam giác nhỏ, dùng Pythagoras.
  > 1 | đi ngang một bước
  > (y')^2 | bình phương phần leo lên trong bước đó
  + n=3[1..20]
  = L\approx[[range(1,n).reduce((s,i)=>s+Math.hypot(2/n,(2*i/n)**2-(2*(i-1)/n)**2),0)]] | $[[n]]$ đoạn thẳng trên $y=x^2$; số đúng 4.647
  # -0.3..2.4 -0.4..4.5 [x|y]: curve x*x @2; param floor(t*n)/n*2+(t*n-floor(t*n))/n*2, (floor(t*n)/n*2)**2*(1-(t*n-floor(t*n)))+((floor(t*n)+1)/n*2)**2*(t*n-floor(t*n)), 0, 0.9999 @1
- **Mặt quanh trục hoành**: $S=2\pi\displaystyle\int_a^by\sqrt{1+(y')^2}\,dx$.
  ~ Dán giấy quanh cái bình: mỗi vòng giấy dài bằng chu vi, rộng bằng đoạn đường cong.
  > 2\pi | cùng $y$ thành chu vi
  > y | bán kính vòng giấy
  > \sqrt{1+(y')^2}\,dx | bề rộng của dải giấy, đo theo đường cong
  + x=2[0..4/0.5]
  = 2\pi\cdot[[1+x/4]]\cdot[[sqrt(1+1/16)]]=[[2*pi*(1+x/4)*sqrt(17)/4]] | dải giấy tại $x=[[x]]$, thành bình $y=1+\frac x4$
  # -0.5..4.7 -2.6..2.6 [x|]: line 0,1,4,2; line 0,-1,4,-2; param x+0.2*cos(t), (1+x/4)*sin(t), 0, 6.283 @1
- **Mặt quanh trục tung**: $S=2\pi\displaystyle\int_a^bx\sqrt{1+(y')^2}\,dx$.
  ~ Xoay quanh trục đứng, như cái nón lá. Vòng giấy cách trục một khoảng $x$.
  > 2\pi | cùng $x$ thành chu vi
  > x | bán kính vòng giấy
  > \sqrt{1+(y')^2}\,dx | bề rộng dải giấy
  + r=2[1..3/0.5]
  = S=\pi\cdot[[r]]\cdot\sqrt{[[r]]^2+1.5^2}=[[pi*r*sqrt(r*r+2.25)]] | nón lá bán kính $[[r]]$, cao 1.5
  # -3.4..3.4 -0.5..2.2 bare: line -r,0,0,1.5; line r,0,0,1.5; param r*cos(t), 0.2*sin(t), 0, 6.283; param r/2*cos(t), 0.75+0.1*sin(t), 0, 6.283 @1
# Ví dụ
**Đề.** Tính độ dài $y=\dfrac23x^{3/2}$ từ $x=0$ đến $x=3$.

**Bước 1.** $y'=\sqrt x$.

**Bước 2.** $L=\displaystyle\int_0^3\sqrt{1+x}\,dx$.

**Bước 3.** $\left[\dfrac23(1+x)^{3/2}\right]_0^3=\dfrac23(8-1)=\dfrac{14}3\approx4.67$.
# Ngoài đời
Dây điện giữa hai cột võng theo đường $y=a\cosh\dfrac xa$. Hai cột cách nhau 100 m thì phải cắt bao nhiêu dây? Tích phân độ dài cho $2a\sinh\dfrac{50}a$. Với $a=200$ được khoảng 101.05 m. Thiếu một mét đó, dây căng quá và đứt khi trời lạnh làm dây co lại.
# Lỗi hay gặp
- Quên bình phương $f'$.
- Viết $\sqrt{1+f'^2}=1+f'$.
- Ở mặt tròn xoay, dùng $dx$ thay cho $\sqrt{1+f'^2}\,dx$. Với thể tích thì $dx$ đủ, với diện tích thì không.
- Quay quanh trục tung mà bán kính vẫn lấy $f(x)$.
# Câu hỏi
? 1 m=1..5 b=1..6
Tính độ dài đoạn $y=[[m]]x+1$ từ $x=0$ đến $x=[[b]]$ bằng công thức độ dài cung.
= b*sqrt(1+m*m)
v: hypot(b,m*b)
k: $L=\int\sqrt{1+y'^2}dx$.
s: $[[b]]\sqrt{1+[[m*m]]}\approx[[b*sqrt(1+m*m)]]$. Đúng bằng Pythagore.
? 1 b=3|8|15|24
Tính độ dài $y=\dfrac23x^{3/2}$ từ $x=0$ đến $x=[[b]]$.
= 2/3*((1+b)**1.5-1)
v: I(x=>sqrt(1+D(t=>2/3*t**1.5,x,x*1e-3)**2),0,b)
k: $y'=\sqrt x$.
s: $\displaystyle\int_0^{[[b]]}\sqrt{1+x}\,dx=\dfrac23([[(1+b)**1.5]]-1)\approx[[2/3*((1+b)**1.5-1)]]$.
? 2 b=2..5
Tính độ dài $y=\dfrac{x^2}2-\dfrac{\ln x}4$ từ $x=1$ đến $x=[[b]]$.
= (b*b-1)/2+ln(b)/4
v: I(x=>hypot(1,D(t=>t*t/2-ln(t)/4,x)),1,b)
k: $1+y'^2$ là bình phương hoàn hảo.
s: $y'=x-\dfrac1{4x}$, $1+y'^2=\left(x+\dfrac1{4x}\right)^2$. $L=\dfrac{[[b*b]]-1}2+\dfrac{\ln[[b]]}4\approx[[(b*b-1)/2+ln(b)/4]]$.
? 2 r=1..4 h=2..6
Quay đoạn $y=\dfrac{[[r]]}{[[h]]}x$, $0\le x\le[[h]]$ quanh trục hoành. Tính diện tích xung quanh hình nón.
= pi*r*hypot(r,h)
v: I(x=>2*pi*r*x/h*sqrt(1+(r/h)**2),0,h)
k: $S=2\pi\int y\sqrt{1+y'^2}dx$.
s: $\pi r\ell$ với đường sinh $\ell=\sqrt{[[r*r]]+[[h*h]]}$: $\approx[[pi*r*hypot(r,h)]]$.
? 2 a=10..50 L=5..20
Dây xích $y=[[a]]\cosh\dfrac x{[[a]]}$ từ $x=-[[L]]$ đến $x=[[L]]$. Tính độ dài.
= 2*a*sinh(L/a)
v: I(x=>hypot(1,sinh(x/a)),-L,L)
k: $1+\sinh^2=\cosh^2$.
s: $\displaystyle\int_{-[[L]]}^{[[L]]}\cosh\dfrac x{[[a]]}dx=[[2*a]]\sinh\dfrac{[[L]]}{[[a]]}\approx[[2*a*sinh(L/a)]]$.
? 2
Vì sao diện tích mặt tròn xoay phải dùng $\sqrt{1+f'^2}\,dx$ mà thể tích thì chỉ cần $dx$?
* Vì khi lát mỏng dần, sai số do bỏ độ nghiêng biến mất với thể tích nhưng không biến mất với diện tích
- Vì diện tích luôn lớn hơn thể tích
- Vì thể tích không phụ thuộc $f$
- Chỉ là quy ước
k: Dải ruy băng nghiêng rộng hơn dải thẳng đứng theo một tỉ lệ cố định.
s: Với nón dốc 45 độ, bỏ độ nghiêng làm diện tích hụt $\sqrt2$ lần, dù chia bao nhiêu lát.
? 3 r=2..6 h=1..2
Quay cung tròn $y=\sqrt{[[r*r]]-x^2}$, $0\le x\le[[h]]$ quanh trục hoành. Tính diện tích đới cầu.
= 2*pi*r*h
v: I(x=>2*pi*sqrt(r*r-x*x)*sqrt(1+x*x/(r*r-x*x)),0,h)
if: h<r
k: $y\sqrt{1+y'^2}$ rút gọn thành hằng số $r$.
s: $y'=-\dfrac xy$, $y\sqrt{1+\frac{x^2}{y^2}}=\sqrt{y^2+x^2}=[[r]]$. $S=2\pi\cdot[[r]]\cdot[[h]]\approx[[2*pi*r*h]]$. Chỉ phụ thuộc bề dày, không phụ thuộc cắt ở đâu.
