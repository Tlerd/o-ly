time: 25
# Hình dung
Tính trị riêng bằng đa thức đặc trưng giống như phá khóa bằng cách đoán mã: cỡ 3 còn được, cỡ 100 thì bó tay. Máy tính dùng cách khác: **lặp đi lặp lại** một việc đơn giản, mỗi lần kết quả gần đáp án hơn.
@sim transform {"a":2,"b":1,"c":1,"d":1.5,"circle":true,"eigen":true,"title":"Nhân lặp lại: mọi mũi tên dần ngả về hướng riêng mạnh nhất"}
# Bài giảng
### Phân tích QR
Mọi ma trận có cột độc lập viết được $A=QR$: $Q$ có cột trực chuẩn, $R$ tam giác trên với đường chéo dương. Cách làm: Gram-Schmidt trên các cột của $A$, chia cho độ dài được $Q$. Rồi $R=Q^TA$.
$R$ ghi lại sổ sách: mỗi cột cũ là bao nhiêu phần của từng cột mới.

### Dùng cho bình phương tối thiểu
Thay vì $A^TAx=A^Tb$ (dễ mất chính xác), giải $Rx=Q^Tb$ bằng thế ngược.

### Phương pháp lũy thừa
Lấy vectơ bất kỳ, nhân $A$ mãi. Thành phần theo trị riêng lớn nhất lớn nhanh nhất, nên mũi tên ngả dần về **vectơ riêng trội**. Thương Rayleigh $\dfrac{x\cdot Ax}{\|x\|^2}$ cho trị riêng. Tốc độ phụ thuộc $\left|\dfrac{\lambda_2}{\lambda_1}\right|$: càng nhỏ càng nhanh.

### Thuật toán QR
Phân tích $A_1=Q_1R_1$, rồi nhân **ngược**: $A_2=R_1Q_1$. Lặp lại. $A_2=Q_1^TA_1Q_1$ đồng dạng với $A_1$ nên trị riêng không đổi, còn ma trận dần thành tam giác, trị riêng hiện ra trên đường chéo. Phần mềm tính trị riêng ngày nay chạy bản cải tiến của ý này.
# Công thức
- **QR**: $A=QR$, $Q^TQ=I$, $R=Q^TA$.
  ~ Xếp lại kho hàng: $Q$ là các lối đi vuông góc ngay ngắn, $R$ là chỉ dẫn "đi bao nhiêu theo mỗi lối".
  > Q | các hướng vuông góc, dài 1
  > R | đi bao nhiêu theo mỗi hướng
  > Q^TQ=I | vuông góc và dài 1
  + a=3[1..5] b=4[1..5] c=2[-4..5]
  = q_1=\frac{([[a]];[[b]])}{[[Math.hypot(a,b)]]}=([[a/Math.hypot(a,b)]];[[b/Math.hypot(a,b)]]) | cột 1 rút về dài 1
  = r_{12}=q_1\cdot([[c]];1)=[[(a*c+b)/Math.hypot(a,b)]] | cột 2 đi theo hướng $q_1$ từng này
  # -4.5..6.5 -1.5..6 bare: vec 0,0,a,b @1; vec 0,0,c,1 @3; vec 0,0,a/Math.hypot(a,b),b/Math.hypot(a,b) @2; vec 0,0,0-b/Math.hypot(a,b),a/Math.hypot(a,b) @2
- **Bình phương tối thiểu**: $R\hat x=Q^Tb$.
  ~ Khi các lối đi đã vuông góc thì tìm điểm gần nhất chỉ cần đo dọc từng lối, rồi thay ngược từ dưới lên.
  > Q^Tb | đo $b$ theo từng lối vuông góc
  > R\hat x | hệ tam giác, giải từ dưới lên
  + p=10[0..20] q=4[0..12]
  = x_2=\frac{[[q]]}2=[[q/2]],\ x_1=\frac{[[p]]-1\cdot[[q/2]]}5=[[(p-q/2)/5]] | với $R=\begin{bmatrix}5&1\\0&2\end{bmatrix}$, $Q^Tb=([[p]];[[q]])$
- **Lũy thừa**: $x_{k+1}=Ax_k$; **Rayleigh**: $r_k=\dfrac{x_k\cdot Ax_k}{\|x_k\|^2}\to\lambda_1$.
  ~ Trộn đi trộn lại: hướng mạnh nhất dần lấn át. Google xếp hạng trang web lần đầu bằng đúng cách này.
  > Ax_k | trộn thêm một lần
  > \dfrac{x_k\cdot Ax_k}{\|x_k\|^2} | đo xem đang dài ra mấy lần
  > \lambda_1 | trị riêng lớn nhất
  + k=3[0..12]
  = x_{[[k]]}\ \text{hướng về}\ (1;[[(3**k-1)/(3**k+1)]]) | với $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$, bắt đầu $(1;0)$
  = r_{[[k]]}=[[2+(9**k-1)/(9**k+1)]] | tiến tới $\lambda_1=3$
  # 0..12.5 1.5..3.3 [k|r]: dots 2+(9**k-1)/(9**k+1), 0, 12 @1; dash 0,3,12.5,3 @2
- **Thuật toán QR**: $A_k=Q_kR_k$, $A_{k+1}=R_kQ_k$.
  ~ Tháo ra thành hai mảnh rồi lắp ngược thứ tự. Lặp nhiều lần thì các số ngoài đường chéo tan dần, trên đường chéo hiện ra trị riêng.
  > Q_kR_k | tháo ra
  > R_kQ_k | lắp ngược lại
  + k=3[0..15]
  = \text{số ngoài đường chéo}\approx\left(\tfrac13\right)^{[[k]]}=[[(1/3)**k]] | khi hai trị riêng là 3 và 1
# Ví dụ
**Đề.** Phân tích QR cho $A=\begin{bmatrix}3&1\\4&2\end{bmatrix}$.

**Bước 1.** Cột 1 dài 5: $q_1=(0.6;0.8)$, $r_{11}=5$.

**Bước 2.** $r_{12}=q_1\cdot(1;2)=2.2$. Phần dư $(1;2)-2.2(0.6;0.8)=(-0.32;0.24)$, dài $0.4=r_{22}$.

**Bước 3.** $q_2=(-0.8;0.6)$. $R=\begin{bmatrix}5&2.2\\0&0.4\end{bmatrix}$. Kiểm tra: $5\cdot0.4=2=\det A$.
# Ngoài đời
Google thời đầu xếp hạng trang web bằng phương pháp lũy thừa. Ma trận có hàng tỉ dòng, không thể giải trực tiếp. Nhưng nhân ma trận thưa với vectơ thì nhanh, và chỉ cần vài chục lần nhân là thứ hạng ổn định. Tỉ số $|\lambda_2/\lambda_1|$ được cố ý giữ quanh 0.85 để nó hội tụ nhanh.
# Lỗi hay gặp
- Quên chia cột của $Q$ cho độ dài.
- Nhân $A_{k+1}=Q_kR_k$: đó lại là $A_k$. Phải đảo thành $R_kQ_k$.
- Phương pháp lũy thừa khi hai trị riêng lớn nhất có cùng trị tuyệt đối: không hội tụ.
- Bắt đầu bằng vectơ vuông góc với vectơ riêng trội.
# Câu hỏi
? 1 k=1..4 b=1..6 d=1..6
$A=\begin{bmatrix}[[3*k]]&[[b]]\\[[4*k]]&[[d]]\end{bmatrix}=QR$. Tìm $r_{11}$ và $r_{12}$.
if: 3*d-4*b!=0
= 5*k ; (3*b+4*d)/5
l: $r_{11}$ ; $r_{12}$
v: [norm([3*k,4*k]),dot([3*k,4*k],[b,d])/norm([3*k,4*k])]
k: $r_{11}$ là độ dài cột 1, $r_{12}=q_1\cdot$ cột 2.
s: $r_{11}=[[5*k]]$, $q_1=(0.6;0.8)$. $r_{12}=0.6\cdot[[b]]+0.8\cdot[[d]]=[[(3*b+4*d)/5]]$.
? 1
Trong thuật toán QR, $A_{k+1}=R_kQ_k$ có cùng trị riêng với $A_k$ vì
* $A_{k+1}=Q_k^TA_kQ_k$ đồng dạng với $A_k$
- $R_k$ là tam giác
- $Q_k$ đối xứng
- phép nhân ma trận giao hoán
k: Đồng dạng thì giữ trị riêng.
s: $R_k=Q_k^TA_k$ nên $R_kQ_k=Q_k^TA_kQ_k$ và $Q_k^T=Q_k^{-1}$.
? 2 a=1..4 b=1..4 c=1..4
$A=\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[b]]\end{bmatrix}$, $x_0=(1;1)$. Tính thương Rayleigh $r_0$.
= (a+2*b+c)/2
v: dot([1,1],mv([[a,b],[c,b]],[1,1]))/2
k: $r=\dfrac{x\cdot Ax}{\|x\|^2}$.
s: $Ax_0=([[a+b]];[[b+c]])$. $r_0=\dfrac{[[a+2*b+c]]}2=[[(a+2*b+c)/2]]$.
? 2 p=4..9 q=1..3 e=2..3
Trị riêng của $A$ là $[[p]]$ và $[[q]]$. Sau khoảng bao nhiêu lần nhân thì tỉ lệ thành phần thừa giảm $10^{[[e]]}$ lần? (số nguyên nhỏ nhất)
= ceil(e*ln(10)/ln(p/q)-1e-9)
v: range(1,200).find(n=>(q/p)**n<=10**-e*(1+1e-9))
k: Phần thừa giảm $\left|\frac{\lambda_2}{\lambda_1}\right|$ lần mỗi bước.
s: $\left(\dfrac{[[q]]}{[[p]]}\right)^n\le10^{-[[e]]}$, $n\ge[[e*ln(10)/ln(p/q)]]$, làm tròn lên $[[ceil(e*ln(10)/ln(p/q)-1e-9)]]$.
? 2 a=1..5 b=1..5 c=1..5
$R=\begin{bmatrix}[[a]]&[[b]]\\0&[[c]]\end{bmatrix}$, $Q^Tb=([[a+2*b]];[[2*c]])$. Tìm nghiệm bình phương tối thiểu.
= 1 ; 2
l: $x_1$ ; $x_2$
v: solve([[a,b],[0,c]],[a+2*b,2*c])
k: Giải $Rx=Q^Tb$ bằng thế ngược.
s: $x_2=\dfrac{[[2*c]]}{[[c]]}=2$. $x_1=\dfrac{[[a+2*b]]-2\cdot[[b]]}{[[a]]}=1$.
? 2
Phương pháp lũy thừa thất bại với ma trận nào?
* $\begin{bmatrix}2&0\\0&-2\end{bmatrix}$
- $\begin{bmatrix}3&0\\0&1\end{bmatrix}$
- $\begin{bmatrix}2&1\\1&2\end{bmatrix}$
- $\begin{bmatrix}5&0\\0&-1\end{bmatrix}$
k: Cần một trị riêng lớn hơn hẳn về trị tuyệt đối.
s: $|2|=|-2|$: thành phần thứ hai đổi dấu mãi mà không nhỏ đi.
? 3 a=2..6 b=1..5
$A=\begin{bmatrix}[[a]]&[[b]]\\0&1\end{bmatrix}$. Một bước thuật toán QR cho $A_2$. Tính vết và định thức của $A_2$.
= a+1 ; a
l: vết ; định thức
v: (M=>[tr(M),det(M)])(mul([[a,b],[0,1]],eye(2)))
k: Trị riêng, vết, định thức không đổi qua mỗi bước.
s: $A$ đã là tam giác, $Q=I$, nên $A_2=A$. Vết $[[a+1]]$, định thức $[[a]]$.
