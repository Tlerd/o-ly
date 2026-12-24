time: 25
# Hình dung
Hai người buộc chung một sợi dây. Bạn không có công thức cho vị trí của người thứ hai, nhưng biết sợi dây luôn căng. Người thứ nhất nhích một chút thì người thứ hai buộc phải nhích theo.
Hàm ẩn là như vậy: $x$ và $y$ bị ràng buộc bởi một phương trình. Ta không cần giải ra $y$ mới biết $y$ nhích thế nào.
@sim conic {"e":0.6,"title":"Đường cong không phải đồ thị của một hàm, nhưng vẫn có tiếp tuyến ở mọi điểm"}
# Bài giảng
### Đạo hàm hàm ẩn
Đường tròn $x^2+y^2=25$ không phải một hàm: mỗi $x$ có hai $y$. Nhưng quanh điểm $(3;4)$, nó trông như một hàm $y(x)$. Cứ coi $y$ là hàm của $x$ rồi lấy đạo hàm hai vế:
$$2x+2y\cdot y'=0\ \Rightarrow\ y'=-\frac xy$$
Chỗ then chốt: $(y^2)'=2y\cdot y'$ vì $y$ là hàm của $x$, nên phải dùng quy tắc xích.

### Ba bước
1. Lấy đạo hàm hai vế theo $x$. Gặp $y$ thì nhân thêm $y'$.
2. Gom các số hạng có $y'$ về một vế.
3. Chia để được $y'$.

### Đạo hàm của hàm ngược
Đồ thị hàm ngược là ảnh gương qua đường $y=x$. Lên 3 ngang 1 lật thành lên 1 ngang 3. Vậy độ dốc bị **nghịch đảo**, và phải lấy ở điểm tương ứng:
$$(f^{-1})'(b)=\frac1{f'(a)}\quad\text{với } f(a)=b$$

### Ra đạo hàm của arcsin
$y=\arcsin x$ nghĩa là $\sin y=x$. Lấy đạo hàm ẩn: $\cos y\cdot y'=1$. Vì $\cos y=\sqrt{1-x^2}$ nên $y'=\dfrac1{\sqrt{1-x^2}}$.
# Công thức
- **Quy tắc hàm ẩn**: $\dfrac{d}{dx}y^n=ny^{n-1}\dfrac{dy}{dx}$.
  ~ $y$ đang ngầm thay đổi theo $x$, như người đi trong xe kín. Cứ đụng tới $y$ thì phải nhân thêm tốc độ của nó.
  > ny^{n-1} | đạo hàm lũy thừa như thường
  > \dfrac{dy}{dx} | $y$ cũng đang đổi theo $x$
  + x=3[-4..4]
  = 2\cdot[[x]]+2y\,y'=0 | lấy đạo hàm hai vế của $x^2+y^2=25$
  = y'=-\frac{[[x]]}{[[sqrt(25-x*x)]]}=[[-x/sqrt(25-x*x)]] | độ dốc tiếp tuyến của đường tròn
  # -8..8 -5.6..5.6 [x|y]: circle 0,0,5; dot x,sqrt(25-x*x) @1; line x-3,sqrt(25-x*x)+3*x/sqrt(25-x*x),x+3,sqrt(25-x*x)-3*x/sqrt(25-x*x) @2
- **Hàm ngược**: $(f^{-1})'(b)=\dfrac1{f'(f^{-1}(b))}$, cần $f'\ne0$.
  ~ Đi 1 giờ được 50 km. Hỏi ngược: 1 km mất bao lâu? Mất $1/50$ giờ. Hàm ngược thì tốc độ lật ngược.
  > f^{-1}(b) | chỗ mà $f$ cho ra $b$
  > f' | tốc độ của $f$ tại đó
  + a=1[0.5..2/0.1]
  = f'([[a]])=2\cdot[[a]]=[[2*a]] | với $f=x^2$
  = (f^{-1})'([[a*a]])=\frac1{[[2*a]]}=[[1/(2*a)]] | lật ngược
  # -0.5..5.5 -0.2..4.2 [x|y]: curve x*x, 0, 2.1 @1; curve sqrt(x), 0, 5.5 @2; dash 0,0,4.2,4.2; dot a,a*a @1; dot a*a,a @2
- **arcsin**: $(\arcsin x)'=\dfrac1{\sqrt{1-x^2}}$.
  ~ Biết độ cao trên vòng tròn, hỏi góc. Gần đỉnh, nhích độ cao một chút thì góc phải quay rất nhiều.
  > \sqrt{1-x^2} | cạnh ngang còn lại của tam giác
  > 1 | cạnh huyền
  + x=0.6[-0.9..0.9/0.1]
  = \frac1{\sqrt{1-[[x**2]]}}=[[1/sqrt(1-x*x)]] | càng gần 1 càng lớn
  # -1.2..1.2 -1.7..1.7 [x|góc]: curve asin(x), -1, 1; dot x,asin(x) @1; line x-0.3,asin(x)-0.3/sqrt(1-x*x),x+0.3,asin(x)+0.3/sqrt(1-x*x) @2
- **arccos**: $(\arccos x)'=-\dfrac1{\sqrt{1-x^2}}$.
  ~ $\arcsin$ và $\arccos$ là hai góc nhọn của một tam giác vuông, cộng lại luôn $90^\circ$. Góc này tăng bao nhiêu thì góc kia giảm bấy nhiêu.
  > - | góc kia giảm
  > \sqrt{1-x^2} | cùng mẫu với $\arcsin$
  + x=0.5[-0.9..0.9/0.1]
  = [[asin(x)]]+[[acos(x)]]=[[pi/2]] | tổng không đổi nên hai độ dốc trái dấu
  # -1.2..1.2 -1.7..3.3 [x|góc]: curve asin(x), -1, 1 @2; curve acos(x), -1, 1 @1; dot x,acos(x) @1; dot x,asin(x) @2
- **arctan**: $(\arctan x)'=\dfrac1{1+x^2}$.
  ~ Ngước nhìn máy bay từ xa: nó bay cao thêm mãi thì góc nhìn cũng chỉ tiến gần $90^\circ$, thêm rất chậm.
  > 1+x^2 | bình phương khoảng cách từ mắt tới máy bay
  + x=1[-4..4/0.5]
  = \frac1{1+[[x**2]]}=[[1/(1+x*x)]] | góc nhìn thêm chậm dần
  # -5..5 -1.8..1.8 [x|góc]: curve atan(x); dash -5,1.5708,5,1.5708; dot x,atan(x) @1; line x-1,atan(x)-1/(1+x*x),x+1,atan(x)+1/(1+x*x) @2
# Ví dụ
**Đề.** Tìm độ dốc của đường cong $x^3+y^3-9xy+9=0$ tại điểm $(1;2)$.

**Bước 1.** Kiểm tra điểm: $1+8-18+9=0$, đúng.

**Bước 2.** Đạo hàm hai vế: $3x^2+3y^2y'-9(y+xy')=0$.

**Bước 3.** Gom: $y'(3y^2-9x)=9y-3x^2$, nên $y'=\dfrac{9y-3x^2}{3y^2-9x}=\dfrac{18-3}{12-9}=5$.
# Ngoài đời
Máy ảnh ở cách bệ phóng 4 km, ống kính ngước theo tên lửa. Góc ngước là $\theta=\arctan\dfrac h4$. Khi tên lửa ở độ cao 3 km và bay 0.5 km/s:
$$\theta'=\frac{1}{1+(3/4)^2}\cdot\frac{0.5}{4}=0.08\text{ rad/s}$$
Động cơ quay máy phải đạt đúng khoảng 4.6 độ mỗi giây, nếu không tên lửa ra khỏi khung hình.
# Lỗi hay gặp
- Quên nhân $y'$ khi lấy đạo hàm của $y$.
- Quên quy tắc tích cho $xy$: đạo hàm là $y+xy'$.
- Tính $(f^{-1})'(b)$ bằng $\dfrac1{f'(b)}$. Phải lấy tại $a$, với $f(a)=b$.
- Nhầm $\sin^{-1}x$ với $\dfrac1{\sin x}$.
# Câu hỏi
? 1 t=1|2|3 m:=t==1?3:t==2?6:5 n:=t==1?4:t==2?8:12
Đường tròn $x^2+y^2=[[m*m+n*n]]$. Tính $y'$ tại điểm $([[m]];[[n]])$.
= -m/n
v: D(x=>sqrt(m*m+n*n-x*x),m)
k: Đạo hàm hai vế, gặp $y$ thì nhân $y'$.
s: $2x+2yy'=0$, nên $y'=-\dfrac xy=-\dfrac{[[m]]}{[[n]]}\approx[[-m/n]]$.
? 1
Đạo hàm theo $x$ của $xy^2$, với $y$ là hàm của $x$, là gì?
* $y^2+2xy\,y'$
- $2xy$
- $y^2\,y'$
- $y^2+2xy$
k: Quy tắc tích và quy tắc xích.
s: $(x)'y^2+x(y^2)'=y^2+x\cdot2y\,y'$.
? 2 a=1..3
Cho $f(x)=x^3+[[a]]x$. Tính $(f^{-1})'([[1+a]])$.
= 1/(3+a)
v: D(b=>root(x=>x**3+a*x-b,-5,5),1+a,0.01)
k: $(f^{-1})'(b)=\dfrac1{f'(a)}$ với $f(a)=b$.
s: $f(1)=[[1+a]]$. $f'(x)=3x^2+[[a]]$, $f'(1)=[[3+a]]$. Kết quả $\dfrac1{[[3+a]]}\approx[[1/(3+a)]]$.
? 2 a=2..6 t=1..4
Cho $f(x)=\arctan([[a]]x)$. Tính $f'([[t]])$.
= a/(1+a*a*t*t)
v: D(x=>atan(a*x),t)
k: $(\arctan u)'=\dfrac{u'}{1+u^2}$.
s: $\dfrac{[[a]]}{1+[[a*a*t*t]]}\approx[[a/(1+a*a*t*t)]]$.
? 2 a=2..5 t=0.1|0.15
Cho $f(x)=\arcsin([[a]]x)$. Tính $f'([[t]])$.
= a/sqrt(1-a*a*t*t)
v: D(x=>asin(a*x),t)
k: $(\arcsin u)'=\dfrac{u'}{\sqrt{1-u^2}}$.
s: $\dfrac{[[a]]}{\sqrt{1-[[a*t]]^2}}\approx[[a/sqrt(1-a*a*t*t)]]$.
? 3 a=1..4 b=1..4
Đường cong $x^2+xy+y^2=[[a*a+a*b+b*b]]$. Tính $y'$ tại $([[a]];[[b]])$.
= -(2*a+b)/(a+2*b)
v: D(x=>root(y=>x*x+x*y+y*y-(a*a+a*b+b*b),0,30),a)
k: Đạo hàm của $xy$ là $y+xy'$. Gom $y'$ về một vế.
s: $2x+y+xy'+2yy'=0$, nên $y'=-\dfrac{2x+y}{x+2y}=-\dfrac{[[2*a+b]]}{[[a+2*b]]}\approx[[-(2*a+b)/(a+2*b)]]$.
? 3 d=2..5 h=1..6 w=0.2|0.5|1
Máy ảnh cách bệ phóng $[[d]]$ km. Tên lửa bay thẳng đứng với tốc độ $[[w]]$ km/s. Khi nó ở độ cao $[[h]]$ km, góc ngước của máy tăng bao nhiêu rad/s?
= w*d/(d*d+h*h)
u: rad/s
v: D(t=>atan((h+w*t)/d),0)
k: $\theta=\arctan\dfrac hd$ và quy tắc xích.
s: $\theta'=\dfrac{1}{1+(h/d)^2}\cdot\dfrac{h'}{d}=\dfrac{d\,h'}{d^2+h^2}=\dfrac{[[d*w]]}{[[d*d+h*h]]}\approx[[w*d/(d*d+h*h)]]$ rad/s.
