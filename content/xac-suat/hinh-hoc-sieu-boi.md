time: 30
# Hình dung
Gọi điện chào hàng. Mỗi cuộc có 10% cơ hội bán được. Hỏi "10 cuộc bán được mấy lần?" là nhị thức. Hỏi "phải gọi **bao nhiêu cuộc** mới bán được lần đầu?" là phân phối hình học. Đổi câu hỏi thì đổi phân phối.
Còn bốc bài từ một bộ bài mà không trả lại thì mỗi lần bốc làm bộ bài thay đổi. Đó là siêu bội.
@sim dist {"kind":"geom","p":0.2,"from":1,"to":5}
# Bài giảng
### Hình học: chờ lần thành công đầu tiên
Muốn thành công đầu tiên rơi vào lần $x$, phải trượt $x-1$ lần rồi trúng: $(1-p)^{x-1}p$. Trung bình phải chờ $\dfrac1p$ lần. Cơ hội 1 phần 10 thì chờ trung bình 10 lần, đúng như trực giác.

**Không có trí nhớ**: đã trượt 20 lần thì số lần còn phải chờ vẫn phân phối y như lúc mới bắt đầu. Đồng xu không biết bạn đang xui.

### Nhị thức âm: chờ lần thành công thứ $r$
Lần thứ $x$ phải là thành công. Trong $x-1$ lần trước có đúng $r-1$ thành công, xếp ở đâu cũng được: $\binom{x-1}{r-1}$ cách. Nó là tổng của $r$ lần chờ hình học, nên trung bình là $\dfrac rp$.

### Siêu bội: lấy không hoàn lại
Lô có $N$ món, trong đó $K$ phế phẩm. Lấy $n$ món. Đếm: chọn $x$ trong $K$ món xấu, chọn $n-x$ trong $N-K$ món tốt.
Trung bình vẫn là $np$ với $p=\dfrac KN$. Phương sai nhỏ hơn nhị thức một chút, vì lấy ra rồi thì không gặp lại: hệ số $\dfrac{N-n}{N-1}$.
@sim dist {"kind":"hyper","from":0,"to":1}

### Khi nào coi như nhị thức
Nếu lấy ít hơn khoảng 10% lô, việc không hoàn lại hầu như không ảnh hưởng.
# Công thức
- **Hình học**: $P(X=x)=(1-p)^{x-1}p$; $\mu=\dfrac1p$; $\sigma^2=\dfrac{1-p}{p^2}$.
  ~ Gieo tới khi ra mặt 6. Ra ở lần thứ 4 nghĩa là trượt 3 lần rồi mới trúng. Mỗi lần 1/6 thì trung bình phải gieo 6 lần.
  > (1-p)^{x-1} | trượt mọi lần trước
  > p | rồi trúng
  > \dfrac1p | trung bình phải thử bấy nhiêu lần
  + p=0.2[0.05..0.9/0.05] x=3[1..20]
  = [[1-p]]^{[[x-1]]}\cdot[[p]]=[[(1-p)**(x-1)*p]] | trúng đúng lần $[[x]]$
  = \mu=[[1/p]] | số lần thử trung bình
  # 0.3..20.7 0..1 [x|]: bars (1-p)**(k-1)*p, 1, 20; bars (1-p)**(k-1)*p, x, x @1
- **Đuôi hình học**: $P(X>x)=(1-p)^x$.
  ~ Thử 5 lần vẫn chưa trúng nghĩa là cả 5 lần đều trượt. Chỉ vậy thôi.
  > 1-p | trượt một lần
  > x | số lần liên tiếp
  + p=0.2[0.05..0.9/0.05] x=5[0..20]
  = [[1-p]]^{[[x]]}=[[(1-p)**x]] | $[[x]]$ lần đầu đều trượt
- **Nhị thức âm**: $P(X=x)=\binom{x-1}{r-1}(1-p)^{x-r}p^r$; $\mu=\dfrac rp$; $\sigma^2=\dfrac{r(1-p)}{p^2}$.
  ~ Bán vé tới khi đủ 3 khách. Khách thứ 3 phải là người cuối cùng, còn 2 khách kia nằm đâu cũng được trong các lần trước.
  > \binom{x-1}{r-1} | chỗ của các lần trúng trước đó
  > p^r | trúng $r$ lần
  > (1-p)^{x-r} | trượt các lần còn lại
  > \dfrac rp | trung bình, gấp $r$ lần chờ một người
  + r=3[1..5] p=0.4[0.1..0.9/0.05] x=7[5..25]
  = [[C(x-1,r-1)]]\cdot[[1-p]]^{[[x-r]]}\cdot[[p]]^{[[r]]}=[[C(x-1,r-1)*(1-p)**(x-r)*p**r]] | trúng lần thứ $[[r]]$ ở lượt $[[x]]$
  = \mu=[[r/p]] | số lượt trung bình
- **Siêu bội**: $P(X=x)=\dfrac{\binom Kx\binom{N-K}{n-x}}{\binom Nn}$; $\mu=np$; $\sigma^2=np(1-p)\dfrac{N-n}{N-1}$.
  ~ Bốc 5 viên bi từ túi 20 viên, không bỏ lại. Bốc rồi thì túi vơi đi, nên các lần bốc ảnh hưởng nhau.
  > \binom Kx | chọn trong số bi đỏ
  > \binom{N-K}{n-x} | chọn trong số bi khác màu
  > \binom Nn | mọi cách bốc
  > \dfrac{N-n}{N-1} | bớt thất thường vì không bỏ lại
  + K=8[5..15] n=5[1..5] x=2[0..5]
  = \frac{[[C(K,x)]]\cdot[[x>n?0:C(20-K,n-x)]]}{[[C(20,n)]]}=[[x>n?0:C(K,x)*C(20-K,n-x)/C(20,n)]] | đúng $[[x]]$ đỏ; túi 20 viên có $[[K]]$ đỏ, bốc $[[n]]$
# Ví dụ
**Đề.** Hộp 20 chip có 4 chip lỗi. Lấy 5 chip không hoàn lại. Tính xác suất không gặp chip lỗi.

**Bước 1.** Siêu bội với $N=20$, $K=4$, $n=5$, $x=0$.

**Bước 2.** $P=\dfrac{\binom{16}5}{\binom{20}5}=\dfrac{4368}{15504}\approx0.282$.

**Bước 3.** So với nhị thức: $0.8^5=0.328$. Lệch đáng kể, vì ta lấy tới 25% lô.
# Ngoài đời
Máy chủ web có 3 máy dự phòng, mỗi yêu cầu làm hỏng một máy với xác suất 0.0005. Trung bình phải qua $\dfrac{3}{0.0005}=6000$ yêu cầu thì cả ba cùng hỏng. Con số đó giúp đặt lịch bảo trì.
Kiểm hàng nhập kho dùng siêu bội: lấy 10 món trong lô 200, không món nào lỗi thì nhận. Người bán và người mua tính trước xác suất nhận nhầm lô xấu.
# Lỗi hay gặp
- Tin rằng xui nhiều lần thì sắp hên. Phân phối hình học không có trí nhớ.
- Dùng nhị thức khi lấy phần lớn của một lô nhỏ mà không trả lại.
- Có sách đếm số lần **trượt** thay vì số lần thử. Đọc kỹ định nghĩa.
- Quên lần cuối của nhị thức âm phải là thành công, viết $\binom xr$.
# Câu hỏi
? 1 p=0.1|0.2|0.3|0.4 x=2..5
Mỗi lần thử thành công với xác suất $[[p]]$. Tính xác suất thành công đầu tiên rơi đúng lần thứ $[[x]]$.
= (1-p)**(x-1)*p
v: (1-p)**(x-1)-(1-p)**x
k: Trượt $x-1$ lần rồi trúng.
s: $[[1-p]]^{[[x-1]]}\cdot[[p]]\approx[[(1-p)**(x-1)*p]]$.
? 1 p=0.05|0.1|0.2|0.25 r=1..4
Cần $[[r]]$ lần thành công, mỗi lần thử thành công với xác suất $[[p]]$. Trung bình phải thử bao nhiêu lần?
= r/p
v: S(x=>x*C(x-1,r-1)*(1-p)**(x-r)*p**r,r,600)
k: Trung bình nhị thức âm: $\dfrac rp$.
s: $\dfrac{[[r]]}{[[p]]}=[[r/p]]$.
? 2 p=0.1|0.2|0.3 a=5..20 n=3..6
Đã thử $[[a]]$ lần đều trượt, mỗi lần thành công với xác suất $[[p]]$. Tính xác suất phải thử thêm **hơn** $[[n]]$ lần nữa.
= (1-p)**n
v: (1-p)**(a+n)/(1-p)**a
k: Phân phối hình học không có trí nhớ.
s: $[[a]]$ lần trượt trước không có tác dụng gì. $P(X>[[n]])=[[1-p]]^{[[n]]}\approx[[(1-p)**n]]$.
? 2 N=20|30|40 K=3..6 n=4..6
Lô $[[N]]$ món có $[[K]]$ món lỗi. Lấy $[[n]]$ món không hoàn lại. Tính xác suất có đúng 1 món lỗi.
= hyper(1,N,K,n)
v: n*K/N*range(0,n-2).reduce((q,i)=>q*(N-K-i)/(N-1-i),1)
k: Siêu bội: $\dfrac{\binom Kx\binom{N-K}{n-x}}{\binom Nn}$.
s: $\dfrac{[[K]]\cdot\binom{[[N-K]]}{[[n-1]]}}{\binom{[[N]]}{[[n]]}}=\dfrac{[[K]]\cdot[[C(N-K,n-1)]]}{[[C(N,n)]]}\approx[[hyper(1,N,K,n)]]$.
? 2
Rút 5 lá từ bộ bài 52 lá, không trả lại. Số lá át theo phân phối nào?
* Siêu bội
- Nhị thức
- Hình học
- Poisson
k: Lấy không hoàn lại từ một nhóm hữu hạn có hai loại.
s: $N=52$, $K=4$, $n=5$. Mỗi lần rút làm thay đổi tỉ lệ còn lại.
? 3 p=0.3|0.4|0.5 r=2..3 x=5..7
Mỗi lần ném trúng với xác suất $[[p]]$. Tính xác suất lần trúng thứ $[[r]]$ rơi đúng vào lần ném thứ $[[x]]$.
= C(x-1,r-1)*(1-p)**(x-r)*p**r
v: binom(r-1,x-1,p)*p
k: Trong $x-1$ lần đầu có $r-1$ lần trúng, rồi lần cuối trúng.
s: $\binom{[[x-1]]}{[[r-1]]}\cdot[[1-p]]^{[[x-r]]}\cdot[[p]]^{[[r]]}\approx[[C(x-1,r-1)*(1-p)**(x-r)*p**r]]$.
? 3 g=0.9|0.95|0.99 p=0.1|0.2|0.25
Cần thử ít nhất bao nhiêu lần để xác suất có ít nhất một thành công đạt $[[g]]$, biết $p=[[p]]$?
= ceil(ln(1-g)/ln(1-p))
v: range(1,200).find(n=>1-(1-p)**n>=g)
k: $1-(1-p)^n\ge g$. Lấy logarit, làm tròn lên.
s: $n\ge\dfrac{\ln[[round(1e4*(1-g))/1e4]]}{\ln[[1-p]]}\approx[[ln(1-g)/ln(1-p)]]$, làm tròn lên: $[[ceil(ln(1-g)/ln(1-p))]]$.
