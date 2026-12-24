time: 25
# Hình dung
Tiến 1 bước, lùi nửa bước, tiến một phần ba, lùi một phần tư. Bạn dao động quanh một chỗ, mỗi lần hẹp hơn, và dừng lại. Dấu **đan xen** giúp hội tụ, kể cả khi các bước cộng thẳng thì đi ra vô cùng.
@sim series {"a":"(-1)^(n+1)/n","y":[-0.7,1.2],"n":12,"title":"1 − 1/2 + 1/3 − … rung quanh ln 2"}
# Bài giảng
### Kiểm tra dấu đan xen
$b_1-b_2+b_3-\dots$ hội tụ nếu $b_n$ **giảm** và **về 0**. Hai điều kiện, đủ cả hai.

### Sai số miễn phí
Tổng thật luôn nằm giữa hai tổng riêng liên tiếp. Vậy sai số nhỏ hơn **số hạng kế tiếp**: $|R_N|\le b_{N+1}$.

### Tuyệt đối và có điều kiện
$\sum|a_n|$ hội tụ: **hội tụ tuyệt đối**, chắc chắn, đổi thứ tự thoải mái. $\sum a_n$ hội tụ mà $\sum|a_n|$ phân kỳ: **có điều kiện**, mong manh. Riemann chứng minh rằng đổi thứ tự các số hạng của chuỗi loại này có thể cho ra **bất kỳ** tổng nào.

### Kiểm tra tỉ số
$\rho=\lim\left|\dfrac{a_{n+1}}{a_n}\right|$. Về lâu dài chuỗi giống chuỗi hình học có công bội $\rho$.
- $\rho<1$: hội tụ tuyệt đối. $\rho>1$: phân kỳ. $\rho=1$: **không biết gì**.

Có giai thừa hoặc $c^n$ thì nghĩ tới tỉ số ngay. Có $(\dots)^n$ thì dùng căn bậc $n$.

### Chọn kiểm tra nào
1. Số hạng có về 0 không? Không thì phân kỳ, xong.
2. Hình học hoặc chuỗi p?
3. Có $n!$, $c^n$: tỉ số. Có mũ $n$ cả cụm: căn.
4. Dấu đan xen: kiểm tra đan dấu.
5. Phân thức: so sánh giới hạn.
# Công thức
- **Đan dấu**: $b_n\downarrow0\Rightarrow\sum(-1)^nb_n$ hội tụ, $|R_N|\le b_{N+1}$.
  ~ Tiến một bước, lùi một bước ngắn hơn, tiến ngắn hơn nữa. Bạn dao động quanh một chỗ, và chỗ đó cách bạn không quá một bước.
  > b_n\downarrow0 | bước ngắn dần về 0
  > (-1)^n | đổi chiều mỗi bước
  > b_{N+1} | sai số không quá bước kế tiếp
  + N=6[1..30]
  = S_{[[N]]}=[[range(1,N).reduce((s,k)=>s+(k%2?1:-1)/k,0)]] | $1-\frac12+\frac13-\dots$, tới $\ln2\approx0.6931$
  = |R|\le\frac1{[[N+1]]}=[[1/(N+1)]] | sai không quá số này
  # 0..30.5 0.4..1.05 [N|tổng]: dots range(1,k).reduce((s,i)=>s+(i%2?1:-1)/i,0), 1, 30 @1; dash 0,0.6931,30.5,0.6931 @2
- **Tỉ số**: $\rho=\lim\left|\dfrac{a_{n+1}}{a_n}\right|$; **căn**: $\rho=\lim\sqrt[n]{|a_n|}$.
  ~ Nhìn xem số sau bằng mấy phần số trước. Về lâu dài mà dưới 1 thì giống ăn bánh từng nửa, tổng dừng lại.
  > \dfrac{a_{n+1}}{a_n} | số sau so với số trước
  > \sqrt[n]{|a_n|} | trung bình mỗi bước nhân mấy
  > \rho | dưới 1 hội tụ, trên 1 phân kỳ, bằng 1 chưa biết
  + x=2[1..5] n=10[1..50]
  = \frac{[[x]]^{n+1}/(n+1)!}{[[x]]^n/n!}=\frac{[[x]]}{[[n+1]]}=[[x/(n+1)]] | với $\frac{[[x]]^n}{n!}$, về 0
- **Tuyệt đối kéo theo hội tụ**: $\sum|a_n|<\infty\Rightarrow\sum a_n$ hội tụ.
  ~ Ví dù chỉ toàn chi, không thu, mà tổng vẫn hữu hạn thì khi có thu bù vào lại càng ổn.
  > |a_n| | bỏ dấu, tính mọi khoản là dương
  > \sum|a_n|<\infty | trường hợp xấu nhất vẫn hữu hạn
  + N=20[1..100]
  = \sum\frac1{n^2}=[[range(1,N).reduce((s,k)=>s+1/k**2,0)]] | bỏ dấu, $[[N]]$ số đầu
  = \sum\frac{(-1)^{n+1}}{n^2}=[[range(1,N).reduce((s,k)=>s+(k%2?1:-1)/k**2,0)]] | có dấu
# Ví dụ
**Đề.** Xét $\displaystyle\sum\frac{2^n}{n!}$.

**Bước 1.** Có giai thừa: tỉ số. $\dfrac{a_{n+1}}{a_n}=\dfrac{2^{n+1}}{(n+1)!}\cdot\dfrac{n!}{2^n}=\dfrac2{n+1}$.

**Bước 2.** $\rho=0<1$.

**Bước 3.** Hội tụ tuyệt đối. Tổng từ $n=0$ chính là $e^2$.
# Ngoài đời
Máy tính cầm tay tính $\sin0.5$ bằng $0.5-\dfrac{0.5^3}6+\dfrac{0.5^5}{120}-\dots$ Chuỗi đan dấu, nên biết ngay sai số nhỏ hơn số hạng kế tiếp. Dừng sau ba số hạng, sai dưới $0.5^7/5040\approx0.0000016$. Biết trước sai số nghĩa là biết khi nào được phép dừng.
# Lỗi hay gặp
- $\rho=1$ mà vẫn kết luận.
- Quên kiểm tra $b_n$ về 0 trong chuỗi đan dấu.
- Rút gọn sai: $\dfrac{(n+1)!}{n!}=n+1$.
- Dùng cận sai số $b_{N+1}$ cho chuỗi không đan dấu.
# Câu hỏi
? 1 a=2..9 b=2..9
Tính $\rho$ của $\displaystyle\sum\frac{n\,[[a]]^n}{[[b]]^n}$ theo kiểm tra tỉ số.
= a/b
v: lim(n=>(n+1)/n*a/b,inf)
k: $\rho=\lim|a_{n+1}/a_n|$.
s: $\dfrac{n+1}n\cdot\dfrac{[[a]]}{[[b]]}\to[[a/b]]$. [[a<b?"Nhỏ hơn 1: hội tụ.":a>b?"Lớn hơn 1: phân kỳ.":"Bằng 1: tỉ số không kết luận, nhưng số hạng không về 0 nên phân kỳ."]]
? 1
Kiểm tra tỉ số cho $\rho=1$. Kết luận nào đúng?
* Chưa kết luận được, phải dùng cách khác
- Chuỗi hội tụ
- Chuỗi phân kỳ
- Chuỗi hội tụ có điều kiện
k: $\sum\frac1n$ và $\sum\frac1{n^2}$ đều có $\rho=1$.
s: Một chuỗi phân kỳ, một chuỗi hội tụ. Tỉ số không phân biệt được.
? 2 N=4|9|19|49
Dùng $[[N]]$ số hạng đầu của $\displaystyle\sum\frac{(-1)^{n+1}}n$. Tìm cận trên của sai số.
= 1/(N+1)
v: abs((N%2?1:-1)/(N+1))
k: $|R_N|\le b_{N+1}$.
s: $b_{[[N+1]]}=\dfrac1{[[N+1]]}=[[1/(N+1)]]$.
? 2
$\displaystyle\sum\frac{(-1)^n}{\sqrt n}$ thì
* hội tụ có điều kiện
- hội tụ tuyệt đối
- phân kỳ
- hội tụ về 0
k: Kiểm tra đan dấu, rồi xét chuỗi trị tuyệt đối.
s: $\frac1{\sqrt n}$ giảm về 0 nên hội tụ. $\sum\frac1{\sqrt n}$ có $p=\frac12$ nên phân kỳ.
? 2 e=1..3 p=1..2
Cần ít nhất bao nhiêu số hạng của $\displaystyle\sum\frac{(-1)^{n+1}}{n^{[[p]]}}$ để cận sai số không quá $10^{-[[e]]}$?
= ceil(10**(e/p)-1e-9)-1
v: range(1,1200).find(N=>(N+1)**-p<=10**-e*(1+1e-9))
k: $b_{N+1}\le10^{-e}$.
s: $(N+1)^{[[p]]}\ge10^{[[e]]}$, nên $N=[[ceil(10**(e/p)-1e-9)-1]]$.
? 2 a=2..6 b=1..5 c=3..7
Dùng căn bậc $n$: tính $\rho$ của $\displaystyle\sum\left(\frac{[[a]]n+[[b]]}{[[c]]n+1}\right)^n$.
= a/c
v: lim(n=>(a*n+b)/(c*n+1),inf)
k: $\rho=\lim\sqrt[n]{|a_n|}$.
s: $\dfrac{[[a]]n+[[b]]}{[[c]]n+1}\to\dfrac{[[a]]}{[[c]]}\approx[[a/c]]$.
? 3 k=2..5
$\displaystyle\sum\frac{(n!)^2}{(2n)!}x^n$. Tìm $\rho$ khi $x=[[k]]$.
= k/4
v: lim(n=>(n+1)**2/((2*n+1)*(2*n+2))*k,inf)
k: $\dfrac{(2n+2)!}{(2n)!}=(2n+2)(2n+1)$.
s: $\dfrac{(n+1)^2}{(2n+2)(2n+1)}\cdot[[k]]\to\dfrac{[[k]]}4=[[k/4]]$.
