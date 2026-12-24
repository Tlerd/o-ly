time: 25
# Hình dung
Sáng bạn đi tất rồi đi giày. Hai việc nối nhau thành một việc: "mang chân". Đổi thứ tự thì ra kết quả buồn cười.
Mỗi ma trận là một việc làm với mặt phẳng. Nhân hai ma trận là làm việc này rồi làm tiếp việc kia. Vì thế thứ tự rất quan trọng.
@story di-cho

Giờ tự tay thử:
@sim transform {"a":0,"b":-1,"c":1,"d":0,"title":"Xoay 90 độ. Thử đổi thành phép khác."}
# Bài giảng
### Vì sao nhân kiểu lạ như vậy
Đưa $\mathbf x$ qua $B$, rồi qua $A$: được $A(B\mathbf x)$. Ta muốn **một** ma trận làm cả hai việc, gọi là $AB$. Cột $j$ của $AB$ là nơi vectơ đơn vị thứ $j$ đáp xuống sau hai bước, tức là $A$ nhân cột $j$ của $B$:
$$AB=\begin{bmatrix}A\mathbf b_1&A\mathbf b_2&\cdots&A\mathbf b_n\end{bmatrix}$$
Tính từng ô: ô $(i,j)$ là **dòng $i$ của $A$** nhân từng cặp với **cột $j$ của $B$** rồi cộng.

### Cỡ phải khớp
$(m\times n)(n\times p)=m\times p$. Hai số ở giữa phải bằng nhau. Hai số ở ngoài là cỡ kết quả.

### Những điều quen mà không còn đúng
1. $AB$ thường khác $BA$. Có khi một tích tính được mà tích kia không.
2. $AB=0$ không kéo theo $A=0$ hay $B=0$.
3. $AB=AC$ không cho phép gạch bỏ $A$.

### Những điều vẫn đúng
Kết hợp: $A(BC)=(AB)C$. Phân phối: $A(B+C)=AB+AC$. Ma trận **đơn vị** $I$ có số 1 trên đường chéo, đóng vai số 1: $AI=IA=A$.
Chuyển vị đảo thứ tự: $(AB)^T=B^TA^T$.

### Đếm đường đi
Vẽ các thành phố và đường nối. Cho $a_{ij}=1$ nếu có đường từ $j$ đến $i$. Khi đó ô $(i,j)$ của $A^k$ đếm số cách đi từ $j$ đến $i$ bằng đúng $k$ chặng. Phép nhân tự cộng qua mọi điểm trung chuyển.
# Công thức
- **Ô của tích**: $(AB)_{ij}=\sum_ka_{ik}b_{kj}$. Dòng nhân cột.
  ~ An mua 1 trà 3 bánh. Quán bán trà 35, bánh 30. Ghép từng món với đúng giá của nó, nhân rồi cộng.
  > a_{ik} | dòng $i$: số lượng món $k$ của người $i$
  > b_{kj} | cột $j$: giá món $k$ ở quán $j$
  > \sum_k | cộng qua mọi món
  + a=1[0..5] b=3[0..5]
  = [[a]]\cdot35+[[b]]\cdot30=[[35*a+30*b]] | tiền của người này ở quán 1
- **Cỡ**: $(m\times n)(n\times p)\to m\times p$.
  ~ Chuyến bay nối: nơi đến của chặng 1 phải là nơi đi của chặng 2. Số $n$ ở giữa là sân bay nối.
  > n | phải khớp nhau
  > m | còn lại bên trái
  > p | còn lại bên phải
  + m=2[1..5] n=3[1..5] p=4[1..5]
  = ([[m]]\times[[n]])([[n]]\times[[p]])\to[[m]]\times[[p]] | số ở giữa biến mất
- **Kết hợp**: $A(BC)=(AB)C$.
  ~ Đi A tới B tới C tới D. Gộp hai chặng đầu hay hai chặng sau thành một thì vẫn cùng chuyến đi. Chỉ không được đổi thứ tự.
  > A(BC) | gộp hai việc sau
  > (AB)C | gộp hai việc trước
  + a=2[1..5] b=3[1..5] c=4[1..5]
  = [[a]]\cdot([[b]]\cdot[[c]])=[[a*b*c]]=([[a]]\cdot[[b]])\cdot[[c]] | với cỡ 1×1 thì là phép nhân thường
- **Chuyển vị**: $(AB)^T=B^TA^T$.
  ~ Mang tất rồi mang giày. Nhìn trong gương lật ngược, thứ tự cũng bị đảo.
  > B^T | người vào sau lên trước
  > A^T | người vào trước ra sau
  + m=2[1..5] n=3[1..5] p=4[1..5]
  = ([[p]]\times[[n]])([[n]]\times[[m]])\to[[p]]\times[[m]] | chỉ thứ tự này mới khớp cỡ
- **Nhìn chung**: $AB\neq BA$.
  ~ Xoay rồi kéo giãn khác với kéo giãn rồi xoay. Như mặc áo rồi tắm khác với tắm rồi mặc áo.
  > AB | làm $B$ trước, $A$ sau
  > BA | làm $A$ trước, $B$ sau
  + k=2[1..3/0.5]
  = \text{kéo rồi xoay: }(1;0)\to([[k]];0)\to(0;[[k]]) | mũi tên vàng
  = \text{xoay rồi kéo: }(1;0)\to(0;1)\to(0;1) | mũi tên xanh, ngắn hơn
  # -2.5..4 -0.8..3.5 bare: vec 0,0,1,0; vec -0.1,0,-0.1,k @1; vec 0.1,0,0.1,1 @2
# Ví dụ
**Đề.** Cho $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}3&0\\1&2\end{bmatrix}$. Tính $AB$ và $BA$.

**Bước 1.** $AB$: dòng 1 nhân hai cột: $1\cdot3+2\cdot1=5$ và $1\cdot0+2\cdot2=4$. Dòng 2: $1$ và $2$.

**Bước 2.** $BA$: dòng 1: $3$ và $6$. Dòng 2: $1$ và $1\cdot2+2\cdot1=4$.

$$AB=\begin{bmatrix}5&4\\1&2\end{bmatrix},\qquad BA=\begin{bmatrix}3&6\\1&4\end{bmatrix}$$
Hai kết quả khác nhau.
# Ngoài đời
Trong trò chơi 3D, mỗi vật được xoay, phóng to rồi dời chỗ. Máy nhân sẵn các ma trận thành một, rồi áp cho hàng triệu điểm. Nhờ luật kết hợp, mỗi điểm chỉ tốn một phép nhân ma trận với vectơ.
Mạng xã hội gợi ý "người bạn có thể quen" bằng ý tưởng của $A^2$: đếm số bạn chung.
# Lỗi hay gặp
- Nhân từng ô với nhau như phép cộng.
- Đổi chỗ hai ma trận khi khai triển. Đúng là $(A+B)^2=A^2+AB+BA+B^2$.
- Viết $(AB)^T=A^TB^T$.
- Đọc $AB$ là làm $A$ trước. Việc đứng **bên phải** làm trước.
# Câu hỏi
? 1 m=2..5 n=2..5 p=2..5
$A$ cỡ $[[m]]\times[[n]]$, $B$ cỡ $[[n]]\times[[p]]$. $AB$ có bao nhiêu dòng, bao nhiêu cột?
= m ; p
l: Dòng ; Cột
v: (M=>[M.length,M[0].length])(mul(Array(m).fill(Array(n).fill(1)),Array(n).fill(Array(p).fill(1))))
k: Hai số ở giữa triệt nhau, hai số ở ngoài là cỡ của tích.
s: $([[m]]\times[[n]])([[n]]\times[[p]])\to[[m]]\times[[p]]$.
? 1 a=-3..4 b=-3..4 c=-3..4 d=-3..4 x=-3..4 y=-3..4
Cho $A=\begin{bmatrix}[[a]]&[[b]]\\1&0\end{bmatrix}$, $B=\begin{bmatrix}[[x]]&[[c]]\\[[y]]&[[d]]\end{bmatrix}$. Tính dòng 1 của $AB$.
= a*x+b*y ; a*c+b*d
l: Cột 1 ; Cột 2
v: mul([[a,b],[1,0]],[[x,c],[y,d]])[0]
k: Dòng 1 của $A$ nhân lần lượt với từng cột của $B$.
s: Cột 1: $([[a]])([[x]])+([[b]])([[y]])=[[a*x+b*y]]$. Cột 2: $([[a]])([[c]])+([[b]])([[d]])=[[a*c+b*d]]$.
? 2 a=1..5 b=1..5
Cho $A=\begin{bmatrix}1&[[a]]\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\[[b]]&1\end{bmatrix}$. Ô ở dòng 1, cột 1 của $AB$ và của $BA$ là bao nhiêu?
= 1+a*b ; 1
l: $AB$ ; $BA$
v: [mul([[1,a],[0,1]],[[1,0],[b,1]])[0][0], mul([[1,0],[b,1]],[[1,a],[0,1]])[0][0]]
k: Thứ tự nhân làm đổi kết quả.
s: $AB$: $1\cdot1+[[a]]\cdot[[b]]=[[1+a*b]]$. $BA$: $1\cdot1+0\cdot0=1$.
? 2 a=2..6 n=3..9
Cho $A=\begin{bmatrix}1&[[a]]\\0&1\end{bmatrix}$. Ô ở góc trên bên phải của $A^{[[n]]}$ là bao nhiêu?
= a*n
v: mpow([[1,a],[0,1]],n)[0][1]
k: Tính $A^2$, $A^3$ để tìm quy luật. Mỗi lần nhân là làm lại cùng một phép kéo xiên.
s: $A^2$ có ô đó bằng $[[2*a]]$, $A^3$ có $[[3*a]]$. Sau $[[n]]$ lần: $[[n]]\cdot[[a]]=[[a*n]]$.
? 2
Với hai ma trận vuông bất kỳ cùng cỡ, đẳng thức nào luôn đúng?
* $(A+B)^2=A^2+AB+BA+B^2$
- $(A+B)^2=A^2+2AB+B^2$
- $(AB)^2=A^2B^2$
- $(A+B)(A-B)=A^2-B^2$
k: Được phân phối, nhưng không được đổi chỗ $A$ và $B$.
s: Khai triển từng cặp và giữ nguyên thứ tự. Ba câu còn lại chỉ đúng khi $AB=BA$.
? 3 a=0..1 b=0..1
Bốn trạm nối bằng đường hai chiều theo $A=\begin{bmatrix}0&1&1&[[a]]\\1&0&1&[[b]]\\1&1&0&1\\[[a]]&[[b]]&1&0\end{bmatrix}$. Có bao nhiêu cách đi từ trạm 1 đến trạm 2 bằng đúng 2 chặng?
= 1+a*b
v: mpow([[0,1,1,a],[1,0,1,b],[1,1,0,1],[a,b,1,0]],2)[1][0]
k: Ô $(2,1)$ của $A^2$ đếm số đường 2 chặng từ 1 đến 2.
s: Trung chuyển qua trạm 3 luôn được. Qua trạm 4 cần cả hai đường: $[[a]]\cdot[[b]]=[[a*b]]$. Tổng $[[1+a*b]]$.
? 3 t=20|30|40|50
Gọi $R$ là ma trận xoay góc $[[t]]^\circ$. Ma trận $R^3$ xoay bao nhiêu độ? Ô góc trên bên trái của nó là bao nhiêu?
= 3*t ; cos(3*t*pi/180)
l: Số độ ; Ô (1,1)
v: (M=>[round((atan2(M[1][0],M[0][0])*180/pi+360)%360*1e6)/1e6,M[0][0]])(mpow([[cos(t*pi/180),-sin(t*pi/180)],[sin(t*pi/180),cos(t*pi/180)]],3))
k: Nhân ma trận là nối các phép biến đổi. Xoay ba lần liên tiếp thì cộng góc. Ma trận xoay có $\cos$ ở góc trên bên trái.
s: $3\cdot[[t]]^\circ=[[3*t]]^\circ$. Ô $(1,1)$ là $\cos[[3*t]]^\circ\approx[[cos(3*t*pi/180)]]$.
