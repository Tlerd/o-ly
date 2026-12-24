time: 35
# Hình dung
Giữa trưa, mặt trời ngay trên đầu. Bóng của cây sào nghiêng nằm trên mặt đất chính là **hình chiếu** của nó.
Muốn tả một mặt bàn trong không gian, bạn không cần tả cả mặt bàn. Chỉ cần dựng một cây bút vuông góc với nó. Cây bút đó là vectơ pháp tuyến.
@sim space {"title":"Tích có hướng: mũi tên hồng vuông góc với cả hai","w":[0,2,0.5]}
# Bài giảng
### Tích vô hướng
$u\cdot v=u_1v_1+u_2v_2+u_3v_3=\|u\|\|v\|\cos\theta$. Dương: hai mũi tên cùng phía. Bằng 0: vuông góc. Âm: ngược phía.

### Hình chiếu
Bóng của $u$ trên đường có hướng $d$:
$$\operatorname{proj}_d u=\frac{u\cdot d}{\|d\|^2}\,d$$
Phần còn lại $u-\operatorname{proj}_du$ vuông góc với $d$. Mọi vectơ đều tách được thành hai phần như vậy.

### Mặt phẳng
Mặt phẳng qua $P_0$ có pháp tuyến $n=(a;b;c)$ gồm các điểm $P$ mà $\vec{P_0P}\perp n$:
$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0$$
Vậy nhìn $2x-y+3z=5$ là đọc ngay pháp tuyến $(2;-1;3)$.

### Tích có hướng
$u\times v$ vuông góc với cả $u$ và $v$, theo quy tắc bàn tay phải. Độ dài của nó bằng **diện tích** hình bình hành tạo bởi $u$, $v$. Có ba điểm trên mặt phẳng, lấy hai cạnh rồi nhân có hướng là ra pháp tuyến.

### Thể tích
$w\cdot(u\times v)=\det[w\ u\ v]$ là thể tích hộp có ba cạnh đó (kèm dấu). Bằng 0 khi ba vectơ nằm trên một mặt phẳng.
# Công thức
- **Góc**: $\cos\theta=\dfrac{u\cdot v}{\|u\|\|v\|}$.
- **Hình chiếu**: $\operatorname{proj}_du=\dfrac{u\cdot d}{\|d\|^2}d$.
- **Tích có hướng**: $u\times v=(u_2v_3-u_3v_2;\ u_3v_1-u_1v_3;\ u_1v_2-u_2v_1)$.
- **Độ dài**: $\|u\times v\|=\|u\|\|v\|\sin\theta$. Lagrange: $\|u\times v\|^2=\|u\|^2\|v\|^2-(u\cdot v)^2$.
- **Khoảng cách từ điểm tới mặt phẳng** $ax+by+cz=d$: $\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$.
# Ví dụ
**Đề.** Viết mặt phẳng qua $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$.

**Bước 1.** $\vec{AB}=(-1;2;0)$, $\vec{AC}=(-1;0;3)$.

**Bước 2.** $n=\vec{AB}\times\vec{AC}=(6;3;2)$. Thử: $n\cdot\vec{AB}=-6+6=0$.

**Bước 3.** $6(x-1)+3y+2z=0$, tức $6x+3y+2z=6$. Thử $C$: $2\cdot3=6$, đúng.
# Ngoài đời
Trò chơi 3D tô sáng mỗi tam giác bằng $n\cdot\ell$, với $\ell$ là hướng ánh sáng. Tích gần 1: mặt hướng thẳng vào đèn, sáng. Tích âm: mặt quay lưng, tối. Một cảnh có hàng triệu tam giác là hàng triệu tích có hướng và tích vô hướng, 60 lần mỗi giây.
# Lỗi hay gặp
- Quên dấu trừ ở thành phần giữa của tích có hướng.
- Đảo thứ tự: $v\times u=-u\times v$.
- Chia cho $\|d\|$ thay vì $\|d\|^2$ khi tính hình chiếu.
- Lẫn pháp tuyến của mặt phẳng với hướng của đường thẳng nằm trong mặt phẳng.
# Câu hỏi
? 1 a=-3..4 b=1..4 c=-2..3 x=1..4 y=-3..3 z=-3..3
Tính $([[a]];[[b]];[[c]])\cdot([[x]];[[y]];[[z]])$.
= a*x+b*y+c*z
v: dot([a,b,c],[x,y,z])
k: Nhân từng cặp tọa độ rồi cộng.
s: $[[a*x]]+([[b*y]])+([[c*z]])=[[a*x+b*y+c*z]]$.
? 1 a=1..4 b=-3..4 c=1..3 y=-2..3
Tính $([[a]];[[b]];0)\times(1;[[y]];[[c]])$.
= b*c ; -a*c ; a*y-b
l: $x$ ; $y$ ; $z$
v: cross([a,b,0],[1,y,c])
k: Công thức tích có hướng.
s: $([[b]]\cdot[[c]]-0;\ 0\cdot1-[[a]]\cdot[[c]];\ [[a]]\cdot([[y]])-([[b]])\cdot1)=([[b*c]];[[-a*c]];[[a*y-b]])$.
? 2 a=2..6 b=-3..5 c=1..5
Tìm hình chiếu của $([[a]];[[b]];[[c]])$ lên hướng $(1;2;2)$.
= (a+2*b+2*c)/9 ; 2*(a+2*b+2*c)/9 ; 2*(a+2*b+2*c)/9
l: $x$ ; $y$ ; $z$
v: (k=>[k,2*k,2*k])(argmin(t=>(a-t)**2+(b-2*t)**2+(c-2*t)**2,-30,30))
k: $\operatorname{proj}_du=\dfrac{u\cdot d}{\|d\|^2}d$.
s: $u\cdot d=[[a+2*b+2*c]]$, $\|d\|^2=9$. Nhân $\dfrac{[[a+2*b+2*c]]}9$ với $(1;2;2)$.
? 2 x=1..5 y=-3..3 z=0..4 d=-6..6
Tính khoảng cách từ $([[x]];[[y]];[[z]])$ tới mặt phẳng $2x-y+2z=[[d]]$.
= abs(2*x-y+2*z-d)/3
v: norm([2,-1,2].map(t=>t*(2*x-y+2*z-d)/9))
k: Thay điểm vào, chia cho độ dài pháp tuyến.
s: $\dfrac{|[[2*x]]-([[y]])+[[2*z]]-([[d]])|}{\sqrt{4+1+4}}=\dfrac{[[abs(2*x-y+2*z-d)]]}3\approx[[abs(2*x-y+2*z-d)/3]]$.
? 2 a=1..4 b=1..4 c=1..4
Tính diện tích tam giác có đỉnh $([[a]];0;0)$, $(0;[[b]];0)$, $(0;0;[[c]])$.
= sqrt((b*c)**2+(a*c)**2+(a*b)**2)/2
v: norm(cross([-a,b,0],[-a,0,c]))/2
k: Diện tích tam giác bằng nửa độ dài tích có hướng của hai cạnh.
s: Hai cạnh $(-[[a]];[[b]];0)$, $(-[[a]];0;[[c]])$. Tích có hướng $([[b*c]];[[a*c]];[[a*b]])$. Nửa độ dài: $\approx[[sqrt((b*c)**2+(a*c)**2+(a*b)**2)/2]]$.
? 2
$u\cdot v=0$ với $u$, $v$ khác 0. Độ dài $u\times v$ bằng bao nhiêu?
* $\|u\|\,\|v\|$
- $0$
- $1$
- $\|u\|+\|v\|$
v: near(norm(cross([1,2,0],[-2,1,0])),5)
k: $\|u\times v\|=\|u\|\|v\|\sin\theta$.
s: Vuông góc nên $\sin\theta=1$. Hình bình hành là hình chữ nhật.
? 3 a=1..3 b=-2..2 c=1..4 k=1..3
Tìm $m$ để ba vectơ $(1;0;[[a]])$, $([[b]];[[k]];1)$, $(1;[[c]];m)$ nằm trên cùng một mặt phẳng.
= (c+a*k-a*b*c)/k
v: root(m=>det([[1,0,a],[b,k,1],[1,c,m]]),-100,100)
k: Đồng phẳng khi định thức bằng 0.
s: $\det=[[k]]m-[[c]]+[[a]]([[b*c]]-[[k]])=0$, nên $m=\dfrac{[[c+a*k-a*b*c]]}{[[k]]}\approx[[(c+a*k-a*b*c)/k]]$.
