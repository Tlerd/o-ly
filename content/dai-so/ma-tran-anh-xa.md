time: 25
# Hình dung
"Rẽ trái ở cây xăng" là chỉ đường của người địa phương. "10.77 độ Bắc, 106.69 độ Đông" là chỉ đường của GPS. Cùng một con đường, hai hệ tọa độ. **Ma trận của một ánh xạ** phụ thuộc hệ tọa độ bạn chọn. Chọn khéo thì ma trận đẹp.
@sim transform {"a":1,"b":2,"c":2,"d":1,"eigen":true,"title":"Theo hai trục xanh lá, ma trận chỉ còn diag(3, −1)"}
# Bài giảng
### Dựng ma trận
Cho $T:V\to W$, cơ sở $B$ của $V$, cơ sở $D$ của $W$. Cột thứ $j$ của ma trận là **tọa độ của $T(b_j)$ theo $D$**. Chỉ một quy tắc đó thôi.
Khi đó: tọa độ của $T(v)$ bằng ma trận nhân tọa độ của $v$. Đạo hàm, tích phân, chiếu, quay đều thành phép nhân ma trận.

### Hợp thành là nhân
Ma trận của $ST$ là tích hai ma trận, đúng thứ tự.

### Đổi cơ sở
Ma trận chuyển $P$ đổi tọa độ từ $B$ sang $D$: cột là tọa độ theo $D$ của các vectơ trong $B$. Chiều ngược lại dùng $P^{-1}$.

### Đồng dạng xuất hiện
Với toán tử $T:V\to V$, đổi cơ sở thì ma trận đổi thành $P^{-1}AP$. Vậy các ma trận đồng dạng là **cùng một toán tử** nhìn từ các cơ sở khác nhau. Vết, định thức, trị riêng là của toán tử, không phải của ma trận.
# Công thức
- **Ma trận của $T$**: cột $j=C_D[T(b_j)]$; $C_D[T(v)]=M\,C_B(v)$.
  ~ Đo nhà bằng mét rồi ghi vào sổ, máy tính chỉ đọc sổ. $C_B(v)$ là trang sổ của $v$, $M$ làm việc trên sổ thay cho làm việc thật.
  > C_B(v) | trang sổ của $v$
  > M | làm trên sổ
  > C_D[T(v)] | trang sổ của kết quả
  + a=2[-3..4] b=1[-3..4] c=3[-3..4]
  = p=[[a]][[+b]]x[[+c]]x^2\ \to\ ([[a]];[[b]];[[c]]) | ghi vào sổ
  = p'=[[b]][[+2*c]]x\ \to\ ([[b]];[[2*c]]) | $M=\begin{bmatrix}0&1&0\\0&0&2\end{bmatrix}$ nhân trang sổ ra đúng số này
- **Hợp thành**: $M(ST)=M(S)M(T)$.
  ~ Hai công đoạn liên tiếp trong nhà máy thì gộp bảng hướng dẫn thành một bằng cách nhân.
  > M(T) | công đoạn làm trước
  > M(S) | công đoạn làm sau
  + a=2[1..5] b=3[1..5]
  = [[b]]\cdot([[a]]x)=[[a*b]]x | nhân $[[a]]$ rồi nhân $[[b]]$ thành nhân $[[a*b]]$
- **Đổi cơ sở**: $M_{mới}=P^{-1}M_{cũ}P$, cột của $P$ là cơ sở mới viết theo cơ sở cũ.
  ~ Người mới đo bằng phút, người cũ đo bằng giây. Đổi sang đơn vị cũ, làm, rồi đổi về đơn vị mới.
  > P | dịch từ sổ mới sang sổ cũ
  > M_{cũ} | làm việc theo sổ cũ
  > P^{-1} | dịch kết quả về sổ mới
  + a=5[1..6] b=2[1..6]
  = P^{-1}\begin{bmatrix}[[a]]&[[b-a]]\\0&[[b]]\end{bmatrix}P=\begin{bmatrix}[[a]]&0\\0&[[b]]\end{bmatrix} | $P=\begin{bmatrix}1&1\\0&1\end{bmatrix}$; chọn sổ khéo thì bảng thành đơn giản
# Ví dụ
**Đề.** Viết ma trận của đạo hàm $D$ trên $P_2$ theo cơ sở $\{1,x,x^2\}$, rồi tính $(3+5x+4x^2)'$.

**Bước 1.** $D(1)=0$, $D(x)=1$, $D(x^2)=2x$. $M=\begin{bmatrix}0&1&0\\0&0&2\\0&0&0\end{bmatrix}$.

**Bước 2.** $M(3;5;4)=(5;8;0)$.

**Bước 3.** Đọc lại: $5+8x$. Đạo hàm bằng một phép nhân ma trận.
# Ngoài đời
Cánh tay robot có camera gắn ở đầu. Camera thấy vật "cách 10 cm phía trước", nhưng động cơ cần biết vật ở đâu so với **chân đế**. Mỗi khớp là một ma trận đổi cơ sở. Nhân sáu ma trận là đổi được từ mắt sang chân đế. Sai một thứ tự nhân là robot chộp vào không khí.
# Lỗi hay gặp
- Xếp ảnh của cơ sở làm **dòng** thay vì cột.
- Quên viết ảnh theo cơ sở $D$ của đầu ra.
- Đổi thứ tự vectơ trong cơ sở mà giữ nguyên ma trận.
- Lẫn $P$ với $P^{-1}$. Thử với một vectơ đơn giản để biết chiều.
# Câu hỏi
? 1 a=1..5 b=1..5
$T:P_1\to P_1$, $T(1)=[[a]]+x$, $T(x)=[[b]]x$. Cột **thứ nhất** của ma trận theo $\{1,x\}$ là gì?
= a ; 1
l: dòng 1 ; dòng 2
v: mv([[a,0],[1,b]],[1,0])
k: Cột $j$ là tọa độ của $T(b_j)$.
s: $T(1)=[[a]]\cdot1+1\cdot x$, tọa độ $([[a]];1)$.
? 1 p=1..5 q=-4..4 a=1..3
Cơ sở $B=\{(1;0),([[a]];1)\}$. Tọa độ của $v$ theo $B$ là $([[p]];[[q]])$. Tìm $v$ theo cơ sở chuẩn.
= p+a*q ; q
l: $x$ ; $y$
v: mv([[1,a],[0,1]],[p,q])
k: $v=p\,b_1+q\,b_2$.
s: $[[p]](1;0)+([[q]])([[a]];1)=([[p+a*q]];[[q]])$.
? 2 n=2..5
Ma trận của $D$ (đạo hàm) trên $P_{[[n]]}$ theo $\{1,x,\dots,x^{[[n]]}\}$ có tổng mọi phần tử bằng bao nhiêu?
= n*(n+1)/2
v: D(x=>S(k=>x**k,0,n),1)
k: $D(x^k)=kx^{k-1}$, mỗi cột có một số $k$.
s: $1+2+\dots+[[n]]=[[n*(n+1)/2]]$.
? 2 a=1..4 b=1..4 c=1..4 d=1..4
$T$ có ma trận $\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}$ theo $\{e_1,e_2\}$. Ma trận theo $\{e_2,e_1\}$ có phần tử góc trên trái và góc trên phải là gì?
= d ; c
l: trên trái ; trên phải
v: mul(mul([[0,1],[1,0]],[[a,b],[c,d]]),[[0,1],[1,0]])[0]
k: Đổi thứ tự cơ sở thì đổi cả dòng và cột.
s: $T(e_2)=[[b]]e_1+[[d]]e_2$, theo cơ sở mới tọa độ là $([[d]];[[b]])$. $T(e_1)$ cho $([[c]];[[a]])$.
? 2 p=1..4 q=-3..-1 a=1..3
Theo cơ sở $\{(1;0),([[a]];1)\}$, $T$ có ma trận $\operatorname{diag}([[p]];[[q]])$. Tìm phần tử $a_{12}$ trong ma trận chuẩn của $T$.
= a*(q-p)
v: mul(mul([[1,a],[0,1]],[[p,0],[0,q]]),[[1,-a],[0,1]])[0][1]
k: $A=PDP^{-1}$ với cột của $P$ là cơ sở.
s: $T(e_2)=T(([[a]];1)-[[a]](1;0))=[[q]]([[a]];1)-[[a*p]](1;0)$. Tọa độ đầu: $[[a*q]]-[[a*p]]=[[a*(q-p)]]$.
? 2
Đại lượng nào phụ thuộc cách chọn cơ sở?
* Tổng các phần tử của ma trận
- Vết
- Định thức
- Trị riêng
k: Đồng dạng giữ vết, định thức, trị riêng.
s: $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ và $\begin{bmatrix}1&1\\0&2\end{bmatrix}$ đồng dạng nhưng tổng phần tử là 3 và 4.
? 3 a=1..4
$T(p)=p(x+[[a]])$ trên $P_2$ (dịch đồ thị). Tìm phần tử ở dòng 1, cột 3 và dòng 2, cột 3 của ma trận theo $\{1,x,x^2\}$.
= a*a ; 2*a
l: (1,3) ; (2,3)
v: [((x)=>(x+a)**2)(0),D(x=>(x+a)**2,0)]
k: Cột 3 là tọa độ của $T(x^2)$.
s: $(x+[[a]])^2=[[a*a]]+[[2*a]]x+x^2$, cột 3 là $([[a*a]];[[2*a]];1)$.
