time: 25
# Hình dung
Xếp các số hạng thành cột có bề rộng 1. Tổng chuỗi là diện tích các cột. Đặt một đường cong lên trên, tích phân cho biết diện tích có hữu hạn không. Cột nằm dưới một cái mái hữu hạn thì tổng cũng hữu hạn.
@sim series {"a":"1/n^2","y":[-0.2,2],"n":20,"title":"1/n²: tổng dừng lại gần 1.645"}
# Bài giảng
### Kiểm tra tích phân
$f$ dương, liên tục, giảm, $a_n=f(n)$. Chuỗi và $\displaystyle\int_1^\infty f$ cùng hội tụ hoặc cùng phân kỳ. **Cùng số phận, không cùng giá trị.**

### Chuỗi p
$\sum\dfrac1{n^p}$ hội tụ khi $p>1$. Ranh giới là chuỗi điều hòa $p=1$, và nó phân kỳ.

### So sánh
- Nhỏ hơn một chuỗi hội tụ: hội tụ.
- Lớn hơn một chuỗi phân kỳ: phân kỳ.
- Hai hướng còn lại: không kết luận được.

### So sánh giới hạn
Dễ dùng hơn. Giữ lại số hạng trội ở tử và mẫu để đoán $b_n$, rồi tính $\lim\dfrac{a_n}{b_n}$. Ra số dương hữu hạn thì hai chuỗi cùng số phận.
Ví dụ $\dfrac{3n+1}{n^3-5}$ giống $\dfrac3{n^2}$: hội tụ.

### Ước lượng phần đuôi
Dừng ở $N$ thì còn thiếu $R_N$ bao nhiêu? $\displaystyle\int_{N+1}^\infty f\le R_N\le\int_N^\infty f$.
# Công thức
- **Chuỗi p**: $\sum\dfrac1{n^p}$ hội tụ $\iff p>1$.
  ~ $\frac1n$ là vạch ranh giới. Nhỏ nhanh hơn vạch đó thì tổng dừng lại, chậm hơn hoặc bằng thì tổng chạy mãi.
  > n^p | $p$ lớn thì số hạng nhỏ nhanh
  > p>1 | phải vượt ranh giới
  + p=2[0.5..4/0.1] N=20[1..200]
  = S_{[[N]]}=[[range(1,N).reduce((s,k)=>s+k**(-p),0)]] | cộng $[[N]]$ số đầu
  # 0..40.5 0..8 [N|tổng]: dots range(1,k).reduce((s,i)=>s+i**(-p),0), 1, 40 @1
- **Tích phân**: $\sum f(n)$ và $\displaystyle\int_1^\infty f$ cùng số phận.
  ~ Hàng cột bề ngang 1 đứng cạnh một con dốc. Cột và dốc cao như nhau, nên dốc hữu hạn thì cột cũng hữu hạn.
  > \sum f(n) | tổng các cột
  > \int_1^\infty f | diện tích dưới dốc
  + p=2[1.1..3/0.1]
  = \int_1^\infty x^{-[[p]]}dx=[[1/(p-1)]] | hữu hạn nên chuỗi cũng hội tụ
  # 0..10 0..1.3 [x|]: sum x**(-p), 1, 10, 9, 0 @1; curve x**(-p), 0.8, 10 @2
- **So sánh giới hạn**: $\lim\dfrac{a_n}{b_n}=L\in(0,\infty)$ thì cùng số phận.
  ~ Hai người chạy đường dài mà về sau luôn đi song song thì cùng tới đích hoặc cùng đi mãi.
  > \dfrac{a_n}{b_n} | so hai người ở bước thứ $n$
  > (0,\infty) | tỉ lệ ổn định, không ai bỏ rơi ai
  + n=10[1..200]
  = \frac{1/(2n^2-1)}{1/n^2}=[[n*n/(2*n*n-1)]] | tiến tới $\frac12$, nên cùng số phận với $\sum\frac1{n^2}$
- **Phần dư**: $R_N\le\displaystyle\int_N^\infty f(x)\,dx$.
  ~ Đếm tiền tới tờ thứ $N$ rồi nghỉ. Phần chưa đếm không lớn hơn diện tích dưới dốc từ $N$ trở đi.
  > R_N | phần chưa cộng
  > \int_N^\infty f(x)\,dx | chặn trên cho phần đó
  + N=10[1..50]
  = R_{[[N]]}\le\frac1{[[N]]}=[[1/N]] | với $\sum\frac1{n^2}$
  = \frac{\pi^2}6-S_{[[N]]}=[[pi*pi/6-range(1,N).reduce((s,k)=>s+1/(k*k),0)]] | sai số thật
# Ví dụ
**Đề.** Xét $\displaystyle\sum\frac{\sqrt n}{n^2+3}$.

**Bước 1.** Số hạng trội: $\dfrac{n^{1/2}}{n^2}=\dfrac1{n^{3/2}}$.

**Bước 2.** $\lim\dfrac{\sqrt n/(n^2+3)}{1/n^{3/2}}=\lim\dfrac{n^2}{n^2+3}=1$.

**Bước 3.** $p=\dfrac32>1$ nên hội tụ.
# Ngoài đời
Xếp sách chồng lên nhau, đẩy mỗi cuốn nhô ra một chút. Nhô xa nhất có thể là $\dfrac12\left(1+\dfrac12+\dfrac13+\dots\right)$ chiều dài sách. Đó là chuỗi điều hòa, phân kỳ, nên trên lý thuyết nhô xa bao nhiêu cũng được. Nhưng nó quá chậm: nhô 2 cuốn sách cần 31 cuốn, nhô 10 cuốn cần hơn 270 triệu.
# Lỗi hay gặp
- Cho tổng chuỗi bằng giá trị tích phân.
- So sánh sai chiều: "nhỏ hơn chuỗi phân kỳ nên phân kỳ".
- Dùng kiểm tra tích phân khi hàm không giảm.
- Lẫn $\dfrac1{n^2}$ (chuỗi p) với $\dfrac1{2^n}$ (hình học).
# Câu hỏi
? 1
Chuỗi nào hội tụ?
* $\displaystyle\sum\frac1{n^{1.1}}$
- $\displaystyle\sum\frac1n$
- $\displaystyle\sum\frac1{\sqrt n}$
- $\displaystyle\sum\frac1{n^{0.99}}$
k: Chuỗi p hội tụ khi $p>1$.
s: Chỉ $1.1>1$.
? 1 p=2..5
Tìm số mũ $p$ của chuỗi p dùng để so sánh với $\displaystyle\sum\frac{3n+1}{n^{[[p+1]]}+n+2}$.
= p
v: round(lim(n=>-ln((3*n+1)/(n**(p+1)+n+2)/3)/ln(n),inf))
k: Giữ số hạng trội ở tử và mẫu.
s: $\dfrac{3n}{n^{[[p+1]]}}=\dfrac3{n^{[[p]]}}$, nên $p=[[p]]$ và chuỗi hội tụ.
? 2 a=2..9 b=2..9 c=1..9
So sánh giới hạn: tính $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}$ với $a_n=\dfrac{[[a]]n+[[c]]}{[[b]]n^3+1}$, $b_n=\dfrac1{n^2}$.
= a/b
v: lim(n=>(a*n+c)*n*n/(b*n**3+1),inf)
k: Giới hạn dương hữu hạn thì cùng số phận.
s: $\dfrac{[[a]]n^3+[[c]]n^2}{[[b]]n^3+1}\to\dfrac{[[a]]}{[[b]]}\approx[[a/b]]$. $\sum\frac1{n^2}$ hội tụ nên $\sum a_n$ hội tụ.
? 2 p=2..4 N=5|10|20
Dùng tích phân, tìm cận trên của phần dư $R_{[[N]]}$ khi tính $\displaystyle\sum\frac1{n^{[[p]]}}$ bằng $[[N]]$ số hạng đầu.
= 1/((p-1)*N**(p-1))
v: I(x=>x**-p,N,inf)
k: $R_N\le\displaystyle\int_N^\infty f$.
s: $\dfrac1{[[p-1]]\cdot[[N]]^{[[p-1]]}}=[[1/((p-1)*N**(p-1))]]$.
? 2
$\displaystyle\sum_{n=2}^\infty\frac1{n\ln n}$ thì
* phân kỳ, vì $\displaystyle\int_2^\infty\frac{dx}{x\ln x}=\infty$
- hội tụ, vì số hạng nhỏ hơn $\dfrac1n$
- hội tụ, vì số hạng về 0
- phân kỳ, vì số hạng lớn hơn $\dfrac1n$
v: near(I(x=>1/(x*ln(x)),3,81),ln(ln(81)/ln(3)))
k: Kiểm tra tích phân với $u=\ln x$.
s: $\ln(\ln x)\to\infty$, dù cực chậm. Nhỏ hơn chuỗi phân kỳ thì chưa kết luận được gì.
? 3 e=2..3 p=2..3
Cần ít nhất bao nhiêu số hạng để cận phần dư của $\displaystyle\sum\frac1{n^{[[p]]}}$ không quá $10^{-[[e]]}$?
= ceil((10**e/(p-1))**(1/(p-1))-1e-9)
v: range(1,1001).find(N=>I(x=>x**-p,N,inf)<=10**-e*(1+1e-9))
k: $\dfrac1{(p-1)N^{p-1}}\le10^{-e}$.
s: $N^{[[p-1]]}\ge\dfrac{10^{[[e]]}}{[[p-1]]}$, nên $N=[[ceil((10**e/(p-1))**(1/(p-1))-1e-9)]]$.
? 3 a=1..4
Với những $p$ nào thì $\displaystyle\sum\frac{n^{[[a]]}}{n^p+1}$ hội tụ? Nhập số $c$ trong điều kiện $p>c$.
= a+1
v: root(p=>(p-a)-1,0,10)
k: So sánh với $\dfrac1{n^{p-a}}$.
s: Cần $p-[[a]]>1$, tức $p>[[a+1]]$.
