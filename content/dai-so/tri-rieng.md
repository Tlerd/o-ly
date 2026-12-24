time: 35
# Hình dung
Xoay một quả địa cầu. Mọi điểm đều chạy đi chỗ khác, trừ trục quay. Trục đứng yên.
Mỗi phép biến đổi tuyến tính thường có vài hướng đặc biệt như vậy: mũi tên nằm trên hướng đó chỉ bị **dài ra hoặc ngắn lại**, không bị bẻ sang hướng khác. Hướng đó là vectơ riêng. Số lần dài ra là trị riêng.
@sim transform {"a":2,"b":1,"c":1,"d":2,"eigen":true,"circle":true,"title":"Đường xanh lá: hướng không bị bẻ"}
# Bài giảng
### Định nghĩa
$Ax=\lambda x$ với $x\ne0$. Ma trận to và rắc rối, nhưng dọc theo $x$ nó chỉ là phép nhân với một số.

### Cách tìm
Viết lại: $(A-\lambda I)x=0$ có nghiệm khác 0. Điều đó chỉ xảy ra khi $A-\lambda I$ không khả nghịch:
$$\det(A-\lambda I)=0$$
Đây là phương trình đặc trưng. Giải ra $\lambda$, rồi với mỗi $\lambda$ giải hệ thuần nhất để tìm $x$.

### Hai phép thử nhanh
Tổng các trị riêng bằng **vết** (tổng đường chéo). Tích các trị riêng bằng **định thức**. Dùng để bắt lỗi trong 5 giây.

### Chéo hóa
Đặt các vectơ riêng làm cột của $P$, các trị riêng lên đường chéo của $D$ theo cùng thứ tự. Khi $P$ khả nghịch:
$$A=PDP^{-1},\qquad A^k=PD^kP^{-1}$$
Lũy thừa 100 của ma trận chỉ còn là lũy thừa 100 của vài con số.

### Khi nào chéo hóa được
Cần đủ $n$ vectơ riêng độc lập. Có $n$ trị riêng **khác nhau** thì chắc chắn được. Trị riêng lặp thì phải kiểm tra. Ma trận $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ chỉ có một hướng riêng, nên không chéo hóa được.
# Công thức
- **Định nghĩa**: $Ax=\lambda x$, $x\neq0$.
  ~ Kéo tấm cao su: hầu hết mũi tên bị đổi hướng. Có vài mũi tên đặc biệt chỉ dài ra hay ngắn lại, không quay.
  > x | mũi tên không đổi hướng
  > \lambda | dài ra bao nhiêu lần
  > A | phép kéo
  + d=20[0..180/5]
  = x=([[cos(d*pi/180)]];[[sin(d*pi/180)]])\to Ax=([[2*cos(d*pi/180)+sin(d*pi/180)]];[[cos(d*pi/180)+2*sin(d*pi/180)]]) | thử góc $45^\circ$ và $135^\circ$: hai mũi tên thẳng hàng
  # -4.4..4.4 -3.1..3.1 bare: circle 0,0,1; vec 0,0,2*cos(d*pi/180)+sin(d*pi/180),cos(d*pi/180)+2*sin(d*pi/180) @3; vec 0,0,cos(d*pi/180),sin(d*pi/180) @1
- **Phương trình đặc trưng**: $\det(\lambda I-A)=0$.
  ~ Muốn có mũi tên khác 0 bị $\lambda I-A$ dồn về 0 thì phép đó phải ép phẳng mặt giấy. Ép phẳng nghĩa là định thức bằng 0.
  > \lambda I-A | bằng 0 trên vectơ riêng
  > \det | diện tích sau khi biến đổi
  > 0 | đã bị ép phẳng
  + L=2[0..4/0.5]
  = ([[L]]-2)^2-1=[[(L-2)**2-1]] | với $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$; bằng 0 tại 1 và 3
  # -0.3..4.3 -1.6..3.5 [λ|det]: curve (x-2)**2-1; dot L,(L-2)**2-1 @1; dot 1,0,3,0 @3
- **Cỡ 2**: $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.
  ~ Tìm hai số khi biết tổng và tích của chúng. Tổng là vết, tích là định thức.
  > \operatorname{tr}A | tổng hai trị riêng
  > \det A | tích hai trị riêng
  + t=5[-4..8] D=4[-6..4]
  = \lambda=\frac{[[t]]\pm\sqrt{[[t*t-4*D]]}}2 | trong căn âm thì phép này có quay
- **Vết và định thức**: $\sum\lambda_i=\operatorname{tr}A$, $\prod\lambda_i=\det A$.
  ~ Kiểm tra nhanh kết quả: cộng các trị riêng phải ra tổng đường chéo, nhân lại phải ra định thức.
  > \sum\lambda_i | cộng lại
  > \prod\lambda_i | nhân lại
  + a=4[-3..6] d=1[-3..6]
  = \text{tổng}=[[a]][[+d]]=[[a+d]],\ \text{tích}=[[a*d]] | $A=\begin{bmatrix}[[a]]&7\\0&[[d]]\end{bmatrix}$ có trị riêng $[[a]]$ và $[[d]]$
- **Chéo hóa**: $P^{-1}AP=D$.
  ~ Xoay bản đồ cho đường phố thẳng với mép giấy. Nhìn theo hướng riêng thì phép rối thành hai phép kéo giãn đơn giản.
  > P | xoay sang góc nhìn của vectơ riêng
  > P^{-1} | xoay về góc nhìn cũ
  > D | chỉ kéo giãn, không quay
  + a=3[1..5] b=1[1..5] n=4[1..8]
  = D^{[[n]]}=\begin{bmatrix}[[a**n]]&0\\0&[[b**n]]\end{bmatrix} | lũy thừa chỉ cần làm trên đường chéo
# Ví dụ
**Đề.** Tìm trị riêng và vectơ riêng của $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.

**Bước 1.** $\operatorname{tr}=7$, $\det=10$: $\lambda^2-7\lambda+10=0$, nên $\lambda=5$ và $\lambda=2$.

**Bước 2.** $\lambda=5$: $A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}$, nên $x=y$. Vectơ $(1;1)$.

**Bước 3.** $\lambda=2$: $\begin{bmatrix}2&1\\2&1\end{bmatrix}$, nên $y=-2x$. Vectơ $(1;-2)$.

**Bước 4.** Thử: $A(1;1)=(5;5)=5(1;1)$.
# Ngoài đời
Google bản đầu xếp hạng trang web bằng một vectơ riêng. Xem web là một ma trận: trang nào trỏ tới trang nào. Vectơ riêng ứng với trị riêng 1 cho biết một người bấm liên kết ngẫu nhiên mãi mãi sẽ ở mỗi trang bao nhiêu phần thời gian.
Cầu và tòa nhà cũng có trị riêng: chúng cho **tần số dao động riêng**. Kỹ sư phải giữ tần số đó xa nhịp gió và nhịp chân người.
# Lỗi hay gặp
- Cho vectơ 0 là vectơ riêng. Không bao giờ.
- Quên rằng mọi bội khác 0 của vectơ riêng cũng là vectơ riêng.
- Khử Gauss rồi đọc trị riêng trên đường chéo. Phép biến đổi dòng làm **đổi** trị riêng.
- Xếp cột của $P$ khác thứ tự với $D$.
# Câu hỏi
? 1 p=2..6 q=-3..1 c=1..4
Tìm hai trị riêng của $\begin{bmatrix}[[p]]&[[c]]\\0&[[q]]\end{bmatrix}$, số lớn trước.
= p ; q
l: $\lambda_1$ ; $\lambda_2$
v: eig([[p,c],[0,q]])
k: Ma trận tam giác: trị riêng nằm trên đường chéo.
s: $\det(A-\lambda I)=([[p]]-\lambda)([[q]]-\lambda)=0$.
? 1 a=1..5 b=1..3
Vectơ $(1;1)$ là vectơ riêng của $\begin{bmatrix}[[a]]&[[b]]\\[[b]]&[[a]]\end{bmatrix}$ với trị riêng bao nhiêu?
= a+b
v: mv([[a,b],[b,a]],[1,1])[0]
k: Nhân thử: $Ax=\lambda x$.
s: $A(1;1)=([[a+b]];[[a+b]])=[[a+b]](1;1)$.
? 2 p=3..6 q=-2..2 m=1..3
Tìm hai trị riêng của $A=\begin{bmatrix}[[p+m]]&[[m]]\\[[q-p-m]]&[[q-m]]\end{bmatrix}$, số lớn trước.
= p ; q
l: $\lambda_1$ ; $\lambda_2$
v: eig([[p+m,m],[q-p-m,q-m]])
if: q-p-m!=0
k: $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.
s: Vết $[[p+q]]$, định thức $[[(p+m)*(q-m)-m*(q-p-m)]]$. $\lambda^2 [[+(-(p+q))]]\lambda [[+p*q]]=0$ cho $[[p]]$ và $[[q]]$.
? 2 a=2..5 b=-3..1 c=1..4
$A$ cỡ 3 có trị riêng $[[a]]$, $[[b]]$, $[[c]]$. Tính vết và định thức của $A$.
= a+b+c ; a*b*c
l: vết ; định thức
v: [tr([[a,1,0],[0,b,1],[0,0,c]]),det([[a,1,0],[0,b,1],[0,0,c]])]
k: Vết là tổng, định thức là tích các trị riêng.
s: $[[a]]+([[b]])+[[c]]=[[a+b+c]]$ và $[[a]]\cdot([[b]])\cdot[[c]]=[[a*b*c]]$.
? 2
Ma trận nào **không** chéo hóa được?
* $\begin{bmatrix}3&1\\0&3\end{bmatrix}$
- $\begin{bmatrix}3&1\\0&2\end{bmatrix}$
- $\begin{bmatrix}3&0\\0&3\end{bmatrix}$
- $\begin{bmatrix}1&2\\2&1\end{bmatrix}$
v: rank([[0,1],[0,0]])==1
k: Cần đủ hai vectơ riêng độc lập.
s: $\lambda=3$ lặp hai lần, mà $A-3I$ có hạng 1 nên chỉ có một hướng riêng. Ba ma trận kia đều có đủ hai hướng.
? 3 p=2..3 k=3..5
$A=\begin{bmatrix}[[p]]&1\\0&1\end{bmatrix}$. Tính phần tử ở dòng 1, cột 2 của $A^{[[k]]}$.
= (p**k-1)/(p-1)
v: mpow([[p,1],[0,1]],k)[0][1]
k: $A^k=PD^kP^{-1}$.
s: Vectơ riêng: $(1;0)$ với $\lambda=[[p]]$, và $(1;[[1-p]])$ với $\lambda=1$. Nhân ra: $\dfrac{[[p]]^{[[k]]}-1}{[[p]]-1}=[[(p**k-1)/(p-1)]]$.
? 3 t=1..4 d=1..5
Tìm số $c$ nhỏ nhất để $\begin{bmatrix}[[t]]&1\\c&[[t+2*d]]\end{bmatrix}$ có mọi trị riêng là số thực.
= -d*d
v: root(c=>(2*t+2*d)**2-4*(t*(t+2*d)-c),-100,100)
k: Trị riêng thực khi $(\operatorname{tr})^2-4\det\ge0$.
s: Biệt thức bằng $(a-d)^2+4bc=[[4*d*d]]+4c\ge0$, nên $c\ge[[-d*d]]$.
