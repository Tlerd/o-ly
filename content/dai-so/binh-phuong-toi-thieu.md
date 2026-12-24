time: 30
# Hình dung
Năm người bạn đứng rải rác trên sân. Bạn phải căng một sợi dây thẳng sao cho dây đi **gần mọi người nhất**. Không sợi dây nào qua được cả năm, nên đành chọn sợi ít tệ nhất.
"Tệ" đo bằng tổng diện tích các ô vuông dựng trên khoảng lệch. Kéo các điểm bên dưới để xem ô vuông phình ra.
@sim fit
# Bài giảng
### Hệ vô nghiệm thì làm gì
$Ax=b$ có nhiều phương trình hơn ẩn, số liệu lại có nhiễu, nên thường vô nghiệm. Các $Ax$ lấp đầy một mặt phẳng, còn $b$ lơ lửng bên ngoài. Điểm trên mặt phẳng gần $b$ nhất là **chân đường vuông góc**.

### Phương trình chuẩn
Phần dư $b-Ax$ phải vuông góc với mọi cột của $A$, tức $A^T(b-Ax)=0$:
$$A^TA\,x=A^Tb$$
Khi các cột độc lập, $A^TA$ khả nghịch và nghiệm là duy nhất.

### Khớp đường thẳng
Với $y=a+bx$: cột đầu toàn số 1, cột hai là các $x$. Muốn khớp parabol thì thêm cột $x^2$. Đường cong có thể cong, miễn là **hệ số** xuất hiện tuyến tính.

### Tương quan
Trừ trung bình khỏi hai dãy số, ta được hai vectơ. Tương quan $r$ là **cosin của góc** giữa chúng! Cùng hướng: 1. Vuông góc: 0. Ngược hướng: $-1$. Bất đẳng thức Cauchy cho ngay $|r|\le1$.
# Công thức
- **Phương trình chuẩn**: $A^TAx=A^Tb$.
  ~ Không có đường thẳng qua hết mọi điểm. Vậy tìm điểm gần nhất, giống thả dây dọi: phần lệch phải vuông góc với mọi thứ ta với tới được.
  > A^TA | các cột đo lẫn nhau
  > A^Tb | các cột đo với dữ liệu
  + a=1[0..4] b=3[0..6] c=4[0..8]
  = x=\frac{[[a]]+[[b]]+[[c]]}3=[[(a+b+c)/3]] | đo cùng một vật ba lần: đáp số chính là trung bình
- **Đường thẳng**: $b=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$, $a=\bar y-b\bar x$.
  ~ Giá taxi theo số km: tìm đường thẳng sao cho tổng các ô vuông lệch nhỏ nhất.
  > \bar x | số km trung bình
  > \bar y | giá trung bình
  > a | giá mở cửa
  + p=5[1..9]
  = b=\frac{(-1)(2-\bar y)+0+1\cdot([[p]]-\bar y)}2=[[(p-2)/2]] | ba điểm $(1;2),(2;3),(3;[[p]])$
  = a=[[(5+p)/3]]-[[(p-2)/2]]\cdot2=[[(5+p)/3-(p-2)]] | đường luôn đi qua điểm trung bình
  # 0..4 -1..10 [x|y]: dot 1,2,2,3,3,p @1; line 0,(5+p)/3-(p-2),4,(5+p)/3+(p-2) @2; dot 2,(5+p)/3 @3
- **Tương quan**: $r=\dfrac{(x-\bar x)\cdot(y-\bar y)}{\|x-\bar x\|\,\|y-\bar y\|}$.
  ~ Hai người nhún nhảy cùng nhịp thì số này gần 1, ngược nhịp thì gần $-1$, không liên quan thì gần 0. Nó là cos của góc giữa hai dãy số.
  > (x-\bar x)\cdot(y-\bar y) | cùng lên cùng xuống nhiều hay ít
  > \|x-\bar x\| | $x$ nhún mạnh cỡ nào
  > \|y-\bar y\| | $y$ nhún mạnh cỡ nào
  + p=5[-3..9]
  = r=[[corr([1,2,3],[2,3,p])]] | ba điểm $(1;2),(2;3),(3;[[p]])$
  # 0..4 -4..10 [x|y]: dot 1,2,2,3,3,p @1
- **Phương sai mẫu**: $s^2=\dfrac{\|x-\bar x\|^2}{n-1}$.
  ~ Hai lớp cùng điểm trung bình 7, nhưng một lớp ai cũng 7, lớp kia có 4 có 10. Phương sai đo độ tản đó.
  > \|x-\bar x\|^2 | tổng bình phương các độ lệch
  > n-1 | biết trung bình rồi thì một số bị khóa
  + d=2[0..3/0.5]
  = s^2=\frac{[[d]]^2+0+[[d]]^2}{2}=[[d*d]] | điểm $[[7-d]],7,[[7+d]]$
# Ví dụ
**Đề.** Khớp đường thẳng qua $(1;1)$, $(2;3)$, $(3;4)$.

**Bước 1.** $\bar x=2$, $\bar y=\dfrac83$.

**Bước 2.** Tử: $(-1)(-\frac53)+0+(1)(\frac43)=3$. Mẫu: $1+0+1=2$. $b=1.5$.

**Bước 3.** $a=\dfrac83-3=-\dfrac13$. Đường thẳng $y=1.5x-0.33$.

**Bước 4.** Phần dư $-\frac16,\ \frac13,\ -\frac16$. Tổng bằng 0, đúng như phải thế.
# Ngoài đời
Năm 1801, tiểu hành tinh Ceres biến mất sau Mặt Trời khi người ta mới đo được vài tuần. Gauss, 24 tuổi, dùng bình phương tối thiểu trên những số đo lệch lạc đó để tính quỹ đạo. Cuối năm, các nhà thiên văn tìm thấy Ceres gần đúng chỗ ông chỉ.
# Lỗi hay gặp
- Quên cột toàn số 1, bắt đường thẳng phải qua gốc.
- Nhân $A^T$ vào một vế.
- Đảo vai $x$ và $y$. Khớp $y$ theo $x$ khác khớp $x$ theo $y$.
- Để một điểm bất thường kéo cả đường. Bình phương làm điểm xa rất nặng cân.
# Câu hỏi
? 1 a=1..9 b=1..9 c=1..9
Ba lần cân cùng một vật cho $[[a]]$, $[[b]]$, $[[c]]$ kg. Số $x$ làm $\sum(x-x_i)^2$ nhỏ nhất là bao nhiêu?
= (a+b+c)/3
u: kg
v: argmin(x=>(x-a)**2+(x-b)**2+(x-c)**2,0,10)
k: Bình phương tối thiểu với $A$ là cột toàn số 1.
s: $A^TA=3$, $A^Tb=[[a+b+c]]$. Nghiệm là trung bình cộng: $[[(a+b+c)/3]]$.
? 2 a=0..5 b=0..5 c=0..5
Khớp $y=a+bx$ qua $(0;[[a]])$, $(1;[[b]])$, $(2;[[c]])$. Tìm $a$, $b$.
= (a+b+c)/3-(c-a)/2 ; (c-a)/2
l: $a$ ; $b$
v: ols([[1,0],[1,1],[1,2]],[a,b,c])
k: $b=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$.
s: $\bar x=1$. $b=\dfrac{-[[a]]+[[c]]}{2}=[[(c-a)/2]]$. $a=\bar y-b=[[(a+b+c)/3-(c-a)/2]]$.
? 2 a=1..5 b=1..9 c=2..12
Khớp đường thẳng **qua gốc** $y=mx$ với $(1;[[a]])$, $(2;[[b]])$, $(3;[[c]])$. Tìm $m$.
= (a+2*b+3*c)/14
v: ols([[1],[2],[3]],[a,b,c])[0]
k: Phương trình chuẩn chỉ có một ẩn: $m=\dfrac{x\cdot y}{x\cdot x}$.
s: $\dfrac{[[a]]+2\cdot[[b]]+3\cdot[[c]]}{1+4+9}=\dfrac{[[a+2*b+3*c]]}{14}\approx[[(a+2*b+3*c)/14]]$.
? 2
Vì sao phần dư $b-A\hat x$ phải vuông góc với các cột của $A$?
* Vì điểm gần nhất trên một mặt phẳng là chân đường vuông góc
- Vì $A$ luôn là ma trận trực giao
- Vì $b$ vuông góc với $A$
- Vì tổng các phần dư luôn bằng 1
k: Khoảng cách ngắn nhất từ một điểm tới một mặt phẳng.
s: Nếu phần dư còn nghiêng theo một cột, ta nhích thêm theo cột đó và giảm được sai số.
? 2 a=1..5 b=2..6 c=-3..4
Tính tương quan $r$ của $x=(1;2;3)$ và $y=([[a]];[[b]];[[a+b+c]])$.
if: a+b+c!=a
= corr([1,2,3],[a,b,a+b+c])
v: (Y=>dot([-1,0,1],Y)/sqrt(2)/norm(Y))([a,b,a+b+c].map(t=>t-(2*a+2*b+c)/3))
k: $r$ là cosin của góc giữa hai vectơ đã trừ trung bình.
s: Trừ trung bình: $x\to(-1;0;1)$. Tích vô hướng với $y$ bằng $[[b+c]]$. Chia tích hai độ dài: $r\approx[[corr([1,2,3],[a,b,a+b+c])]]$.
? 3 a=1..4 b=1..4 c=1..4
Tìm $(x;y)$ tốt nhất theo bình phương tối thiểu cho hệ $x=[[a]]$, $y=[[b]]$, $x+y=[[a+b+3*c]]$.
= a+c ; b+c
l: $x$ ; $y$
v: ols([[1,0],[0,1],[1,1]],[a,b,a+b+3*c])
k: $A^TAx=A^Tb$ với $A$ có các dòng $(1;0),(0;1),(1;1)$.
s: $\begin{bmatrix}2&1\\1&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}[[2*a+b+3*c]]\\[[a+2*b+3*c]]\end{bmatrix}$. Nghiệm $([[a+c]];[[b+c]])$: sai số $[[3*c]]$ được chia đều.
? 3 p=1..4 q=1..3
Khớp $y=c\,x^2+d$ qua $(-1;[[p+q]])$, $(0;[[p]])$, $(1;[[p+q+3]])$. Tìm $c$, $d$.
= q+1.5 ; p
l: $c$ ; $d$
v: ols([[1,1],[0,1],[1,1]],[p+q,p,p+q+3])
k: Cột của $A$ là $x^2$ và 1. Hệ số vẫn tuyến tính.
s: Tại $x=\pm1$ mô hình cho cùng giá trị, nên tốt nhất là trung bình $[[p+q+1.5]]$. Tại 0 khớp đúng $d=[[p]]$. Vậy $c=[[q+1.5]]$.
