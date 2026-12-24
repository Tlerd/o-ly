time: 25
# Hình dung
Nhân vật trong trò chơi quay người, nhảy lên, phóng to. Máy không vẽ lại từng tư thế. Nó giữ một danh sách điểm và nhân tất cả với một ma trận. Đổi ma trận là đổi tư thế.
@story rubik

Giờ tự tay thử:
@sim transform {"a":0.87,"b":-0.5,"c":0.5,"d":0.87,"title":"Ma trận quay 30 độ"}

Trong không gian cũng vậy. Mỗi **cột** của ma trận là chỗ một mũi tên trục đáp xuống, cùng màu với mũi tên đó. Thử kéo một trục về 0 để thấy khối bị ép bẹp.
@sim cube
# Bài giảng
### Quay trong không gian
Quay quanh trục $z$ góc $\theta$: $z$ giữ nguyên, $x$ và $y$ quay như trong mặt phẳng.
$$R_z=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}$$
Cách nhớ: mỗi **cột** là nơi một vectơ đơn vị đáp xuống.

### Chiếu và phản xạ
Chiếu lên mặt phẳng qua gốc có pháp tuyến $n$: bỏ đi phần dọc theo $n$, $v-\operatorname{proj}_nv$. Phản xạ qua mặt đó: bỏ đi **hai lần**, $v-2\operatorname{proj}_nv$.

### Phân loại bằng định thức
Phép biến đổi giữ nguyên khoảng cách trong không gian (và giữ gốc) chỉ có: quay ($\det=1$), hoặc phản xạ, có thể kèm quay ($\det=-1$).

### Rắc rối của phép dời
Dời $v\mapsto v+b$ không tuyến tính, vì gốc bị chuyển đi. Mẹo của đồ họa: thêm một tọa độ thứ ba luôn bằng 1, gọi là **tọa độ thuần nhất**.
$$\begin{bmatrix}1&0&h\\0&1&k\\0&0&1\end{bmatrix}\begin{bmatrix}x\\y\\1\end{bmatrix}=\begin{bmatrix}x+h\\y+k\\1\end{bmatrix}$$
Giờ quay, phóng, dời đều là nhân ma trận. Cả chuỗi động tác gộp thành **một** ma trận.

### Quay quanh điểm bất kỳ
Dời điểm đó về gốc, quay, rồi dời trả lại: $T\,R\,T^{-1}$. Đọc từ phải sang trái.
# Công thức
- **Quay mặt phẳng**: $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$.
  ~ Xoay nhân vật trong game. Mũi tên ngang xoay thành cột 1, mũi tên dọc xoay thành cột 2.
  > \cos\theta | phần còn giữ hướng cũ
  > \sin\theta | phần ngả sang hướng mới
  > -\sin\theta | mũi tên dọc ngả sang trái nên âm
  + d=30[0..360/10]
  = (2;1)\to([[2*cos(d*pi/180)-sin(d*pi/180)]];[[2*sin(d*pi/180)+cos(d*pi/180)]]) | điểm sau khi xoay
  # -4.5..4.5 -3.2..3.2 bare: circle 0,0,sqrt(5); poly 0,0,2,0,2,1 @2; poly 0,0,2*cos(d*pi/180),2*sin(d*pi/180),2*cos(d*pi/180)-sin(d*pi/180),2*sin(d*pi/180)+cos(d*pi/180) @1
- **Chiếu lên mặt có pháp tuyến $n$**: $v-\dfrac{v\cdot n}{\|n\|^2}n$.
  ~ Bóng của đồ vật trên sàn lúc giữa trưa. Lấy vị trí rồi bỏ đi đúng phần thẳng đứng.
  > v | vị trí của vật
  > \dfrac{v\cdot n}{\|n\|^2}n | phần thẳng góc với mặt, phải bỏ đi
  + x=3[-3..5] y=4[-1..5]
  = ([[x]];[[y]])-[[y]](0;1)=([[x]];0) | sàn có pháp tuyến $(0;1)$
  # -4..6.5 -1.3..5.8 bare: line -4,0,6.5,0; vec 0,0,x,y @1; dash x,y,x,0 @2; vec 0,0,x+0.001,0 @3
- **Phản xạ qua mặt đó**: $v-2\dfrac{v\cdot n}{\|n\|^2}n$.
  ~ Mặt hồ phản chiếu cái cây. Bỏ phần thẳng góc một lần thì tới mặt hồ, bỏ thêm lần nữa thì sang phía bên kia.
  > 2 | bỏ hai lần thay vì một
  > \dfrac{v\cdot n}{\|n\|^2}n | phần thẳng góc với mặt
  + x=3[-3..5] y=2[-3..3/0.5]
  = ([[x]];[[y]])-2\cdot[[y]](0;1)=([[x]];[[0-y]]) | ảnh dưới mặt hồ
  # -4..6.5 -3.7..3.7 bare: line -4,0,6.5,0; vec 0,0,x,y @1; vec 0,0,x,0-y @3; dash x,y,x,0-y @2
- **Dời thuần nhất**: cột cuối là vectơ dời.
  ~ Nhân ma trận luôn giữ gốc đứng yên nên không dời được. Mẹo: thêm một tọa độ luôn bằng 1, rồi nhét độ dời vào cột cuối.
  > cột cuối | sang phải và lên bao nhiêu
  > vectơ dời | được nhân với số 1 thêm vào
  + a=3[-4..4] b=2[-3..3]
  = \begin{bmatrix}1&0&[[a]]\\0&1&[[b]]\\0&0&1\end{bmatrix}\begin{bmatrix}x\\y\\1\end{bmatrix}=\begin{bmatrix}x[[+a]]\\y[[+b]]\\1\end{bmatrix} | dời đi $([[a]];[[b]])$
- **Quay quanh $c$**: $v\mapsto R(v-c)+c$.
  ~ Xoay cánh quạt quanh trục của nó, không quanh góc màn hình. Kéo trục về góc, xoay, rồi kéo trả lại.
  > v-c | kéo trục về gốc
  > R | xoay quanh gốc
  > +c | trả trục về chỗ cũ
  + d=60[0..360/10]
  = (5;2)\to([[3+2*cos(d*pi/180)]];[[2+2*sin(d*pi/180)]]) | xoay quanh $c=(3;2)$
  # -0.5..7 -0.6..4.7 bare: circle 3,2,2; dot 3,2 @2; vec 3,2,3+2*cos(d*pi/180),2+2*sin(d*pi/180) @1; dot 0,0
# Ví dụ
**Đề.** Quay điểm $(5;2)$ góc $90^\circ$ quanh điểm $(3;1)$.

**Bước 1.** Dời tâm về gốc: $(5;2)-(3;1)=(2;1)$.

**Bước 2.** Quay $90^\circ$: $(x;y)\to(-y;x)$, được $(-1;2)$.

**Bước 3.** Dời trả: $(-1;2)+(3;1)=(2;3)$.
# Ngoài đời
Card đồ họa nhân mỗi đỉnh với một ma trận $4\times4$ (ba chiều cộng một tọa độ thuần nhất). Một nhân vật có 50 nghìn đỉnh, 60 khung hình mỗi giây, tức 3 triệu phép nhân ma trận mỗi giây. Nhờ gộp trước cả chuỗi động tác thành một ma trận, mỗi đỉnh chỉ phải nhân một lần.
# Lỗi hay gặp
- Nhân sai thứ tự. Quay rồi dời khác với dời rồi quay.
- Quên dời trả lại sau khi quay.
- Đặt dấu trừ sai chỗ trong ma trận quay. Quay ngược chiều kim đồng hồ thì dấu trừ ở góc trên bên phải.
- Dùng độ trong khi hàm sin của máy nhận radian.
# Câu hỏi
? 1 x=-4..5 y=1..6
Quay $([[x]];[[y]])$ góc $90^\circ$ ngược chiều kim đồng hồ quanh gốc. Tìm ảnh.
= -y ; x
l: $x$ ; $y$
v: mv([[round(cos(pi/2)),-1],[1,0]],[x,y])
k: Quay 90 độ: $(x;y)\to(-y;x)$.
s: Ảnh là $([[-y]];[[x]])$.
? 1 h=-4..4 k=1..5 x=1..5 y=-3..3
Nhân $\begin{bmatrix}1&0&[[h]]\\0&1&[[k]]\\0&0&1\end{bmatrix}$ với $([[x]];[[y]];1)$. Điểm trên màn hình là gì?
= x+h ; y+k
l: $x$ ; $y$
v: mv([[1,0,h],[0,1,k],[0,0,1]],[x,y,1]).slice(0,2)
k: Tọa độ thuần nhất: cột cuối là vectơ dời.
s: $([[x]]+([[h]]);\ [[y]]+[[k]])$.
? 2 a=1..5 b=-3..3 p=1..4 q=1..4
Quay $([[a]];[[b]])$ góc $90^\circ$ ngược chiều kim đồng hồ quanh $([[p]];[[q]])$. Tìm ảnh.
= p-(b-q) ; q+(a-p)
l: $x$ ; $y$
v: mv(mul(mul([[1,0,p],[0,1,q],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,1]]),[[1,0,-p],[0,1,-q],[0,0,1]]),[a,b,1]).slice(0,2)
k: Dời về gốc, quay, dời trả.
s: Dời: $([[a-p]];[[b-q]])$. Quay: $([[q-b]];[[a-p]])$. Dời trả: $([[p-(b-q)]];[[q+(a-p)]])$.
? 2 x=1..5 y=-4..4 z=1..5
Phản xạ $([[x]];[[y]];[[z]])$ qua mặt phẳng $x+y+z=0$. Tìm ảnh.
= x-2*(x+y+z)/3 ; y-2*(x+y+z)/3 ; z-2*(x+y+z)/3
l: $x$ ; $y$ ; $z$
v: mv([[1/3,-2/3,-2/3],[-2/3,1/3,-2/3],[-2/3,-2/3,1/3]],[x,y,z])
k: $v-2\dfrac{v\cdot n}{\|n\|^2}n$ với $n=(1;1;1)$.
s: $v\cdot n=[[x+y+z]]$, nên trừ $\dfrac{2\cdot[[x+y+z]]}3$ khỏi mỗi tọa độ.
? 2 t=30|45|60 x=2..6
Quay điểm $([[x]];0;3)$ quanh trục $z$ góc $[[t]]^\circ$. Tìm ảnh.
= x*cos(t*pi/180) ; x*sin(t*pi/180) ; 3
l: $x$ ; $y$ ; $z$
v: mv([[cos(t*pi/180),-sin(t*pi/180),0],[sin(t*pi/180),cos(t*pi/180),0],[0,0,1]],[x,0,3])
k: $z$ giữ nguyên, $x$ và $y$ quay như trong mặt phẳng.
s: $([[x]]\cos[[t]]^\circ;\ [[x]]\sin[[t]]^\circ;\ 3)\approx([[x*cos(t*pi/180)]];[[x*sin(t*pi/180)]];3)$.
? 2
Một ma trận giữ nguyên mọi khoảng cách trong không gian và có định thức $-1$. Nó
* có chứa một phép phản xạ
- là phép quay
- là phép chiếu
- là phép phóng to
k: Giữ khoảng cách và $\det=1$: quay. $\det=-1$: có lật gương.
s: Định thức âm nghĩa là tay phải biến thành tay trái, chỉ gương mới làm được.
? 3 s=2..4 p=1..4 q=1..4
Phóng to $[[s]]$ lần quanh điểm $([[p]];[[q]])$ viết bằng một ma trận thuần nhất $\begin{bmatrix}[[s]]&0&h\\0&[[s]]&k\\0&0&1\end{bmatrix}$. Tìm $h$, $k$.
= p*(1-s) ; q*(1-s)
l: $h$ ; $k$
v: (m=>[m[0][2],m[1][2]])(mul(mul([[1,0,p],[0,1,q],[0,0,1]],[[s,0,0],[0,s,0],[0,0,1]]),[[1,0,-p],[0,1,-q],[0,0,1]]))
k: $v\mapsto s(v-c)+c=sv+(1-s)c$.
s: $h=(1-[[s]])\cdot[[p]]=[[p*(1-s)]]$, $k=[[q*(1-s)]]$. Tâm phóng đứng yên.
