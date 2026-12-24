time: 30
# Hình dung
Bạn có 40 mét lưới để rào vườn. Rào dài và hẹp thì vườn bé tí. Rào vuông vức thì rộng hơn. Có một hình **tốt nhất**, và ở đúng chỗ tốt nhất đó, nhích qua trái hay qua phải một chút hầu như không thay đổi gì. Đạo hàm bằng 0.
@sim graph {"f":["x (20 - x)"],"names":["Diện tích"],"view":[-1,21,-10,115],"x":6,"title":"Vườn chữ nhật chu vi 40 m: diện tích theo chiều rộng"}
# Bài giảng
### Năm bước
1. Vẽ hình, đặt tên. Đại lượng nào cần lớn nhất hoặc nhỏ nhất? Đó là **hàm mục tiêu**.
2. Viết **ràng buộc**: lưới có bao nhiêu, thể tích phải bằng mấy.
3. Dùng ràng buộc để bỏ bớt biến, còn **một biến**.
4. Ghi khoảng cho phép của biến đó. Độ dài không âm.
5. Tìm điểm tới hạn, so với hai đầu khoảng.

### Kiểm tra là lớn nhất hay nhỏ nhất
Khoảng đóng: so các giá trị. Khoảng mở: nếu chỉ có một điểm tới hạn và $f''$ không đổi dấu, điểm đó là đáp án.

### Một mẹo
Muốn tìm khoảng cách nhỏ nhất, hãy tìm **bình phương** khoảng cách nhỏ nhất. Cùng điểm, mà khỏi có căn.

### Cái giá của hai phía
Bài tối ưu luôn có hai thứ kéo ngược nhau. Lon cao thì tốn thân, lon bẹt thì tốn nắp. Chỗ cân bằng là nơi thêm một chút bên này đúng bằng bớt một chút bên kia. Đạo hàm bằng 0 nói đúng câu đó.
# Công thức
- **Mục tiêu và ràng buộc**: tối ưu $f(x,y)$ với $g(x,y)=c$. Rút $y$ từ ràng buộc.
  ~ Có 40 m lưới, rào vườn chữ nhật sao cho rộng nhất. Chu vi đã khóa, nên biết chiều dài là biết chiều rộng.
  > f(x,y) | thứ muốn lớn nhất, ở đây là diện tích
  > g(x,y)=c | điều bị khóa, ở đây là 40 m lưới
  + x=6[1..19]
  = y=20-[[x]]=[[20-x]],\quad A=[[x]]\cdot[[20-x]]=[[x*(20-x)]] | lớn nhất khi vuông, 100 m²
  # -1..21 -1..21 bare: poly 0,0,x,0,x,20-x,0,20-x @1; dash 0,20,20,0 @2
- **Điều kiện**: $f'(x)=0$, hoặc $x$ ở đầu khoảng.
  ~ Leo tới đỉnh thì đường phẳng. Nhưng nếu đường cứ lên mãi tới hàng rào thì chỗ cao nhất nằm ngay ở rào.
  > f'(x)=0 | đỉnh hoặc đáy
  > x | có thể nằm ngay ở đầu khoảng
  + x=5[0..20]
  = A'=20-2\cdot[[x]]=[[20-2*x]] | dương thì tăng $x$ còn lợi, âm thì đã quá
  # 0..20 0..110 [x|A]: curve x*(20-x); line x-3,x*(20-x)-3*(20-2*x),x+3,x*(20-x)+3*(20-2*x) @2; dot x,x*(20-x) @1
- **Doanh thu**: $R=\text{giá}\times\text{số lượng}$; **lợi nhuận**: $P=R-C$, lớn nhất khi $R'=C'$.
  ~ Quán trà: giá cao thì ít khách, giá rẻ thì lãi mỏng. Làm thêm một ly còn lời thì cứ làm, tới lúc ly thêm chỉ hòa vốn thì dừng.
  > R' | tiền thu thêm từ một ly nữa
  > C' | tiền tốn thêm cho một ly nữa
  + x=20[0..60/5]
  = R'=50-[[x]]=[[50-x]],\ C'=10 | nghìn đồng cho ly tiếp theo; dừng khi bằng nhau
  = P=50\cdot[[x]]-0.5\cdot[[x]]^2-10\cdot[[x]]=[[40*x-0.5*x*x]] | lợi nhuận, lớn nhất tại 40 ly
  # 0..60 0..900 [ly|lãi]: curve 40*x-0.5*x*x; dot x,40*x-0.5*x*x @1
# Ví dụ
**Đề.** Làm lon hình trụ 355 cm³ tốn ít nhôm nhất. Tìm bán kính.

**Bước 1.** Mục tiêu $S=2\pi r^2+2\pi rh$. Ràng buộc $\pi r^2h=355$, nên $h=\dfrac{355}{\pi r^2}$.

**Bước 2.** $S=2\pi r^2+\dfrac{710}r$, với $r>0$.

**Bước 3.** $S'=4\pi r-\dfrac{710}{r^2}=0$, nên $r=\sqrt[3]{\dfrac{355}{2\pi}}\approx3.84$ cm.

**Bước 4.** $h\approx7.67$ cm, đúng bằng đường kính. $S''>0$ nên là nhỏ nhất.
# Ngoài đời
Lon nước ngọt thật có bán kính khoảng 3.3 cm và cao 12 cm, không phải tỉ lệ tối ưu trên. Lý do: nắp lon dày hơn thân nên đắt hơn, và lon thon dễ cầm. Đưa giá nắp vào hàm mục tiêu thì đáp án dịch về phía lon thật. Toán không sai, chỉ là mục tiêu ban đầu còn thiếu.
# Lỗi hay gặp
- Lấy đạo hàm khi còn hai biến.
- Tối ưu nhầm ràng buộc thay vì mục tiêu.
- Quên kiểm tra đầu khoảng.
- Trả lời $x$ trong khi đề hỏi diện tích, hoặc ngược lại.
# Câu hỏi
? 1 p=10..30
Rào vườn chữ nhật bằng $[[2*p]]$ m lưới. Diện tích lớn nhất là bao nhiêu m²?
= p*p/4
u: m²
v: max(x=>x*(p-x),0,p)
k: Một biến: $A=x(p-x)$ với $p$ là nửa chu vi.
s: $A'=[[p]]-2x=0$, $x=[[p/2]]$. Vườn vuông, $A=[[p*p/4]]$ m².
? 1 L=20..60
Một cạnh vườn chữ nhật là bờ sông, không cần rào. Có $[[2*L]]$ m lưới cho ba cạnh còn lại. Cạnh **vuông góc** với sông dài bao nhiêu để diện tích lớn nhất?
= L/2
u: m
v: argmax(x=>x*(2*L-2*x),0,L)
k: $A=x([[2*L]]-2x)$ rồi cho $A'=0$.
s: $A'=[[2*L]]-4x=0$, nên $x=[[L/2]]$ m. Cạnh dọc sông dài gấp đôi: $[[L]]$ m.
? 2 a=6..24
Tấm bìa vuông cạnh $[[a]]$ cm. Cắt bốn góc vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.
= a/6
u: cm
v: argmax(x=>x*(a-2*x)**2,0,a/2)
k: $V=x(a-2x)^2$ với $0<x<\dfrac a2$.
s: $V'=(a-2x)(a-6x)=0$. $x=\dfrac a2$ cho thể tích 0, nên $x=\dfrac{[[a]]}6\approx[[a/6]]$ cm.
? 2 q=100|250|500|1000
Hộp trụ có nắp, thể tích $[[q]]$ cm³. Tìm bán kính để diện tích vỏ nhỏ nhất.
= cbrt(q/(2*pi))
u: cm
v: argmin(r=>2*pi*r*r+2*q/r,0.5,20)
k: Rút $h=\dfrac V{\pi r^2}$ rồi thay vào diện tích.
s: $S'=4\pi r-\dfrac{[[2*q]]}{r^2}=0$, nên $r=\sqrt[3]{\dfrac{[[q]]}{2\pi}}\approx[[cbrt(q/(2*pi))]]$ cm.
? 2 p=100|200|300 n=50|80|100 d=1..2
Phòng trọ $[[n]]$ phòng, giá $[[p*10]]$ nghìn đồng thì đầy. Cứ tăng 50 nghìn thì trống thêm $[[d]]$ phòng. Doanh thu lớn nhất ở giá bao nhiêu nghìn đồng (coi giá là số thực)?
if: 50*n/d>p*10
= (p*10+50*n/d)/2
u: nghìn đồng
v: argmax(g=>g*(n-d*(g-p*10)/50),p*10,p*10+50*n/d)
k: Doanh thu bằng giá nhân số phòng thuê được.
s: Tăng $x$ lần: $R=([[p*10]]+50x)([[n]]-[[d]]x)$. $R'=0$ tại $x=[[(50*n-d*p*10)/(100*d)]]$. Giá $[[(p*10+50*n/d)/2]]$ nghìn đồng.
? 3 c=2..8
Tìm khoảng cách ngắn nhất từ điểm $([[c]];0)$ tới đường cong $y=\sqrt x$.
= sqrt(c-0.25)
v: sqrt(min(x=>(x-c)**2+x,0,20))
k: Tối ưu bình phương khoảng cách cho khỏi có căn.
s: $D^2=(x-[[c]])^2+x$. Đạo hàm $2(x-[[c]])+1=0$, $x=[[c-0.5]]$. $D=\sqrt{0.25+[[c-0.5]]}\approx[[sqrt(c-0.25)]]$.
? 3 d=3..6 L=8..12
Bạn ở trên thuyền cách bờ thẳng $[[d]]$ km. Đích nằm trên bờ, cách điểm gần thuyền nhất $[[L]]$ km. Chèo 3 km/h, đi bộ 5 km/h. Nên cập bờ cách điểm gần nhất bao nhiêu km để tới nhanh nhất?
= 3*d/4
u: km
v: argmin(x=>hypot(d,x)/3+(L-x)/5,0,L)
k: Thời gian là quãng đường chia tốc độ, cộng hai chặng.
s: $T=\dfrac{\sqrt{[[d*d]]+x^2}}3+\dfrac{[[L]]-x}5$. $T'=0$: $5x=3\sqrt{[[d*d]]+x^2}$, nên $x=\dfrac{3\cdot[[d]]}4=[[3*d/4]]$ km. Ánh sáng khúc xạ cũng theo luật này.
