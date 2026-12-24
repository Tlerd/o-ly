time: 25
# Hình dung
Trò domino: mỗi quân đổ theo quy tắc từ vài quân ngay trước. Biết vài quân đầu là biết cả hàng. Dãy truy hồi và phương trình vi phân đều như vậy: **vài giá trị đầu quyết định tất cả**. Vì thế tập nghiệm có số chiều hữu hạn, đúng bằng số giá trị đầu cần biết.
@sim graph {"f":["2^x","(-1)^floor(x+0.5)","2^x + (-1)^floor(x+0.5)"],"names":["2ⁿ","(−1)ⁿ","tổng"],"view":[-0.5,5.5,-3,34],"title":"Trộn hai nghiệm cơ sở được mọi nghiệm"}
# Bài giảng
### Phương trình vi phân bậc n
$f^{(n)}+a_{n-1}f^{(n-1)}+\dots+a_0f=0$. Tập nghiệm là nhân của một ánh xạ tuyến tính, và có chiều đúng bằng $n$. Vì vậy tìm được $n$ nghiệm độc lập là xong.

### Truy hồi tuyến tính
$x_{n+k}=r_0x_n+\dots+r_{k-1}x_{n+k-1}$. Tập dãy thỏa mãn có chiều $k$, vì $k$ số đầu quyết định phần còn lại.

### Cùng một chiêu
Vi phân: thử $e^{\lambda x}$. Truy hồi: thử $\lambda^n$. Cả hai cho cùng loại phương trình đặc trưng.
- $k$ nghiệm phân biệt: $\lambda_1^n,\dots,\lambda_k^n$ là cơ sở.
- Nghiệm lặp $m$ lần: $\lambda^n,\ n\lambda^n,\ \dots,\ n^{m-1}\lambda^n$.

### Toán tử dịch
Gọi $S$ là phép "bỏ số đầu, dồn lên". Truy hồi viết thành $p(S)x=0$. Phân tích $p$ thành nhân tử cũng là phân tích bài toán, y như với toán tử đạo hàm $D$.
# Công thức
- **Truy hồi bậc 2**: $x_{n+2}=ax_{n+1}+bx_n\to\lambda^2=a\lambda+b$.
  ~ Đoán mỗi bước nhân cùng một số $\lambda$. Thế $\lambda^n$ vào rồi chia bớt thì chỉ còn phương trình bậc hai.
  > x_{n+2} | thành $\lambda^2$
  > ax_{n+1} | thành $a\lambda$
  > bx_n | thành $b$
  + a=3[1..6] b=4[1..6]
  = \lambda^2-[[a]]\lambda-[[b]]=0:\ \lambda=[[(a+sqrt(a*a+4*b))/2]],\ [[(a-sqrt(a*a+4*b))/2]] | hai cách tăng
- **Phân biệt**: $x_n=c_1\lambda_1^n+c_2\lambda_2^n$; **kép**: $x_n=(c_1+c_2n)\lambda^n$.
  ~ Hai nghiệm khác nhau là hai người chạy khác tốc độ. Trùng nhau thì cần thêm người thứ hai chạy kiểu khác, nhân thêm $n$.
  > c_1\lambda_1^n+c_2\lambda_2^n | hai tốc độ khác nhau
  > c_1+c_2n | hai tốc độ trùng nhau thì thêm $n$
  + n=4[0..10]
  = (1+[[n]])\cdot2^{[[n]]}=[[(1+n)*2**n]] | với $x_{n+2}=4x_{n+1}-4x_n$, $x_0=1$, $x_1=4$
- **Fibonacci**: $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$, $\varphi=\dfrac{1+\sqrt5}2$.
  ~ Thỏ đẻ theo dãy 1, 1, 2, 3, 5, 8. Công thức đầy căn 5 mà lúc nào cũng ra số nguyên.
  > \varphi^n | phần lớn dần, mỗi bước nhân 1.618
  > \psi^n | phần tắt dần về 0
  > \sqrt5 | chỉnh cho đúng lúc đầu
  + n=10[1..20]
  = \frac{\varphi^{[[n]]}}{\sqrt5}=[[((1+sqrt(5))/2)**n/sqrt(5)]] | bỏ phần nhỏ
  = F_{[[n]]}=[[Math.round(((1+sqrt(5))/2)**n/sqrt(5))]] | làm tròn là đúng
- **Số chiều** của tập nghiệm bằng bậc.
  ~ Muốn chạy dãy "mỗi số bằng tổng hai số trước" thì phải cho trước đúng 2 số. Mỗi số cho trước là một núm vặn.
  > Số chiều | số núm vặn
  > bậc | nhìn lại bao nhiêu bước
  + a=1[0..5] b=1[0..5]
  = [[a]],\ [[b]],\ [[a+b]],\ [[a+2*b]],\ [[2*a+3*b]],\dots | cho 2 số đầu là xong cả dãy
# Ví dụ
**Đề.** $x_{n+2}=x_{n+1}+6x_n$, $x_0=0$, $x_1=5$. Tìm $x_n$.

**Bước 1.** $\lambda^2-\lambda-6=0$: $\lambda=3$, $\lambda=-2$.

**Bước 2.** $c_1+c_2=0$, $3c_1-2c_2=5$: $c_1=1$, $c_2=-1$.

**Bước 3.** $x_n=3^n-(-2)^n$. Thử $x_2=9-4=5$ và $5+6\cdot0=5$, đúng.
# Ngoài đời
Có bao nhiêu cách leo cầu thang $n$ bậc nếu mỗi bước được 1 hoặc 2 bậc? Bước cuối là 1 hoặc 2, nên $x_n=x_{n-1}+x_{n-2}$: dãy Fibonacci! Leo 30 bậc có 1 346 269 cách. Không ai đếm nổi bằng tay, nhưng công thức cho ngay, và cho biết số cách tăng khoảng 1.618 lần mỗi bậc.
# Lỗi hay gặp
- Nghiệm kép mà quên nhân thêm $n$.
- Lẫn dấu khi chuyển vế: $x_{n+2}=ax_{n+1}+bx_n$ cho $\lambda^2-a\lambda-b=0$.
- Bắt đầu đếm từ $n=1$ nhưng dùng công thức từ $n=0$.
- Dùng $e^{\lambda n}$ thay cho $\lambda^n$.
# Câu hỏi
? 1 k=2..6
Tập các dãy thỏa một truy hồi tuyến tính thuần nhất bậc $[[k]]$ có số chiều bao nhiêu?
= k
v: rank(eye(k))
k: $k$ giá trị đầu quyết định cả dãy.
s: Mỗi giá trị đầu là một tọa độ tự do.
? 1 p=2..5 q=-4..-1
$x_{n+2}=[[p+q]]x_{n+1} [[+(-p*q)]]x_n$. Tìm hai giá trị $\lambda$, số lớn trước.
if: p+q!=0&&p+q!=1
= p ; q
l: $\lambda_1$ ; $\lambda_2$
v: eig([[0,1],[-p*q,p+q]])
k: Thử $x_n=\lambda^n$.
s: $\lambda^2-([[p+q]])\lambda-[[-p*q]]=(\lambda-[[p]])(\lambda+[[-q]])=0$.
? 2 p=2..4 q=-3..-1 a=1..3 b=1..3 n=4..6
$x_n=c_1\cdot[[p]]^n+c_2\cdot([[q]])^n$ với $x_0=[[a+b]]$, $x_1=[[a*p+b*q]]$. Tính $x_{[[n]]}$.
= a*p**n+b*q**n
v: mv(mpow([[0,1],[-p*q,p+q]],n),[a+b,a*p+b*q])[0]
k: Tìm $c_1,c_2$ từ hai giá trị đầu.
s: $c_1+c_2=[[a+b]]$, $[[p]]c_1 [[+q]]c_2=[[a*p+b*q]]$ cho $c_1=[[a]]$, $c_2=[[b]]$. $x_{[[n]]}=[[a*p**n+b*q**n]]$.
? 2 r=2..3 a=1..3 b=1..3 n=3..5
$x_{n+2}=[[2*r]]x_{n+1}-[[r*r]]x_n$, $x_0=[[a]]$, $x_1=[[r*(a+b)]]$. Tính $x_{[[n]]}$.
= (a+b*n)*r**n
v: mv(mpow([[0,1],[-r*r,2*r]],n),[a,r*(a+b)])[0]
k: Nghiệm kép: $x_n=(c_1+c_2n)\lambda^n$.
s: $\lambda=[[r]]$ kép. $c_1=[[a]]$, $[[r]](c_1+c_2)=[[r*(a+b)]]$ nên $c_2=[[b]]$. $x_{[[n]]}=[[a+b*n]]\cdot[[r**n]]=[[(a+b*n)*r**n]]$.
? 2 n=6..12 x:=mpow([[1,1],[1,0]],n)[0][0]
Leo $[[n]]$ bậc thang, mỗi bước 1 hoặc 2 bậc. Có bao nhiêu cách?
= x
v: S(k=>C(n-k,k),0,floor(n/2))
k: $x_n=x_{n-1}+x_{n-2}$, $x_1=1$, $x_2=2$.
s: Cộng dần: $1,2,3,5,8,\dots$ tới $x_{[[n]]}=[[x]]$.
? 2
Nghiệm tổng quát của $f'''-f'=0$ là
* $c_1+c_2e^x+c_3e^{-x}$
- $c_1e^x+c_2e^{-x}$
- $c_1+c_2x+c_3e^x$
- $c_1+c_2\cos x+c_3\sin x$
v: near(D(x=>D2(t=>exp(-t),x),0.3)-D(x=>exp(-x),0.3),0,1e-3)
k: $\lambda^3-\lambda=0$, và tập nghiệm có chiều 3.
s: $\lambda=0,1,-1$. Nghiệm ứng với 0 là hằng số. Đáp án thứ hai chỉ có chiều 2.
? 3 a=1..4 b=1..3
$f'''-[[a]]f''=0$, $f(0)=0$, $f'(0)=[[b]]$, $f''(0)=[[a*a]]$. Tính $f(1)$.
= exp(a)-1+(b-a)
v: ode((x,y)=>[y[1],y[2],a*y[2]],0,[0,b,a*a],1)[0]
k: $\lambda=0$ kép và $\lambda=a$: $f=c_1+c_2x+c_3e^{ax}$.
s: $f''(0)=[[a*a]]c_3$ nên $c_3=1$. $f(0)=0$: $c_1=-1$. $f'(0)=c_2+[[a]]=[[b]]$: $c_2=[[b-a]]$. $f(1)\approx[[exp(a)-1+(b-a)]]$.
