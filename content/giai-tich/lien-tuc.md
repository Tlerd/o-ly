time: 20
# Hình dung
Vẽ một đường mà không nhấc bút lên khỏi giấy: đó là hàm liên tục.
Chỗ nào phải nhấc bút thì chỗ đó đứt. Có ba kiểu đứt: thủng một lỗ, nhảy bậc, và vọt lên trời.
@sim graph {"title":"Kéo k để nối liền hai mảnh","f":["(x^2 + 1) (1 - sign(x-1))/2 + (k x) (1 + sign(x-1))/2"],"params":{"k":["Hệ số k",0,4,0.1,1]},"view":[-2,4,-1,7],"x":1.5}
# Bài giảng
### Ba điều kiện
Hàm $f$ **liên tục tại $a$** khi:
1. $f(a)$ có nghĩa.
2. $\displaystyle\lim_{x\to a}f(x)$ tồn tại.
3. Hai số đó bằng nhau.

Nói gọn: nơi bạn đang đi tới đúng là nơi bạn sẽ đến.

### Ba kiểu gián đoạn
- **Khử được** (thủng lỗ): giới hạn có, nhưng $f(a)$ thiếu hoặc sai. Vá một điểm là xong.
- **Nhảy**: hai giới hạn một phía là hai số khác nhau. Không vá được.
- **Vô cực**: ít nhất một phía vọt ra $\pm\infty$, như $\frac1x$ tại 0.

### Hàm nào liên tục
Đa thức liên tục khắp nơi. Phân thức, căn, sin, cos, mũ, logarit liên tục trên tập xác định của chúng. Cộng, trừ, nhân, hợp các hàm liên tục vẫn liên tục. Chia cũng vậy, trừ chỗ mẫu bằng 0.
Vì thế, với các hàm này, tính giới hạn tại điểm thuộc tập xác định chỉ là thay số.

### Định lý giá trị trung gian
Sáng nay trời 20 °C, trưa 32 °C. Chắc chắn có lúc trời đúng 27 °C, vì nhiệt độ không nhảy cóc.
Nếu $f$ liên tục trên $[a;b]$ và $z$ nằm giữa $f(a)$ và $f(b)$, thì có $c$ trong $[a;b]$ để $f(c)=z$.
Dùng nhiều nhất để **chứng minh có nghiệm**: nếu $f(a)$ và $f(b)$ trái dấu, đồ thị phải cắt trục hoành ở giữa.

### Chia đôi để tìm nghiệm
Thử điểm giữa. Nửa nào có hai đầu trái dấu thì giữ lại. Mỗi bước, khoảng chứa nghiệm ngắn đi một nửa. Mười bước thu nhỏ khoảng 1024 lần.
# Công thức
- **Liên tục tại $a$**: $\displaystyle\lim_{x\to a}f(x)=f(a)$.
  ~ Vẽ đường mà không nhấc bút. Nơi bạn đang tiến tới cũng là nơi có mực.
  > \lim_{x\to a}f(x) | nơi đang tiến tới
  > f(a) | nơi thật sự có mực
  + c=2[0..4/0.5]
  = \lim=2,\ f(1)=[[c]] | hai số bằng nhau thì liền nét
  # -1..3 0..4.5 [x|f]: curve x+1; circle 1,2,0.07 @2; dot 1,c @1
- **Liên tục phải**: $\displaystyle\lim_{x\to a^+}f(x)=f(a)$. **Trái**: tương tự với $a^-$.
  ~ Giá gửi xe nhảy bậc: đúng 2 giờ thì tính giá mới hay cũ? Một phía liền nét, phía kia bị nhảy.
  > x\to a^+ | chỉ nhìn từ bên phải
  > f(a) | giá trị đúng tại điểm đó
  + t=2[0..4/0.5]
  = f([[t]])=[[5+5*floor(t/2)]] | nghìn đồng; tại $t=2$ đã tính giá mới
  # 0..5 0..18 [giờ|nghìn]: line 0,5,2,5; line 2,10,4,10; line 4,15,5,15; dot 2,10,4,15 @2; dot t,5+5*floor(t/2) @1
- **Giá trị trung gian**: $f$ liên tục và $f(a)f(b)<0$ thì có nghiệm trong $(a;b)$.
  ~ Sáng ở chân núi, chiều ở đỉnh. Đi liền một mạch thì phải có lúc ở đúng lưng chừng.
  > f(a)f(b)<0 | một đầu dưới 0, một đầu trên 0
  > (a;b) | chỗ cắt trục nằm trong đoạn này
  + c=2[-3..6]
  = f(0)=[[-c-1]],\ f(3)=[[26-c]] | với $f=x^3-1[[+(-c)]]$, trái dấu nên có nghiệm
  # 0..3 -10..30 [x|f]: curve x**3-1-c; dot 0,-1-c @1; dot 3,26-c @2; dot cbrt(1+c),0 @3
- **Chia đôi**: sau $n$ bước, khoảng còn dài $\dfrac{b-a}{2^n}$.
  ~ Đoán số từ 1 tới 100: hỏi "lớn hơn 50 không?" thì bỏ được một nửa. Mỗi câu hỏi lại bỏ một nửa.
  > b-a | khoảng ban đầu
  > 2^n | mỗi bước chia đôi, $n$ bước
  + n=5[0..12]
  = \frac{100}{2^{[[n]]}}=[[100/2**n]] | khoảng còn lại sau $[[n]]$ câu hỏi
  # 0..12 0..105 [bước|còn lại]: bars 100/2**k, 0, 12; dots 100/2**k, n, n @1
# Ví dụ
**Đề.** Chứng minh $x^3+x-1=0$ có nghiệm trong $(0;1)$, rồi thu hẹp hai bước.

**Bước 1.** $f(x)=x^3+x-1$ là đa thức nên liên tục. $f(0)=-1<0$, $f(1)=1>0$. Vậy có nghiệm.

**Bước 2.** $f(0.5)=-0.375<0$: nghiệm nằm trong $(0.5;1)$.

**Bước 3.** $f(0.75)\approx0.17>0$: nghiệm nằm trong $(0.5;0.75)$.

Nghiệm thật là khoảng $0.682$.
# Ngoài đời
Giá cước gửi hàng theo nấc cân nặng là hàm nhảy bậc. Gói 499 g và gói 501 g có thể chênh nhau cả chục nghìn đồng. Biết chỗ nhảy giúp bạn đóng gói khôn hơn.
Bàn bốn chân bị cập kênh trên nền gồ ghề? Với bàn vuông và nền đủ thoải, chỉ cần xoay bàn dưới 90 độ là có vị trí đứng vững. Chứng minh dùng định lý giá trị trung gian.
# Lỗi hay gặp
- Dùng định lý giá trị trung gian khi hàm không liên tục. $\frac1x$ đổi dấu trên $[-1;1]$ mà không có nghiệm.
- Kết luận **không** có nghiệm khi hai đầu cùng dấu. Đồ thị có thể xuống rồi lên lại.
- Nghĩ định lý cho biết nghiệm ở đâu hoặc có mấy nghiệm. Nó chỉ nói "có ít nhất một".
- Quên kiểm tra $f(a)$ có nghĩa.
# Câu hỏi
? 1 a=1..5 b=1..6
Tìm $k$ để $f(x)=\begin{cases}x^2+[[b]],&x\le[[a]]\\kx,&x>[[a]]\end{cases}$ liên tục tại $x=[[a]]$.
= (a*a+b)/a
v: root(k=>lim(x=>k*x,a,1)-(a*a+b),-100,100)
k: Liên tục khi hai mảnh gặp nhau: giới hạn trái, giới hạn phải và giá trị bằng nhau.
s: $[[a]]k=[[a*a+b]]$, nên $k=\dfrac{[[a*a+b]]}{[[a]]}\approx[[(a*a+b)/a]]$.
? 1 a=1..5
Hàm $f(x)=\dfrac{x^2-[[a*a]]}{x-[[a]]}$ có kiểu gián đoạn nào tại $x=[[a]]$?
* Khử được
- Nhảy
- Vô cực
- Không gián đoạn
v: near(lim(x=>(x*x-a*a)/(x-a),a),2*a)
k: Giới hạn tồn tại nhưng hàm không có nghĩa tại điểm đó thì chỉ thủng một lỗ.
s: Rút gọn được $x+[[a]]$, giới hạn là $[[2*a]]$. Đặt $f([[a]])=[[2*a]]$ là vá xong.
? 2 a=2..7
Cần đặt $f(0)$ bằng bao nhiêu để $f(x)=\dfrac{\sin[[a]]x}{x}$ liên tục tại $0$?
= a
v: lim(x=>sin(a*x)/x,0)
k: Vá lỗ bằng cách cho $f(a)$ bằng giới hạn.
s: $\dfrac{\sin[[a]]x}{x}=[[a]]\cdot\dfrac{\sin[[a]]x}{[[a]]x}\to[[a]]$.
? 2 c=3..20!10
Định lý giá trị trung gian cho biết $x^3+x=[[c]]$ có nghiệm trong khoảng $(n;\ n+1)$ với số nguyên $n$ nào?
= floor(root(x=>x**3+x-c,0,5)+1e-9)
v: range(0,5).filter(n=>n**3+n<=c).at(-1)
k: Tìm hai số nguyên liên tiếp mà hàm nằm ở hai phía của giá trị cần đạt.
s: $f(x)=x^3+x$ có $f(0)=0$, $f(1)=2$, $f(2)=10$, $f(3)=30$. Số $[[c]]$ nằm giữa $f(n)$ và $f(n+1)$ với $n=[[floor(root(x=>x**3+x-c,0,5)+1e-9)]]$.
? 2 n=4..10
Khoảng ban đầu dài 1. Sau $[[n]]$ bước chia đôi, khoảng chứa nghiệm dài bao nhiêu?
= 1/2**n
v: range(1,n).reduce(x=>x/2,1)
k: Mỗi bước chia đôi làm khoảng ngắn còn một nửa.
s: $\dfrac1{2^{[[n]]}}=\dfrac1{[[2**n]]}\approx[[1/2**n]]$.
? 3 a=1..4 p=1..4
Tìm $m$ và $n$ để $f(x)=\begin{cases}[[p]],&x\le0\\mx+n,&0<x<[[a]]\\[[p+3*a]],&x\ge[[a]]\end{cases}$ liên tục khắp nơi.
= 3 ; p
l: $m$ ; $n$
v: solve([[0,1],[a,1]],[p,p+3*a])
k: Mỗi chỗ nối cho một phương trình.
s: Tại 0: $n=[[p]]$. Tại $[[a]]$: $[[a]]m+[[p]]=[[p+3*a]]$, nên $m=3$.
? 3
$f$ liên tục trên $[0;2]$, $f(0)=1$, $f(1)=-1$, $f(2)=3$. Câu nào chắc chắn đúng?
* Phương trình $f(x)=0$ có ít nhất hai nghiệm trong $(0;2)$
- Phương trình $f(x)=0$ có đúng hai nghiệm
- $f$ không nhận giá trị 4
- Phương trình $f(x)=0$ có đúng một nghiệm
k: Áp dụng định lý giá trị trung gian cho từng đoạn có hai đầu trái dấu.
s: Đổi dấu trên $(0;1)$ cho một nghiệm, đổi dấu trên $(1;2)$ cho nghiệm nữa. Có thể nhiều hơn hai, nên không nói "đúng hai".
