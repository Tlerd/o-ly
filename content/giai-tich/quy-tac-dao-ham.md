time: 30
# Hình dung
Hồi nhỏ bạn cộng bằng cách đếm ngón tay. Sau đó bạn học bảng cửu chương và không đếm nữa.
Định nghĩa giới hạn là đếm ngón tay. Các quy tắc đạo hàm là bảng cửu chương: chứng minh một lần, dùng cả đời.
@sim derivative {"f":"sin(x)","view":[-7,7,-2.5,2.5],"title":"Đạo hàm của sin là cos. Kéo để kiểm tra."}
# Bài giảng
### Quy tắc lũy thừa
$\dfrac{d}{dx}x^n=nx^{n-1}$. Số mũ nhảy xuống làm hệ số, rồi giảm đi 1. Đúng với mọi $n$ thực: $\sqrt x=x^{1/2}$ cho $\frac12x^{-1/2}$, và $\frac1x=x^{-1}$ cho $-x^{-2}$.

### Tổng và hệ số
Đạo hàm đi qua phép cộng và phép nhân với số. Nhờ vậy, đa thức thì làm từng số hạng.

### Quy tắc tích
Một mảnh vườn dài $u$, rộng $v$. Cả hai cạnh cùng nở ra. Diện tích tăng thêm hai dải: dải theo chiều dài $u\,dv$ và dải theo chiều rộng $v\,du$. Góc nhỏ $du\,dv$ quá bé nên bỏ qua. Vậy
$$(uv)'=u'v+uv'$$

### Quy tắc thương
$$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$
Thứ tự quan trọng, vì có dấu trừ. Tử số trên đạo hàm **trước**.

### Hàm lượng giác
Nhìn vòng đu quay: ở độ cao trung bình, bạn đi lên nhanh nhất. Ở đỉnh, bạn đứng lại một thoáng. Tốc độ của sin là cos.
$$(\sin x)'=\cos x,\quad(\cos x)'=-\sin x$$
Bốn hàm còn lại suy ra từ quy tắc thương. Mẹo nhớ: các hàm bắt đầu bằng "co" có dấu trừ.

### Đạo hàm bậc cao
Đạo hàm lần nữa được $f''$, $f'''$, $f^{(n)}$. Với sin, cứ bốn lần thì quay về chỗ cũ: $\sin\to\cos\to-\sin\to-\cos\to\sin$.
# Công thức
- **Lũy thừa**: $(x^n)'=nx^{n-1}$; $(c)'=0$.
  ~ Hình vuông cạnh $x$ nở ra một chút thì thêm hai dải dài $x$. Khối lập phương thì thêm ba mặt $x^2$. Số mũ chính là số mặt nở ra.
  > n | số mặt nở ra
  > x^{n-1} | diện tích mỗi mặt
  > (c)'=0 | số không đổi thì không có gì nở ra
  + n=2[1..4] x=1.5[0.5..2/0.1]
  = [[n]]\cdot[[x]]^{[[n-1]]}=[[n*x**(n-1)]] | độ dốc của $x^{[[n]]}$ tại $x=[[x]]$
  # 0..2.5 -1..8 [x|y]: curve x**n; line 0,x**n-n*x**n,2.5,x**n+n*x**(n-1)*(2.5-x) @1; dot x,x**n @2
- **Tổng, hệ số**: $(af+bg)'=af'+bg'$.
  ~ Lương tăng 2 triệu mỗi năm, tiền thưởng tăng 1 triệu mỗi năm. Tổng thu nhập tăng 3 triệu mỗi năm.
  > af' | phần thay đổi của $f$, nhân hệ số
  > bg' | phần thay đổi của $g$, nhân hệ số
  + a=2[-3..5] b=1[-3..5]
  = ([[a]]x^2[[+b]]x)'=[[2*a]]x[[+b]] | lấy đạo hàm từng phần
- **Tích**: $(uv)'=u'v+uv'$.
  ~ Thửa đất hình chữ nhật nở cả hai cạnh. Đất thêm gồm một dải bên cạnh và một dải bên trên. Góc nhỏ thì bỏ qua được.
  > u'v | dải thêm khi chiều ngang $u$ nở
  > uv' | dải thêm khi chiều cao $v$ nở
  + p=0.6[0..1.5/0.1] q=0.4[0..1.5/0.1]
  = [[p]]\cdot2+3\cdot[[q]]=[[2*p+3*q]] | đất $3\times2$: diện tích tăng thêm từ hai dải
  # -0.3..5.3 -0.3..3.7 bare: poly 0,0,0,2,3,2,3,0; poly 3,0,3,2,3+p,2,3+p,0 @1; poly 0,2,0,2+q,3,2+q,3,2 @2; poly 3,2,3,2+q,3+p,2+q,3+p,2 @3; text 1.5,1,'u × v'
- **Thương**: $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.
  ~ Tiền mỗi người bằng quỹ chia số người. Quỹ tăng thì mỗi người thêm, số người tăng thì mỗi người bớt. Vì thế có dấu trừ.
  > u'v | tử tăng làm thương tăng
  > uv' | mẫu tăng làm thương giảm
  > v^2 | chia cho bình phương mẫu
  + p=5[0..20] q=1[0..4]
  = \frac{[[p]]\cdot4-100\cdot[[q]]}{4^2}=[[(4*p-100*q)/16]] | quỹ 100 tăng $[[p]]$, có 4 người, thêm $[[q]]$ người mỗi năm
- **Lượng giác**: $(\sin x)'=\cos x$; $(\cos x)'=-\sin x$; $(\tan x)'=\sec^2x$; $(\sec x)'=\sec x\tan x$; $(\cot x)'=-\csc^2x$; $(\csc x)'=-\csc x\cot x$.
  ~ Đu quay lên nhanh nhất khi đi ngang trục, và đứng yên một khắc khi ở đỉnh. Độ dốc của $\sin$ chính là $\cos$.
  > \cos x | tốc độ đi lên của $\sin$
  > -\sin x | $\cos$ bắt đầu từ đỉnh nên đi xuống
  > \sec^2x | $\tan$ luôn đi lên
  + x=0.8[0..6.2/0.1]
  = \sin[[x]]=[[sin(x)]],\ \text{dốc}=\cos[[x]]=[[cos(x)]] | độ dốc của đường trắng là độ cao đường vàng
  # 0..6.3 -1.6..1.6 [x|]: curve sin(x); curve cos(x) @1; line x-0.8,sin(x)-0.8*cos(x),x+0.8,sin(x)+0.8*cos(x) @2; dot x,sin(x) @2; dot x,cos(x) @1
# Ví dụ
**Đề.** Tính đạo hàm của $y=\dfrac{x^2\sin x}{x+1}$ tại $x=0$ và nói về độ dốc ở đó.

**Bước 1.** Tử $u=x^2\sin x$ là tích: $u'=2x\sin x+x^2\cos x$.

**Bước 2.** Mẫu $v=x+1$, $v'=1$.

**Bước 3.** $y'=\dfrac{(2x\sin x+x^2\cos x)(x+1)-x^2\sin x}{(x+1)^2}$.

**Bước 4.** Tại $x=0$: mọi số hạng ở tử bằng 0, nên $y'(0)=0$. Đồ thị nằm ngang khi đi qua gốc.
# Ngoài đời
Doanh thu bằng giá nhân số lượng: $R=p\,q$. Quy tắc tích cho $R'=p'q+pq'$. Quán bán 200 ly giá 30 nghìn, đang tăng giá 1 nghìn mỗi tuần và mất 5 khách mỗi tuần. Doanh thu đổi $1\cdot200+30\cdot(-5)=50$ nghìn mỗi tuần: vẫn đang tăng.
# Lỗi hay gặp
- Viết $(uv)'=u'v'$. Thử $x\cdot x$: được 1, trong khi đúng là $2x$.
- Đảo tử số trong quy tắc thương làm sai dấu.
- Quên dấu trừ của $(\cos x)'$.
- Dùng quy tắc lũy thừa cho $2^x$. Ẩn nằm trên mũ thì là hàm mũ, có quy tắc riêng.
# Câu hỏi
? 1 a=2..5 b=-6..6!0 c=-9..9!0 t=-2..3
Cho $f(x)=[[a]]x^3 [[+b]]x^2 [[+c]]x$. Tính $f'([[t]])$.
= 3*a*t*t+2*b*t+c
v: D(x=>a*x**3+b*x*x+c*x,t)
k: Làm từng số hạng: $(x^n)'=nx^{n-1}$.
s: $f'(x)=[[3*a]]x^2 [[+2*b]]x [[+c]]$. Thay $x=[[t]]$: $[[3*a*t*t+2*b*t+c]]$.
? 1 a=2..8 t=1|4|9
Cho $f(x)=[[a]]\sqrt x$. Tính $f'([[t]])$.
= a/(2*sqrt(t))
v: D(x=>a*sqrt(x),t)
k: $\sqrt x=x^{1/2}$, đạo hàm là $\dfrac1{2\sqrt x}$.
s: $f'(x)=\dfrac{[[a]]}{2\sqrt x}$. Tại $[[t]]$: $\dfrac{[[a]]}{[[2*sqrt(t)]]}\approx[[a/(2*sqrt(t))]]$.
? 2 u=-4..5 p=-4..4!0 v=-3..5 q=-4..4!0
Biết $f(2)=[[u]]$, $f'(2)=[[p]]$, $g(2)=[[v]]$, $g'(2)=[[q]]$. Tính $(fg)'(2)$.
= p*v+u*q
v: D(x=>(u+p*(x-2))*(v+q*(x-2)),2)
k: Quy tắc tích: $(fg)'=f'g+fg'$.
s: $([[p]])([[v]])+([[u]])([[q]])=[[p*v+u*q]]$.
? 2 a=1..5 b=1..5 t=0..3
Cho $f(x)=\dfrac{[[a]]x}{x^2+[[b]]}$. Tính $f'([[t]])$.
= a*(b-t*t)/(t*t+b)**2
v: D(x=>a*x/(x*x+b),t)
k: Quy tắc thương: $\dfrac{u'v-uv'}{v^2}$.
s: $f'(x)=\dfrac{[[a]](x^2+[[b]])-[[a]]x\cdot2x}{(x^2+[[b]])^2}=\dfrac{[[a]]([[b]]-x^2)}{(x^2+[[b]])^2}$. Tại $[[t]]$: $\approx[[a*(b-t*t)/(t*t+b)**2]]$.
? 2
Đạo hàm của $x\cos x$ là gì?
* $\cos x-x\sin x$
- $\cos x+x\sin x$
- $-\sin x$
- $1-\sin x$
v: near(D(x=>x*cos(x),0.7),cos(0.7)-0.7*sin(0.7))
k: Quy tắc tích, và $(\cos x)'=-\sin x$.
s: $1\cdot\cos x+x\cdot(-\sin x)=\cos x-x\sin x$.
? 3 n=21..60 r:=[0,1,0,-1][n%4]
Đạo hàm bậc $[[n]]$ của $\sin x$ tại $x=0$ bằng bao nhiêu?
= r
v: round(sin(n*pi/2))
k: Đạo hàm của sin lặp lại sau mỗi 4 lần.
s: $[[n]]$ chia 4 dư $[[n%4]]$. Dư 0: $\sin$; dư 1: $\cos$; dư 2: $-\sin$; dư 3: $-\cos$. Tại 0 được $[[r]]$.
? 3 a=1..4 c=1..9
Parabol $y=[[a]]x^2+[[c]]$ có một tiếp tuyến đi qua gốc tọa độ, tiếp xúc tại điểm có $x>0$. Tìm $x$ đó.
= sqrt(c/a)
v: root(x=>a*x*x+c-x*D(t=>a*t*t+c,x),0.01,20)
k: Tiếp tuyến tại $t$ đi qua gốc khi $f(t)=t\,f'(t)$.
s: $[[a]]t^2+[[c]]=t\cdot[[2*a]]t$, nên $[[a]]t^2=[[c]]$ và $t=\sqrt{\dfrac{[[c]]}{[[a]]}}\approx[[sqrt(c/a)]]$.
