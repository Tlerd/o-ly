time: 30
# Hình dung
Bốn nhân chứng kể chuyện. Hai người chỉ lặp lại lời người khác. Vậy bạn thực ra có **hai** lời khai. Hạng của ma trận đếm đúng điều đó: có bao nhiêu dòng thật sự mang thông tin mới.
Còn trực giao giống như hai con đường vuông góc: đi dọc đường này không làm bạn tiến chút nào trên đường kia.
@story hop-carton

Giờ tự tay thử:
@sim project {"title":"Khi các hướng vuông góc, mỗi tọa độ chỉ là một cái bóng"}
# Bài giảng
### Bộ trực giao
Các vectơ khác 0, đôi một vuông góc thì tự động độc lập. Điều hay nhất: tìm hệ số không cần giải hệ. Nếu $\{f_1,\dots,f_m\}$ là cơ sở trực giao của $U$ và $x\in U$ thì
$$x=\frac{x\cdot f_1}{\|f_1\|^2}f_1+\dots+\frac{x\cdot f_m}{\|f_m\|^2}f_m$$
Mỗi hệ số là một cái bóng, tính riêng.

### Pythagore và Cauchy
Vuông góc thì $\|x+y\|^2=\|x\|^2+\|y\|^2$. Với hai vectơ bất kỳ, $|x\cdot y|\le\|x\|\|y\|$: cái bóng không bao giờ dài hơn vật.

### Hạng
Khử Gauss rồi đếm số dòng khác 0. Số đó bằng số chiều không gian dòng, và bằng số chiều không gian cột. Đáng ngạc nhiên: ma trận $3\times100$ có số cột độc lập bằng số dòng độc lập.

### Định lý hạng
Có $n$ ẩn. Hạng $r$ là số ẩn bị ràng buộc. Còn lại $n-r$ ẩn tự do:
$$\operatorname{rank}A+\dim(\operatorname{null}A)=n$$

### Lấy cơ sở ở đâu
Không gian dòng: các dòng khác 0 **sau khi** khử. Không gian cột: các cột của ma trận **gốc** nằm ở vị trí có số 1 dẫn đầu.
# Công thức
- **Khai triển Fourier**: $x=\sum\dfrac{x\cdot f_i}{\|f_i\|^2}f_i$.
  ~ Hỏi đường: "đi về hướng đông bao nhiêu, hướng bắc bao nhiêu". Hai hướng vuông góc nên hỏi riêng từng hướng, khỏi giải hệ.
  > x\cdot f_i | $x$ đi theo hướng $i$ được bao nhiêu
  > \|f_i\|^2 | chia cho chiều dài hướng, bình phương
  + x=4[-4..6] y=2[-4..6]
  = ([[x]];[[y]])=[[(x+y)/2]](1;1)[[+(x-y)/2]](1;-1) | mỗi hệ số chỉ cần một tích vô hướng
  # -7..9 -5..7 bare: vec 0,0,(x+y)/2,(x+y)/2 @1; vec (x+y)/2,(x+y)/2,x,y @2; vec 0,0,x,y @3
- **Cauchy**: $|x\cdot y|\le\|x\|\,\|y\|$; **tam giác**: $\|x+y\|\le\|x\|+\|y\|$.
  ~ Bóng của cây gậy không bao giờ dài hơn cây gậy. Và đi thẳng không bao giờ dài hơn đi vòng.
  > |x\cdot y| | phần cùng hướng
  > \|x+y\| | đi thẳng
  > \|x\|+\|y\| | đi vòng
  + d=60[0..180/5]
  = [[abs(6*cos(d*pi/180))]]\le6 | Cauchy, với chiều dài 2 và 3
  = [[sqrt(13+12*cos(d*pi/180))]]\le5 | tam giác
  # -3..6 -0.8..4 bare: vec 0,0,2,0 @1; vec 2,0,2+3*cos(d*pi/180),3*sin(d*pi/180) @2; vec 0,0,2+3*cos(d*pi/180),3*sin(d*pi/180) @3
- **Hạng**: $\operatorname{rank}A=\dim(\operatorname{row}A)=\dim(\operatorname{col}A)=\operatorname{rank}A^T$.
  ~ Ép thùng carton còn mấy chiều thì hạng bấy nhiêu. Đếm theo dòng hay theo cột đều ra cùng một số.
  > \operatorname{row}A | đếm hướng thật sự theo dòng
  > \operatorname{col}A | đếm hướng thật sự theo cột
  + k=0[0..3]
  = \begin{bmatrix}1&2\\2&[[4+k]]\end{bmatrix}\to\begin{bmatrix}1&2\\0&[[k]]\end{bmatrix} | hạng $[[k?2:1]]$
- **Định lý hạng**: $\operatorname{rank}A+\dim(\operatorname{null}A)=n$.
  ~ Có $n$ chiều bỏ vào máy ép. Mỗi chiều hoặc còn lại, hoặc bị ép mất. Không có chiều nào đi đâu khác.
  > \operatorname{rank}A | số chiều còn lại
  > \dim(\operatorname{null}A) | số chiều bị ép mất
  > n | số chiều lúc đầu
  + n=5[1..8] r=3[0..5]
  = [[r]]+[[n-r]]=[[n]] | còn lại cộng mất đi
# Ví dụ
**Đề.** $A=\begin{bmatrix}1&2&1&3\\2&4&0&2\\3&6&1&5\end{bmatrix}$. Tìm hạng, cơ sở không gian cột và số chiều không gian nghiệm.

**Bước 1.** Dòng 2 trừ 2 lần dòng 1: $(0;0;-2;-4)$. Dòng 3 trừ 3 lần dòng 1: $(0;0;-2;-4)$.

**Bước 2.** Dòng 3 trùng dòng 2 nên thành 0. Hạng 2.

**Bước 3.** Số dẫn đầu ở cột 1 và cột 3. Cơ sở không gian cột: $(1;2;3)$ và $(1;0;1)$, lấy từ ma trận gốc.

**Bước 4.** Chiều không gian nghiệm: $4-2=2$.
# Ngoài đời
Bảng đánh giá phim: một triệu người, mười nghìn phim. Nghe như mười nghìn chiều, nhưng sở thích con người chỉ có vài chục kiểu: thích hành động, thích tình cảm. Bảng đó có hạng gần bằng vài chục. Hệ thống gợi ý phim dựa vào đúng điều này để đoán những ô còn trống.
# Lỗi hay gặp
- Lấy cột của ma trận **sau khử** làm cơ sở không gian cột.
- Dùng công thức hệ số bằng cái bóng khi cơ sở không trực giao.
- Quên chia cho $\|f_i\|^2$.
- Nhầm $n$ trong định lý hạng: đó là số cột.
# Câu hỏi
? 1 m=3..6 n=5..9 r=1..3
$A$ cỡ $[[m]]\times[[n]]$ có hạng $[[r]]$. Tính số chiều không gian nghiệm.
= n-r
v: n-rank(range(1,m).map(i=>range(1,n).map(j=>i<=r&&j==i?1:0)))
k: $\operatorname{rank}A+\dim(\operatorname{null}A)=n$, $n$ là số cột.
s: $[[n]]-[[r]]=[[n-r]]$.
? 1 a=-4..5 b=-4..5
Cơ sở trực giao $f_1=(1;1)$, $f_2=(1;-1)$. Viết $([[a]];[[b]])=c_1f_1+c_2f_2$. Tìm $c_1$, $c_2$.
= (a+b)/2 ; (a-b)/2
l: $c_1$ ; $c_2$
v: solve([[1,1],[1,-1]],[a,b])
k: $c_i=\dfrac{x\cdot f_i}{\|f_i\|^2}$.
s: $c_1=\dfrac{[[a+b]]}2$, $c_2=\dfrac{[[a-b]]}2$.
? 2 a=1..4 b=-3..3 c=1..4
Tính hạng của $\begin{bmatrix}1&[[a]]&[[b]]\\2&[[2*a]]&[[2*b+c]]\\3&[[3*a]]&[[3*b+c]]\end{bmatrix}$.
= 2
v: rank([[1,a,b],[2,2*a,2*b+c],[3,3*a,3*b+c]])
k: Khử Gauss rồi đếm dòng khác 0.
s: Sau khi trừ: dòng 2 còn $(0;0;[[c]])$, dòng 3 còn $(0;0;[[c]])$. Hai dòng này trùng nhau, còn hạng 2.
? 2 x=-3..5 y=-3..5 z=-3..5
$f_1=(1;1;1)$, $f_2=(1;-1;0)$, $f_3=(1;1;-2)$ là cơ sở trực giao. Tìm hệ số của $f_3$ khi viết $([[x]];[[y]];[[z]])$.
= (x+y-2*z)/6
v: solve([[1,1,1],[1,-1,1],[1,0,-2]],[x,y,z])[2]
k: Hệ số bằng $\dfrac{x\cdot f_3}{\|f_3\|^2}$, tính riêng.
s: $\dfrac{[[x]]+([[y]])-2\cdot([[z]])}{6}=\dfrac{[[x+y-2*z]]}6\approx[[(x+y-2*z)/6]]$.
? 2 p=2..5 q=3..7
$\|x\|=[[p]]$, $\|y\|=[[q]]$. Số lớn nhất mà $x\cdot y$ có thể đạt là bao nhiêu, và $\|x+y\|$ khi $x\perp y$ là bao nhiêu?
= p*q ; sqrt(p*p+q*q)
l: lớn nhất ; $\|x+y\|$
v: [max(t=>p*q*cos(t),-1,1),norm([p,q])]
k: Cauchy và Pythagore.
s: $x\cdot y\le[[p]]\cdot[[q]]=[[p*q]]$, đạt khi cùng hướng. Vuông góc: $\sqrt{[[p*p]]+[[q*q]]}\approx[[sqrt(p*p+q*q)]]$.
? 2
$A$ cỡ $5\times3$ có hạng 3. Hệ $Ax=0$ có bao nhiêu nghiệm?
* Đúng một nghiệm, $x=0$
- Vô số nghiệm
- Không có nghiệm nào
- Đúng hai nghiệm
v: 3-rank([[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,2,3]])==0
k: Số ẩn tự do bằng $n-r$.
s: $3-3=0$ ẩn tự do. Hệ thuần nhất luôn có nghiệm 0, và đó là nghiệm duy nhất.
? 3 a=1..5 b=1..5
Tìm $k$ để ma trận $\begin{bmatrix}1&2&[[a]]\\2&k&[[2*a]]\\1&5&[[a+b]]\end{bmatrix}$ có hạng 2.
= 4
v: root(k=>det([[1,2,a],[2,k,2*a],[1,5,a+b]]),-50,49)
k: Hạng tụt khi một dòng là tổ hợp của các dòng khác.
s: Dòng 2 trừ 2 lần dòng 1: $(0;k-4;0)$. Dòng 3 trừ dòng 1: $(0;3;[[b]])$. Hạng 2 khi $k=4$.
