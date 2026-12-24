time: 25
# Hình dung
Hai bản nhạc "giống nhau" bao nhiêu? Hai đa thức "vuông góc" nghĩa là gì? Chỉ cần chọn một cách đo **độ khớp** giữa hai thứ, ta có ngay độ dài, góc, bóng, Pythagore cho mọi không gian. Cách đo đó gọi là **tích trong**.
@sim ftc {"f":"sin(t) sin(2t)","view":[-0.5,6.8,-1.2,1.4],"title":"sin t và sin 2t: tích của chúng cộng lại bằng 0, tức là vuông góc"}
# Bài giảng
### Luật của tích trong
$\langle v,w\rangle$ là một số thực, thỏa: đối xứng, tuyến tính theo từng vế, và $\langle v,v\rangle>0$ khi $v\ne0$. Chỉ vậy thôi.

### Ví dụ
- $\mathbb R^n$: tích vô hướng quen thuộc.
- Tích có trọng số: $\langle x,y\rangle=x^TAy$ với $A$ **xác định dương**.
- Hàm số: $\langle f,g\rangle=\displaystyle\int_a^bf(x)g(x)dx$. Nghĩ: vectơ có vô số tọa độ $f(x)$, nhân từng tọa độ rồi cộng.
- Ma trận: $\langle A,B\rangle=\operatorname{tr}(AB^T)$.

### Mọi thứ cũ dùng lại được
Chuẩn $\|v\|=\sqrt{\langle v,v\rangle}$, khoảng cách, Cauchy, Pythagore, Gram-Schmidt, phép chiếu. Chép lại công thức, thay dấu chấm bằng $\langle,\rangle$.

### Đa thức trực giao
Gram-Schmidt trên $1,x,x^2$ với $\displaystyle\int_{-1}^1$ cho đa thức Legendre: $1,\ x,\ x^2-\dfrac13$. Khớp đường cong bằng các đa thức này ổn định hơn dùng $1,x,x^2$.
# Công thức
- **Chuẩn**: $\|v\|=\sqrt{\langle v,v\rangle}$; **Cauchy**: $\langle v,w\rangle^2\le\|v\|^2\|w\|^2$.
  ~ Có cách nhân hai thứ ra một số thì đo được chiều dài và góc, dù đó là mũi tên, đa thức hay bài nhạc.
  > \sqrt{\langle v,v\rangle} | nhân với chính nó rồi lấy căn
  > \langle v,w\rangle^2 | phần cùng hướng, không vượt quá tích hai chiều dài
  + a=2[-3..4] b=1[-3..4]
  = \|v\|^2=2\cdot[[a*a]]+[[b*b]]=[[2*a*a+b*b]] | với $\langle v,w\rangle=2v_1w_1+v_2w_2$, $v=([[a]];[[b]])$
- **Chiếu**: $\operatorname{proj}_Uv=\sum\dfrac{\langle v,f_i\rangle}{\|f_i\|^2}f_i$, $f_i$ trực giao.
  ~ Bóng đổ như trước, chỉ thay thước đo mới. Hướng vuông góc theo thước mới thì vẫn tính riêng từng hướng.
  > \langle v,f_i\rangle | $v$ đi theo hướng $i$ bao nhiêu
  > \|f_i\|^2 | chiều dài hướng $i$, bình phương
  + c=1[-1..2/0.1]
  = \int_0^1(x-[[c]])^2dx=[[1/3-c+c*c]] | hằng số gần $x$ nhất trên $[0;1]$ là $\frac12$, kéo thử
  # -0.2..1.2 -1..2.1 [x|]: curve x, 0, 1; line 0,c,1,c @1; area x, 0, 1, c @2
- **Hàm**: $\langle f,g\rangle=\displaystyle\int_a^bfg\,dx$.
  ~ Hai bài hát giống nhau cỡ nào? Tới từng khoảnh khắc nhân hai âm rồi cộng dồn. Ra 0 là không liên quan.
  > f | sóng thứ nhất
  > g | sóng thứ hai
  > \int_a^b | cộng dồn cả bài
  + m=1[1..4] n=2[1..4]
  = \int_{-\pi}^\pi\sin([[m]]x)\sin([[n]]x)dx=[[m===n?pi:0]] | khác nhịp thì ra 0
  # -3.2..3.2 -1.3..1.3 [x|]: area sin(m*x)*sin(n*x), -pi, pi @1; curve sin(m*x) @2; curve sin(n*x) @3
- **Cực**: $\langle v,w\rangle=\frac14(\|v+w\|^2-\|v-w\|^2)$.
  ~ Chỉ có thước dây, không có thước đo góc. Đo hai đường chéo của hình bình hành là suy ra được góc.
  > \|v+w\|^2 | đường chéo dài
  > \|v-w\|^2 | đường chéo ngắn
  > \frac14 | chỉnh lại tỉ lệ
  + d=60[0..180/5]
  = \frac14([[13+12*cos(d*pi/180)]]-[[13-12*cos(d*pi/180)]])=[[6*cos(d*pi/180)]] | chiều dài 2 và 3, góc $[[d]]^\circ$
  # -3.5..5.8 -2.2..4.4 bare: vec 0,0,3,0 @1; vec 0,0,2*cos(d*pi/180),2*sin(d*pi/180) @2; line 0,0,3+2*cos(d*pi/180),2*sin(d*pi/180) @3; line 3,0,2*cos(d*pi/180),2*sin(d*pi/180) @4
# Ví dụ
**Đề.** Với $\langle f,g\rangle=\displaystyle\int_0^1fg\,dx$, tìm đường thẳng gần $x^2$ nhất trên $[0,1]$.

**Bước 1.** Cơ sở trực giao của $P_1$: $f_1=1$, $f_2=x-\dfrac12$, $\|f_2\|^2=\dfrac1{12}$.

**Bước 2.** $\langle x^2,1\rangle=\dfrac13$; $\langle x^2,x-\frac12\rangle=\dfrac14-\dfrac16=\dfrac1{12}$.

**Bước 3.** $\dfrac13+1\cdot\left(x-\dfrac12\right)=x-\dfrac16$.
# Ngoài đời
Ứng dụng nhận bài hát nghe vài giây tiếng ồn trong quán rồi so với hàng triệu bài. So thế nào? Tính tích trong giữa dấu vết âm thanh nghe được và dấu vết trong kho. Bài nào cho góc nhỏ nhất là bài đó. Tiếng ồn gần như vuông góc với mọi bản nhạc nên hầu như không gây nhiễu.
# Lỗi hay gặp
- Dùng $x^TAy$ với $A$ không xác định dương: có vectơ khác 0 mà "độ dài" bằng 0.
- Quên rằng "vuông góc" phụ thuộc tích trong đang dùng. $1$ và $x$ vuông góc trên $[-1,1]$, không vuông góc trên $[0,1]$.
- Quên lấy căn khi tính chuẩn.
- Quên chia $\|f_i\|^2$ khi chiếu.
# Câu hỏi
? 1 a=1..5 b=1..5
$\langle f,g\rangle=\displaystyle\int_0^1fg\,dx$. Tính $\langle[[a]]x,\ [[b]]x^2\rangle$.
= a*b/4
v: I(x=>a*x*b*x*x,0,1)
k: Nhân hai hàm rồi tích phân.
s: $[[a*b]]\displaystyle\int_0^1x^3dx=\dfrac{[[a*b]]}4=[[a*b/4]]$.
? 1
Cái nào **không** phải tích trong trên $\mathbb R^2$?
* $x_1y_1-x_2y_2$
- $x_1y_1+x_2y_2$
- $2x_1y_1+3x_2y_2$
- $2x_1y_1+x_1y_2+x_2y_1+x_2y_2$
v: det([[2,1],[1,1]])>0
k: Cần $\langle v,v\rangle>0$ với mọi $v\ne0$.
s: $v=(0;1)$ cho $-1<0$. Cái cuối ứng với ma trận có định thức $2-1=1>0$, hợp lệ.
? 2 n=1..4 c=1..4
Tính $\|[[c]]x^{[[n]]}\|$ với $\langle f,g\rangle=\displaystyle\int_0^1fg\,dx$.
= c/sqrt(2*n+1)
v: sqrt(I(x=>(c*x**n)**2,0,1))
k: $\|f\|=\sqrt{\langle f,f\rangle}$.
s: $\sqrt{[[c*c]]\cdot\dfrac1{[[2*n+1]]}}\approx[[c/sqrt(2*n+1)]]$.
? 2 b=1..5
Tìm $k$ để $x-k$ vuông góc với 1 theo $\displaystyle\int_0^{[[b]]}fg\,dx$.
= b/2
v: root(k=>I(x=>x-k,0,b),-1,9)
k: $\int(x-k)dx=0$.
s: $\dfrac{[[b*b]]}2-[[b]]k=0$, $k=[[b/2]]$. Đây là một bước Gram-Schmidt.
? 2 a=1..3 b=1..3 x=1..4 y=-4..-1
$\langle v,w\rangle=[[a]]v_1w_1+[[b]]v_2w_2$. Tính $\|([[x]];[[y]])\|$.
= sqrt(a*x*x+b*y*y)
v: sqrt(dot([x,y],mv([[a,0],[0,b]],[x,y])))
k: Chuẩn theo tích trong đã cho.
s: $\sqrt{[[a]]\cdot[[x*x]]+[[b]]\cdot[[y*y]]}\approx[[sqrt(a*x*x+b*y*y)]]$.
? 2 p=2..6 q=1..5
$\|v+w\|=[[p+q]]$, $\|v-w\|=[[p]]$. Tính $\langle v,w\rangle$.
= ((p+q)**2-p*p)/4
v: root(t=>(p+q)**2-p*p-4*t,-1,60)
k: Khai triển hai vế rồi trừ.
s: $\|v+w\|^2-\|v-w\|^2=4\langle v,w\rangle$. $\dfrac{[[(p+q)**2]]-[[p*p]]}4=[[((p+q)**2-p*p)/4]]$.
? 3 a=1..5
Trên $[-1,1]$, tìm đường thẳng $c+dx$ gần $[[a]]x^3$ nhất. Tìm $c$ và $d$.
= 0 ; 3*a/5
l: $c$ ; $d$
v: [round(1e9*I(x=>a*x**3,-1,1))/2e9,I(x=>a*x**4,-1,1)/I(x=>x*x,-1,1)]
k: $1$ và $x$ trực giao trên $[-1,1]$, chiếu riêng từng cái.
s: $\langle[[a]]x^3,1\rangle=0$. $d=\dfrac{[[a]]\cdot2/5}{2/3}=[[3*a/5]]$.
