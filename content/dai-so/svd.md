time: 30
# Hình dung
Mọi ma trận, dù méo mó đến đâu, chỉ làm ba việc: **quay**, **kéo giãn theo các trục**, rồi **quay** nữa. Luôn luôn. Đó là SVD. Hình tròn vào, elip ra. Độ dài các bán trục elip là **giá trị kỳ dị**.
@sim transform {"a":2,"b":1.2,"c":0.3,"d":1,"circle":true,"title":"Hình tròn thành elip: bán trục là giá trị kỳ dị"}
Xem từng bước quay, kéo, quay trong video này trước khi đọc công thức.
@video svd
# Bài giảng
### Định nghĩa
$$A=U\Sigma V^T$$
$V^T$ quay đầu vào, $\Sigma$ kéo giãn theo $\sigma_1\ge\sigma_2\ge\dots>0$, $U$ quay đầu ra. Có với **mọi** ma trận, kể cả không vuông, kể cả suy biến.

### Cách tính
1. $A^TA$ đối xứng, trị riêng không âm. $\sigma_i=\sqrt{\lambda_i}$.
2. Vectơ riêng trực chuẩn của $A^TA$ là các cột $v_i$ của $V$.
3. $u_i=\dfrac{Av_i}{\sigma_i}$.

Số giá trị kỳ dị khác 0 chính là hạng.

### Nén
$A=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T+\dots$ Các mảnh xếp từ quan trọng tới vụn vặt. Giữ $k$ mảnh đầu được ma trận hạng $k$ **gần $A$ nhất**. Sai số bình phương là tổng $\sigma^2$ của phần bỏ đi.

### Thành phần chính (PCA)
Số liệu nhiều cột, trừ trung bình, lập ma trận hiệp phương sai (đối xứng). Vectơ riêng ứng với trị riêng lớn nhất là hướng số liệu **trải dài nhất**. Chiếu lên vài hướng đầu: ít chiều mà giữ được hầu hết thông tin.

### Bốn không gian nền tảng
Với $A$ cỡ $m\times n$ hạng $r$, SVD cho sẵn cơ sở trực chuẩn của cả bốn:
- Không gian cột: $u_1,\dots,u_r$. Phần vuông góc với nó, $\operatorname{null}A^T$: các $u$ còn lại.
- Không gian dòng: $v_1,\dots,v_r$. Phần vuông góc với nó, $\operatorname{null}A$: các $v$ còn lại.

$A$ đưa $v_i$ thành $\sigma_iu_i$, và ép phần $\operatorname{null}A$ về 0.

### Phân tích cực
Mọi ma trận vuông viết được $A=GQ$, với $G$ đối xứng nửa xác định dương và $Q$ trực giao. Đây là bản ma trận của $z=re^{i\theta}$: $G$ là phần **kéo giãn**, $Q$ là phần **xoay**. Lấy từ SVD: $G=U\Sigma U^T$, $Q=UV^T$.

### Giả nghịch đảo
Ma trận không vuông hoặc suy biến không có nghịch đảo. Bản tốt nhất có thể là
$$A^+=V\Sigma^+U^T$$
trong đó $\Sigma^+$ lấy nghịch đảo từng $\sigma_i\ne0$, giữ nguyên các số 0. Khi đó $x=A^+b$ là nghiệm bình phương tối thiểu của $Ax=b$, và **ngắn nhất** trong mọi nghiệm như vậy. $A$ khả nghịch thì $A^+=A^{-1}$.
# Công thức
- **SVD**: $A=U\Sigma V^T$, $\sigma_i=\sqrt{\lambda_i(A^TA)}$, $Av_i=\sigma_iu_i$.
  ~ Phép biến đổi nào cũng chỉ là: xoay, kéo dài theo hai trục, rồi xoay nữa. Vòng tròn thành hình bầu dục.
  > V^T | xoay lần đầu
  > \Sigma | kéo dài theo từng trục
  > \sigma_i | kéo dài bao nhiêu
  > U | xoay lần cuối
  + p=3[0..4/0.5] q=1[0..4/0.5] d=30[0..180/10]
  = \sigma=[[p]],\ [[q]] | hai nửa trục của hình bầu dục
  # -6..6 -4.3..4.3 bare: circle 0,0,1; param p*cos(t)*cos(d*pi/180)-q*sin(t)*sin(d*pi/180), p*cos(t)*sin(d*pi/180)+q*sin(t)*cos(d*pi/180), 0, 6.283 @3; vec 0,0,p*cos(d*pi/180)+0.001,p*sin(d*pi/180) @1; vec 0,0,0.001-q*sin(d*pi/180),q*cos(d*pi/180) @2
- **Xấp xỉ hạng $k$**: $A_k=\displaystyle\sum_{i\le k}\sigma_iu_iv_i^T$, sai số$^2=\displaystyle\sum_{i>k}\sigma_i^2$.
  ~ Nén ảnh: giữ vài lớp đậm nhất, bỏ các lớp mờ. Mắt gần như không nhận ra.
  > \sigma_iu_iv_i^T | lớp ảnh thứ $i$
  > k | giữ bao nhiêu lớp
  > \sum_{i>k}\sigma_i^2 | phần đã bỏ đi
  + k=2[0..5]
  = \text{sai số}^2=[[[10,6,3,1,0.5].slice(k).reduce((s,x)=>s+x*x,0)]] | với $\sigma=10,6,3,1,0.5$
  = \text{còn giữ }[[(1-[10,6,3,1,0.5].slice(k).reduce((s,x)=>s+x*x,0)/146.25)*100]]\% | năng lượng của ảnh
  # 0.3..5.7 0..11 [lớp|σ]: bars [10,6,3,1,0.5][k-1], 1, 5; bars [10,6,3,1,0.5][k-1], 1, k @1
- **Chuẩn**: $\sum a_{ij}^2=\sum\sigma_i^2$; cỡ vuông: $|\det A|=\prod\sigma_i$.
  ~ Tổng "năng lượng" của mọi điểm ảnh bằng tổng năng lượng các lớp. Tách lớp không làm mất gì.
  > \sum a_{ij}^2 | cộng bình phương mọi ô
  > \sum\sigma_i^2 | cộng bình phương các lớp
  > \prod\sigma_i | diện tích phóng to bao nhiêu
  + a=3[0..5] b=4[0..5]
  = [[a]]^2+[[b]]^2=[[a*a+b*b]] | $\begin{bmatrix}[[a]]&0\\0&[[b]]\end{bmatrix}$ có $\sigma=[[a]],[[b]]$
- **PCA**: tỉ lệ giữ lại $\dfrac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_n}$.
  ~ Đám ong bay thành vệt dài. Chỉ cần tả "xa bao nhiêu dọc theo vệt" là gần đủ, bề ngang của vệt không đáng kể.
  > \lambda_1+\dots+\lambda_k | độ tản giữ lại được
  > \lambda_1+\dots+\lambda_n | độ tản của cả đám
  + a=8[1..10] b=1[0..10/0.5]
  = \frac{[[a]]}{[[a]]+[[b]]}=[[a/(a+b)*100]]\% | giữ lại khi chỉ dùng một trục
  # -6..6 -4.3..4.3 bare: vec 0,0,1.6*sqrt(a)*0.8,1.6*sqrt(a)*0.6 @1; vec 0,0,0.001-1.6*sqrt(b)*0.6,1.6*sqrt(b)*0.8 @2; param 1.6*sqrt(a)*cos(t)*0.8-1.6*sqrt(b)*sin(t)*0.6, 1.6*sqrt(a)*cos(t)*0.6+1.6*sqrt(b)*sin(t)*0.8, 0, 6.283 @3
- **Giả nghịch đảo**: $A^+=V\Sigma^+U^T$.
  ~ Máy ảnh phóng ảnh lên 4 lần thì muốn trả lại phải thu 4 lần. Hướng nào đã bị ép mất hẳn thì đành chịu, để 0.
  > V | quay về hướng ban đầu
  > \Sigma^+ | kéo giãn $\sigma$ thì trả lại $\frac1\sigma$, còn 0 vẫn là 0
  > U^T | gỡ phép quay cuối cùng
  + s=4[0.5..8/0.5]
  = \Sigma=\begin{bmatrix}[[s]]&0\\0&0\end{bmatrix}\Rightarrow\Sigma^+=\begin{bmatrix}[[1/s]]&0\\0&0\end{bmatrix} | số 0 không lấy nghịch đảo
# Ví dụ
**Đề.** Tìm giá trị kỳ dị của $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.

**Bước 1.** $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$.

**Bước 2.** Trị riêng $25\pm20$: 45 và 5.

**Bước 3.** $\sigma_1=3\sqrt5\approx6.71$, $\sigma_2=\sqrt5\approx2.24$. Kiểm tra: tích bằng $15=\det A$.
# Ngoài đời
Ảnh đen trắng $1000\times1000$ là ma trận một triệu số. Giữ 50 giá trị kỳ dị đầu chỉ cần khoảng 100 nghìn số, bằng một phần mười, mà mắt khó thấy khác biệt. Cũng ý đó, dữ liệu gen của hàng nghìn người châu Âu chiếu lên hai thành phần chính thì các điểm xếp thành hình gần giống bản đồ châu Âu.
# Lỗi hay gặp
- Lẫn giá trị kỳ dị với trị riêng. Chúng chỉ trùng khi $A$ đối xứng không âm.
- Quên lấy căn: $\sigma=\sqrt\lambda$.
- PCA mà quên trừ trung bình.
- PCA khi các cột khác đơn vị: cột có số to sẽ lấn át. Chuẩn hóa trước.
# Câu hỏi
? 1 a=-6..-1 b=1..6
Tìm hai giá trị kỳ dị của $\begin{bmatrix}[[a]]&0\\0&[[b]]\end{bmatrix}$, số lớn trước.
= -a>b?-a:b ; -a>b?b:-a
l: $\sigma_1$ ; $\sigma_2$
v: [sqrt(max(t=>(a*cos(t))**2+(b*sin(t))**2,0,pi)),sqrt(min(t=>(a*cos(t))**2+(b*sin(t))**2,0,pi))]
k: Giá trị kỳ dị không âm: $\sigma=\sqrt{\lambda(A^TA)}$.
s: $A^TA=\operatorname{diag}([[a*a]];[[b*b]])$. Căn: $[[-a]]$ và $[[b]]$, xếp giảm dần.
? 1 a=5..9 b=2..4 c:=1
$A$ có giá trị kỳ dị $[[a]],[[b]],[[c]]$. Giữ xấp xỉ hạng 1, sai số bình phương là bao nhiêu?
= b*b+c*c
v: dot([a,b,c],[a,b,c])-a*a
k: Sai số$^2$ bằng tổng $\sigma^2$ của phần bỏ đi.
s: $[[b*b]]+[[c*c]]=[[b*b+c*c]]$.
? 2 a=1..5 b=1..5
Tìm giá trị kỳ dị lớn nhất của $\begin{bmatrix}[[a]]&[[b]]\\[[a]]&[[b]]\end{bmatrix}$.
= sqrt(2*(a*a+b*b))
v: sqrt(eig([[2*a*a,2*a*b],[2*a*b,2*b*b]])[0])
k: Hạng 1 nên chỉ có một $\sigma$ khác 0, và $\sum a_{ij}^2=\sigma_1^2$.
s: $\sigma_1=\sqrt{2([[a*a]]+[[b*b]])}\approx[[sqrt(2*(a*a+b*b))]]$.
? 2 a=2..6 b=1..5
$A=\begin{bmatrix}[[a]]&0\\[[b]]&[[a]]\end{bmatrix}$. Tính $\sigma_1^2+\sigma_2^2$ và $\sigma_1\sigma_2$.
= 2*a*a+b*b ; a*a
l: tổng bình phương ; tích
v: (e=>[e[0]+e[1],sqrt(e[0]*e[1])])(eig(mul([[a,b],[0,a]],[[a,0],[b,a]])))
k: $\sum\sigma^2=\sum a_{ij}^2$, $\prod\sigma=|\det A|$.
s: $[[a*a]]+[[b*b]]+[[a*a]]=[[2*a*a+b*b]]$, $\det A=[[a*a]]$.
? 2 a=8..12 b=3..6 c=1..2
Ma trận hiệp phương sai có trị riêng $[[a]],[[b]],[[c]]$. Hai thành phần chính đầu giữ bao nhiêu phần trăm phương sai?
= 100*(a+b)/(a+b+c)
u: %
v: 100*(1-c/tr([[a,0,0],[0,b,0],[0,0,c]]))
k: Tỉ lệ bằng tổng các trị riêng giữ lại chia tổng tất cả.
s: $\dfrac{[[a+b]]}{[[a+b+c]]}\approx[[100*(a+b)/(a+b+c)]]\%$.
? 2 m=200|500|1000 k=10|20|50
Ảnh $[[m]]\times[[m]]$ được nén bằng SVD hạng $[[k]]$ (lưu $u_i,v_i,\sigma_i$). Cần lưu bao nhiêu số?
= k*(2*m+1)
v: S(()=>m+m+1,1,k)
k: Mỗi mảnh cần $m+m+1$ số.
s: $[[k]]\cdot([[m]]+[[m]]+1)=[[k*(2*m+1)]]$, thay cho $[[m*m]]$.
? 3
Phát biểu nào đúng về SVD?
* Mọi ma trận thực đều có SVD
- Chỉ ma trận vuông mới có SVD
- Chỉ ma trận khả nghịch mới có SVD
- Giá trị kỳ dị có thể âm
k: SVD dựa vào $A^TA$, luôn đối xứng và không âm.
s: Khác hẳn chéo hóa, vốn đòi hỏi ma trận vuông có đủ vectơ riêng.
? 3 a=1..5 b=1..5 p=-5..9 q=-5..9
$A=\begin{bmatrix}[[a]]\\[[b]]\end{bmatrix}$. Tính $x=A^+\begin{bmatrix}[[p]]\\[[q]]\end{bmatrix}$.
= (a*p+b*q)/(a*a+b*b)
v: argmin(x=>(a*x-p)**2+(b*x-q)**2,-30,30)
k: $A^+b$ là nghiệm bình phương tối thiểu. Một cột $a$ thì $A^+=\dfrac{a^T}{\|a\|^2}$.
s: $\dfrac{[[a]]\cdot[[p]]+[[b]]\cdot[[q]]}{[[a*a+b*b]]}\approx[[(a*p+b*q)/(a*a+b*b)]]$.
