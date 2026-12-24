time: 20
# Hình dung
Cầm tờ giấy xoay, lật, trượt trên bàn: mọi khoảng cách trên giấy giữ nguyên. Bóp, kéo thì không. Phép biến đổi **giữ mọi khoảng cách** gọi là **đẳng cự**. Tin vui: trong mặt phẳng chỉ có quay và lật (nếu giữ yên gốc). Không còn gì khác.
@sim transform {"a":0.6,"b":-0.8,"c":0.8,"d":0.6,"circle":true,"title":"Phép quay: hình tròn vẫn là hình tròn đó"}
# Bài giảng
### Toán tử đối xứng
$\langle T(v),w\rangle=\langle v,T(w)\rangle$. Theo cơ sở **trực chuẩn**, ma trận của nó đối xứng. Định lý trục chính: khi đó có cơ sở trực chuẩn gồm toàn vectơ riêng.

### Đẳng cự
Tuyến tính và $\|T(v)\|=\|v\|$. Suy ra giữ luôn tích trong, góc, diện tích. Ma trận theo cơ sở trực chuẩn là **ma trận trực giao**.

### Phân loại
**Cỡ 2.** $\det=1$: phép quay. $\det=-1$: phép lật qua một đường thẳng.
**Cỡ 3.** $\det=1$: quay quanh một trục (luôn có trục, vì 1 là trị riêng). $\det=-1$: lật qua mặt phẳng, hoặc quay rồi lật.

### Tìm góc quay trong không gian
Phép quay có vết $1+2\cos\theta$. Trục là vectơ riêng ứng với 1.

### Hợp thành
Hai phép quay cho phép quay. Hai phép lật cho một **phép quay** gấp đôi góc giữa hai gương.
# Công thức
- **Quay**: $R_\theta=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$; **lật**: $Q=\begin{bmatrix}\cos2\varphi&\sin2\varphi\\\sin2\varphi&-\cos2\varphi\end{bmatrix}$.
  ~ Tờ giấy cứng trên bàn: chỉ có thể xoay nó, hoặc lật úp nó. Không còn cách nào khác giữ gốc đứng yên.
  > R_\theta | xoay góc $\theta$
  > Q | lật qua đường nghiêng góc $\varphi$
  > 2\varphi | lật qua gương nghiêng $\varphi$ thì quay đi gấp đôi
  + f=30[0..180/10]
  = (1;0)\to([[cos(2*f*pi/180)]];[[sin(2*f*pi/180)]]) | lật qua đường nghiêng $[[f]]^\circ$
  # -1.8..1.8 -1.3..1.3 bare: circle 0,0,1; line -1.5*cos(f*pi/180),-1.5*sin(f*pi/180),1.5*cos(f*pi/180),1.5*sin(f*pi/180); vec 0,0,1,0 @1; vec 0,0,cos(2*f*pi/180),sin(2*f*pi/180) @2
- **Đẳng cự**: $T^{-1}=T^T$, $\det T=\pm1$.
  ~ Không phóng to thu nhỏ gì cả thì diện tích giữ nguyên. Dấu cộng là chỉ xoay, dấu trừ là có lật úp.
  > T^{-1}=T^T | gỡ bằng cách lật bảng
  > \pm1 | cộng là xoay, trừ là lật
  + d=40[0..360/10]
  = \cos^2[[d]]^\circ+\sin^2[[d]]^\circ=[[1]] | định thức của phép xoay
- **Góc quay cỡ 3**: $\cos\theta=\dfrac{\operatorname{tr}A-1}2$.
  ~ Quả địa cầu xoay kiểu gì thì cũng có một trục đứng yên. Tổng đường chéo cho biết nó xoay bao nhiêu độ quanh trục đó.
  > \operatorname{tr}A | trục góp 1, phần xoay góp $2\cos\theta$
  > 1 | phần của trục đứng yên
  + d=60[0..180/10]
  = \operatorname{tr}A=1+2\cos[[d]]^\circ=[[1+2*cos(d*pi/180)]] | từ góc ra vết
  = \cos\theta=\frac{[[1+2*cos(d*pi/180)]]-1}2=[[cos(d*pi/180)]] | từ vết ra góc
# Ví dụ
**Đề.** $A=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$ là phép gì?

**Bước 1.** Cột trực chuẩn, $\det=1$: phép quay.

**Bước 2.** $\operatorname{tr}A=0$, $\cos\theta=-\dfrac12$, $\theta=120°$.

**Bước 3.** $A(1;1;1)=(1;1;1)$: trục là đường chéo khối lập phương. Nó đưa $x\to y\to z\to x$.
# Ngoài đời
Euler chứng minh rằng dù bạn xoay quả bóng đá bao nhiêu lần, theo bao nhiêu kiểu, kết quả cuối cùng luôn bằng **một lần quay** quanh một trục. Hệ quả vui: đặt bóng ở giữa sân đầu hiệp một và đầu hiệp hai, luôn có hai điểm trên vỏ bóng nằm đúng chỗ cũ. Game và tàu vũ trụ dùng điều này để lưu tư thế bằng một trục và một góc.
# Lỗi hay gặp
- Cho rằng $\det=\pm1$ là đủ để đẳng cự. $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ có định thức 1 mà méo hình.
- Lấy vết bằng $2\cos\theta$ cho cỡ 3. Phải cộng 1.
- Nghĩ hai lần lật cho một lần lật.
- Tịnh tiến giữ khoảng cách nhưng không tuyến tính.
# Câu hỏi
? 1 k=30|45|60|90|120 x=1..5
Quay $([[x]];0)$ một góc $[[k]]°$. Tìm ảnh.
= x*cos(k*pi/180) ; x*sin(k*pi/180)
l: $x$ ; $y$
v: mv([[cos(k*pi/180),-sin(k*pi/180)],[sin(k*pi/180),cos(k*pi/180)]],[x,0])
k: Cột 1 của $R_\theta$ là $(\cos\theta;\sin\theta)$.
s: $[[x]](\cos[[k]]°;\sin[[k]]°)\approx([[x*cos(k*pi/180)]];\ [[x*sin(k*pi/180)]])$.
? 1
Ma trận $\dfrac15\begin{bmatrix}3&4\\4&-3\end{bmatrix}$ là phép gì?
* Phép lật
- Phép quay
- Phép co giãn
- Không phải đẳng cự
v: near(det([[0.6,0.8],[0.8,-0.6]]),-1)
k: Trực giao và $\det=-1$ thì là lật.
s: Cột dài 1, vuông góc. $\det=\dfrac{-9-16}{25}=-1$.
? 2 k=30|45|60|90|120|150
Phép quay trong $\mathbb R^3$ có ma trận với vết $[[1+2*cos(k*pi/180)]]$. Góc quay là bao nhiêu độ (từ 0 đến 180)?
= k
v: acos((tr([[1,0,0],[0,cos(k*pi/180),0],[0,0,cos(k*pi/180)]])-1)/2)*180/pi
k: $\cos\theta=\frac{\operatorname{tr}A-1}2$.
s: $\cos\theta=[[cos(k*pi/180)]]$, $\theta=[[k]]°$.
? 2 p=10..40 q=50..80
Lật qua đường thẳng nghiêng $[[p]]°$, rồi lật qua đường nghiêng $[[q]]°$. Kết quả là quay bao nhiêu độ?
= 2*(q-p)
v: (M=>atan2(M[1][0],M[0][0])*180/pi)(mul([[cos(q*pi/90),sin(q*pi/90)],[sin(q*pi/90),-cos(q*pi/90)]],[[cos(p*pi/90),sin(p*pi/90)],[sin(p*pi/90),-cos(p*pi/90)]]))
k: Hai lần lật bằng quay gấp đôi góc giữa hai gương.
s: $2([[q]]-[[p]])=[[2*(q-p)]]°$.
? 2 a=1..5 b=1..5 c=1..5
$T$ đẳng cự, $\|v\|^2=[[a+b]]$, $\|w\|^2=[[b+c]]$, $\langle v,w\rangle=[[b]]$. Tính $\|T(v)-T(w)\|^2$.
= a+c
v: (d=>dot(d,d))([sqrt(a),0,-sqrt(c)])
k: Đẳng cự giữ khoảng cách.
s: $\|v-w\|^2=[[a+b]]-2\cdot[[b]]+[[b+c]]=[[a+c]]$.
? 2
Trị riêng thực của một phép đẳng cự chỉ có thể là
* $1$ hoặc $-1$
- $0$ hoặc $1$
- bất kỳ số dương nào
- bất kỳ số nào khác 0
k: $\|T(v)\|=\|v\|$.
s: $\|\lambda v\|=|\lambda|\|v\|=\|v\|$ nên $|\lambda|=1$.
? 3 x=1..5 y=1..5
Lật $([[x]];[[y]])$ qua đường thẳng $y=2x$. Tìm ảnh.
= (-3*x+4*y)/5 ; (4*x+3*y)/5
l: $x$ ; $y$
v: (t=>[2*t-x,4*t-y])((x+2*y)/5)
k: Ảnh bằng 2 lần bóng trên đường thẳng trừ chính nó.
s: Bóng: $\dfrac{[[x+2*y]]}5(1;2)$. Ảnh: $2\cdot$bóng$-([[x]];[[y]])=([[(-3*x+4*y)/5]];[[(4*x+3*y)/5]])$.
