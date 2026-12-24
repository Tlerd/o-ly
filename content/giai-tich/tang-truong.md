time: 25
# Hình dung
Lãi mẹ đẻ lãi con. Tin đồn lan nhanh vì càng nhiều người biết thì càng nhiều người kể. Cà phê nguội nhanh lúc đầu rồi chậm dần. Cùng một câu chuyện: **tốc độ thay đổi tỉ lệ với lượng đang có**.
@sim slope-field {"f":"0.25y","y":1,"view":[-0.5,10,-1,8],"title":"Mỗi mũi tên dốc theo độ cao của nó"}
# Bài giảng
### Phương trình
$y'=ky$ có nghiệm duy nhất $y=y_0e^{kt}$. $k>0$ tăng trưởng, $k<0$ phân rã.

### Thời gian gấp đôi và chu kỳ bán rã
Gấp đôi sau $\dfrac{\ln2}k$, **bất kể** đang có bao nhiêu. Mẹo của dân ngân hàng: lãi $r\%$ thì khoảng $\dfrac{70}r$ năm là gấp đôi. Lãi 7% thì 10 năm.

### Nguội đi
Newton: tốc độ nguội tỉ lệ với **chênh lệch** so với phòng. $T=T_p+(T_0-T_p)e^{-kt}$. Chênh lệch phân rã mũ, còn nhiệt độ thì tiến về nhiệt độ phòng.

### Logarit định nghĩa bằng tích phân
$\ln x=\displaystyle\int_1^x\frac{dt}t$. Từ định nghĩa này mọi tính chất của $\ln$ và $e^x$ được chứng minh chặt chẽ.

### Hàm hyperbolic
$\cosh x=\dfrac{e^x+e^{-x}}2$ là dáng dây xích treo. $\sinh x=\dfrac{e^x-e^{-x}}2$. Chúng giống sin và cos, chỉ khác vài dấu: $\cosh^2-\sinh^2=1$, $(\cosh x)'=\sinh x$ **không** có dấu trừ.
# Công thức
- **Tăng, giảm mũ**: $y=y_0e^{kt}$; gấp đôi hoặc bán rã: $\dfrac{\ln2}{|k|}$.
- **Lãi kép liên tục**: $A=Pe^{rt}$.
- **Newton**: $T=T_p+(T_0-T_p)e^{-kt}$.
- **Hyperbolic**: $\cosh^2x-\sinh^2x=1$; $(\sinh x)'=\cosh x$; $(\cosh x)'=\sinh x$; $(\tanh x)'=\operatorname{sech}^2x$.
- **Ngược**: $\sinh^{-1}x=\ln(x+\sqrt{x^2+1})$.
# Ví dụ
**Đề.** Cà phê 90 °C để trong phòng 25 °C. Sau 5 phút còn 70 °C. Khi nào còn 50 °C?

**Bước 1.** $T=25+65e^{-kt}$. $45=65e^{-5k}$, nên $k=\dfrac15\ln\dfrac{65}{45}\approx0.0735$.

**Bước 2.** $25=65e^{-kt}$, nên $t=\dfrac{\ln(65/25)}{0.0735}$.

**Bước 3.** $t\approx13$ phút.
# Ngoài đời
Carbon-14 phân rã với chu kỳ bán rã khoảng 5730 năm. Sinh vật sống liên tục nạp carbon mới, chết rồi thì ngừng. Đo phần carbon-14 còn lại trong mẩu xương là biết tuổi. Còn 25% nghĩa là hai chu kỳ, khoảng 11 460 năm. Quá 50 nghìn năm thì còn quá ít để đo.
# Lỗi hay gặp
- Nghĩ hai chu kỳ bán rã là hết sạch. Còn một phần tư.
- Trong bài làm nguội, cho nhiệt độ phân rã về 0 thay vì về nhiệt độ phòng.
- Cho $k$ dương trong bài phân rã với công thức $e^{kt}$.
- Viết $(\cosh x)'=-\sinh x$.
# Câu hỏi
? 1 r=2|4|5|7|10
Lãi kép liên tục $[[r]]\%$ mỗi năm. Sau bao nhiêu năm tiền gấp đôi?
= ln(2)/(r/100)
u: năm
v: root(t=>exp(r*t/100)-2,0,60)
k: $e^{kt}=2$.
s: $t=\dfrac{\ln2}{[[r/100]]}\approx[[100*ln(2)/r]]$ năm. Mẹo 70: $\dfrac{70}{[[r]]}$.
? 1 h=5|8|30 n=2..4 m=80|160
Chất phóng xạ có chu kỳ bán rã $[[h]]$ năm. Từ $[[m]]$ g, sau $[[h*n]]$ năm còn bao nhiêu?
= m/2**n
u: g
v: m*exp(-ln(2)/h*h*n)
k: Mỗi chu kỳ còn một nửa.
s: $[[n]]$ chu kỳ: $\dfrac{[[m]]}{2^{[[n]]}}=[[m/2**n]]$ g.
? 2 a=100|200|500 b=2..4 t=3..6 u=8..12
Vi khuẩn có $[[a]]$ con, sau $[[t]]$ giờ có $[[a*b]]$ con. Sau $[[u]]$ giờ có bao nhiêu (số thực)?
= a*b**(u/t)
v: ode((x,y)=>ln(b)/t*y,0,a,u)
k: Tìm $k$ từ số liệu, rồi thay $t$ mới.
s: $k=\dfrac{\ln[[b]]}{[[t]]}$. $[[a]]\cdot[[b]]^{[[u]]/[[t]]}\approx[[a*b**(u/t)]]$.
? 2 p=20|25 a=80|90 b=60|70 t=5|10 u=15|20
Nước $[[a]]$ °C đặt trong phòng $[[p]]$ °C, sau $[[t]]$ phút còn $[[b]]$ °C. Sau $[[u]]$ phút (từ đầu) còn bao nhiêu độ?
= p+(a-p)*((b-p)/(a-p))**(u/t)
u: °C
v: ode((x,T)=>ln((b-p)/(a-p))/t*(T-p),0,a,u)
k: Chênh lệch với phòng phân rã mũ.
s: Chênh lệch từ $[[a-p]]$ còn $[[b-p]]$ sau $[[t]]$ phút. $T=[[p]]+[[a-p]]\left(\dfrac{[[b-p]]}{[[a-p]]}\right)^{[[u/t]]}\approx[[p+(a-p)*((b-p)/(a-p))**(u/t)]]$ °C.
? 2 a=2..5 x=0|0.5|1
Cho $f(x)=\cosh([[a]]x)$. Tính $f'([[x]])$.
= a*sinh(a*x)
v: D(t=>(exp(a*t)+exp(-a*t))/2,x)
k: $(\cosh u)'=u'\sinh u$, không có dấu trừ.
s: $[[a]]\sinh([[a*x]])\approx[[a*sinh(a*x)]]$.
? 2 q=10|20|30|60|80
Mẫu xương còn $[[q]]\%$ carbon-14 (bán rã 5730 năm). Tính tuổi của nó.
= 5730*ln(100/q)/ln(2)
u: năm
v: root(t=>100*2**(-t/5730)-q,0,60000)
k: $\left(\frac12\right)^{t/5730}=\dfrac q{100}$.
s: $t=5730\cdot\dfrac{\ln(100/[[q]])}{\ln2}\approx[[5730*ln(100/q)/ln(2)]]$ năm.
? 3 x=1..3
Biết $\sinh x=[[x]]$. Tính $\cosh x$ và $x$.
= sqrt(1+x*x) ; ln(x+sqrt(1+x*x))
l: $\cosh x$ ; $x$
v: (t=>[cosh(t),t])(root(t=>sinh(t)-x,0,5))
k: $\cosh^2x=1+\sinh^2x$ và $\sinh^{-1}y=\ln(y+\sqrt{y^2+1})$.
s: $\cosh x=\sqrt{[[1+x*x]]}\approx[[sqrt(1+x*x)]]$. $x=\ln([[x]]+\sqrt{[[1+x*x]]})\approx[[ln(x+sqrt(1+x*x))]]$.
