time: 20
# Hình dung
Leo núi trong sương mù dày, chỉ thấy dưới chân. Làm sao lên đỉnh? Dò dốc quanh chỗ đứng, bước theo hướng **dốc nhất**, dò lại. Khi mặt đất phẳng dần thì gần tới đỉnh: lúc đó dò kỹ hơn để biết đây là đỉnh thật hay yên ngựa.
@sim surface {"f":"3 - (x-0.5)^2 - 1.5(y+0.3)^2 + 0.5x y","bend":true,"at":[0.45,-0.15],"scale":0.4,"title":"Mặt đáp ứng: đỉnh là công thức tốt nhất"}
Video dưới đây đi trọn một lần leo, từ chỗ mù mịt tới gần đỉnh.
@video leo-doc
# Bài giảng
### Ý tưởng
Năng suất $y$ là hàm chưa biết của nhiệt độ, thời gian... Mỗi thí nghiệm là một lần dò. Mục tiêu: tới đỉnh với ít lần dò nhất.

### Giai đoạn 1: leo dốc nhất
Xa đỉnh thì mặt gần như phẳng nghiêng. Chạy thiết kế $2^k$ nhỏ, khớp $\hat y=b_0+b_1x_1+b_2x_2$. Hướng leo dốc nhất chính là **gradient** $(b_1;b_2)$. Bước dọc hướng đó, thử tới khi $y$ thôi tăng.
Các bước tính theo đơn vị mã hóa, rồi đổi lại đơn vị thật.

### Giai đoạn 2: mô hình bậc hai
Gần đỉnh thì mặt cong. Thêm điểm ở tâm và trên trục (thiết kế hợp thành trung tâm), khớp
$$\hat y=b_0+x^Tb+x^TBx$$
Điểm dừng: $x_s=-\dfrac12B^{-1}b$.

### Đỉnh, đáy hay yên ngựa
Nhìn **trị riêng** của $B$. Đều âm: đỉnh. Đều dương: đáy. Trái dấu: yên ngựa, còn hướng để đi lên tiếp. Trị riêng gần 0: một sống núi dài, có nhiều công thức gần như tốt ngang nhau, chọn cái rẻ nhất.

### Giới hạn
Chỉ tìm được đỉnh **gần** chỗ bắt đầu. Đừng ngoại suy ra ngoài vùng thí nghiệm.
# Công thức
- **Hướng leo**: $\Delta x_j=\dfrac{b_j}{b_1}\Delta x_1$ (đơn vị mã hóa).
  ~ Leo núi trong sương: chân này thấy dốc gấp đôi chân kia thì bước theo hướng đó gấp đôi. Đi theo hướng dốc nhất.
  > b_j | hướng $j$ dốc bao nhiêu
  > b_1 | hướng dùng làm chuẩn
  > \Delta x_1 | bước đi theo hướng chuẩn
  + a=4[1..6] b=2[-5..5] d=1[0.5..2/0.5]
  = \Delta x_2=\frac{[[b]]}{[[a]]}\cdot[[d]]=[[b/a*d]] | khi bước $[[d]]$ theo hướng 1
  # -4..4 -2.8..2.8 [x1|x2]: vec 0,0,d,b/a*d @1; dash 0-b*0.6,a*0.6,b*0.6,0-a*0.6
- **Mã hóa**: $x=\dfrac{\text{giá trị thật}-\text{tâm}}{\text{nửa khoảng}}$.
  ~ Nhiệt độ 150 tới 170 độ, thời gian 30 tới 40 phút: khác đơn vị, khó so. Đổi hết về thước chung từ $-1$ tới $+1$.
  > \text{tâm} | mức giữa, thành số 0
  > \text{nửa khoảng} | mức cao nhất, thành số 1
  + t=165[140..180]
  = x=\frac{[[t]]-160}{10}=[[(t-160)/10]] | nhiệt độ trong khoảng 150 tới 170
- **Điểm dừng**: $x_s=-\frac12B^{-1}b$, $\hat y_s=b_0+\frac12x_s^Tb$; $B$ có đường chéo $b_{jj}$, ngoài đường chéo $\frac12b_{ij}$.
  ~ Đỉnh núi là chỗ hướng nào cũng phẳng. Cho mọi độ dốc bằng 0 rồi giải hệ thì ra đỉnh.
  > B^{-1}b | giải hệ "mọi hướng đều phẳng"
  > b_0 | độ cao ở giữa vùng thử
  > \frac12b_{ij} | chia đôi cho hai ô chéo nhau
  + b=4[-6..6] q=-2[-4..-0.5/0.5]
  = x_s=-\frac{[[b]]}{2\cdot([[q]])}=[[0-b/(2*q)]],\ \hat y_s=10+\frac12\cdot[[0-b/(2*q)]]\cdot[[b]]=[[10-b*b/(4*q)]] | một biến: $\hat y=10[[+b]]x[[+q]]x^2$
  # -4..4 -10..30 [x|y]: curve 10+b*x+q*x*x; dot 0-b/(2*q),10-b*b/(4*q) @1
# Ví dụ
**Đề.** $\hat y=40.44+0.775x_1+0.325x_2$. $x_1$: thời gian, tâm 35 phút, nửa khoảng 5. $x_2$: nhiệt độ, tâm 155, nửa khoảng 5. Mỗi bước tăng 5 phút thì tăng nhiệt độ bao nhiêu?

**Bước 1.** 5 phút là $\Delta x_1=1$.

**Bước 2.** $\Delta x_2=\dfrac{0.325}{0.775}=0.42$.

**Bước 3.** $0.42\cdot5\approx2$ độ. Các điểm thử: (40; 157), (45; 159), (50; 161)...
# Ngoài đời
Hãng bánh quy muốn công thức giòn nhất: nhiệt độ, thời gian, lượng bơ. Thử mọi tổ hợp của 10 mức mỗi thứ là 1000 mẻ. Theo mặt đáp ứng: 5 mẻ dò dốc, 6 mẻ leo, 9 mẻ khớp mặt cong, tổng 20 mẻ. Rồi nướng vài mẻ ngay tại điểm dự đoán để **xác nhận**, bước không được bỏ.
# Lỗi hay gặp
- Trộn đơn vị mã hóa với đơn vị thật khi tính hướng leo.
- Thấy đạo hàm bằng 0 thì gọi là đỉnh, không xem trị riêng.
- Quên chia đôi hệ số chéo khi lập $B$.
- Bỏ qua thí nghiệm xác nhận.
# Câu hỏi
? 1 a=2..8 b=1..6 h=5|10 g=2|4|5
$\hat y=50+[[a]]x_1+[[b]]x_2$. Nửa khoảng: $x_1$ là $[[h]]$ phút, $x_2$ là $[[g]]$ độ. Mỗi bước tăng $[[h]]$ phút thì $x_2$ tăng bao nhiêu độ?
= b/a*g
u: độ
v: root(t=>(t/g)/1-b/a,0,60)
k: $\Delta x_2=\dfrac{b_2}{b_1}\Delta x_1$ trong đơn vị mã hóa, rồi đổi về đơn vị thật.
s: $\Delta x_1=1$, $\Delta x_2=\dfrac{[[b]]}{[[a]]}$. Nhân $[[g]]$: $\approx[[b/a*g]]$ độ.
? 1 c=100|150|200 h=5|10|20 x=-1.5|-0.5|0.5|1.5
Tâm $[[c]]$ độ, nửa khoảng $[[h]]$ độ. $x=[[x]]$ ứng với bao nhiêu độ thật?
= c+x*h
u: độ
v: root(t=>(t-c)/h-x,0,300)
k: $x=\dfrac{\text{thật}-\text{tâm}}{\text{nửa khoảng}}$.
s: $[[c]]+([[x]])\cdot[[h]]=[[c+x*h]]$.
? 2 p=1..4 q=1..4 a=-2..2!0 b=-2..2!0
$\hat y=80+[[2*p*a]]x_1+[[2*q*b]]x_2-[[p]]x_1^2-[[q]]x_2^2$. Tìm điểm dừng.
= a ; b
l: $x_1$ ; $x_2$
v: solve([[2*p,0],[0,2*q]],[2*p*a,2*q*b])
k: Cho hai đạo hàm riêng bằng 0.
s: $[[2*p*a]]-[[2*p]]x_1=0$ cho $x_1=[[a]]$. $[[2*q*b]]-[[2*q]]x_2=0$ cho $x_2=[[b]]$.
? 2
Ma trận $B$ của mô hình bậc hai có trị riêng $-0.96$ và $-1.41$. Điểm dừng là
* điểm cực đại
- điểm cực tiểu
- yên ngựa
- không xác định
k: Mọi trị riêng âm thì mặt úp xuống.
s: Đi hướng nào từ điểm dừng $\hat y$ cũng giảm.
? 2 p=2..5 q=2..5 c=1..3 u=2..8 w=2..8
$\hat y=60+[[u]]x_1+[[w]]x_2-[[p]]x_1^2-[[q]]x_2^2+[[c]]x_1x_2$. Tìm $x_1$ của điểm dừng.
if: 4*p*q>c*c
= (2*q*u+c*w)/(4*p*q-c*c)
v: solve([[2*p,-c],[-c,2*q]],[u,w])[0]
k: $x_s=-\frac12B^{-1}b$.
s: $[[2*p]]x_1-[[c]]x_2=[[u]]$ và $-[[c]]x_1+[[2*q]]x_2=[[w]]$. Cramer: $x_1=\dfrac{[[2*q*u+c*w]]}{[[4*p*q-c*c]]}\approx[[(2*q*u+c*w)/(4*p*q-c*c)]]$.
? 2 k=2..5 c=3..6
Thiết kế hợp thành trung tâm với $[[k]]$ yếu tố: đủ $2^{[[k]]}$ góc, $2\cdot[[k]]$ điểm trên trục, $[[c]]$ điểm ở tâm. Tổng cộng bao nhiêu lần thử?
= 2**k+2*k+c
v: S(i=>C(k,i),0,k)+k+k+c
k: Góc, trục và tâm.
s: $[[2**k]]+[[2*k]]+[[c]]=[[2**k+2*k+c]]$.
? 3 a=2..5 c=6..9
$\hat y=70-[[a]]x_1^2-[[a]]x_2^2+[[2*c]]x_1x_2$. Tìm trị riêng lớn nhất của $B$ rồi suy ra loại điểm dừng.
= c-a
v: eig([[-a,c],[c,-a]])[0]
k: $B=\begin{bmatrix}-a&c\\c&-a\end{bmatrix}$, trị riêng $-a\pm c$.
s: $-[[a]]+[[c]]=[[c-a]]>0$ và $-[[a]]-[[c]]<0$: trái dấu, yên ngựa. Đi theo hướng $(1;1)$ thì $\hat y$ còn tăng.
