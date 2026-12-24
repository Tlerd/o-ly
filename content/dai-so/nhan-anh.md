time: 25
# Hình dung
Máy ép trái cây nhận nhiều loại quả, cho ra nước. Có hai câu hỏi: **thứ gì bỏ vào mà ra rỗng tuếch?** (hạt, bã) và **ra được những loại nước nào?** Tập thứ nhất là **nhân**, tập thứ hai là **ảnh**.
@sim transform {"a":2,"b":1,"c":1,"d":0.5,"eigen":true,"title":"Ma trận suy biến: cả mặt phẳng bẹp thành một đường"}
# Bài giảng
### Ánh xạ tuyến tính
$T:V\to W$ giữ phép cộng và phép nhân với số. Biết $T$ trên một cơ sở là biết $T$ ở mọi nơi.
Ví dụ: đạo hàm trên đa thức, chuyển vị ma trận, tích phân từ 0 tới 1.

### Nhân
$\ker T=\{v:T(v)=0\}$. Đây là thông tin **bị mất**. $T$ một-một khi và chỉ khi $\ker T=\{0\}$: không mất gì thì hai đầu vào khác nhau cho hai đầu ra khác nhau.

### Ảnh
$\operatorname{im}T=\{T(v)\}$. $T$ là toàn ánh khi ảnh bằng cả $W$.

### Định lý chiều
$$\dim V=\dim(\ker T)+\dim(\operatorname{im}T)$$
Số chiều đi vào bằng số chiều bị bẹp cộng số chiều còn lại. Đây chính là định lý hạng, giờ đúng cho mọi không gian.

### Dùng làm phép đếm
Biết một trong hai số là biết số kia. Muốn chứng minh $T$ toàn ánh, đôi khi dễ hơn là tính nhân.
# Công thức
- **Tuyến tính**: $T(au+bv)=aT(u)+bT(v)$, suy ra $T(0)=0$.
  ~ Tính tiền chung hai giỏ hàng bằng tính riêng rồi cộng. Giỏ rỗng thì 0 đồng.
  > aT(u) | giỏ $u$, mua $a$ lần
  > bT(v) | giỏ $v$, mua $b$ lần
  > T(0)=0 | giỏ rỗng
  + a=2[0..5] b=3[0..5]
  = [[a]]\cdot45+[[b]]\cdot60=[[45*a+60*b]] | giỏ $u$ giá 45, giỏ $v$ giá 60 nghìn
- **Định lý chiều**: $\dim V=\dim\ker T+\dim\operatorname{im}T$.
  ~ Chụp ảnh vật 3 chiều lên giấy: còn 2 chiều trên ảnh, mất 1 chiều sâu. Còn cộng mất luôn bằng lúc đầu.
  > \dim V | số chiều lúc đầu
  > \dim\ker T | số chiều bị mất
  > \dim\operatorname{im}T | số chiều còn thấy
  + n=3[1..6] k=1[0..6]
  = [[n]]=[[Math.min(k,n)]]+[[Math.max(0,n-k)]] | mất cộng còn
- **Một-một**: $\ker T=\{0\}$; **toàn ánh**: $\operatorname{im}T=W$.
  ~ Một-một: mỗi người một số chứng minh, không ai trùng. Toàn ánh: không có số nào bỏ trống.
  > \ker T=\{0\} | chỉ có 0 bị dồn về 0
  > \operatorname{im}T=W | với tới được mọi chỗ
  + a=2[0..4]
  = T(x)=[[a]]x | $[[a?'khác 0: vừa một-một vừa toàn ánh':'bằng 0: mọi thứ dồn về 0, mất cả hai']]$
- **Với ma trận**: $\ker T_A=\operatorname{null}A$, $\operatorname{im}T_A=\operatorname{col}A$.
  ~ Máy ép viết bằng ma trận: thứ bị ép mất là nghiệm của $Ax=0$, thứ làm ra được là pha trộn các cột.
  > \operatorname{null}A | thứ bị ép về 0
  > \operatorname{col}A | pha trộn các cột
  + t=1[-3..3]
  = \begin{bmatrix}1&2\\2&4\end{bmatrix}\begin{bmatrix}[[2*t]]\\[[0-t]]\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix} | nhân là đường theo $(2;-1)$, ảnh là đường theo $(1;2)$
# Ví dụ
**Đề.** $D:P_3\to P_3$, $D(p)=p'$. Tìm nhân, ảnh, kiểm tra định lý chiều.

**Bước 1.** $p'=0$ khi $p$ là hằng số: $\ker D=\operatorname{span}\{1\}$, chiều 1.

**Bước 2.** Ảnh: mọi đa thức bậc không quá 2, chiều 3.

**Bước 3.** $1+3=4=\dim P_3$. Đúng.
# Ngoài đời
Chụp ảnh là phép chiếu từ ba chiều xuống hai chiều. Nhân của nó là hướng nhìn: mọi điểm trên cùng tia nhìn chập vào một điểm ảnh. Vì vậy từ một tấm ảnh không biết vật ở xa hay gần. Hai mắt cho hai phép chiếu có nhân khác nhau, ghép lại thì lấy lại được chiều sâu.
# Lỗi hay gặp
- Nhân nằm trong $V$ (đầu vào), ảnh nằm trong $W$ (đầu ra). Đừng đổi chỗ.
- Trong định lý chiều dùng $\dim W$ thay cho $\dim V$.
- Gọi $T(x)=x+1$ là tuyến tính. $T(0)\ne0$.
- Nghĩ rằng một-một thì tự động toàn ánh. Chỉ đúng khi $\dim V=\dim W$ hữu hạn.
# Câu hỏi
? 1
Ánh xạ nào tuyến tính?
* $T(p)=p(2)$ trên đa thức
- $T(p)=p(x)+1$ trên đa thức
- $T(A)=\det A$ trên ma trận cỡ 2
- $T(x)=x^2$ trên $\mathbb R$
k: Kiểm tra $T(0)=0$, tổng và bội số.
s: $(p+q)(2)=p(2)+q(2)$. Định thức không giữ phép cộng.
? 1 n=4..9 k=1..3
$T:V\to W$ có $\dim V=[[n]]$, $\dim\ker T=[[k]]$. Tính $\dim\operatorname{im}T$.
= n-k
v: rank(range(1,n).map(i=>range(1,n).map(j=>i==j&&i>k?1:0)))
k: Định lý chiều.
s: $[[n]]-[[k]]=[[n-k]]$.
? 2 a=1..4 b=1..4 c=-3..3
$T(x,y,z)=(x+[[a]]y,\ y+[[b]]z,\ x [[+c]]y)$. Tính số chiều của nhân.
if: c!=0
= a==c?1:0
v: 3-rank([[1,a,0],[0,1,b],[1,c,0]])
k: $\dim\ker=3-\operatorname{rank}$.
s: Dòng 3 trừ dòng 1: $(0;[[c-a]];0)$. [[a==c?"Bằng 0, nên hạng 2, nhân có chiều 1.":"Khác 0. Cùng với dòng 2 cho hạng 3, nhân chỉ gồm vectơ 0."]]
? 2 n=2..6 k=2..3
$T:P_{[[n+2]]}\to P_{[[n+2]]}$ lấy đạo hàm $[[k]]$ lần. Tính số chiều của nhân và của ảnh.
= k ; n+3-k
l: nhân ; ảnh
v: (M=>[n+3-rank(M),rank(M)])(mpow(range(0,n+2).map(i=>range(0,n+2).map(j=>j==i+1?j:0)),k))
k: Đạo hàm $k$ lần triệt tiêu đa thức bậc nhỏ hơn $k$.
s: Nhân là $P_{[[k-1]]}$, chiều $[[k]]$. Ảnh có chiều $[[n+3]]-[[k]]=[[n+3-k]]$.
? 2 n=2..5
$T:M_{[[n]][[n]]}\to M_{[[n]][[n]]}$, $T(A)=A-A^T$. Tính số chiều của nhân.
= n*(n+1)/2
v: n*n-rank(range(0,n*n-1).map(r=>{const m=range(0,n*n-1).map(()=>0),i=(r-r%n)/n,j=r%n;m[i*n+j]+=1;m[j*n+i]-=1;return m}))
k: $A-A^T=0$ nghĩa là $A$ đối xứng.
s: Nhân là các ma trận đối xứng, chiều $\dfrac{[[n]]\cdot[[n+1]]}2=[[n*(n+1)/2]]$.
? 2
$T:\mathbb R^5\to\mathbb R^3$ tuyến tính. Kết luận nào chắc chắn đúng?
* $T$ không thể một-một
- $T$ là toàn ánh
- $\dim\ker T=2$
- $T$ là phép chiếu
k: $\dim\ker T=5-\dim\operatorname{im}T\ge5-3$.
s: Nhân có chiều ít nhất 2 nên khác $\{0\}$. Bằng đúng 2 chỉ khi $T$ toàn ánh.
? 3 a=1..5 b=1..5
$T:P_1\to\mathbb R^2$ tuyến tính, $T(1)=([[a]];1)$, $T(x)=(0;[[b]])$. Tính $T([[a+1]]x+[[b]])$.
= a*b ; b+(a+1)*b
l: thứ nhất ; thứ hai
v: mv([[a,0],[1,b]],[b,a+1])
k: Biết $T$ trên cơ sở là biết $T$ khắp nơi.
s: $[[b]]\,T(1)+[[a+1]]\,T(x)=([[a*b]];\ [[b]]+[[(a+1)*b]])=([[a*b]];[[b+(a+1)*b]])$.
