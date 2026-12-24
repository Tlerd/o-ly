time: 25
# Hình dung
Biết tốc độ của xe ở mọi lúc, hỏi xe đang ở đâu? Phải làm ngược lại phép đạo hàm. Nhưng còn thiếu một điều: xe **xuất phát** từ đâu? Hai xe chạy y hệt nhau mà xuất phát khác chỗ thì luôn cách nhau một đoạn cố định. Đoạn đó là hằng số $C$.
@sim graph {"f":["x^2/2 + C","x"],"names":["Nguyên hàm F","Hàm f"],"params":{"C":["Hằng số C",-3,3,0.1,1]},"view":[-4,4,-4,6],"title":"Đẩy C: cả đường dịch lên xuống, độ dốc không đổi"}
# Bài giảng
### Định nghĩa
$F$ là nguyên hàm của $f$ nếu $F'=f$. Nếu $F$ là một nguyên hàm thì **mọi** nguyên hàm là $F+C$. Lý do nằm ở định lý giá trị trung bình: hàm có đạo hàm bằng 0 thì là hằng số.
$$\int f(x)\,dx=F(x)+C$$

### Đọc ngược bảng đạo hàm
$(x^3)'=3x^2$ nên $\int x^2dx=\dfrac{x^3}3+C$. Mũ tăng 1, rồi chia cho mũ mới. Trường hợp $x^{-1}$ không chia cho 0 được, và đáp án là $\ln|x|$.

### Bài toán giá trị đầu
Biết $f'$ và một giá trị của $f$, ta tìm được $C$. Đây là phương trình vi phân đơn giản nhất.

### Vật rơi
Gia tốc $-9.8$. Nguyên hàm một lần ra vận tốc: $v=-9.8t+v_0$. Lần nữa ra độ cao: $h=-4.9t^2+v_0t+h_0$. Hai hằng số là hai câu hỏi: ném nhanh cỡ nào, và từ đâu.

### Luôn thử lại
Lấy đạo hàm đáp án. Ra lại đề là đúng. Mất 5 giây.
# Công thức
- $\displaystyle\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$, $n\ne-1$; $\displaystyle\int\dfrac{dx}x=\ln|x|+C$.
  ~ Xem phim tua ngược. Đạo hàm hạ số mũ xuống và nhân ra trước, nên đi ngược thì nâng số mũ lên và chia.
  > x^{n+1} | nâng số mũ lên 1
  > n+1 | chia cho số mũ mới
  > +C | không biết lúc đầu xuất phát ở đâu
  > \ln|x| | trường hợp riêng $n=-1$, vì không chia được cho 0
  + n=2[0..5] C=0[-2..2]
  = \left(\frac{x^{[[n+1]]}}{[[n+1]]}\right)'=x^{[[n]]} | thử lại bằng đạo hàm
  # -1.5..1.8 -3..4 [x|]: curve x**n @2; curve x**(n+1)/(n+1)+C @1
- $\displaystyle\int e^x\,dx=e^x+C$; $\displaystyle\int\cos x\,dx=\sin x+C$; $\displaystyle\int\sin x\,dx=-\cos x+C$.
  ~ Hỏi ngược: cái gì có tốc độ là $\cos x$? Bảng đạo hàm đọc từ phải sang trái.
  > e^x | tốc độ bằng chính nó, nên ngược lại cũng thế
  > \sin x+C | thứ có độ dốc là $\cos x$
  > -\cos x | nhớ dấu trừ, vì $(\cos x)'=-\sin x$
  + x=1[0..6.2/0.1]
  = (\sin x)'=\cos[[x]]=[[cos(x)]] | độ dốc đường vàng bằng độ cao đường xanh
  # 0..6.3 -1.6..1.6 [x|]: curve cos(x) @2; curve sin(x) @1; line x-0.7,sin(x)-0.7*cos(x),x+0.7,sin(x)+0.7*cos(x) @3
- $\displaystyle\int\sec^2x\,dx=\tan x+C$; $\displaystyle\int\dfrac{dx}{1+x^2}=\arctan x+C$.
  ~ Có những hình nhìn khó mà nguyên hàm lại là góc quen thuộc. Hai dạng này cứ gặp là nhận mặt.
  > \tan x+C | thứ có độ dốc là $\sec^2x$
  > \arctan x+C | thứ có độ dốc là $\frac1{1+x^2}$
  + b=1[0..5/0.5]
  = \int_0^{[[b]]}\frac{dx}{1+x^2}=\arctan[[b]]=[[atan(b)]] | diện tích phần tô
  # -1..5 -0.2..1.2 [x|]: area 1/(1+x*x), 0, b @1; curve 1/(1+x*x)
- **Tuyến tính**: $\displaystyle\int(af+bg)\,dx=a\int f\,dx+b\int g\,dx$.
  ~ Tính tổng quãng đường của hai xe: tính riêng từng xe rồi cộng. Xe nào đi gấp đôi thì nhân đôi.
  > a\int f\,dx | phần của $f$
  > b\int g\,dx | phần của $g$
  + a=3[-3..5] b=2[-3..5]
  = \int([[a]]x^2[[+b]]x)dx=[[a/3]]x^3[[+b/2]]x^2+C | mỗi phần một nguyên hàm
# Ví dụ
**Đề.** Ném bóng thẳng lên từ độ cao 2 m với vận tốc 14 m/s. Bóng lên cao nhất bao nhiêu? (Lấy $g=9.8$.)

**Bước 1.** $v=-9.8t+14$. Bằng 0 tại $t\approx1.43$ s.

**Bước 2.** $h=-4.9t^2+14t+2$.

**Bước 3.** $h(1.43)=-10+20+2=12$ m.
# Ngoài đời
Điện thoại của bạn đếm bước và đoán hướng đi bằng cảm biến **gia tốc**. Nó lấy nguyên hàm hai lần để ra vị trí. Sai số nhỏ ở gia tốc cũng bị cộng dồn hai lần, nên chỉ vài phút là lệch xa. Vì vậy điện thoại vẫn phải hỏi lại GPS để đặt lại hằng số $C$.
# Lỗi hay gặp
- Quên $+C$.
- Viết $\int fg=\int f\cdot\int g$. Không có quy tắc đó.
- Áp công thức lũy thừa cho $\int\frac1xdx$.
- Sai dấu: $\int\sin x\,dx=-\cos x+C$.
# Câu hỏi
? 1 a=2..9 n=2..5 c=1..6
$F$ là nguyên hàm của $f(x)=[[a*(n+1)]]x^{[[n]]}$ và $F(0)=[[c]]$. Tính $F(1)$.
= a+c
v: c+I(x=>a*(n+1)*x**n,0,1)
k: Mũ tăng 1 rồi chia cho mũ mới. Dùng giá trị đầu tìm $C$.
s: $F(x)=[[a]]x^{[[n+1]]}+[[c]]$, nên $F(1)=[[a+c]]$.
? 1
Nguyên hàm của $\dfrac1{x^2}$ là gì?
* $-\dfrac1x+C$
- $\ln x^2+C$
- $-\dfrac2{x^3}+C$
- $\dfrac1x+C$
v: near(D(x=>-1/x,2),0.25)
k: $\dfrac1{x^2}=x^{-2}$.
s: $\dfrac{x^{-1}}{-1}=-\dfrac1x$. Thử lại: đạo hàm của $-x^{-1}$ là $x^{-2}$.
? 2 a=1..5 b=1..5 c=-3..3
$f'(x)=[[a]]e^x+[[b]]\cos x$ và $f(0)=[[c]]$. Tính $f(1)$.
= a*E+b*sin(1)+c-a
v: ode(x=>a*exp(x)+b*cos(x),0,c,1)
k: Lấy nguyên hàm từng số hạng rồi tìm $C$ từ $f(0)$.
s: $f=[[a]]e^x+[[b]]\sin x+C$, $C=[[c]]-[[a]]=[[c-a]]$. $f(1)\approx[[a*E+b*sin(1)+c-a]]$.
? 2 v=10|15|20|25 h=0..5
Ném vật thẳng lên từ độ cao $[[h]]$ m với vận tốc $[[v]]$ m/s, $g=9.8$. Tính độ cao lớn nhất.
= h+v*v/19.6
u: m
v: max(t=>h+v*t-4.9*t*t,0,6)
k: Đỉnh ở chỗ vận tốc bằng 0.
s: $t=\dfrac{[[v]]}{9.8}$. $h=[[h]]+\dfrac{[[v*v]]}{19.6}\approx[[h+v*v/19.6]]$ m.
? 2 a=1..4 k=2..6
$f'(x)=\dfrac{[[k]]}x$ với $x>0$, và $f(1)=[[a]]$. Tính $f(e^2)$.
= a+2*k
v: a+I(x=>k/x,1,E*E)
k: $\int\frac1x\,dx=\ln|x|+C$.
s: $f=[[k]]\ln x+[[a]]$. $\ln e^2=2$, nên $f=[[2*k]]+[[a]]=[[a+2*k]]$.
? 3 a=2..6 p=1..4 q=-3..3
$f''(x)=[[6*a]]x$, $f(0)=[[q]]$, $f(1)=[[q+a+p]]$. Tính $f'(0)$.
= p
v: root(m=>ode((x,y)=>[y[1],6*a*x],0,[q,m],1,50)[0]-(q+a+p),-50,50)
k: Nguyên hàm hai lần cho hai hằng số, cần hai điều kiện.
s: $f=[[a]]x^3+C_1x+C_2$. $C_2=[[q]]$. $f(1)=[[a]]+C_1+([[q]])=[[q+a+p]]$ cho $C_1=[[p]]$.
? 3 v=20|25|30 d=5|8|10
Xe chạy $[[v]]$ m/s thì phanh, gia tốc không đổi $-[[d]]$ m/s². Xe đi thêm bao nhiêu mét rồi dừng?
= v*v/(2*d)
u: m
v: I(t=>v-d*t,0,v/d)
k: $v(t)=v_0-dt$, dừng khi $v=0$.
s: $t=\dfrac{[[v]]}{[[d]]}$. $s=\dfrac{v_0^2}{2d}=\dfrac{[[v*v]]}{[[2*d]]}=[[v*v/(2*d)]]$ m. Tốc độ gấp đôi, quãng phanh gấp bốn.
