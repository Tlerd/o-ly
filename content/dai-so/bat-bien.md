time: 20
# Hình dung
Trong bể bơi có hai làn được ngăn phao. Người ở làn nào bơi mãi vẫn trong làn đó. **Không gian con bất biến** là một làn như vậy: $T$ đẩy bạn đi đâu cũng không ra khỏi. Tách được bể thành các làn độc lập thì khảo sát từng làn, dễ hơn nhiều.
@sim transform {"a":2,"b":1,"c":0,"d":0.5,"eigen":true,"title":"Hai đường xanh lá: hai làn bất biến"}
# Bài giảng
### Bất biến
$U$ bất biến dưới $T$ khi $T(u)\in U$ với mọi $u\in U$. Ví dụ luôn có sẵn: $\{0\}$, cả $V$, $\ker T$, $\operatorname{im}T$, và mọi không gian riêng. Đường thẳng qua gốc bất biến khi và chỉ khi nó nằm theo vectơ riêng.

### Ma trận khối
Chọn cơ sở của $U$ trước, rồi thêm cho đủ. Ma trận có dạng
$$\begin{bmatrix}A&B\\0&C\end{bmatrix}$$
Khối 0 bên dưới nói rằng "từ $U$ không đi ra ngoài được". Đa thức đặc trưng tách thành tích của hai khối.

### Tổng trực tiếp
$V=U\oplus W$ khi mỗi $v$ viết được **đúng một cách** thành $u+w$. Tương đương: $U+W=V$ và $U\cap W=\{0\}$. Nếu cả $U$ và $W$ đều bất biến thì $B=0$: ma trận chéo khối, bài toán vỡ thành hai bài nhỏ độc lập.

### Đối hợp
$T^2=1$: mọi vectơ tách thành phần giữ nguyên và phần đổi dấu, $v=\frac{v+Tv}2+\frac{v-Tv}2$. Hàm số tách thành phần chẵn và phần lẻ cũng là chuyện này.
# Công thức
- **Bất biến**: $T(U)\subseteq U$.
  ~ Đi trên cầu thang cuốn: máy chở bạn đi, nhưng bạn vẫn ở trên cầu thang. $U$ là chỗ mà $T$ không đẩy ai ra ngoài.
  > T(U) | mọi người trong $U$ sau khi bị đẩy
  > U | vẫn ở trong đó
  + t=2[-3..3/0.5]
  = \begin{bmatrix}2&1\\1&2\end{bmatrix}([[t]];[[t]])=([[3*t]];[[3*t]]) | đường $y=x$ bất biến
  # -9.5..9.5 -6.8..6.8 bare: line -7,-7,7,7; vec 0,0,3*t+0.001,3*t @3; vec 0,0,t+0.001,t @1
- **Khối**: $\det\begin{bmatrix}A&B\\0&C\end{bmatrix}=\det A\cdot\det C$.
  ~ Hai phòng làm việc độc lập, phòng này chỉ gửi giấy một chiều sang phòng kia. Diện tích phóng to của cả nhà là tích của hai phòng.
  > \det A | phòng thứ nhất
  > \det C | phòng thứ hai
  > 0 | không có đường gửi ngược lại
  + a=3[-3..5] c=2[-3..5] b=7[-9..9]
  = \det\begin{bmatrix}[[a]]&[[b]]\\0&[[c]]\end{bmatrix}=[[a]]\cdot[[c]]=[[a*c]] | $B=[[b]]$ không ảnh hưởng gì
- **Tổng trực tiếp**: $U\oplus W=V\iff U+W=V,\ U\cap W=0$; $\dim V=\dim U+\dim W$.
  ~ Chia việc: người đi ngang, người đi dọc. Đi đâu cũng tách được thành hai phần, và chỉ có một cách tách.
  > U+W=V | đi được khắp nơi
  > U\cap W=0 | không ai làm trùng việc của ai
  > \dim U+\dim W | cộng thẳng, khỏi trừ phần chung
  + x=4[-3..6] y=3[-3..5]
  = ([[x]];[[y]])=[[x-y]](1;0)[[+y]](1;1) | cách tách duy nhất
  # -7..9 -3.8..5.8 bare: vec 0,0,x-y+0.001,0 @1; vec x-y,0,x,y @2; vec 0,0,x+0.001,y @3
- **Lũy đẳng** $E^2=E$: $V=\operatorname{im}E\oplus\ker E$.
  ~ Chụp ảnh của một bức ảnh thì được đúng bức ảnh đó. Chiếu hai lần như chiếu một lần.
  > E^2=E | làm lần hai không đổi gì thêm
  > \operatorname{im}E | phần còn thấy trên ảnh
  > \ker E | phần bị mất
  + x=3[-3..5] y=2[-3..4]
  = ([[x]];[[y]])\to([[x]];0)\to([[x]];0) | chiếu xuống trục ngang hai lần
# Ví dụ
**Đề.** Tách $f(x)=e^x$ thành phần chẵn và phần lẻ.

**Bước 1.** $T(f)(x)=f(-x)$ thỏa $T^2=1$.

**Bước 2.** Chẵn: $\dfrac{e^x+e^{-x}}2=\cosh x$. Lẻ: $\dfrac{e^x-e^{-x}}2=\sinh x$.

**Bước 3.** $e^x=\cosh x+\sinh x$, và cách tách này là duy nhất.
# Ngoài đời
Loa âm thanh nổi có kênh trái và phải. Đài FM phát $L+R$ và $L-R$. Máy thu đơn chỉ dùng $L+R$ và vẫn nghe đủ nhạc, máy thu nổi tách lại hai kênh. Phép đổi chỗ trái phải là một đối hợp: $L+R$ là phần giữ nguyên, $L-R$ là phần đổi dấu.
# Lỗi hay gặp
- Nghĩ "bất biến" nghĩa là từng vectơ đứng yên. Chỉ cần không ra khỏi $U$.
- Kiểm tra $U+W=V$ mà quên $U\cap W=0$.
- Tưởng mỗi không gian bất biến đều có phần bù bất biến. $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ là phản ví dụ.
- Tính định thức khối bằng $\det A\det C-\det B\det0$ một cách tùy tiện khi góc dưới khác 0.
# Câu hỏi
? 1 a=1..4 b=1..4 c=1..4 d=1..5
Tính định thức của $\begin{bmatrix}[[a]]&1&7&2\\1&[[b]]&0&5\\0&0&[[c]]&1\\0&0&1&[[d]]\end{bmatrix}$.
= (a*b-1)*(c*d-1)
v: det([[a,1,7,2],[1,b,0,5],[0,0,c,1],[0,0,1,d]])
k: Định thức khối bằng tích hai định thức nhỏ.
s: $([[a*b]]-1)([[c*d]]-1)=[[(a*b-1)*(c*d-1)]]$.
? 1
Đường thẳng qua gốc theo hướng $v$ bất biến dưới $T$ khi nào?
* $v$ là vectơ riêng của $T$
- $T(v)=v$
- $T$ khả nghịch
- $v$ vuông góc với $\ker T$
k: $T(v)$ phải nằm trên chính đường thẳng đó.
s: $T(v)=\lambda v$. Trường hợp $T(v)=v$ chỉ là $\lambda=1$.
? 2 a=-4..5 b=-4..5
$T(x;y)=(y;x)$. Tách $([[a]];[[b]])=u+w$ với $T(u)=u$, $T(w)=-w$. Tìm tọa độ đầu của $u$ và của $w$.
= (a+b)/2 ; (a-b)/2
l: $u$ ; $w$
v: solve([[1,1],[1,-1]],[a,b])
k: $u=\frac{v+Tv}2$, $w=\frac{v-Tv}2$.
s: $u=\dfrac{[[a+b]]}2(1;1)$, $w=\dfrac{[[a-b]]}2(1;-1)$.
? 2 a=1..3 b=1..4
$U$ sinh bởi $(1;[[a]])$, $W$ sinh bởi $(0;1)$. Viết $([[b]];0)=u+w$. Tìm tọa độ thứ hai của $w$.
= -a*b
v: solve([[1,0],[a,1]],[b,0])[1]
k: Tổng trực tiếp: tách duy nhất.
s: $u=[[b]](1;[[a]])=([[b]];[[a*b]])$. $w=([[b]];0)-u=(0;[[-a*b]])$.
? 2 r=2..4 n=5..8
$E$ là ma trận cỡ $[[n]]$ với $E^2=E$ và hạng $[[r]]$. Tính $\operatorname{tr}E$ và $\dim\ker E$.
= r ; n-r
l: vết ; $\dim\ker$
v: (M=>[tr(M),n-rank(M)])(range(1,n).map(i=>range(1,n).map(j=>i==j&&i<=r?1:0)))
k: Trị riêng của ma trận lũy đẳng là 0 và 1.
s: $V=\operatorname{im}E\oplus\ker E$. Trị riêng 1 xuất hiện $[[r]]$ lần, nên vết $[[r]]$. Nhân có chiều $[[n-r]]$.
? 2 a=1..5 b=1..5 c=-3..4
Phần chẵn của $p(x)=[[a]]x^3+[[b]]x^2 [[+c]]x+7$ tại $x=2$ bằng bao nhiêu?
if: c!=0
= 4*b+7
v: ((p)=>(p(2)+p(-2))/2)(x=>a*x**3+b*x*x+c*x+7)
k: Phần chẵn là $\frac{p(x)+p(-x)}2$.
s: Chỉ giữ mũ chẵn: $[[b]]x^2+7$. Tại 2: $[[4*b+7]]$.
? 3
$T$ là phép quay $90°$ trong mặt phẳng thực. Có bao nhiêu không gian con bất biến?
* 2
- 1
- 3
- Vô số
k: Bất biến chiều 1 cần vectơ riêng thực.
s: Quay 90 độ không có vectơ riêng thực, nên chỉ có $\{0\}$ và cả mặt phẳng.
