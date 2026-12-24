time: 30
# Hình dung
Đứng dưới mặt trời giữa trưa: bóng bạn nằm thẳng dưới chân. Bóng là điểm trên mặt đất **gần đầu bạn nhất**. Đoạn từ bóng lên đầu vuông góc với mặt đất. Mọi vectơ đều tách được thành **bóng** cộng **phần vuông góc**.
@sim project
# Bài giảng
### Phần bù trực giao
$U^\perp$ là mọi vectơ vuông góc với **mọi** vectơ của $U$. Trong không gian ba chiều: phần bù của mặt phẳng là đường pháp tuyến. $\dim U+\dim U^\perp=n$.

### Phép chiếu
Có cơ sở **trực giao** $\{f_1,\dots,f_m\}$ của $U$ thì
$$\operatorname{proj}_Ux=\sum\frac{x\cdot f_i}{\|f_i\|^2}f_i$$
Cộng các bóng trên từng hướng. Cơ sở không vuông góc thì công thức này sai.

### Gram-Schmidt: nắn cho vuông
Có cơ sở bất kỳ $x_1,x_2,\dots$ Giữ $f_1=x_1$. Từ $x_2$ trừ đi bóng của nó trên $f_1$, còn lại $f_2\perp f_1$. Từ $x_3$ trừ bóng trên $f_1$ và $f_2$. Cứ thế.
Mẹo tính tay: được phép nhân $f_i$ với một số để khử mẫu. Hướng không đổi.

### Vì sao quan trọng
$\operatorname{proj}_Ux$ là điểm trong $U$ gần $x$ nhất. Bình phương tối thiểu, nén dữ liệu, lọc nhiễu đều là câu này.
# Công thức
- **Phân tách**: $x=p+(x-p)$, $p=\operatorname{proj}_Ux\in U$, $x-p\in U^\perp$.
  ~ Con diều và cái bóng trên mặt đất. Vị trí diều bằng bóng cộng sợi dây thẳng đứng từ bóng lên diều.
  > p | cái bóng
  > x-p | sợi dây thẳng đứng
  > U^\perp | mọi hướng vuông góc với mặt đất
  + x=3[-3..5] y=4[-1..5]
  = ([[x]];[[y]])=[[(2*x+y)/5]](2;1)+([[x-2*(2*x+y)/5]];[[y-(2*x+y)/5]]) | chiếu lên đường theo $(2;1)$
  # -4..7.5 -2..6 bare: line -4,-2,8,4; vec 0,0,x,y @3; vec 0,0,2*(2*x+y)/5+0.001,(2*x+y)/5 @1; vec 2*(2*x+y)/5,(2*x+y)/5,x,y @2
- **Gram-Schmidt**: $f_{k}=x_k-\displaystyle\sum_{i<k}\frac{x_k\cdot f_i}{\|f_i\|^2}f_i$.
  ~ Dựng cọc lều: cọc sau bị nghiêng về phía cọc trước. Trừ đi phần nghiêng đó thì đứng vuông góc.
  > x_k | cọc đang nghiêng
  > \frac{x_k\cdot f_i}{\|f_i\|^2}f_i | phần ngả theo cọc trước
  > f_{k} | cọc đã dựng thẳng
  + x=3[-3..5] y=3[1..4]
  = f_2=([[x]];[[y]])-[[x/4]](4;0)=(0;[[y]]) | cọc trước $f_1=(4;0)$
  # -4..6.5 -0.7..5 bare: vec 0,0,4,0 @1; vec 0,0,x,y @3; dash x,y,0,y; vec 0,0,0,y @2
- **Tính chất**: $(U^\perp)^\perp=U$; $\dim U+\dim U^\perp=n$; $(\operatorname{row}A)^\perp=\operatorname{null}A$.
  ~ Mặt sàn và cột đèn: vuông góc với cột là sàn, vuông góc với sàn lại là cột. Cộng số chiều thì đủ cả căn phòng.
  > (U^\perp)^\perp | vuông góc hai lần thì về chỗ cũ
  > \dim U+\dim U^\perp | sàn 2 chiều cộng cột 1 chiều
  > \operatorname{null}A | vuông góc với mọi dòng của $A$
  + n=3[2..6] u=2[0..2]
  = [[u]]+[[n-u]]=[[n]] | số chiều của $U$ và của phần vuông góc
- **Khoảng cách từ $x$ tới $U$**: $\|x-\operatorname{proj}_Ux\|$.
  ~ Từ nhà ra đường cái gần nhất bao xa? Đi thẳng góc ra đường. Mọi lối khác đều dài hơn.
  > \operatorname{proj}_Ux | chỗ gần nhất trên đường
  > x | nhà bạn
  + x=1[-3..5] y=4[-1..5]
  = \frac{|[[x]]-2\cdot[[y]]|}{\sqrt5}=[[abs(x-2*y)/sqrt(5)]] | tới đường theo $(2;1)$
  # -4..7.5 -2..6 bare: line -4,-2,8,4; dot x,y @3; line x,y,2*(2*x+y)/5,(2*x+y)/5 @2; dot 2*(2*x+y)/5,(2*x+y)/5 @1
# Ví dụ
**Đề.** Nắn $x_1=(1;1;0)$, $x_2=(1;0;1)$ thành trực giao, rồi chiếu $x=(3;0;0)$ lên mặt phẳng chúng sinh ra.

**Bước 1.** $f_1=(1;1;0)$. $f_2=x_2-\dfrac12f_1=(\frac12;-\frac12;1)$, nhân 2: $(1;-1;2)$.

**Bước 2.** $\operatorname{proj}=\dfrac32(1;1;0)+\dfrac36(1;-1;2)=(2;1;1)$.

**Bước 3.** Phần dư $(1;-1;-1)$. Kiểm tra: vuông góc với cả $x_1$ và $x_2$.
# Ngoài đời
Tai nghe chống ồn có micro thu tiếng ồn bên ngoài. Tín hiệu bạn nghe gồm nhạc cộng ồn. Máy tìm **bóng** của tín hiệu trên không gian tiếng ồn rồi trừ đi, phần còn lại vuông góc với tiếng ồn là nhạc. Máy trợ thính và đo điện tim thai nhi cũng làm vậy để bỏ nhịp tim người mẹ.
# Lỗi hay gặp
- Chiếu bằng cơ sở chưa trực giao.
- Trong Gram-Schmidt, trừ bóng trên $x_1,x_2$ cũ thay vì trên $f_1,f_2$ mới.
- Quên chia $\|f_i\|^2$.
- Nghĩ hai mặt phẳng "vuông góc" trong phòng là phần bù của nhau. Chúng có chung một đường.
# Câu hỏi
? 1 n=4..9 k=1..3
$U$ là không gian con chiều $[[k]]$ của $\mathbb R^{[[n]]}$. Tính $\dim U^\perp$.
= n-k
v: n-rank(range(1,k).map(i=>range(1,n).map(j=>+(i==j))))
k: $\dim U+\dim U^\perp=n$.
s: $[[n]]-[[k]]=[[n-k]]$.
? 1 a=1..4 b=1..4 x=-4..5 y=-4..5
Chiếu $([[x]];[[y]])$ lên đường thẳng theo hướng $([[a]];[[b]])$.
= (a*x+b*y)/(a*a+b*b)*a ; (a*x+b*y)/(a*a+b*b)*b
l: $x$ ; $y$
v: (t=>[t*a,t*b])(argmin(t=>(x-t*a)**2+(y-t*b)**2,-20,20))
k: $\operatorname{proj}=\dfrac{x\cdot f}{\|f\|^2}f$.
s: $\dfrac{[[a*x+b*y]]}{[[a*a+b*b]]}([[a]];[[b]])\approx([[(a*x+b*y)/(a*a+b*b)*a]];\ [[(a*x+b*y)/(a*a+b*b)*b]])$.
? 2 a=1..3 b=1..4 c=1..4
$x_1=(1;[[a]];0)$, $x_2=([[b]];0;[[c]])$. Gram-Schmidt cho $f_2=x_2-t\,x_1$. Tìm $t$.
= b/(1+a*a)
v: root(t=>dot([b-t,-t*a,c],[1,a,0]),-20,21)
k: $t=\dfrac{x_2\cdot f_1}{\|f_1\|^2}$.
s: $x_2\cdot x_1=[[b]]$, $\|x_1\|^2=[[1+a*a]]$. $t=\dfrac{[[b]]}{[[1+a*a]]}\approx[[b/(1+a*a)]]$.
? 2 x=-4..5 y=-4..5 z=-4..5
$U$ có cơ sở trực giao $f_1=(1;1;0)$, $f_2=(1;-1;1)$. Chiếu $([[x]];[[y]];[[z]])$ lên $U$, nhập tọa độ thứ ba.
= (x-y+z)/3
v: (w=>w[1])(ols([[1,1],[1,-1],[0,1]],[x,y,z]))
k: Cộng bóng trên từng hướng trực giao.
s: Chỉ $f_2$ có tọa độ thứ ba khác 0: hệ số $\dfrac{[[x]]-([[y]])+([[z]])}3=[[(x-y+z)/3]]$.
? 2 a=1..3 b=1..3 c=1..3 x=1..5 y=1..5 z=1..5
Tính khoảng cách từ $([[x]];[[y]];[[z]])$ tới mặt phẳng $[[a]]x+[[b]]y+[[c]]z=0$.
= (a*x+b*y+c*z)/sqrt(a*a+b*b+c*c)
v: (w=>norm([x-b*w[0]-c*w[1],y+a*w[0],z+a*w[1]]))(ols([[b,c],[-a,0],[0,-a]],[x,y,z]))
k: Phần vuông góc là bóng trên pháp tuyến.
s: $\dfrac{[[a*x+b*y+c*z]]}{\sqrt{[[a*a+b*b+c*c]]}}\approx[[(a*x+b*y+c*z)/sqrt(a*a+b*b+c*c)]]$.
? 2
$\operatorname{proj}_Ux=x$ xảy ra khi nào?
* $x$ nằm trong $U$
- $x$ nằm trong $U^\perp$
- $U=\{0\}$
- $x$ có độ dài 1
k: Phần dư bằng 0.
s: Vật nằm sẵn trên mặt đất thì trùng với bóng của nó.
? 3 k=1..4
$U$ sinh bởi $(1;1;1;1)$ và $(1;2;3;4)$. Phần của $(0;0;0;[[10*k]])$ nằm trong $U$ có tọa độ thứ tư bằng bao nhiêu?
= 7*k
v: (w=>w[0]+4*w[1])(ols([[1,1],[1,2],[1,3],[1,4]],[0,0,0,10*k]))
k: Nắn vuông trước: $f_2=(1;2;3;4)-2.5(1;1;1;1)$.
s: $f_2=(-1.5;-0.5;0.5;1.5)$, $\|f_2\|^2=5$. Hệ số: $\dfrac{[[10*k]]}4=[[2.5*k]]$ và $\dfrac{[[15*k]]}5=[[3*k]]$. Tọa độ bốn: $[[2.5*k]]+1.5\cdot[[3*k]]=[[7*k]]$.
