time: 30
# Hình dung
Đi bộ trên dãy đồi. Ở đúng đỉnh đồi, mặt đường nằm ngang dưới chân bạn. Đáy thung lũng cũng vậy. Muốn tìm chỗ cao nhất, chỉ cần kiểm tra những chỗ đường nằm ngang, những chỗ gãy, và hai đầu đường.
@sim tangent {"f":"x^3/3 - 2x + 1","view":[-3.2,3.2,-3.5,5],"x":-1.41,"h":0,"title":"Đỉnh và đáy: tiếp tuyến nằm ngang"}
# Bài giảng
### Điểm tới hạn
Fermat: nếu $f$ có cực trị tại điểm bên trong $c$ và $f'(c)$ tồn tại thì $f'(c)=0$. Vậy các **ứng viên** là nơi $f'=0$ hoặc $f'$ không tồn tại. Ta gọi chúng là điểm tới hạn.
Ứng viên chưa chắc trúng cử: $f(x)=x^3$ có $f'(0)=0$ nhưng 0 không phải cực trị.

### Lớn nhất, nhỏ nhất trên đoạn
Hàm liên tục trên đoạn đóng $[a,b]$ luôn có giá trị lớn nhất và nhỏ nhất. Cách tìm:
1. Tìm điểm tới hạn nằm trong $(a,b)$.
2. Tính $f$ tại các điểm đó và tại hai đầu $a$, $b$.
3. Số lớn nhất và nhỏ nhất trong bảng là đáp án.

### Định lý giá trị trung bình
Đi 120 km trong 2 giờ thì có ít nhất một lúc đồng hồ chỉ đúng 60 km/h. Bằng toán: $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ thì có $c$ sao cho
$$f'(c)=\frac{f(b)-f(a)}{b-a}$$
Trên hình: có một tiếp tuyến song song với dây cung nối hai đầu.

### Vì sao nó quan trọng
Từ định lý này ta suy ra: $f'>0$ trên cả khoảng thì $f$ tăng; $f'=0$ trên cả khoảng thì $f$ là hằng số. Phần tích phân sẽ dùng điều sau cùng để giải thích hằng số $C$.
# Công thức
- **Điểm tới hạn**: $f'(c)=0$ hoặc $f'(c)$ không tồn tại.
  ~ Ném bóng lên: ở điểm cao nhất bóng đứng yên một khắc. Muốn tìm chỗ cao hay thấp nhất thì tìm chỗ không dốc, hoặc chỗ gãy nhọn.
  > f'(c)=0 | mặt đất phẳng tại đó
  > f'(c) | độ dốc, có thể không có ở chỗ gãy
  + x=1[-2..2/0.1]
  = f'=3\cdot[[x]]^2-3=[[3*x*x-3]] | với $f=x^3-3x$, bằng 0 tại $\pm1$
  # -2.4..2.4 -4..4 [x|y]: curve x**3-3*x; line x-0.7,x**3-3*x-0.7*(3*x*x-3),x+0.7,x**3-3*x+0.7*(3*x*x-3) @1; dot x,x**3-3*x @1
- **Trên đoạn $[a,b]$**: so sánh $f$ tại các điểm tới hạn và hai đầu.
  ~ Tìm người cao nhất phòng: chỉ cần đo vài người có khả năng, không cần đo hết. Các chỗ đó là chỗ phẳng và hai đầu.
  > [a,b] | đoạn đang xét, gồm cả hai đầu
  > f | thứ cần so lớn nhỏ
  + b=2.5[1..3/0.1]
  = f(0)=0,\ f(1)=-2,\ f([[b]])=[[b**3-3*b]] | với $f=x^3-3x$ trên $[0;[[b]]]$, số lớn nhất là đáp án
  # -0.3..3.2 -3..19 [x|y]: curve x**3-3*x, 0, b; dot 0,0,1,-2,b,b**3-3*b @1
- **Rolle**: $f(a)=f(b)$ thì có $c$ với $f'(c)=0$.
  ~ Đi leo núi rồi về đúng độ cao cũ. Chắc chắn có lúc đường bằng phẳng, ví dụ trên đỉnh.
  > f(a)=f(b) | đầu và cuối cao bằng nhau
  > f'(c)=0 | có chỗ bằng phẳng ở giữa
  + k=1[-2..3/0.5]
  = c=2 | với $f=[[k]]\,x(4-x)$ trên $[0;4]$
  # -0.5..4.5 -9..13 [x|y]: curve k*x*(4-x); dash 0,4*k,4,4*k @1; dot 0,0,4,0 @2; dot 2,4*k @1
- **Giá trị trung bình**: $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
  ~ Đi 120 km trong 2 giờ, tới trạm thu phí công an nói: "Có lúc anh chạy đúng 60 km/h". Họ không cần nhìn thấy cũng biết.
  > \dfrac{f(b)-f(a)}{b-a} | tốc độ trung bình cả đoạn
  > f'(c) | tốc độ ngay tại một lúc nào đó
  + b=3[1..4/0.5]
  = \frac{[[b]]^2-0}{[[b]]}=[[b]]=2c\Rightarrow c=[[b/2]] | với $f=x^2$ trên $[0;[[b]]]$
  # -0.5..4.5 -3..17 [x|y]: curve x*x; line 0,0,b,b*b @2; line b/2-1.2,b*b/4-1.2*b,b/2+1.2,b*b/4+1.2*b @1; dot b/2,b*b/4 @1
# Ví dụ
**Đề.** Tìm giá trị lớn nhất và nhỏ nhất của $f(x)=x^3-3x^2+1$ trên $[-1,4]$.

**Bước 1.** $f'(x)=3x^2-6x=3x(x-2)$, bằng 0 tại $x=0$ và $x=2$.

**Bước 2.** $f(-1)=-3$, $f(0)=1$, $f(2)=-3$, $f(4)=17$.

**Bước 3.** Lớn nhất 17 tại $x=4$. Nhỏ nhất $-3$ tại $x=-1$ và $x=2$. Đầu mút thắng ở đây, nên đừng quên chúng.
# Ngoài đời
Trạm thu phí ghi giờ vào và giờ ra. Đường dài 100 km, xe đi hết 45 phút. Tốc độ trung bình là 133 km/h. Theo định lý giá trị trung bình, có lúc xe chạy đúng 133 km/h, nên cảnh sát phạt được mà không cần bắn tốc độ. Nhiều nước dùng đúng cách này.
# Lỗi hay gặp
- Quên kiểm tra hai đầu đoạn.
- Quên điểm mà $f'$ không tồn tại, như $x=0$ của $|x|$.
- Kết luận ngay $f'(c)=0$ là cực trị.
- Dùng định lý giá trị trung bình cho hàm có chỗ gãy hoặc đứt.
# Câu hỏi
? 1 a=1..3 b=1..6
Tìm hoành độ điểm tới hạn của $f(x)=[[a]]x^2-[[2*a*b]]x+5$.
= b
v: argmin(x=>a*x*x-2*a*b*x+5,-20,20)
k: Điểm tới hạn: $f'(x)=0$.
s: $f'(x)=[[2*a]]x-[[2*a*b]]=0$ khi $x=[[b]]$.
? 1
$f'(c)=0$ cho ta kết luận chắc chắn điều gì?
* Tiếp tuyến tại $c$ nằm ngang
- $c$ là điểm cực đại
- $c$ là điểm cực tiểu
- $f(c)=0$
k: $f'=0$ là điều kiện cần của cực trị, không phải điều kiện đủ.
s: Ví dụ $x^3$ tại 0: tiếp tuyến nằm ngang nhưng không có cực trị.
? 2 k=1..3 b=4..6
Tìm giá trị lớn nhất và nhỏ nhất của $f(x)=x^3-[[3*k*k]]x$ trên $[0,[[b]]]$.
= b**3-3*k*k*b ; -2*k**3
l: lớn nhất ; nhỏ nhất
if: b**3-3*k*k*b>0
v: [max(x=>x**3-3*k*k*x,0,b),min(x=>x**3-3*k*k*x,0,b)]
k: So sánh $f$ tại điểm tới hạn trong khoảng và hai đầu.
s: $f'=3x^2-[[3*k*k]]=0$ tại $x=[[k]]$. $f(0)=0$, $f([[k]])=[[-2*k**3]]$, $f([[b]])=[[b**3-3*k*k*b]]$.
? 2 a=0..3 w=2|4|6
Cho $f(x)=x^2$ trên đoạn từ $[[a]]$ đến $[[a+w]]$. Tìm $c$ trong định lý giá trị trung bình.
= a+w/2
v: root(c=>D(x=>x*x,c)-((a+w)**2-a*a)/w,a,a+w)
k: $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
s: Vế phải bằng $[[2*a+w]]$. $2c=[[2*a+w]]$, nên $c=[[a+w/2]]$, đúng chính giữa.
? 2 d=100|120|150 m=50|60|75
Xe vào trạm A và ra trạm B cách nhau $[[d]]$ km sau $[[m]]$ phút. Chắc chắn có lúc đồng hồ chỉ đúng bao nhiêu km/h?
= d*60/m
u: km/h
v: D(t=>d*t/(m/60),0.1)
k: Định lý giá trị trung bình: có lúc tốc độ tức thời bằng tốc độ trung bình.
s: $\dfrac{[[d]]}{[[m]]/60}=[[d*60/m]]$ km/h.
? 3 b=2..5
Tìm giá trị lớn nhất của $f(x)=xe^{-x/[[b]]}$ trên $[0,[[4*b]]]$.
= b/E
v: max(x=>x*exp(-x/b),0,4*b)
k: Điểm tới hạn trong khoảng, rồi so với hai đầu.
s: $f'=e^{-x/[[b]]}\left(1-\dfrac x{[[b]]}\right)=0$ tại $x=[[b]]$. $f([[b]])=\dfrac{[[b]]}e\approx[[b/E]]$. Hai đầu cho $0$ và $[[4*b*exp(-4)]]$.
? 3 b=2..8
Cho $f(x)=\sqrt x$ trên $[0,[[b*b]]]$. Tìm $c$ trong định lý giá trị trung bình.
= b*b/4
v: root(c=>D(sqrt,c,1e-4*c)-1/b,0.01,b*b)
k: $f'(c)=\dfrac1{2\sqrt c}$ bằng độ dốc dây cung.
s: Độ dốc dây cung: $\dfrac{[[b]]}{[[b*b]]}=\dfrac1{[[b]]}$. $2\sqrt c=[[b]]$, nên $c=[[b*b/4]]$.
