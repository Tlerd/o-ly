time: 30
# Hình dung
Vẽ một ô vuông 1 cm lên miếng cao su rồi kéo giãn miếng cao su. Ô vuông thành hình bình hành. Diện tích mới gấp mấy lần cũ? Con số đó là **định thức**.
Nếu bạn lật ngược miếng cao su, định thức mang dấu âm. Nếu bạn ép bẹp nó thành sợi chỉ, định thức bằng 0, và không cách nào kéo trở lại.
@sim transform {"a":2,"b":1,"c":0.5,"d":1.5,"title":"Định thức là hệ số phóng diện tích"}
# Bài giảng
### Cỡ 2 và cỡ 3
$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$. Với cỡ lớn hơn, khai triển theo một dòng hoặc cột. Mỗi phần tử nhân với **phần phụ đại số** của nó: xóa dòng và cột chứa nó, tính định thức còn lại, rồi gắn dấu theo bàn cờ
$$\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}$$
Chọn dòng hoặc cột có nhiều số 0 nhất để đỡ việc. Khai triển theo dòng nào cũng ra cùng kết quả. Sách chứng minh điều này bằng quy nạp theo cỡ ma trận.

### Dùng phép biến đổi dòng
- Đổi chỗ hai dòng: định thức đổi dấu.
- Nhân một dòng với $k$: định thức nhân $k$.
- Cộng bội của dòng này vào dòng khác: **không đổi**.

Đưa về tam giác, rồi nhân các số trên đường chéo. Đây là cách máy tính làm. Khai triển ma trận cỡ 20 cần hơn $10^{18}$ phép nhân, còn khử chỉ cần vài nghìn.

### Định thức và nghịch đảo
$A$ khả nghịch khi và chỉ khi $\det A\ne0$. Và $\det(AB)=\det A\det B$: phóng 2 lần rồi phóng 3 lần là phóng 6 lần.

### Quy tắc Cramer
Với $Ax=b$, $x_i=\dfrac{\det A_i}{\det A}$, trong đó $A_i$ là $A$ có cột $i$ thay bằng $b$. Đẹp cho lý thuyết và hệ nhỏ. Hệ lớn thì dùng khử Gauss.
### Hai cách tính nhanh bằng tay
@story sarrus
@story co-dinh-thuc
# Công thức
- **Cỡ 2**: $\det=ad-bc$.
- **Khai triển dòng $i$**: $\det A=\sum_j a_{ij}(-1)^{i+j}\det A_{ij}$.
- **Tích và chuyển vị**: $\det(AB)=\det A\det B$, $\det A^T=\det A$.
- **Nhân vô hướng**: $\det(kA)=k^n\det A$ với $A$ cỡ $n$.
- **Nghịch đảo**: $\det A^{-1}=\dfrac1{\det A}$, $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$.
# Ví dụ
**Đề.** Tính $\det\begin{bmatrix}2&1&3\\0&4&1\\5&0&2\end{bmatrix}$.

**Bước 1.** Cột 1 có số 0, khai triển theo cột 1: $2\begin{vmatrix}4&1\\0&2\end{vmatrix}-0+5\begin{vmatrix}1&3\\4&1\end{vmatrix}$.

**Bước 2.** $2\cdot8+5\cdot(1-12)=16-55=-39$.

**Bước 3.** Khác 0, nên ma trận khả nghịch. Dấu âm: phép biến đổi lật hướng không gian.
# Ngoài đời
Phần mềm bản đồ tính diện tích thửa đất từ tọa độ các góc. Tam giác có đỉnh $(x_1;y_1),(x_2;y_2),(x_3;y_3)$ có diện tích bằng nửa trị tuyệt đối của $\det\begin{bmatrix}x_2-x_1&y_2-y_1\\x_3-x_1&y_3-y_1\end{bmatrix}$. Thửa nhiều góc thì chia thành các tam giác rồi cộng.
# Lỗi hay gặp
- Quên dấu bàn cờ khi khai triển.
- Viết $\det(kA)=k\det A$. Mỗi dòng đều nhân $k$, nên phải là $k^n$.
- Viết $\det(A+B)=\det A+\det B$. Sai.
- Nhân một dòng với $k$ khi khử mà quên chia lại.
# Câu hỏi
? 1 a=-3..5 b=1..5 c=-4..4 d=1..6
Tính $\det\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}$.
= a*d-b*c
v: det([[a,b],[c,d]])
k: $\det=ad-bc$.
s: $([[a]])([[d]])-([[b]])([[c]])=[[a*d-b*c]]$.
? 1 a=1..4 b=-3..3 c=2..5 d=-3..3 e=-4..4!0
Tính $\det\begin{bmatrix}[[a]]&[[b]]&[[d]]\\0&[[c]]&[[b]]\\0&0&[[e]]\end{bmatrix}$.
= a*c*e
v: det([[a,b,d],[0,c,b],[0,0,e]])
k: Ma trận tam giác: nhân các số trên đường chéo.
s: $[[a]]\cdot[[c]]\cdot([[e]])=[[a*c*e]]$.
? 2 a=1..4 b=-2..3 c=1..4 d=-2..3 e=1..3 f=-3..3
Tính $\det\begin{bmatrix}[[a]]&[[b]]&0\\[[d]]&[[c]]&[[f]]\\1&0&[[e]]\end{bmatrix}$.
= a*c*e-b*(d*e-f)
v: det([[a,b,0],[d,c,f],[1,0,e]])
k: Khai triển theo dòng 1, vì có số 0.
s: $[[a]]([[c]]\cdot[[e]]-0)-([[b]])([[d]]\cdot[[e]]-[[f]]\cdot1)=[[a*c*e]]-([[b*(d*e-f)]])=[[a*c*e-b*(d*e-f)]]$.
? 2 p=-4..5!0 k=2..3
$A$ cỡ $3\times3$ có $\det A=[[p]]$. Tính $\det([[k]]A)$.
= k**3*p
v: det([[k*p,0,0],[0,k,0],[0,0,k]])
k: $\det(kA)=k^n\det A$.
s: Ba dòng đều nhân $[[k]]$: $[[k]]^3\cdot([[p]])=[[k**3*p]]$.
? 2 p=2..5 q=-4..4!0
$\det A=[[p]]$, $\det B=[[q]]$, cùng cỡ. Tính $\det(A^2B^{-1})$.
= p*p/q
v: det(mul(mul([[p,1],[0,1]],[[p,1],[0,1]]),inv([[q,0],[0,1]])))
k: $\det(AB)=\det A\det B$, $\det B^{-1}=\dfrac1{\det B}$.
s: $\dfrac{[[p]]^2}{[[q]]}\approx[[p*p/q]]$.
? 2
Lấy dòng 2 trừ 5 lần dòng 1. Định thức thay đổi thế nào?
* Không đổi
- Nhân với $-5$
- Đổi dấu
- Giảm đi 5
v: near(det([[1,2],[8-5,3-10]]),det([[1,2],[8,3]]))
k: Cộng bội của một dòng vào dòng khác giữ nguyên định thức.
s: Về hình học, hình bình hành chỉ bị trượt nghiêng. Đáy và chiều cao không đổi.
? 3 a=1..5 b=1..4 c=-2..3
Tìm $k$ để ma trận $\begin{bmatrix}[[a]]&[[b]]\\[[c]]&k\end{bmatrix}$ **không** khả nghịch.
= b*c/a
v: root(k=>det([[a,b],[c,k]]),-50,50)
k: Không khả nghịch khi $\det=0$.
s: $[[a]]k-[[b*c]]=0$, nên $k=[[b*c/a]]$.
? 3 x=1..5 y=1..5 u=-4..-1 v=2..6
Tính diện tích tam giác có đỉnh $(0;0)$, $([[x]];[[y]])$, $([[u]];[[v]])$.
= (x*v-y*u)/2
v: norm(cross([x,y,0],[u,v,0]))/2
k: Diện tích tam giác bằng nửa trị tuyệt đối của định thức.
s: $\dfrac12\left|[[x]]\cdot[[v]]-[[y]]\cdot([[u]])\right|=[[(x*v-y*u)/2]]$.
