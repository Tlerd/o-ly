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
- **Tích phân**: $\sum f(n)$ và $\displaystyle\int_1^\infty f$ cùng số phận.
- **So sánh giới hạn**: $\lim\dfrac{a_n}{b_n}=L\in(0,\infty)$ thì cùng số phận.
- **Phần dư**: $R_N\le\displaystyle\int_N^\infty f(x)\,dx$.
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
