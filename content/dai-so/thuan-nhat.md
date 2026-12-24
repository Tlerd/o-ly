time: 20
# Hình dung
Hãy tưởng tượng một chiếc cân đang thăng bằng khi không có gì trên đó. Hệ thuần nhất là chiếc cân như vậy: mọi vế phải bằng 0.
Để trống cả hai đĩa thì cân luôn đứng yên. Câu hỏi hay là: có cách nào **đặt đồ lên** mà cân vẫn đứng yên không?
@sim lines {"a":1,"b":2,"c":0,"d":2,"e":3,"f":0,"title":"Hai đường qua gốc: khi nào chúng trùng nhau?"}
# Bài giảng
Hệ **thuần nhất** là hệ $A\mathbf x=\mathbf 0$. Nó luôn có nghiệm $\mathbf x=\mathbf0$, gọi là **nghiệm tầm thường**. Vì thế hệ thuần nhất không bao giờ vô nghiệm.
Ta đi tìm **nghiệm không tầm thường**. Quy tắc đơn giản: có ẩn tự do thì có.

### Nhiều ẩn hơn phương trình
Nếu có $n$ ẩn mà chỉ có $m<n$ phương trình, thì hạng $r\le m<n$. Còn dư ít nhất một ẩn tự do. Vậy hệ **chắc chắn** có vô số nghiệm.

### Nghiệm cơ bản
Giải $x_1+2x_2-x_3=0$. Đặt $x_2=s$, $x_3=t$ thì $x_1=-2s+t$. Viết thành cột:
$$\mathbf x=s\begin{bmatrix}-2\\1\\0\end{bmatrix}+t\begin{bmatrix}1\\0\\1\end{bmatrix}$$
Hai cột này là hai **nghiệm cơ bản**. Mọi nghiệm khác đều là **tổ hợp tuyến tính** của chúng: nhân với số rồi cộng lại.
Có bao nhiêu tham số thì có bấy nhiêu nghiệm cơ bản: $n-r$.

### Vì sao cộng hai nghiệm vẫn là nghiệm
Nếu $A\mathbf x=\mathbf0$ và $A\mathbf y=\mathbf0$ thì $A(\mathbf x+\mathbf y)=\mathbf0+\mathbf0=\mathbf0$. Nhân với số cũng vậy. Tập nghiệm là một đường hoặc mặt phẳng đi qua gốc.

### Liên hệ với hệ có vế phải
Mọi nghiệm của $A\mathbf x=\mathbf b$ bằng **một** nghiệm riêng cộng với nghiệm của hệ thuần nhất. Đường nghiệm được dời song song khỏi gốc.
@sim planes {"A":[[1,1,1],[1,-1,0],[2,0,1]],"b":[0,0,0],"title":"Ba mặt qua gốc chung nhau một đường"}
# Công thức
- **Nghiệm tầm thường**: $\mathbf x=\mathbf0$ luôn đúng.
  ~ Không làm gì cả thì mọi cân bằng đều đúng: không thu, không chi, sổ bằng 0.
  > \mathbf x=\mathbf0 | không làm gì
  + a=2[1..5] b=3[1..5]
  = [[a]]\cdot0+[[b]]\cdot0=0 | thay số nào làm hệ số cũng đúng
- **Số nghiệm cơ bản**: $n-r$, số ẩn trừ hạng.
  ~ Phòng có $n$ công tắc, $r$ quy định. Số công tắc bạn vẫn được bật tắt tùy ý là số nghiệm cơ bản.
  > n | số ẩn
  > r | số điều kiện thật
  + n=4[1..7] r=2[0..4]
  = [[n]]-[[r]]=[[Math.max(0,n-r)]] | hướng đi tự do
- **Chắc chắn có nghiệm khác 0** khi số ẩn lớn hơn số phương trình.
  ~ Ba người giữ hai sợi dây thì chắc chắn còn chỗ cựa. Ẩn nhiều hơn phương trình thì luôn còn ít nhất một ẩn tự do.
  > số ẩn | số thứ được chọn
  > số phương trình | số điều kiện buộc lại
  + n=4[2..7] m=3[1..6]
  = [[n]]-[[m]]=[[n-m]] | dương thì chắc chắn còn nghiệm khác 0
- **Hệ vuông** có nghiệm khác 0 khi $\det A=0$ (học ở chương 3).
  ~ Ma trận ép phẳng không gian thì nhiều điểm bị dồn về 0. Định thức bằng 0 đúng là dấu hiệu ép phẳng.
  > \det A | diện tích ô vuông sau khi biến đổi
  > 0 | ô vuông bị ép dẹp
  + k=2[0..4/0.5]
  = 1\cdot[[k]]-2\cdot1=[[k-2]] | với $A$ có cột $(1;1)$ và $(2;[[k]])$
  # -0.6..4 -0.6..5.4 bare: poly 0,0,1,1,3,1+k,2,k @3; vec 0,0,1,1 @1; vec 0,0,2,k @2
- **Cấu trúc nghiệm**: $\mathbf x=\mathbf x_{\text{riêng}}+\mathbf x_{\text{thuần nhất}}$.
  ~ Tới được quán là một chuyện. Từ quán đi dạo rồi quay lại quán là chuyện khác. Mọi đường tới quán bằng một đường cụ thể cộng các vòng đi dạo.
  > \mathbf x_{\text{riêng}} | một cách tới nơi
  > \mathbf x_{\text{thuần nhất}} | mọi vòng dạo quay về chỗ cũ
  + t=1[-3..3/0.5]
  = (4;0)[[+t]](-2;1)=([[4-2*t]];[[t]]) | nghiệm của $x+2y=4$
  # -3..11 -4..4 [x|y]: line -4,4,12,-4 @2; dash -8,4,8,-4; vec 0,0,4,0 @1; vec 4,0,4-2*t,t @2; dot 4-2*t,t @3
# Ví dụ
**Đề.** Tìm nghiệm cơ bản của $x+y+z=0,\ \ x+2y+4z=0$.

**Bước 1.** $R_2-R_1$: $y+3z=0$.

**Bước 2.** $R_1-R_2$: $x-2z=0$.

**Bước 3.** Đặt $z=t$: $x=2t$, $y=-3t$.

**Kết quả.** Một nghiệm cơ bản: $(2;-3;1)$. Thử: $2-3+1=0$ và $2-6+4=0$.
# Ngoài đời
Cân bằng phản ứng hóa học là một hệ thuần nhất. Mỗi nguyên tố cho một phương trình: số nguyên tử vào trừ số nguyên tử ra bằng 0. Nghiệm tầm thường nghĩa là "không có phản ứng gì".
Trong cơ khí, một khung có nghiệm khác 0 cho hệ dịch chuyển là khung bị lỏng: nó xê dịch được mà không thanh nào bị kéo dài.
# Lỗi hay gặp
- Nói hệ thuần nhất "vô nghiệm". Nó luôn có nghiệm 0.
- Đếm số tham số bằng số phương trình thay vì $n-r$.
- Quên rằng nghiệm cơ bản nhân với số khác 0 vẫn là nghiệm cơ bản tốt. $(2;-3;1)$ và $(4;-6;2)$ chỉ cùng một đường.
# Câu hỏi
? 1 n=4..7 m=2..3
Một hệ thuần nhất có [[m]] phương trình và [[n]] ẩn. Câu nào chắc chắn đúng?
* Hệ có vô số nghiệm
- Hệ vô nghiệm
- Hệ chỉ có nghiệm bằng 0
- Chưa thể nói gì
v: n>m
k: Hạng không vượt quá số phương trình. Số ẩn lớn hơn hạng thì có ẩn tự do.
s: Hạng $\le[[m]]$ nên có ít nhất $[[n]]-[[m]]=[[n-m]]$ tham số. Hệ có vô số nghiệm.
? 1 n=5..8 r=2..4
Hệ $A\mathbf x=\mathbf0$ có [[n]] ẩn, $A$ có hạng [[r]]. Có bao nhiêu nghiệm cơ bản?
= n-r
v: n-rank(Array.from({length:r},(_,i)=>Array.from({length:n},(_,j)=>(i+1)**j)))
k: Số nghiệm cơ bản bằng số ẩn tự do, là $n-r$.
s: $[[n]]-[[r]]=[[n-r]]$.
? 2 a=2..5 b=1..4 c=1..4
Nghiệm của $x-[[a]]y+[[b]]z=0,\ \ y-[[c]]z=0$ có dạng $t(p;\ q;\ 1)$. Tìm $p$ và $q$.
= a*c-b ; c
l: $p$ ; $q$
v: solve([[1,-a],[0,1]],[-b,c])
k: Đặt ẩn tự do $z=1$ rồi giải ngược từ dưới lên.
s: $z=1$: $y=[[c]]$. Rồi $x=[[a]]\cdot[[c]]-[[b]]=[[a*c-b]]$.
? 2 a=2..5 b=2..6
Tìm $k$ để hệ $x+[[a]]y=0,\ \ [[b]]x+ky=0$ có nghiệm khác $(0;0)$.
= a*b
v: root(k=>det([[1,a],[b,k]]),-100,100)
k: Hai đường qua gốc chỉ có thêm điểm chung khi chúng trùng nhau, tức hai dòng tỉ lệ.
s: Dòng 2 phải bằng [[b]] lần dòng 1, nên $k=[[b]]\cdot[[a]]=[[a*b]]$.
? 2
Cho $\mathbf u$ và $\mathbf v$ là hai nghiệm của $A\mathbf x=\mathbf b$ với $\mathbf b\neq\mathbf0$. Vectơ nào chắc chắn là nghiệm của $A\mathbf x=\mathbf0$?
* $\mathbf u-\mathbf v$
- $\mathbf u+\mathbf v$
- $2\mathbf u$
- $\mathbf u$
k: Ma trận nhân phân phối vào phép trừ: $A(\mathbf u-\mathbf v)=A\mathbf u-A\mathbf v$.
s: $A(\mathbf u-\mathbf v)=\mathbf b-\mathbf b=\mathbf0$. Còn $A(\mathbf u+\mathbf v)=2\mathbf b\ne\mathbf0$.
? 3 p=1..4 q=1..4 r=-3..3!0
Mặt phẳng $z=[[p]]x+[[q]]y$ là tập nghiệm của một phương trình thuần nhất. Viết $(1;\ [[r]];\ [[p+q*r]])$ thành $s(1;0;[[p]])+t(0;1;[[q]])$. Tìm $s$ và $t$.
= 1 ; r
l: $s$ ; $t$
v: ols([[1,0],[0,1],[p,q]],[1,r,p+q*r])
k: So sánh từng tọa độ của hai vế.
s: Tọa độ thứ nhất cho $s=1$. Tọa độ thứ hai cho $t=[[r]]$. Kiểm tra tọa độ ba: $[[p]]\cdot1+[[q]]\cdot([[r]])=[[p+q*r]]$, khớp.
? 3 a=1..4 b=1..4 c=1..4
Một đường tròn có dạng $a(x^2+y^2)+bx+cy+d=0$. Ba điểm cho trước không thẳng hàng tạo ra bao nhiêu phương trình thuần nhất theo $a,b,c,d$, và hệ có bao nhiêu tham số?
= 3 ; 1
l: Số phương trình ; Số tham số
v: [3, 4-rank([[a*a,a,0,1],[b*b,0,b,1],[0,0,0,1]])]
k: Mỗi điểm thay vào cho một phương trình. Số tham số bằng số ẩn trừ hạng.
s: Có 4 ẩn $a,b,c,d$ và 3 phương trình độc lập, nên còn 1 tham số. Nhân cả phương trình với một số không đổi đường tròn. Vậy qua ba điểm chỉ có một đường tròn.
