time: 25
# Hình dung
Gửi tin qua đường dây nhiễu: 1 có thể thành 0. Gửi mỗi bit ba lần: 111. Nhận được 101 thì đoán là 1. Bạn vừa sửa lỗi! Nhưng tốn gấp ba. **Mã tuyến tính** sửa lỗi rẻ hơn nhiều, và cỗ máy bên trong là đại số tuyến tính trên hai con số 0 và 1.
@sim unit-circle {"t":60,"title":"Số phức độ dài 1 là phép quay, nền của ma trận unita"}
# Bài giảng
### Ma trận phức
Với vectơ phức, tích vô hướng phải lấy **liên hợp**: $\langle z,w\rangle=\sum z_i\bar w_i$, để $\langle z,z\rangle=\sum|z_i|^2$ là số thực không âm.
Chuyển vị liên hợp: $A^H=\bar A^T$. Rồi mọi thứ cũ có bản phức:
- Đối xứng thành **Hermite**: $A^H=A$. Trị riêng vẫn **thực**.
- Trực giao thành **unita**: $U^HU=I$. Trị riêng có độ dài 1.
- $A$ chéo hóa unita được khi và chỉ khi **chuẩn tắc**: $AA^H=A^HA$.

Định lý Schur: mọi ma trận vuông phức đều đưa về tam giác được bằng ma trận unita.

### Tính trên trường hữu hạn
$\mathbb Z_p$: cộng nhân rồi lấy dư cho $p$ nguyên tố. Trong $\mathbb Z_2$: $1+1=0$. Mọi định lý về hệ phương trình, hạng, số chiều vẫn đúng.

### Mã tuyến tính
Tin dài $k$ bit được mã hóa thành $n$ bit bằng ma trận sinh $G$. **Khoảng cách** $d$ là số bit khác nhau ít nhất giữa hai từ mã. Với mã tuyến tính, $d$ bằng số bit 1 ít nhất trong từ mã khác 0.
- Phát hiện được $d-1$ lỗi.
- Sửa được $\left\lfloor\dfrac{d-1}2\right\rfloor$ lỗi.

### Kiểm tra bằng H
Từ mã hợp lệ thỏa $Hw^T=0$. Nhận được $w$ mà $Hw^T\ne0$ thì có lỗi. Mã Hamming (7,4): kết quả $Hw^T$ chính là **vị trí** bit sai.
# Công thức
- **Tích trong phức**: $\langle z,w\rangle=z_1\bar w_1+\dots+z_n\bar w_n$; $\|z\|^2=\sum|z_i|^2$.
  ~ Số phức là mũi tên. Muốn nhân mũi tên với chính nó ra bình phương chiều dài thì phải lật một cái qua trục ngang.
  > \bar w_1 | mũi tên bị lật qua trục ngang
  > |z_i|^2 | bình phương chiều dài
  + a=3[-4..4] b=2[-3..3]
  = ([[a]][[+b]]i)([[a]][[+(-b)]]i)=[[a*a]]+[[b*b]]=[[a*a+b*b]] | ra số thực, không âm
  # -5.5..5.5 -4..4 bare: line -5,0,5,0; vec 0,0,a+0.001,b @1; vec 0,0,a+0.001,0-b @2
- **Hermite**: $A^H=A$; **unita**: $U^{-1}=U^H$; **chuẩn tắc**: $AA^H=A^HA$.
  ~ Phiên bản số phức của "đối xứng" và "xoay". Lật bảng số xong còn phải lật từng mũi tên, gọi là dấu $H$.
  > A^H | lật bảng rồi lật từng số
  > U^{-1}=U^H | như phép xoay: gỡ bằng cách lật
  > AA^H=A^HA | đủ để chéo hóa đẹp
  + a=2[-3..4] b=1[-3..3]
  = \begin{bmatrix}1&[[a]][[+b]]i\\[[a]][[+(-b)]]i&3\end{bmatrix} | Hermite: hai ô chéo nhau là hai số lật của nhau, đường chéo là số thực
- **Mã**: phát hiện $d-1$, sửa $\left\lfloor\frac{d-1}2\right\rfloor$.
  ~ Đọc số điện thoại qua đường dây rè. Các mã khác nhau đủ xa thì nghe sai vài chữ vẫn đoán được số đúng.
  > d-1 | $d$ là số chỗ khác nhau ít nhất giữa hai mã; sai dưới mức đó thì vẫn biết
  > \left\lfloor\frac{d-1}2\right\rfloor | sai tới mức này vẫn sửa được
  + d=3[1..9]
  = \text{phát hiện }[[d-1]],\ \text{sửa }[[floor((d-1)/2)]] | lỗi
  # -5..14 -6.8..6.8 bare: line 0,0,d,0; dot 0,0 @1; dot d,0 @2; circle 0,0,floor((d-1)/2)+0.3 @1; circle d,0,floor((d-1)/2)+0.3 @2
- **Cận Hamming**: $2^k\displaystyle\sum_{i=0}^t\binom ni\le2^n$.
  ~ Mỗi từ mã cần một "sân riêng" gồm chính nó và các bản sai ít. Tổng các sân không thể lớn hơn cả khu đất.
  > 2^k | số từ mã, tức là số sân
  > \binom ni | số cách sai đúng $i$ chỗ
  > 2^n | cả khu đất
  + n=7[3..15] k=4[1..11]
  = 2^{[[k]]}\cdot(1+[[n]])=[[2**k*(1+n)]]\le2^{[[n]]}=[[2**n]]\ ? | sửa 1 lỗi; $[[2**k*(1+n)<=2**n?'được':'không được']]$
# Ví dụ
**Đề.** Mã gồm các từ 000000, 111000, 000111, 111111. Tìm $n$, $k$, $d$ và khả năng sửa lỗi. Nhận được 110000, giải mã thành gì?

**Bước 1.** $n=6$; bốn từ mã nên $k=2$.

**Bước 2.** Số bit 1 ít nhất là 3, nên $d=3$: sửa được 1 lỗi.

**Bước 3.** 110000 cách 111000 một bit. Giải mã thành 111000.
# Ngoài đời
Mã QR dán ở quán cà phê bị xước vẫn quét được, vì nó dùng mã Reed-Solomon trên trường hữu hạn, chịu mất tới 30% diện tích. Đĩa CD bị trầy, ảnh từ tàu thăm dò cách hàng tỉ km, bộ nhớ máy chủ: tất cả đều sống nhờ mã sửa lỗi.
# Lỗi hay gặp
- Quên liên hợp: $(1;i)\cdot(1;i)=1+i^2=0$, vô lý với một vectơ khác 0.
- Lẫn phát hiện với sửa: $d=3$ phát hiện 2 nhưng chỉ sửa 1.
- Trong $\mathbb Z_2$ mà vẫn viết $1+1=2$.
- Nghĩ ma trận Hermite phải có mọi phần tử thực. Chỉ đường chéo là thực.
# Câu hỏi
? 1 a=-4..4!0 b=-4..4!0 c=-4..4!0
Tính $\|z\|^2$ với $z=([[a]] [[+b]]i;\ [[c]]i)$.
= a*a+b*b+c*c
v: dot([a,b,0,c],[a,b,0,c])
k: $\|z\|^2=\sum|z_i|^2$.
s: $([[a*a]]+[[b*b]])+[[c*c]]=[[a*a+b*b+c*c]]$.
? 1 d=3..9
Mã có khoảng cách $d=[[d]]$. Phát hiện được tối đa bao nhiêu lỗi và sửa được bao nhiêu lỗi?
= d-1 ; floor((d-1)/2)
l: phát hiện ; sửa
v: [range(0,20).filter(e=>e<d).length-1,range(0,20).filter(e=>2*e<d).length-1]
k: Phát hiện $d-1$, sửa $\left\lfloor\frac{d-1}2\right\rfloor$.
s: $[[d-1]]$ và $\left\lfloor\dfrac{[[d-1]]}2\right\rfloor=[[floor((d-1)/2)]]$.
? 2 a=1..5 d=1..5 b=1..3 c=1..3
Tìm trị riêng lớn hơn của ma trận Hermite $\begin{bmatrix}[[a]]&[[b]]+[[c]]i\\[[b]]-[[c]]i&[[d]]\end{bmatrix}$.
= (a+d+sqrt((a-d)**2+4*(b*b+c*c)))/2
v: eig([[a,0,b,-c],[0,a,c,b],[b,c,d,0],[-c,b,0,d]])[0]
k: $\lambda^2-(a+d)\lambda+ad-|z|^2=0$, nghiệm luôn thực.
s: $|z|^2=[[b*b+c*c]]$. $\lambda=\dfrac{[[a+d]]+\sqrt{[[(a-d)**2+4*(b*b+c*c)]]}}2\approx[[(a+d+sqrt((a-d)**2+4*(b*b+c*c)))/2]]$.
? 2 p=5|7|11 a=2..4 b=1..4 x:=range(0,10).find(t=>(a*t-b)%p==0)
Giải $[[a]]x=[[b]]$ trong $\mathbb Z_{[[p]]}$ (đáp án từ 0 đến $[[p-1]]$).
= x
v: (b*a**(p-2))%p
k: Nhân lần lượt rồi lấy dư, hoặc dùng nghịch đảo $a^{p-2}$.
s: $[[a]]\cdot[[x]]=[[a*x]]$, chia $[[p]]$ dư $[[b]]$. Vậy $x=[[x]]$.
? 2 k=2..6 r=2..4
Mã tuyến tính nhị phân $({[[k+r]]},{[[k]]})$ có bao nhiêu từ mã?
= 2**k
v: S(i=>C(k,i),0,k)
k: Mỗi tin $k$ bit cho một từ mã.
s: $2^{[[k]]}=[[2**k]]$ từ mã, nằm rải trong $2^{[[k+r]]}$ dãy.
? 2
Ma trận nào unita?
* $\dfrac1{\sqrt2}\begin{bmatrix}1&i\\i&1\end{bmatrix}$
- $\begin{bmatrix}1&i\\i&1\end{bmatrix}$
- $\begin{bmatrix}1&i\\-i&1\end{bmatrix}$
- $\begin{bmatrix}2i&0\\0&1\end{bmatrix}$
k: Cột có độ dài 1 và vuông góc theo tích trong phức.
s: Độ dài$^2=\frac12(1+1)=1$. Tích trong hai cột: $\frac12(1\cdot\bar i+i\cdot1)=\frac12(-i+i)=0$.
? 3 r=3..5 n:=2**r-1
Mã Hamming dài $n=[[n]]$ có $[[r]]$ bit kiểm tra, sửa 1 lỗi. Có bao nhiêu bit tin, và $2^k(1+n)$ bằng $2$ mũ mấy?
= n-r ; n
l: bit tin ; số mũ
v: [n-ln(1+n)/ln(2),n-r+ln(1+n)/ln(2)]
k: $k=n-r$. Mã "hoàn hảo" khi cận Hamming thành dấu bằng.
s: $k=[[n]]-[[r]]=[[n-r]]$. $1+n=2^{[[r]]}$, nên $2^{[[n-r]]}\cdot2^{[[r]]}=2^{[[n]]}$: các quả cầu lấp kín không gian.
