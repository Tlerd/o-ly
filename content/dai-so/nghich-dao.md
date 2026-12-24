time: 30
# Hình dung
Bạn bấm Ctrl+Z để hoàn tác. Xoay ảnh sang phải $90^\circ$ thì hoàn tác bằng xoay sang trái $90^\circ$.
Ma trận nghịch đảo là nút hoàn tác của một ma trận. Nhưng nếu bạn ép phẳng một quả bóng thành tờ giấy, không có nút nào phồng nó lại. Ma trận như vậy không có nghịch đảo.
@story quet-giay

Giờ tự tay thử:
@sim transform {"a":2,"b":1,"c":1,"d":1,"title":"Khi nào mặt phẳng bị ép thành một đường?"}
# Bài giảng
### Định nghĩa
$A^{-1}$ là ma trận thỏa $A^{-1}A=AA^{-1}=I$. Có nó, giải hệ chỉ còn một phép nhân:
$$A\mathbf x=\mathbf b\iff\mathbf x=A^{-1}\mathbf b$$

### Trường hợp 2×2
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\qquad A^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$$
Đổi chỗ hai số trên đường chéo, đổi dấu hai số kia, chia cho **định thức** $ad-bc$. Định thức bằng 0 thì mặt phẳng bị ép bẹp, và không có nghịch đảo.

### Cỡ lớn hơn: khử Gauss
Đặt $I$ cạnh $A$, khử cho đến khi nửa trái thành $I$. Nửa phải chính là $A^{-1}$:
$$[\,A\ |\ I\,]\longrightarrow[\,I\ |\ A^{-1}\,]$$
@sim gauss {"A":[[2,1,1,0],[1,1,0,1]],"bar":2,"title":"Nửa trái thành I, nửa phải thành nghịch đảo"}

### Vì sao cách đó đúng: ma trận sơ cấp
Mỗi phép biến đổi dòng bằng việc nhân **bên trái** với một **ma trận sơ cấp** $E$. Muốn có $E$, hãy làm phép đó trên $I$.
Chuỗi phép khử là $E_k\cdots E_2E_1A=I$. Vậy tích $E_k\cdots E_1$ chính là $A^{-1}$. Áp cùng chuỗi đó lên $I$ thì $A^{-1}$ hiện ra.
Hệ quả: mọi ma trận khả nghịch là tích của các ma trận sơ cấp.

### Năm câu nói cùng một điều
Với ma trận vuông $A$ cỡ $n$, các câu sau cùng đúng hoặc cùng sai:
1. $A$ khả nghịch.
2. $A\mathbf x=\mathbf0$ chỉ có nghiệm $\mathbf0$.
3. $A$ khử được về $I$.
4. $A\mathbf x=\mathbf b$ có đúng một nghiệm với mọi $\mathbf b$.
5. $A$ có hạng $n$.

### Dạng rút gọn là duy nhất
Hai người khử cùng một ma trận theo hai thứ tự khác nhau vẫn ra **cùng một** dạng bậc thang rút gọn $R$. Hơn nữa $R=UA$ với $U$ khả nghịch, và $U$ hiện ra khi khử $[A\,|\,I]$.

Cho phép biến đổi cả **cột** thì mọi ma trận hạng $r$ đưa được về dạng gọn nhất, gọi là **dạng Smith**:
$$UAV=\begin{bmatrix}I_r&0\\0&0\end{bmatrix}$$
Nói cách khác, dưới con mắt của phép đổi dòng và đổi cột, ma trận cùng cỡ chỉ khác nhau ở hạng.
# Công thức
- **2×2**: $A^{-1}=\dfrac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$ khi $ad-bc\ne0$.
  ~ Ảnh chụp giấy bị nghiêng. Muốn kéo thẳng lại thì phải làm ngược đúng phép đã làm nghiêng nó.
  > ad-bc | diện tích phóng lên bao nhiêu; bằng 0 là hết cứu
  > \dfrac1{ad-bc} | thu nhỏ lại cho vừa
  > \begin{bmatrix}d&-b\\-c&a\end{bmatrix} | đổi chỗ $a$ và $d$, đổi dấu $b$ và $c$
  + a=2[1..3/0.5] b=1[-1..2/0.5]
  = ad-bc=[[a]]\cdot1-[[b]]\cdot0.5=[[a-0.5*b]] | với $c=0.5$, $d=1$
  = A^{-1}=\begin{bmatrix}[[1/(a-0.5*b)]]&[[0-b/(a-0.5*b)]]\\[[0-0.5/(a-0.5*b)]]&[[a/(a-0.5*b)]]\end{bmatrix} | nhân với $A$ thì ra $I$
  # -1.8..5.6 -0.8..2.6 bare: poly 0,0,1,0,1,1,0,1 @2; poly 0,0,a,0.5,a+b,1.5,b,1 @1; vec 0,0,a,0.5 @1; vec 0,0,b,1 @3
- **Tích**: $(AB)^{-1}=B^{-1}A^{-1}$. Mang tất rồi giày; tháo giày rồi tất.
  ~ Mang tất rồi giày. Lúc cởi thì cởi giày trước, tất sau.
  > B^{-1} | gỡ $B$, đứng bên trái nên làm sau cùng
  > A^{-1} | gỡ $A$, làm trước
  + x=3[1..9]
  = [[x]]\xrightarrow{+1}[[x+1]]\xrightarrow{\times2}[[2*x+2]] | làm: cộng rồi nhân
  = [[2*x+2]]\xrightarrow{:2}[[x+1]]\xrightarrow{-1}[[x]] | gỡ: chia trước, trừ sau
- **Chuyển vị**: $(A^T)^{-1}=(A^{-1})^T$.
  ~ Lật ảnh qua đường chéo rồi gỡ nghiêng, hay gỡ nghiêng rồi lật: cùng một tấm ảnh.
  > (A^T)^{-1} | lật rồi gỡ
  > (A^{-1})^T | gỡ rồi lật
  + b=3[-4..4]
  = \begin{bmatrix}1&[[b]]\\0&1\end{bmatrix}^{-1}=\begin{bmatrix}1&[[0-b]]\\0&1\end{bmatrix} | lật cả hai vế thì vẫn đúng
- **Số**: $(kA)^{-1}=\dfrac1kA^{-1}$ với $k\ne0$.
  ~ Phóng to gấp 4 thì gỡ bằng cách thu nhỏ 4 lần.
  > k | phóng to
  > \dfrac1k | thu nhỏ lại
  + k=4[1..8]
  = [[k]]\cdot\frac1{[[k]]}=1 | làm rồi gỡ thì như chưa làm
- **Thuật toán**: $[A\,|\,I]\to[I\,|\,A^{-1}]$.
  ~ Dắt hai người cùng đi: mọi bước làm trên $A$ thì làm luôn trên $I$. Khi $A$ thành $I$, người kia đã gom đủ các bước, chính là $A^{-1}$.
  > A | thứ đang được nắn thẳng
  > I | sổ ghi lại mọi bước
  > A^{-1} | sổ ghi khi đã nắn xong
  + a=2[1..5]
  = [\,[[a]]\,|\,1\,]\to[\,1\,|\,[[1/a]]\,] | cỡ 1: chia dòng cho $[[a]]$
# Ví dụ
**Đề.** Giải $2x+y=5,\ x+y=3$ bằng ma trận nghịch đảo.

**Bước 1.** $A=\begin{bmatrix}2&1\\1&1\end{bmatrix}$, $ad-bc=2-1=1$.

**Bước 2.** $A^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}$.

**Bước 3.** $\mathbf x=A^{-1}\begin{bmatrix}5\\3\end{bmatrix}=\begin{bmatrix}2\\1\end{bmatrix}$.

**Thử lại.** $4+1=5$, $2+1=3$.
# Ngoài đời
Mã Hill giấu chữ bằng cách nhân các khối chữ cái (đổi ra số) với một ma trận khóa. Người nhận nhân với ma trận nghịch đảo để đọc lại. Khóa không khả nghịch thì chính chủ cũng không giải mã được.
Trong thực hành, phần mềm hiếm khi tính $A^{-1}$ để giải hệ. Khử trực tiếp nhanh hơn và ít sai số làm tròn hơn.
# Lỗi hay gặp
- Viết $(AB)^{-1}=A^{-1}B^{-1}$. Phải đảo thứ tự.
- Nghĩ $(A+B)^{-1}=A^{-1}+B^{-1}$. Sai ngay cả với số thường.
- Nhân $A^{-1}$ nhầm bên: từ $AX=B$ ra $X=A^{-1}B$, không phải $BA^{-1}$.
- Quên chia cho định thức.
# Câu hỏi
? 1 a=1..5 b=1..4 c=1..4 d=1..5
if: a*d!==b*c
Cho $A=\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}$. Tính ô (1,1) và ô (1,2) của $A^{-1}$.
= d/(a*d-b*c) ; -b/(a*d-b*c)
l: Ô (1,1) ; Ô (1,2)
v: inv([[a,b],[c,d]])[0]
k: Đổi chỗ đường chéo, đổi dấu hai ô còn lại, chia cho $ad-bc$.
s: $ad-bc=[[a*d-b*c]]$. Ô (1,1): $\dfrac{[[d]]}{[[a*d-b*c]]}$. Ô (1,2): $\dfrac{[[-b]]}{[[a*d-b*c]]}$.
? 1 a=2..6 b=2..6 c=1..5
Tìm $k$ để $\begin{bmatrix}[[a]]&[[a*c]]\\[[b]]&k\end{bmatrix}$ **không** khả nghịch.
= b*c
v: root(k=>det([[a,a*c],[b,k]]),-200,200)
k: Ma trận 2×2 không khả nghịch khi $ad-bc=0$.
s: $[[a]]k-[[a*c]]\cdot[[b]]=0$, nên $k=[[b*c]]$.
? 2 x=-3..4 y=-3..4 p=2..4
Cho $A^{-1}=\begin{bmatrix}1&[[-p]]\\0&1\end{bmatrix}$ và $A\mathbf x=\begin{bmatrix}[[x+p*y]]\\[[y]]\end{bmatrix}$. Tìm $\mathbf x$.
= x ; y
l: $x_1$ ; $x_2$
v: solve(inv([[1,-p],[0,1]]),[x+p*y,y])
k: $\mathbf x=A^{-1}\mathbf b$.
s: $x_1=[[x+p*y]]-[[p]]\cdot([[y]])=[[x]]$. $x_2=[[y]]$.
? 2 k=2..6
Ma trận sơ cấp nào thực hiện phép "dòng 2 trừ $[[k]]$ lần dòng 1"?
* $\begin{bmatrix}1&0\\-[[k]]&1\end{bmatrix}$
- $\begin{bmatrix}1&-[[k]]\\0&1\end{bmatrix}$
- $\begin{bmatrix}1&0\\[[k]]&1\end{bmatrix}$
- $\begin{bmatrix}1&0\\0&-[[k]]\end{bmatrix}$
v: near(mul([[1,0],[-k,1]],[[1,5],[k,7]])[1][0],0)
k: Làm phép biến đổi đó trên ma trận đơn vị thì được ma trận sơ cấp.
s: Dòng 2 của $I$ là $(0;1)$. Trừ $[[k]]$ lần $(1;0)$ được $(-[[k]];1)$.
? 2
$A,B$ khả nghịch cùng cỡ. $(AB)^{-1}$ bằng gì?
* $B^{-1}A^{-1}$
- $A^{-1}B^{-1}$
- $BA$
- $(BA)^{-1}$
k: Hoàn tác theo thứ tự ngược lại.
s: $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$.
? 3 a=1..3 b=1..3 c=1..3
Tìm ô (1,3) của nghịch đảo của $\begin{bmatrix}1&[[a]]&[[b]]\\0&1&[[c]]\\0&0&1\end{bmatrix}$.
= a*c-b
v: inv([[1,a,b],[0,1,c],[0,0,1]])[0][2]
k: Khử $[A\,|\,I]$ từ dưới lên vì ma trận đã là tam giác trên.
s: $R_1-[[a]]R_2$: cột 3 của dòng 1 thành $[[b]]-[[a*c]]=[[b-a*c]]$. Rồi trừ $[[b-a*c]]$ lần dòng 3. Nửa phải, ô (1,3) là $[[a*c-b]]$.
? 3
$A$ vuông và thỏa $A^2-3A+I=0$. $A^{-1}$ bằng gì?
* $3I-A$
- $A-3I$
- $\frac13(A+I)$
- Chưa chắc tồn tại
v: (A=>near(mul(A,A.map((r,i)=>r.map((x,j)=>(i===j?3:0)-x)))[0][0],1))([[1,1],[1,2]])
k: Tìm cách viết $I$ thành $A$ nhân với một thứ gì đó.
s: $I=3A-A^2=A(3I-A)$. Vậy $A^{-1}=3I-A$.
