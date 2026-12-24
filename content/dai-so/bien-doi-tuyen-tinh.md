time: 25
# Hình dung
Vẽ một con mèo lên tấm cao su kẻ ô. Bạn xoay, kéo giãn hoặc đẩy xiên tấm cao su. Các ô vuông thành hình bình hành, nhưng vẫn đều nhau và đường thẳng vẫn thẳng.
Biến đổi tuyến tính là kiểu kéo cao su đó: tâm đứng yên, ô nào cũng méo giống ô nào.
@sim transform {"a":1,"b":0.6,"c":0,"d":1,"title":"Kéo tấm cao su"}
# Bài giảng
### Định nghĩa
$T:\mathbb R^n\to\mathbb R^m$ là **tuyến tính** khi giữ được hai phép tính:
1. $T(\mathbf x+\mathbf y)=T(\mathbf x)+T(\mathbf y)$.
2. $T(k\mathbf x)=k\,T(\mathbf x)$.

Cho $k=0$: luôn có $T(\mathbf0)=\mathbf0$. Vậy phép dời chỗ $\mathbf x\mapsto\mathbf x+\mathbf b$ **không** tuyến tính, vì nó dời gốc.

### Biết vài điểm là biết hết
Mọi vectơ đều là tổ hợp của các vectơ đơn vị: $\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n$. Vì $T$ tuyến tính,
$$T(\mathbf x)=x_1T(\mathbf e_1)+\cdots+x_nT(\mathbf e_n)=A\mathbf x$$
với $A$ có các cột là $T(\mathbf e_1),\dots,T(\mathbf e_n)$. Mọi biến đổi tuyến tính **chính là** một phép nhân ma trận.

### Bộ sưu tập trên mặt phẳng
- **Xoay** góc $\theta$: $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$.
- **Đối xứng** qua đường $y=mx$: $\dfrac1{1+m^2}\begin{bmatrix}1-m^2&2m\\2m&m^2-1\end{bmatrix}$.
- **Chiếu** lên đường $y=mx$: $\dfrac1{1+m^2}\begin{bmatrix}1&m\\m&m^2\end{bmatrix}$.
- **Kéo giãn**: $\begin{bmatrix}a&0\\0&d\end{bmatrix}$. **Đẩy xiên**: $\begin{bmatrix}1&k\\0&1\end{bmatrix}$.

@sim project {"title":"Phép chiếu: thả bóng xuống đường thẳng"}

### Nối hai phép biến đổi
Làm $T$ (ma trận $B$) rồi làm $S$ (ma trận $A$): phép nối $S\circ T$ có ma trận $AB$. Đây là lý do phép nhân ma trận được định nghĩa như vậy.
Phép chiếu làm hai lần cũng như một lần: $P^2=P$. Phép đối xứng làm hai lần thì về chỗ cũ: $Q^2=I$.
# Công thức
- **Tuyến tính**: $T(a\mathbf x+b\mathbf y)=aT(\mathbf x)+bT(\mathbf y)$.
  ~ Kéo tấm lưới cao su mà các đường vẫn thẳng, vẫn cách đều. Biết hai mũi tên đi đâu là biết mọi điểm đi đâu.
  > a\mathbf x+b\mathbf y | đi $a$ lần mũi tên này, $b$ lần mũi tên kia
  > aT(\mathbf x) | mũi tên đầu sau khi biến đổi
  > bT(\mathbf y) | mũi tên sau sau khi biến đổi
  + a=2[-2..3] b=1[-2..3]
  = T=[[a]](2;1)[[+b]](-1;1)=([[2*a-b]];[[a+b]]) | khi $T(\mathbf x)=(2;1)$, $T(\mathbf y)=(-1;1)$
  # -7..9 -5..7 [|]: vec 0,0,2*a,a @1; vec 2*a,a,2*a-b,a+b @2; vec 0,0,2*a-b,a+b @3
- **Ma trận của $T$**: $A=[\,T(\mathbf e_1)\ \cdots\ T(\mathbf e_n)\,]$.
  ~ Không cần hỏi máy về mọi điểm. Chỉ hỏi "mũi tên ngang đi đâu, mũi tên dọc đi đâu" rồi ghi hai câu trả lời thành hai cột.
  > T(\mathbf e_1) | cột 1: mũi tên ngang đi tới đâu
  > T(\mathbf e_n) | cột cuối: mũi tên cuối đi tới đâu
  + d=40[0..360/10]
  = A=\begin{bmatrix}[[cos(d*pi/180)]]&[[0-sin(d*pi/180)]]\\[[sin(d*pi/180)]]&[[cos(d*pi/180)]]\end{bmatrix} | phép quay $[[d]]^\circ$
  # -1.7..1.7 -1.2..1.2 bare: circle 0,0,1; vec 0,0,cos(d*pi/180),sin(d*pi/180) @1; vec 0,0,0-sin(d*pi/180),cos(d*pi/180) @2
- **Hợp**: ma trận của $S\circ T$ là $AB$.
  ~ Hai bộ lọc ảnh nối nhau có thể gộp thành một bộ lọc. Bộ lọc gần ảnh nhất làm trước.
  > T | làm trước, ma trận $B$
  > S | làm sau, ma trận $A$
  > AB | đọc từ phải sang trái
  + p=30[0..90/15] q=45[0..90/15]
  = R_{[[p]]^\circ}R_{[[q]]^\circ}=R_{[[p+q]]^\circ} | quay hai lần gộp thành một lần
- **Ngược**: ma trận của $T^{-1}$ là $A^{-1}$.
  ~ Tua ngược đoạn phim. Phép quay trái 30 độ thì ngược lại là quay phải 30 độ.
  > T^{-1} | làm ngược
  > A^{-1} | ma trận của việc làm ngược
  + d=30[0..180/10]
  = R_{[[d]]^\circ}^{-1}=R_{-[[d]]^\circ} | quay lại đúng chỗ cũ
- **Đối xứng và chiếu**: $Q=2P-I$. Đi đến bóng, rồi đi thêm một quãng nữa.
  ~ Soi gương: từ bạn đi tới mặt gương là bóng chiếu. Đi thêm đúng một quãng như vậy nữa là tới ảnh trong gương.
  > 2P | chiếu là $P$; đi hai lần như vậy
  > I | trừ đi vị trí lúc đầu
  + x=1[-3..4] y=3[-3..4]
  = P=([[(x+y)/2]];[[(x+y)/2]]) | chiếu $([[x]];[[y]])$ lên đường $y=x$
  = 2P-v=([[y]];[[x]]) | ảnh trong gương
  # -6..7 -4..5 [x|y]: line -5,-5,6,6; dot x,y @1; dot (x+y)/2,(x+y)/2 @2; dot y,x @3; dash x,y,y,x
# Ví dụ
**Đề.** Xoay điểm $(4;2)$ một góc $90^\circ$ ngược chiều kim đồng hồ, rồi đối xứng qua trục $x$. Tìm một ma trận làm cả hai.

**Bước 1.** Xoay: $B=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. Đối xứng: $A=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$.

**Bước 2.** Xoay trước nên đứng bên phải: $AB=\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$.

**Bước 3.** $AB\begin{bmatrix}4\\2\end{bmatrix}=\begin{bmatrix}-2\\-4\end{bmatrix}$.

**Nhìn lại.** Ma trận này là đối xứng qua đường $y=-x$.
# Ngoài đời
Điện thoại xoay ảnh khi bạn nghiêng máy. Phần mềm chữ nghiêng tạo chữ xiên bằng phép đẩy xiên với $k$ khoảng 0.2. Bóng của vật dưới nắng là một phép chiếu.
Mạng nơ-ron cần thêm các hàm không tuyến tính xen giữa. Nếu không, nối bao nhiêu lớp cũng chỉ bằng một ma trận.
# Lỗi hay gặp
- Gọi $f(x)=2x+3$ là tuyến tính theo nghĩa này. Nó không đưa 0 về 0.
- Viết ma trận xoay sai chỗ dấu trừ. Kiểm tra: $(1;0)$ phải đến $(\cos\theta;\sin\theta)$.
- Xếp $T(\mathbf e_i)$ thành dòng thay vì cột.
- Đảo thứ tự khi nối hai phép.
# Câu hỏi
? 1 a=-3..4 b=-3..4 c=-3..4 d=-3..4 x=-3..4!0 y=-3..4!0
$T$ tuyến tính, $T(1;0)=([[a]];[[b]])$, $T(0;1)=([[c]];[[d]])$. Tính $T([[x]];[[y]])$.
= a*x+c*y ; b*x+d*y
l: Tọa độ 1 ; Tọa độ 2
v: mv(T([[a,b],[c,d]]),[x,y])
k: $T(x;y)=x\,T(\mathbf e_1)+y\,T(\mathbf e_2)$.
s: $[[x]]([[a]];[[b]]) [[+y]]([[c]];[[d]])=([[a*x+c*y]];\ [[b*x+d*y]])$.
? 1
Phép nào **không** tuyến tính?
* $T(x;y)=(x+1;\ y)$
- $T(x;y)=(x+y;\ 0)$
- $T(x;y)=(2x;\ -y)$
- $T(x;y)=(y;\ x)$
k: Phép tuyến tính luôn đưa $\mathbf0$ về $\mathbf0$.
s: $T(0;0)=(1;0)\neq\mathbf0$. Đó là phép dời chỗ.
? 2 t=30|45|60|120|135 x=1..5 y=1..5
Xoay điểm $([[x]];[[y]])$ quanh gốc một góc $[[t]]^\circ$ ngược chiều kim đồng hồ. Tìm tọa độ mới.
= x*cos(t*pi/180)-y*sin(t*pi/180) ; x*sin(t*pi/180)+y*cos(t*pi/180)
l: $x'$ ; $y'$
v: (r=>[r*cos(atan2(y,x)+t*pi/180),r*sin(atan2(y,x)+t*pi/180)])(hypot(x,y))
k: Ma trận xoay: $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$.
s: $x'=[[x]]\cos[[t]]^\circ-[[y]]\sin[[t]]^\circ\approx[[x*cos(t*pi/180)-y*sin(t*pi/180)]]$.

$y'=[[x]]\sin[[t]]^\circ+[[y]]\cos[[t]]^\circ\approx[[x*sin(t*pi/180)+y*cos(t*pi/180)]]$.
? 2 m=1..3 x=1..6 y=-4..4
Chiếu điểm $([[x]];[[y]])$ vuông góc lên đường $y=[[m]]x$. Tìm tọa độ hình chiếu.
= (x+m*y)/(1+m*m) ; m*(x+m*y)/(1+m*m)
l: $x'$ ; $y'$
v: (s=>[s,m*s])(argmin(s=>(s-x)**2+(m*s-y)**2,-30,30))
k: Ma trận chiếu lên $y=mx$: $\dfrac1{1+m^2}\begin{bmatrix}1&m\\m&m^2\end{bmatrix}$.
s: $x'=\dfrac{[[x]]+[[m]]\cdot([[y]])}{[[1+m*m]]}\approx[[(x+m*y)/(1+m*m)]]$, $y'=[[m]]x'\approx[[m*(x+m*y)/(1+m*m)]]$.
? 2 a=2..5 k=2..5
Đẩy xiên $\begin{bmatrix}1&[[k]]\\0&1\end{bmatrix}$ trước, rồi giãn ngang $[[a]]$ lần. Ô (1,2) của ma trận chung là bao nhiêu?
= a*k
v: mul([[a,0],[0,1]],[[1,k],[0,1]])[0][1]
k: Việc làm trước đứng bên phải trong tích.
s: $\begin{bmatrix}[[a]]&0\\0&1\end{bmatrix}\begin{bmatrix}1&[[k]]\\0&1\end{bmatrix}$ có ô (1,2) bằng $[[a]]\cdot[[k]]=[[a*k]]$.
? 3 p=-3..3 q=-3..3 r=-3..3 s=-3..3
$T$ tuyến tính, $T(1;1)=([[p]];[[q]])$, $T(1;-1)=([[r]];[[s]])$. Tính $T(1;0)$.
= (p+r)/2 ; (q+s)/2
l: Tọa độ 1 ; Tọa độ 2
v: T(mul(mul([[p,r],[q,s]],inv([[1,1],[1,-1]])),[[1],[0]]))[0]
k: Viết vectơ cần tính thành tổ hợp của các vectơ đã biết ảnh.
s: $(1;0)=\frac12(1;1)+\frac12(1;-1)$. Vậy $T(1;0)=\frac12([[p+r]];\ [[q+s]])=([[(p+r)/2]];\ [[(q+s)/2]])$.
? 3
$P$ là phép chiếu lên một đường qua gốc. Đẳng thức nào đúng?
* $P^2=P$
- $P^2=I$
- $P$ khả nghịch
- $P^2=2P$
v: (P=>near(mul(P,P)[0][1],P[0][1]))([[0.2,0.4],[0.4,0.8]])
k: Điểm đã nằm trên đường thì chiếu nữa cũng đứng yên.
s: Chiếu lần hai không đổi gì nên $P^2=P$. $P$ ép mặt phẳng thành một đường, nên không khả nghịch.
