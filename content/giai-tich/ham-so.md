time: 25
# Hình dung
Hãy nghĩ đến máy bán nước tự động. Bạn bấm một nút, máy thả ra đúng một lon. Bấm lại nút đó, bạn vẫn nhận loại nước đó.
Hàm số là một chiếc máy như vậy. Bạn đưa vào một số, máy trả ra đúng một số.
Máy hỏng là máy bấm cùng một nút mà lúc ra trà, lúc ra cà phê. Thứ đó không phải là hàm số.
@sim graph {"title":"Vặn a, h, k để dời và kéo giãn parabol","f":["a (x-h)^2 + k","x^2"],"names":["hàm của bạn","x²"],"params":{"a":["Kéo giãn a",-3,3,0.1,1],"h":["Dời ngang h",-4,4,0.1,1],"k":["Dời dọc k",-3,3,0.1,-1]}}
# Bài giảng
Ta viết $y = f(x)$. Chữ $f$ là tên máy, $x$ là thứ đưa vào, $y$ là thứ nhận ra.

### Tập xác định và tập giá trị
**Tập xác định** là mọi số máy chịu nhận. Hai chỗ hay kẹt là chia cho 0 và căn bậc hai của số âm. Ví dụ $f(x)=\sqrt{x-3}$ chỉ nhận $x \ge 3$.
**Tập giá trị** là mọi số máy có thể trả ra. Với $f(x)=\sqrt{x-3}$, đó là mọi số $y\ge 0$.

### Bốn cách tả một hàm
- Bằng lời: "tiền taxi gồm phí mở cửa và tiền mỗi km".
- Bằng bảng số.
- Bằng đồ thị. Mỗi đường thẳng đứng cắt đồ thị nhiều nhất một lần, vì mỗi $x$ chỉ có một $y$.
- Bằng công thức.

### Các họ hàm quen
**Hàm bậc nhất** $f(x)=mx+b$: mỗi khi $x$ tăng 1, $y$ tăng thêm $m$. Số $m$ gọi là độ dốc.
**Hàm bậc hai** $f(x)=a(x-h)^2+k$: đồ thị là parabol có đỉnh $(h;k)$.
**Đa thức, phân thức, hàm lũy thừa** được ghép từ cộng, nhân, chia và lũy thừa của $x$.

### Nối hai máy lại
Lấy thứ ra của máy $g$ đưa vào máy $f$, ta được **hàm hợp** $(f\circ g)(x)=f(g(x))$. Máy bên trong chạy trước. Đổi thứ tự hai máy thường cho kết quả khác: đi tất rồi đi giày khác với đi giày rồi đi tất.

### Dời và kéo đồ thị
So với đồ thị $f(x)$: $f(x)+k$ dời lên $k$; $f(x-h)$ dời sang **phải** $h$; $a\,f(x)$ kéo theo chiều dọc $a$ lần.
Vì sao $x-h$ lại sang phải? Máy mới phải chờ $x$ lớn thêm $h$ thì mới thấy cùng một thứ đưa vào.

### Chẵn và lẻ
Hàm **chẵn** có $f(-x)=f(x)$, đồ thị soi gương qua trục $y$. Hàm **lẻ** có $f(-x)=-f(x)$, đồ thị xoay nửa vòng quanh gốc thì trùng lại.

### Hàm ghép từ nhiều khúc
Giá điện, cước taxi, thuế thu nhập: mỗi khoảng một công thức. Ví dụ quen nhất là trị tuyệt đối:
$$|x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases}$$
Muốn tính, trước hết xem $x$ rơi vào khoảng nào. Khi vẽ, chấm tròn đặc là có lấy điểm đó, chấm rỗng là không lấy.

### Đại số và siêu việt
Hàm **đại số** chỉ dùng cộng, trừ, nhân, chia, lũy thừa và căn. Mọi hàm còn lại là **siêu việt**: lượng giác, mũ, logarit.
# Công thức
- **Độ dốc**: $m=\dfrac{y_2-y_1}{x_2-x_1}$. Đi lên bao nhiêu khi đi ngang một đơn vị.
  ~ Dốc cầu ghi 8% nghĩa là đi ngang 100 m thì lên 8 m. Độ dốc của đường thẳng cũng tính y như vậy.
  > y_2-y_1 | lên cao bao nhiêu
  > x_2-x_1 | đi ngang bao nhiêu
  > m | độ dốc
  + a=4[1..6] b=2[-3..5]
  = m=\frac{[[b]]}{[[a]]}=[[b/a]] | đi ngang $[[a]]$, lên $[[b]]$
  # -1..7 -4..6 [x|y]: dash 0,0,a,0 @2; dash a,0,a,b @1; line 0,0,a,b @3; dot 0,0,a,b
- **Đường thẳng qua một điểm**: $y-y_1=m(x-x_1)$.
  ~ Taxi: biết đi 2 km hết 30 nghìn, mỗi km thêm 12 nghìn. Vậy tính được giá cho mọi quãng đường.
  > x_1 | điểm đã biết, theo chiều ngang
  > y_1 | điểm đã biết, theo chiều cao
  > m | mỗi bước ngang thì cao thêm bao nhiêu
  + m=2[-3..3/0.5]
  = y-3=[[m]](x-2) | đường qua điểm $(2;3)$
  # -1..6 -3..8 [x|y]: line -1,3-3*m,6,3+4*m @3; dot 2,3 @1
- **Đỉnh parabol** $ax^2+bx+c$: $x=-\dfrac{b}{2a}$.
  ~ Quả bóng ném lên cao nhất ở đúng giữa hai lúc nó đi qua cùng một độ cao. Đỉnh parabol nằm trên trục đối xứng đó.
  > -\dfrac{b}{2a} | vị trí của trục đối xứng
  > a | âm thì úp xuống, dương thì ngửa lên
  + b=4[0..6]
  = x=-\frac{[[b]]}{2\cdot(-1)}=[[b/2]] | với $y=-x^2[[+b]]x$
  # -1..7 -2..10 [x|y]: curve b*x-x*x; dash b/2,-2,b/2,10 @1; dot b/2,b*b/4 @1
- **Nghiệm bậc hai**: $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$.
  ~ Bóng chạm đất lúc nào? Đó là nghiệm của phương trình bậc hai. Hai nghiệm cách đều trục đối xứng, một bên trái, một bên phải.
  > -b | cho biết trục đối xứng
  > \pm | đi sang trái và sang phải
  > \sqrt{b^2-4ac} | quyết định đi xa bao nhiêu; âm thì không chạm đất
  > 2a | thu nhỏ theo độ cong
  + c=3[-3..4]
  = b^2-4ac=16-4\cdot[[c]]=[[16-4*c]] | với $x^2-4x[[+c]]$
  = x=2\pm[[sqrt(4-c)]] | hai chỗ đồ thị cắt trục ngang
  # -1..5 -5..7 [x|y]: curve x*x-4*x+c; dot 2-sqrt(4-c),0,2+sqrt(4-c),0 @2; dash 2,-5,2,7 @1
- **Hàm hợp**: $(f\circ g)(x)=f(g(x))$. Làm trong trước, ngoài sau.
  ~ Mặc tất rồi mới đi giày. Đổi thứ tự thì ra chuyện khác hẳn.
  > g(x) | việc làm trước, ở trong
  > f | việc làm sau, ở ngoài
  + x=3[-3..5]
  = g([[x]])=[[x]]+1=[[x+1]] | trước: cộng 1
  = f([[x+1]])=[[x+1]]^2=[[(x+1)**2]] | sau: bình phương
  = [[x]]^2+1=[[x*x+1]] | làm ngược thứ tự thì ra số khác
# Ví dụ
**Đề.** Taxi thu 12 nghìn đồng khi mở cửa và 15 nghìn đồng mỗi km. Có 162 nghìn thì đi được bao xa?

**Bước 1.** Lập hàm. Đi $x$ km trả $f(x)=15x+12$ (nghìn đồng).

**Bước 2.** Cho tiền bằng 162: $15x+12=162$.

**Bước 3.** Giải: $15x=150$, nên $x=10$ km.

**Nhìn lại.** Độ dốc 15 là giá mỗi km. Số 12 là tiền phải trả dù xe chưa lăn bánh.
# Ngoài đời
Đổi nhiệt độ là một hàm bậc nhất: $F=1.8C+32$. Trời 35 °C tương ứng $1.8\cdot 35+32=95$ °F.
Quãng đường phanh gần đúng với hàm bậc hai của tốc độ. Tốc độ gấp đôi thì quãng phanh gấp bốn. Xe 40 km/h cần khoảng 9 m để dừng trên đường khô, xe 80 km/h cần khoảng 36 m.
# Lỗi hay gặp
- Nghĩ $f(x-2)$ dời sang trái. Nó dời sang **phải** 2.
- Viết $(a+b)^2=a^2+b^2$. Đúng là $a^2+2ab+b^2$.
- Tính $f(g(x))$ mà cho $f$ chạy trước.
- Quên loại số làm mẫu bằng 0 khỏi tập xác định.
# Câu hỏi
? 1 a=2..6 b=-5..5!0 t=-3..4
Cho $f(x)=[[a]]x^2 [[+b]]x$. Tính $f([[t]])$.
= a*t*t+b*t
v: (x=>x*(a*x+b))(t)
k: Tính giá trị hàm là thay mọi chữ $x$ bằng số đã cho. Số âm phải đặt trong ngoặc.
s: $f([[t]])=[[a]]\cdot([[t]])^2 + ([[b]])\cdot([[t]])=[[a*t*t]] [[+b*t]]=[[a*t*t+b*t]]$.
? 1 p=1..4 q=-6..6 m=-4..5!0 d=2..5
Đường thẳng đi qua $([[p]];\ [[q]])$ và $([[p+d]];\ [[q+m*d]])$. Tính độ dốc.
= m
v: ((q+m*d)-q)/((p+d)-p)
k: Độ dốc là $\dfrac{y_2-y_1}{x_2-x_1}$: thay đổi của $y$ chia cho thay đổi của $x$.
s: $y$ đổi $[[m*d]]$ khi $x$ đổi $[[d]]$. Độ dốc $=\dfrac{[[m*d]]}{[[d]]}=[[m]]$.
? 2 a=2..5 b=-4..4!0 c=1..5 t=-2..3
Cho $f(x)=[[a]]x [[+b]]$ và $g(x)=x^2+[[c]]$. Tính $f(g([[t]]))$ và $g(f([[t]]))$.
= a*(t*t+c)+b ; (a*t+b)**2+c
l: $f(g([[t]]))$ ; $g(f([[t]]))$
v: [(x=>a*x+b)((x=>x*x+c)(t)), (x=>x*x+c)((x=>a*x+b)(t))]
k: Trong $f(g(x))$, máy $g$ chạy trước, rồi kết quả đi vào $f$.
s: $g([[t]])=[[t*t+c]]$, nên $f(g([[t]]))=[[a]]\cdot[[t*t+c]] [[+b]]=[[a*(t*t+c)+b]]$.

$f([[t]])=[[a*t+b]]$, nên $g(f([[t]]))=([[a*t+b]])^2+[[c]]=[[(a*t+b)**2+c]]$.
? 2 h=1..6 k=1..5
Đồ thị của $f(x)=(x-[[h]])^2-[[k]]$ là đồ thị $y=x^2$ được dời thế nào?
* Sang phải [[h]], xuống [[k]]
- Sang trái [[h]], xuống [[k]]
- Sang phải [[h]], lên [[k]]
- Sang trái [[h]], lên [[k]]
v: argmin(x=>(x-h)**2-k, -10, 10) > 0 && min(x=>(x-h)**2-k,-10,10) < 0
k: $f(x-h)$ dời sang phải $h$. Cộng thêm một số âm ở ngoài thì dời xuống.
s: Đỉnh cũ là $(0;0)$. Đỉnh mới là $([[h]];\ -[[k]])$. Vậy đồ thị sang phải [[h]] và xuống [[k]].
? 2 a=1..3 h=-4..4!0 k=-5..5
Tìm đỉnh của parabol $y=[[a]]x^2 [[+(-2*a*h)]]x [[+(a*h*h+k)]]$.
= h ; k
l: $x$ ; $y$
v: [argmin(x=>a*x*x-2*a*h*x+a*h*h+k,-10,10), min(x=>a*x*x-2*a*h*x+a*h*h+k,-10,10)]
k: Đỉnh có hoành độ $x=-\dfrac{b}{2a}$. Thay vào hàm để có tung độ.
s: $x=-\dfrac{[[-2*a*h]]}{2\cdot[[a]]}=[[h]]$. Thay vào: $y=[[k]]$.
? 3 m=8..14 c=10..20 d=2..5 e:=c+30*(m-(m-d))
Hãng A thu [[c]] nghìn đồng mở cửa và [[m]] nghìn mỗi km. Hãng B thu [[e]] nghìn mở cửa và [[m-d]] nghìn mỗi km. Đi bao nhiêu km thì hai hãng thu bằng nhau?
= 30
u: km
v: root(x=>c+m*x-(e+(m-d)*x),0,1000)
k: Lập hai hàm bậc nhất rồi cho chúng bằng nhau. Giao điểm của hai đường thẳng là chỗ giá bằng nhau.
s: $[[c]]+[[m]]x=[[e]]+[[m-d]]x$. Chuyển vế: $[[d]]x=[[e-c]]$, nên $x=30$ km. Đi xa hơn thì hãng B rẻ hơn.
? 3
Hàm nào vừa có tập xác định là mọi số thực, vừa là hàm lẻ?
* $f(x)=\dfrac{x^3}{x^2+1}$
- $f(x)=\dfrac{1}{x}$
- $f(x)=x^3+1$
- $f(x)=|x|$
v: near((x=>x**3/(x*x+1))(-2), -((x=>x**3/(x*x+1))(2)))
k: Hàm lẻ thỏa $f(-x)=-f(x)$. Tập xác định loại các số làm mẫu bằng 0.
s: Mẫu $x^2+1$ không bao giờ bằng 0. Thay $-x$: tử đổi dấu, mẫu giữ nguyên, nên hàm lẻ.

$1/x$ không nhận $x=0$. $x^3+1$ có $f(0)=1\ne 0$ nên không lẻ. $|x|$ là hàm chẵn.
? 2 x=3..14 a=10..15 b=8..14
Taxi: $[[a]]$ nghìn đồng cho 1 km đầu, sau đó $[[b]]$ nghìn mỗi km. Đi $[[x]]$ km hết bao nhiêu nghìn đồng?
= a+b*(x-1)
u: nghìn đồng
v: a+range(2,x).length*b
k: Hàm ghép khúc: chọn đúng công thức của khoảng chứa $x$.
s: $[[x]]>1$ nên $[[a]]+[[b]]\cdot[[x-1]]=[[a+b*(x-1)]]$.
