time: 30
# Hình dung
Bóp quả bóng bay tròn bằng một phép biến đổi **đối xứng**: nó thành quả bầu dục, và các trục của quả bầu dục **vuông góc** với nhau. Phép đối xứng không vặn xoắn, chỉ kéo và nén theo các hướng vuông góc.
@sim transform {"a":2,"b":1,"c":1,"d":2,"circle":true,"eigen":true,"title":"Ma trận đối xứng: hai hướng riêng luôn vuông góc"}
# Bài giảng
### Ma trận trực giao
$P$ có các cột vuông góc nhau và dài 1. Khi đó $P^{-1}=P^T$: nghịch đảo miễn phí. Phép nhân với $P$ giữ nguyên độ dài và góc: quay hoặc lật.

### Định lý trục chính
$A$ đối xứng thực khi và chỉ khi có $P$ trực giao với $P^TAP$ là đường chéo. Trị riêng đều thực. Vectơ riêng của hai trị riêng khác nhau **tự động** vuông góc.

### Cách làm
1. Tìm trị riêng.
2. Tìm cơ sở của từng không gian riêng.
3. Trong không gian riêng chiều lớn hơn 1, dùng Gram-Schmidt.
4. Chia mỗi vectơ cho độ dài, xếp làm cột.

### Xác định dương
$A$ đối xứng, mọi trị riêng dương. Tương đương: $x^TAx>0$ với mọi $x\ne0$. Hình ảnh: đồ thị $x^TAx$ là cái bát ngửa, có đáy duy nhất.
Cách kiểm tra nhanh: các **định thức con chính** (góc trên trái cỡ 1, 2, 3...) đều dương.

### Cholesky
Xác định dương thì viết được $A=U^TU$ với $U$ tam giác trên, đường chéo dương. Nó như căn bậc hai của ma trận, và nhanh gấp đôi LU.
# Công thức
- **Trực giao**: $P^TP=I$, $P^{-1}=P^T$, $\|Px\|=\|x\|$.
  ~ Xoay tờ giấy không làm hình vẽ to ra hay méo đi. Muốn xoay trả lại thì chỉ cần lật bảng số, khỏi tính nghịch đảo.
  > P^TP=I | các cột vuông góc, dài 1
  > P^{-1}=P^T | nghịch đảo miễn phí
  > \|Px\|=\|x\| | chiều dài giữ nguyên
  + d=30[0..360/10] x=3[1..4]
  = \|Px\|=\sqrt{([[x]]\cos[[d]]^\circ)^2+([[x]]\sin[[d]]^\circ)^2}=[[Math.hypot(x*cos(d*pi/180),x*sin(d*pi/180))]] | vẫn dài $[[x]]$
  # -6..6 -4.3..4.3 bare: circle 0,0,x; vec 0,0,x,0 @1; vec 0,0,x*cos(d*pi/180),x*sin(d*pi/180) @2
- **Trục chính**: $A=A^T\iff P^TAP=D$ với $P$ trực giao.
  ~ Phép kéo đối xứng luôn có các hướng riêng vuông góc nhau. Chỉ cần xoay tờ giấy cho khớp là thấy nó chỉ kéo dài theo hai trục.
  > A=A^T | bảng số đối xứng qua đường chéo
  > P | xoay giấy
  > D | kéo dài theo từng trục
  + b=1[-2..2/0.5]
  = A=\begin{bmatrix}3&[[b]]\\[[b]]&3\end{bmatrix}:\ \lambda=[[3+b]],\ [[3-b]] | hai trục luôn là $(1;1)$ và $(1;-1)$
  # -7.5..7.5 -5.4..5.4 bare: circle 0,0,1; param 3*cos(t)+b*sin(t), b*cos(t)+3*sin(t), 0, 6.283 @3; vec 0,0,(3+b)*0.707,(3+b)*0.707 @1; vec 0,0,(3-b)*0.707,(b-3)*0.707 @2
- **Phổ**: $A=\lambda_1f_1f_1^T+\dots+\lambda_nf_nf_n^T$.
  ~ Một bản nhạc là tổng của từng nhạc cụ. Mỗi mảnh $f_if_i^T$ là một nhạc cụ, $\lambda_i$ là âm lượng của nó.
  > \lambda_1 | âm lượng nhạc cụ 1
  > f_1f_1^T | chiếu lên hướng 1
  > \lambda_n | âm lượng nhạc cụ cuối
  + p=4[0..6] q=2[0..6]
  = \frac{[[p]]}2\begin{bmatrix}1&1\\1&1\end{bmatrix}+\frac{[[q]]}2\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}[[(p+q)/2]]&[[(p-q)/2]]\\[[(p-q)/2]]&[[(p+q)/2]]\end{bmatrix} | hai mảnh ghép lại
- **Xác định dương** $\iff$ mọi $\lambda>0$ $\iff$ mọi định thức con chính $>0$ $\iff A=U^TU$.
  ~ Cái bát: đi hướng nào từ đáy cũng lên dốc. Có một hướng xuống dốc là thành yên ngựa.
  > \lambda>0 | hướng nào cũng lên dốc
  > >0 | kiểm bằng các định thức nhỏ ở góc
  > A=U^TU | có "căn bậc hai", nên $x^TAx=\|Ux\|^2$
  + a=2[-2..4] b=1[-3..3] c=2[-2..4]
  = [[a]]>0\ ?,\ [[a]]\cdot[[c]]-([[b]])^2=[[a*c-b*b]]>0\ ? | $\begin{bmatrix}[[a]]&[[b]]\\[[b]]&[[c]]\end{bmatrix}$ $[[a>0&&a*c-b*b>0?'xác định dương':'không xác định dương']]$
# Ví dụ
**Đề.** Chéo hóa trực giao $A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$.

**Bước 1.** $(3-\lambda)^2=1$: $\lambda=4,\ 2$.

**Bước 2.** Vectơ riêng $(1;1)$ và $(1;-1)$, đã vuông góc.

**Bước 3.** $P=\dfrac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $P^TAP=\operatorname{diag}(4;2)$. Cả hai trị riêng dương nên $A$ xác định dương.
# Ngoài đời
Bẻ một thanh thép, bên trong có ứng suất theo mọi hướng, ghi bằng ma trận đối xứng $3\times3$. Định lý trục chính bảo rằng luôn có ba hướng vuông góc mà ở đó chỉ có kéo hoặc nén, không có trượt. Vết nứt thường mở theo hướng kéo mạnh nhất. Viên phấn bị vặn sẽ gãy theo đường xoắn 45 độ vì lý do này.
# Lỗi hay gặp
- Quên chia cho độ dài: cột vuông góc mà chưa dài 1 thì $P^{-1}\ne P^T$.
- Tưởng ma trận có toàn số dương thì xác định dương. $\begin{bmatrix}1&2\\2&1\end{bmatrix}$ có trị riêng $-1$.
- Chỉ kiểm tra $\det A>0$. $-I$ cỡ 2 có định thức 1 mà xác định **âm**.
- Áp dụng cho ma trận không đối xứng.
# Câu hỏi
? 1 a=1..6 b=1..5
Tìm hai trị riêng của $\begin{bmatrix}[[a]]&[[b]]\\[[b]]&[[a]]\end{bmatrix}$, số lớn trước.
= a+b ; a-b
l: $\lambda_1$ ; $\lambda_2$
v: eig([[a,b],[b,a]])
k: $(a-\lambda)^2=b^2$.
s: $[[a]]\pm[[b]]$: $[[a+b]]$ và $[[a-b]]$, ứng với $(1;1)$ và $(1;-1)$.
? 1
Ma trận nào trực giao?
* $\dfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}$
- $\begin{bmatrix}1&-1\\1&1\end{bmatrix}$
- $\begin{bmatrix}1&1\\0&1\end{bmatrix}$
- $\begin{bmatrix}2&0\\0&\frac12\end{bmatrix}$
v: near(norm([0.6,0.8]),1)&&near(dot([0.6,0.8],[-0.8,0.6]),0)
k: Cột vuông góc nhau và dài 1.
s: $\sqrt{0.36+0.64}=1$. Ma trận thứ hai có cột vuông góc nhưng dài $\sqrt2$.
? 2 a=1..5 b=-4..4!0
$\begin{bmatrix}[[a]]&[[b]]\\[[b]]&k\end{bmatrix}$ xác định dương khi $k$ lớn hơn số nào?
= b*b/a
v: root(k=>det([[a,b],[b,k]]),-1,40)
k: Định thức con chính: $a>0$ và $\det>0$.
s: $[[a]]k-[[b*b]]>0$, nên $k>\dfrac{[[b*b]]}{[[a]]}\approx[[b*b/a]]$.
? 2 a=1..4 b=1..4 c=1..4
Tìm $u_{11},u_{12},u_{22}$ của Cholesky $\begin{bmatrix}[[a*a]]&[[a*b]]\\[[a*b]]&[[b*b+c*c]]\end{bmatrix}=U^TU$.
= a ; b ; c
l: $u_{11}$ ; $u_{12}$ ; $u_{22}$
v: [sqrt(a*a),a*b/sqrt(a*a),sqrt(det([[a*a,a*b],[a*b,b*b+c*c]])/(a*a))]
k: Nhân $U^TU$ rồi so từng ô.
s: $u_{11}=\sqrt{[[a*a]]}=[[a]]$; $u_{12}=\dfrac{[[a*b]]}{[[a]]}=[[b]]$; $u_{22}=\sqrt{[[b*b+c*c]]-[[b*b]]}=[[c]]$.
? 2 p=1..5 q=1..5
$A$ đối xứng có trị riêng $[[p]]$ ứng với $(1;1)$, và $[[-q]]$ ứng với $(1;-1)$. Tìm phần tử $a_{11}$ và $a_{12}$.
= (p-q)/2 ; (p+q)/2
l: $a_{11}$ ; $a_{12}$
v: mul(mul([[1,1],[1,-1]],[[p,0],[0,-q]]),[[0.5,0.5],[0.5,-0.5]])[0]
k: Khai triển phổ: $A=\lambda_1f_1f_1^T+\lambda_2f_2f_2^T$ với $f$ dài 1.
s: $\dfrac{[[p]]}2\begin{bmatrix}1&1\\1&1\end{bmatrix}-\dfrac{[[q]]}2\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$: $a_{11}=[[(p-q)/2]]$, $a_{12}=[[(p+q)/2]]$.
? 2
$A$ đối xứng có $\det A>0$ và $\operatorname{tr}A>0$, cỡ 2. Kết luận nào đúng?
* $A$ xác định dương
- $A$ có một trị riêng âm
- $A$ là ma trận trực giao
- Chưa kết luận được gì
k: Tích dương thì hai trị riêng cùng dấu, tổng dương thì cùng dương.
s: Chỉ đúng cho cỡ 2. Với cỡ 3, $\operatorname{diag}(-1;-1;5)$ là phản ví dụ.
? 3 a=2..6 b=1..3
Tìm trị riêng lớn nhất của $\begin{bmatrix}[[a]]&[[b]]&[[b]]\\[[b]]&[[a]]&[[b]]\\[[b]]&[[b]]&[[a]]\end{bmatrix}$ và trị riêng kép còn lại.
= a+2*b ; a-b
l: lớn nhất ; kép
v: (e=>[e[0],(3*a-e[0])/2])(eig([[a,b,b],[b,a,b],[b,b,a]]))
k: $(1;1;1)$ là vectơ riêng. Các vectơ vuông góc với nó cũng vậy.
s: Nhân với $(1;1;1)$: $[[a]]+2\cdot[[b]]=[[a+2*b]]$. Nhân với $(1;-1;0)$: $[[a]]-[[b]]=[[a-b]]$, không gian riêng chiều 2.
