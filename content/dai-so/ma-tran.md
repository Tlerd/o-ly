time: 25
# Hình dung
Một công thức nấu ăn: phở cần 200 g bánh và 100 g thịt, bún cần 150 g bún và 120 g thịt. Nhà hàng bán 30 phở và 20 bún. Cần mua bao nhiêu thịt?
Bạn lấy định lượng mỗi món nhân với số tô rồi cộng lại. Bảng định lượng là **ma trận**, danh sách số tô là **vectơ**, phép tính vừa làm là **nhân ma trận với vectơ**.
@story anh-so

Giờ tự tay thử:
@sim transform {"title":"Ma trận đưa mỗi điểm đến chỗ mới"}
# Bài giảng
### Ma trận là bảng số
Ma trận cỡ $m\times n$ có $m$ dòng, $n$ cột. Phần tử $a_{ij}$ nằm ở dòng $i$, cột $j$. Luôn đọc dòng trước, cột sau.
Cộng hai ma trận cùng cỡ: cộng từng ô. Nhân với số: nhân từng ô. **Chuyển vị** $A^T$: dòng thành cột. Ma trận **đối xứng** khi $A^T=A$.

### Nhân ma trận với vectơ: hai cách nhìn
**Nhìn theo cột.** $A\mathbf x$ là tổ hợp các cột của $A$, với hệ số lấy từ $\mathbf x$:
$$\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}5\\6\end{bmatrix}=5\begin{bmatrix}1\\3\end{bmatrix}+6\begin{bmatrix}2\\4\end{bmatrix}=\begin{bmatrix}17\\39\end{bmatrix}$$
**Nhìn theo dòng.** Mỗi ô kết quả là một dòng của $A$ nhân từng cặp với $\mathbf x$ rồi cộng: $1\cdot5+2\cdot6=17$.
Cách theo dòng để tính nhanh. Cách theo cột để **hiểu**.

### Hệ phương trình gọn trong ba chữ
Hệ tuyến tính viết thành $A\mathbf x=\mathbf b$. Theo cách nhìn cột, câu hỏi trở thành: có pha được $\mathbf b$ từ các cột của $A$ không, và pha theo tỉ lệ nào?

### Ma trận là một cỗ máy
Đưa vectơ $\mathbf x$ vào, nhận $A\mathbf x$ ra. Cột thứ nhất là nơi $(1;0)$ đáp xuống, cột thứ hai là nơi $(0;1)$ đáp xuống. Biết hai nơi đó là biết hết. Ở bảng phía trên, hãy thử $a=0,b=-1,c=1,d=0$: cả mặt phẳng xoay $90^\circ$.

### Đối xứng và phản đối xứng
$A^T=-A$ thì gọi là **phản đối xứng**: đường chéo toàn số 0, hai góc trái dấu nhau. Mọi ma trận vuông tách được, đúng một cách, thành tổng của hai kiểu:
$$A=\tfrac12(A+A^T)+\tfrac12(A-A^T)$$
Trong cơ học, phần đối xứng là **kéo giãn**, phần phản đối xứng là **xoay**.
# Công thức
- **Theo cột**: $A\mathbf x=x_1\mathbf a_1+x_2\mathbf a_2+\cdots+x_n\mathbf a_n$.
  ~ Pha màu: lấy 2 thìa đỏ, 1 thìa vàng. $x$ là số thìa, các cột là các lọ màu.
  > x_1 | bao nhiêu phần cột 1
  > \mathbf a_1 | cột 1, là một mũi tên
  > x_2 | bao nhiêu phần cột 2
  > \mathbf a_2 | cột 2
  + x=2[-2..3/0.5] y=1[-2..3/0.5]
  = [[x]](2;0.5)[[+y]](0.5;1.5)=([[2*x+0.5*y]];[[0.5*x+1.5*y]]) | đi theo mũi tên 1 rồi mũi tên 2
  # -6..8 -5..6 [|]: vec 0,0,2*x,0.5*x @1; vec 2*x,0.5*x,2*x+0.5*y,0.5*x+1.5*y @3; vec 0,0,2*x+0.5*y,0.5*x+1.5*y @4
- **Theo dòng**: $(A\mathbf x)_i=a_{i1}x_1+\cdots+a_{in}x_n$.
  ~ Tính tiền giỏ hàng: số lượng từng món nhân giá từng món rồi cộng. Mỗi dòng là một cửa hàng.
  > a_{i1}x_1 | món 1: giá nhân số lượng
  > a_{in}x_n | món cuối: giá nhân số lượng
  > (A\mathbf x)_i | tổng tiền ở cửa hàng $i$
  + x=2[0..9] y=3[0..9]
  = 15\cdot[[x]]+10\cdot[[y]]=[[15*x+10*y]] | quán 1, nghìn đồng
  = 12\cdot[[x]]+11\cdot[[y]]=[[12*x+11*y]] | quán 2, nghìn đồng
- **Cỡ**: $(m\times n)$ nhân vectơ $n$ số cho vectơ $m$ số.
  ~ Máy ép trái cây có $n$ lỗ bỏ vào và $m$ vòi ra. Bỏ sai số lỗ thì máy không chạy.
  > n | số thứ bỏ vào
  > m | số thứ lấy ra
  + m=2[1..5] n=3[1..5]
  = ([[m]]\times[[n]])\cdot([[n]]\times1)\to([[m]]\times1) | hai số $[[n]]$ ở giữa phải khớp
- **Tuyến tính**: $A(\mathbf x+\mathbf y)=A\mathbf x+A\mathbf y$; $A(k\mathbf x)=k(A\mathbf x)$.
  ~ Mua hai giỏ rồi tính tiền chung, hay tính từng giỏ rồi cộng: cùng một số tiền. Mua gấp ba thì trả gấp ba.
  > A\mathbf x+A\mathbf y | tính từng giỏ rồi cộng
  > k(A\mathbf x) | tính một giỏ rồi nhân
  + k=3[1..6] x=2[1..6]
  = 15\cdot([[k]]\cdot[[x]])=[[15*k*x]]=[[k]]\cdot(15\cdot[[x]]) | nhân trước hay sau cũng vậy
- **Chuyển vị**: $(A^T)_{ij}=a_{ji}$; $(A+B)^T=A^T+B^T$.
  ~ Bảng điểm: dòng là học sinh, cột là môn. Lật lại thì dòng là môn, cột là học sinh. Số liệu không mất gì.
  > a_{ji} | đổi vai dòng và cột
  > A^T+B^T | lật rồi cộng, hay cộng rồi lật, như nhau
  + a=7[0..10] b=9[0..10]
  = \begin{bmatrix}5&[[a]]\\[[b]]&6\end{bmatrix}^T=\begin{bmatrix}5&[[b]]\\[[a]]&6\end{bmatrix} | hai số $[[a]]$ và $[[b]]$ đổi chỗ qua đường chéo
# Ví dụ
**Đề.** Viết $\mathbf b=\begin{bmatrix}7\\8\end{bmatrix}$ thành tổ hợp của $\begin{bmatrix}1\\2\end{bmatrix}$ và $\begin{bmatrix}3\\2\end{bmatrix}$.

**Bước 1.** Cần $x_1,x_2$ sao cho $x_1+3x_2=7$ và $2x_1+2x_2=8$.

**Bước 2.** Từ phương trình hai: $x_1+x_2=4$. Trừ khỏi phương trình một: $2x_2=3$, nên $x_2=1.5$ và $x_1=2.5$.

**Thử lại.** $2.5\begin{bmatrix}1\\2\end{bmatrix}+1.5\begin{bmatrix}3\\2\end{bmatrix}=\begin{bmatrix}7\\8\end{bmatrix}$. Đúng.
# Ngoài đời
Ảnh xám cỡ $1920\times1080$ là một ma trận hơn hai triệu số, mỗi số là độ sáng của một điểm ảnh. Làm sáng ảnh là cộng thêm một ma trận.
Mỗi lớp của mạng nơ-ron tính $A\mathbf x+\mathbf b$. Các mô hình ngôn ngữ lớn dành phần lớn thời gian để nhân ma trận.
# Lỗi hay gặp
- Đọc cỡ ngược: $2\times3$ là 2 dòng, 3 cột.
- Nhân khi cỡ không khớp. Số cột của $A$ phải bằng số phần tử của $\mathbf x$.
- Nhân cột của $A$ với $\mathbf x$ thay vì nhân dòng.
- Cộng hai ma trận khác cỡ.
# Câu hỏi
? 1 a=-3..4 b=-3..4 c=-3..4 d=-3..4 x=-3..4!0 y=-3..4!0
Tính $\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}\begin{bmatrix}[[x]]\\[[y]]\end{bmatrix}$.
= a*x+b*y ; c*x+d*y
l: Số trên ; Số dưới
v: mv([[a,b],[c,d]],[x,y])
k: Mỗi ô kết quả là một dòng của ma trận nhân từng cặp với vectơ rồi cộng.
s: Trên: $([[a]])([[x]])+([[b]])([[y]])=[[a*x+b*y]]$. Dưới: $([[c]])([[x]])+([[d]])([[y]])=[[c*x+d*y]]$.
? 1 m=2..5 n=6..9
Ma trận $A$ có cỡ $[[m]]\times[[n]]$. Để tính $A\mathbf x$, $\mathbf x$ phải có bao nhiêu số? Kết quả có bao nhiêu số?
= n ; m
l: $\mathbf x$ ; Kết quả
v: [T(Array(m).fill(Array(n).fill(1))).length, mv(Array(m).fill(Array(n).fill(1)),Array(n).fill(1)).length]
k: Mỗi cột của $A$ cần một hệ số từ $\mathbf x$. Mỗi dòng của $A$ cho một ô kết quả.
s: $A$ có $[[n]]$ cột nên $\mathbf x$ có $[[n]]$ số. $A$ có $[[m]]$ dòng nên kết quả có $[[m]]$ số.
? 2 x=-3..4 y=-3..4 a=1..3 c=1..3
Tìm $x_1,x_2$ để $x_1\begin{bmatrix}1\\[[a]]\end{bmatrix}+x_2\begin{bmatrix}[[-c]]\\1\end{bmatrix}=\begin{bmatrix}[[x-c*y]]\\[[a*x+y]]\end{bmatrix}$.
= x ; y
l: $x_1$ ; $x_2$
v: solve([[1,-c],[a,1]],[x-c*y,a*x+y])
k: Tổ hợp các cột bằng $\mathbf b$ chính là hệ $A\mathbf x=\mathbf b$.
s: Hệ: $x_1-[[c]]x_2=[[x-c*y]]$ và $[[a]]x_1+x_2=[[a*x+y]]$. Khử $x_1$: $[[1+a*c]]x_2=[[(1+a*c)*y]]$, nên $x_2=[[y]]$, $x_1=[[x]]$.
? 2 p=20..60 q=20..60
Mỗi tô phở cần 200 g bánh, 100 g thịt. Mỗi tô bún cần 150 g bún, 120 g thịt. Bán $[[p]]$ phở và $[[q]]$ bún thì cần bao nhiêu kg thịt?
= (100*p+120*q)/1000
u: kg
v: mv([[200,0],[0,150],[100,120]],[p,q])[2]/1000
k: Dòng "thịt" của bảng định lượng nhân với vectơ số tô.
s: $100\cdot[[p]]+120\cdot[[q]]=[[100*p+120*q]]$ g $=[[(100*p+120*q)/1000]]$ kg.
? 2 a=-3..3!0 b=1..4 c=-4..4!0 d=2..5
Ma trận $A$ đưa $(1;0)$ đến $([[a]];[[b]])$ và $(0;1)$ đến $([[c]];[[d]])$. Nó đưa $(2;3)$ đến đâu?
= 2*a+3*c ; 2*b+3*d
l: $x$ ; $y$
v: mv(T([[a,b],[c,d]]),[2,3])
k: Các cột của ma trận là ảnh của các vectơ đơn vị. $A\mathbf x$ là tổ hợp các cột.
s: $2([[a]];[[b]])+3([[c]];[[d]])=([[2*a+3*c]];\ [[2*b+3*d]])$.
? 3 a=1..5 b=-4..4 k=-3..5
Tìm $k$ để ma trận $\begin{bmatrix}[[a]]&2k [[+b]]\\ [[2*k+b]]&5\end{bmatrix}$ đối xứng.
= k
v: root(t=>2*t+b-(2*k+b),-100,100)
k: Đối xứng nghĩa là $a_{12}=a_{21}$: soi gương qua đường chéo.
s: $2k [[+b]]=[[2*k+b]]$, nên $k=[[k]]$.
? 3
Biết $A\mathbf u=\begin{bmatrix}1\\2\end{bmatrix}$ và $A\mathbf v=\begin{bmatrix}0\\-1\end{bmatrix}$. Vectơ $A(3\mathbf u-2\mathbf v)$ bằng gì?
* $\begin{bmatrix}3\\8\end{bmatrix}$
- $\begin{bmatrix}3\\4\end{bmatrix}$
- $\begin{bmatrix}1\\3\end{bmatrix}$
- Không đủ dữ kiện vì chưa biết $A$
v: 3*1-2*0===3 && 3*2-2*(-1)===8
k: Nhân ma trận có tính tuyến tính: $A(k\mathbf u+l\mathbf v)=kA\mathbf u+lA\mathbf v$.
s: $3\begin{bmatrix}1\\2\end{bmatrix}-2\begin{bmatrix}0\\-1\end{bmatrix}=\begin{bmatrix}3\\8\end{bmatrix}$. Không cần biết $A$.
? 2 a=-5..5 b=-6..6 c=-6..6 d=-5..5
Tách $A=\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}$ thành phần đối xứng cộng phần phản đối xứng. Tìm ô (1,2) của mỗi phần.
if: b!=c
= (b+c)/2 ; (b-c)/2
l: đối xứng ; phản đối xứng
v: solve([[1,1],[1,-1]],[b,c])
k: $\frac12(A+A^T)$ và $\frac12(A-A^T)$.
s: $\frac{[[b]][[+c]]}2=[[(b+c)/2]]$ và $\frac{[[b]]-([[c]])}2=[[(b-c)/2]]$.
