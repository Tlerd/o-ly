time: 20
# Hình dung
Bạn phải giải cùng một mê cung mười lần, mỗi lần đích khác nhau. Khôn ngoan nhất là vẽ bản đồ ngay lần đầu.
Phân tích LU là tấm bản đồ đó. Khử Gauss một lần, ghi lại các bước đã làm, rồi mọi vế phải mới chỉ mất vài phép tính.
@sim gauss {"A":[[2,1,1,4],[4,3,3,10],[8,7,9,24]],"title":"Khử một hệ 3×3: hãy để ý các bội số được dùng"}
# Bài giảng
### Hai loại ma trận dễ
Ma trận **tam giác dưới** $L$ có toàn số 0 phía trên đường chéo. **Tam giác trên** $U$ có toàn số 0 phía dưới. Hệ tam giác giải rất nhanh: phương trình đầu chỉ có một ẩn, thay vào phương trình sau, cứ thế đi tiếp.

### Ý tưởng
Viết $A=LU$. Khi đó $A\mathbf x=\mathbf b$ thành $L(U\mathbf x)=\mathbf b$. Đặt $\mathbf y=U\mathbf x$:
1. Giải $L\mathbf y=\mathbf b$ từ trên xuống.
2. Giải $U\mathbf x=\mathbf y$ từ dưới lên.

### Tìm L và U
Khử $A$ về tam giác trên, chỉ dùng phép "dòng dưới trừ bội của dòng trên". Kết quả là $U$. Mỗi bội số $\ell_{ij}$ đã dùng để trừ thì chép vào ô $(i,j)$ của $L$. Đường chéo của $L$ toàn số 1.

Vì sao chép thẳng được? Khử là $E_k\cdots E_1A=U$, nên $A=(E_1^{-1}\cdots E_k^{-1})U$. Nghịch đảo của "trừ 3 lần" là "cộng 3 lần". Nhân các ma trận đó theo thứ tự này thì các bội số rơi đúng vào chỗ, không trộn vào nhau.

### Khi phải đổi dòng
Nếu gặp số 0 ở vị trí trụ, ta phải đổi dòng, và $A$ có thể không có dạng $LU$. Khi đó đổi dòng trước bằng **ma trận hoán vị** $P$: $PA=LU$. Máy tính luôn đổi dòng để trụ là số lớn nhất, nhằm giảm sai số làm tròn.

Ghi chú: nhiều sách chia trụ thành 1 trong $U$ và để các trụ nằm ở $L$. Hai cách ghi đều đúng. Bài này đặt số 1 ở $L$.
# Công thức
- **Phân tích**: $A=LU$, $L$ tam giác dưới với đường chéo 1, $U$ tam giác trên.
  ~ Nấu nước lèo sẵn một nồi to, khách gọi gì thì chế thêm. $LU$ là nồi nước lèo: làm một lần, dùng cho mọi vế phải.
  > L | ghi lại các bước khử
  > U | kết quả sau khi khử
  + m=3[-3..5]
  = \begin{bmatrix}2&1\\[[2*m]]&[[m+4]]\end{bmatrix}=\begin{bmatrix}1&0\\[[m]]&1\end{bmatrix}\begin{bmatrix}2&1\\0&4\end{bmatrix} | số $[[m]]$ trong $L$ là bội số đã dùng
- **Giải hệ**: $L\mathbf y=\mathbf b$ rồi $U\mathbf x=\mathbf y$.
  ~ Mở hai lớp cửa thay vì phá một bức tường. Mỗi lớp là hệ tam giác, thay dần từng ẩn là xong.
  > L\mathbf y=\mathbf b | cửa ngoài: thay từ trên xuống
  > U\mathbf x=\mathbf y | cửa trong: thay từ dưới lên
  + p=4[1..9] q=14[1..20]
  = y=([[p]];\ [[q]]-3\cdot[[p]])=([[p]];[[q-3*p]]) | với $L=\begin{bmatrix}1&0\\3&1\end{bmatrix}$
  = x_2=\frac{[[q-3*p]]}4=[[(q-3*p)/4]],\ x_1=[[(p-(q-3*p)/4)/2]] | với $U=\begin{bmatrix}2&1\\0&4\end{bmatrix}$
- **Bội số**: $\ell_{ij}=\dfrac{\text{số cần xóa}}{\text{trụ}}$.
  ~ Muốn xóa 6 bằng dòng có 2 đứng đầu thì phải trừ 3 lần dòng đó. Số 3 là bội số, ghi vào $L$.
  > \text{số cần xóa} | số đang đứng dưới trụ
  > \text{trụ} | số đứng đầu dòng dùng để xóa
  + a=6[-9..9] p=2[1..4]
  = \ell=\frac{[[a]]}{[[p]]}=[[a/p]],\quad[[a]]-[[a/p]]\cdot[[p]]=0 | xóa xong
- **Có đổi dòng**: $PA=LU$.
  ~ Trụ bằng 0 thì không chia được. Đổi chỗ hai dòng trước, và ghi lại việc đổi đó vào $P$.
  > P | sổ ghi thứ tự dòng mới
  > LU | phân tích như thường sau khi đổi
  + a=3[1..9]
  = \begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}0&2\\[[a]]&5\end{bmatrix}=\begin{bmatrix}[[a]]&5\\0&2\end{bmatrix} | đổi xong thì trụ là $[[a]]$, khác 0
- **Chi phí**: phân tích cỡ $\frac23n^3$ phép tính, mỗi vế phải mới chỉ $2n^2$.
  ~ Nấu nồi nước lèo mất cả buổi sáng, còn chan một tô chỉ mất một phút.
  > \frac23n^3 | phần nặng, chỉ làm một lần
  > 2n^2 | phần nhẹ, làm cho mỗi vế phải
  + n=1000[100..5000/100]
  = \frac{\frac23n^3}{2n^2}=\frac{[[n]]}3=[[n/3]] | giải thêm một vế phải rẻ hơn chừng này lần
# Ví dụ
**Đề.** Phân tích $A=\begin{bmatrix}2&1\\6&5\end{bmatrix}$, rồi giải $A\mathbf x=\begin{bmatrix}4\\16\end{bmatrix}$.

**Bước 1.** Bội số $\ell=6/2=3$. Dòng 2 trừ 3 lần dòng 1: $U=\begin{bmatrix}2&1\\0&2\end{bmatrix}$, $L=\begin{bmatrix}1&0\\3&1\end{bmatrix}$.

**Bước 2.** $L\mathbf y=\mathbf b$: $y_1=4$, $y_2=16-3\cdot4=4$.

**Bước 3.** $U\mathbf x=\mathbf y$: $2x_2=4$ nên $x_2=2$; $2x_1+2=4$ nên $x_1=1$.

**Thử lại.** $2+2=4$, $6+10=16$.
# Ngoài đời
Kỹ sư kiểm tra một cây cầu với hàng trăm kiểu tải trọng. Cây cầu là $A$, mỗi kiểu tải là một $\mathbf b$. Với $n=10\,000$, phân tích tốn khoảng $6.7\cdot10^{11}$ phép tính, còn mỗi tải mới chỉ tốn $2\cdot10^8$: rẻ hơn hơn ba nghìn lần.
Lệnh giải hệ trong NumPy và MATLAB dùng chính $PA=LU$.
# Lỗi hay gặp
- Chép bội số sai dấu. Phép "**trừ** 3 lần" cho $\ell=3$, không phải $-3$.
- Giải $U$ trước $L$.
- Dùng phép chia dòng khi đang tìm $U$ theo cách này.
- Tưởng mọi ma trận đều có $LU$. $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ thì không.
# Câu hỏi
? 1 a=2..4 b=-4..5!0 l=2..4 d=1..5
Phân tích $\begin{bmatrix}[[a]]&[[b]]\\[[a*l]]&[[l*b+d]]\end{bmatrix}=LU$ với đường chéo của $L$ bằng 1. Tìm $\ell_{21}$ và $u_{22}$.
= l ; d
l: $\ell_{21}$ ; $u_{22}$
v: [(a*l)/a, det([[a,b],[a*l,l*b+d]])/a]
k: $\ell_{21}$ là bội số dùng để xóa ô (2,1). $u_{22}$ là số còn lại sau khi trừ.
s: $\ell_{21}=\dfrac{[[a*l]]}{[[a]]}=[[l]]$. $u_{22}=[[l*b+d]]-[[l]]\cdot([[b]])=[[d]]$.
? 1 l=2..5 p=-4..6 q=-4..6
Giải $\begin{bmatrix}1&0\\[[l]]&1\end{bmatrix}\mathbf y=\begin{bmatrix}[[p]]\\[[l*p+q]]\end{bmatrix}$.
= p ; q
l: $y_1$ ; $y_2$
v: solve([[1,0],[l,1]],[p,l*p+q])
k: Hệ tam giác dưới giải từ trên xuống.
s: $y_1=[[p]]$. $y_2=[[l*p+q]]-[[l]]\cdot([[p]])=[[q]]$.
? 2 l=2..3 m=-2..3!0 n=2..4 x=-3..3 y=-3..3 z=-3..3
Cho $U=\begin{bmatrix}1&[[l]]&[[m]]\\0&1&[[n]]\\0&0&2\end{bmatrix}$. Giải $U\mathbf x=\begin{bmatrix}[[x+l*y+m*z]]\\[[y+n*z]]\\[[2*z]]\end{bmatrix}$.
= x ; y ; z
l: $x_1$ ; $x_2$ ; $x_3$
v: solve([[1,l,m],[0,1,n],[0,0,2]],[x+l*y+m*z,y+n*z,2*z])
k: Hệ tam giác trên giải từ dưới lên.
s: $x_3=[[z]]$. $x_2=[[y+n*z]]-[[n]]\cdot([[z]])=[[y]]$. $x_1=[[x+l*y+m*z]]-[[l]]\cdot([[y]])-([[m]])\cdot([[z]])=[[x]]$.
? 2 a=2..5 b=2..5 c=2..5 l=2..4
Cho $A=LU$ với $L=\begin{bmatrix}1&0&0\\[[l]]&1&0\\1&3&1\end{bmatrix}$ và $U$ có đường chéo $[[a]],\ -[[b]],\ [[c]]$. Tính $\det A$.
= -a*b*c
v: det(mul([[1,0,0],[l,1,0],[1,3,1]],[[a,2,5],[0,-b,7],[0,0,c]]))
k: $\det(LU)=\det L\cdot\det U$. Định thức ma trận tam giác là tích đường chéo.
s: $\det L=1$. $\det U=[[a]]\cdot(-[[b]])\cdot[[c]]=[[-a*b*c]]$.
? 2
Vì sao dùng $LU$ thay vì khử lại từ đầu cho mỗi vế phải mới?
* Phần tốn công nhất chỉ làm một lần
- Vì $LU$ cho nghiệm chính xác hơn mọi cách khác
- Vì mọi ma trận đều có $LU$
- Vì $L$ và $U$ luôn bằng nhau
k: Phân tích cỡ $n^3$ phép tính, giải hai hệ tam giác chỉ cỡ $n^2$.
s: Có $L$ và $U$ rồi thì mỗi $\mathbf b$ mới chỉ cần thay xuôi và thay ngược.
? 3 a=2..5 b=1..4 c=1..4 p=2..3 q=2..3 r=2..3
Phân tích $\begin{bmatrix}1&[[a]]&[[b]]\\[[p]]&[[p*a+1]]&[[p*b+c]]\\[[q]]&[[q*a+r]]&[[q*b+r*c+2]]\end{bmatrix}=LU$. Tìm $\ell_{31},\ \ell_{32},\ u_{33}$.
= q ; r ; 2
l: $\ell_{31}$ ; $\ell_{32}$ ; $u_{33}$
v: (A=>[A[2][0]/A[0][0],det([[A[0][0],A[0][1]],[A[2][0],A[2][1]]])/det([[A[0][0],A[0][1]],[A[1][0],A[1][1]]]),det(A)/det([[A[0][0],A[0][1]],[A[1][0],A[1][1]]])])([[1,a,b],[p,p*a+1,p*b+c],[q,q*a+r,q*b+r*c+2]])
k: Xóa cột 1 bằng dòng 1, rồi xóa ô (3,2) bằng dòng 2 **mới**. Ghi lại từng bội số.
s: Cột 1: $\ell_{21}=[[p]]$, $\ell_{31}=[[q]]$. Dòng 2 thành $(0;1;[[c]])$, dòng 3 thành $(0;[[r]];[[r*c+2]])$. Vậy $\ell_{32}=[[r]]$ và $u_{33}=[[r*c+2]]-[[r]]\cdot[[c]]=2$.
? 3 n=100|1000|3000
Hệ có $n=[[n]]$ ẩn. Phân tích tốn $\frac23n^3$ phép tính, mỗi vế phải tốn $2n^2$. Phân tích tốn bằng bao nhiêu vế phải?
= n/3
v: (2/3*n**3)/(2*n**2)
k: Chia hai chi phí cho nhau.
s: $\dfrac{\frac23n^3}{2n^2}=\dfrac n3\approx[[n/3]]$.
