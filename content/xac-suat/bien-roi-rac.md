time: 30
# Hình dung
Hội chợ có trò quay số: trả 10 nghìn, có thể trúng 0, 5 hoặc 50 nghìn. Chơi một lần thì hên xui. Chơi một nghìn lần thì số tiền trung bình mỗi lần gần như cố định.
Con số cố định đó là **kỳ vọng**. Chủ trò biết nó, nên chủ trò không bao giờ lo.
@sim clt {"k":"dice","n":1,"title":"Một lần tung, rồi trung bình của nhiều lần"}
# Bài giảng
### Hàm xác suất
Biến rời rạc $X$ nhận các giá trị $x_1,x_2,\dots$ Hàm $f(x)=P(X=x)$ cho biết mỗi giá trị nặng bao nhiêu. Hai điều kiện: mọi $f(x)\ge0$, và tổng của chúng bằng 1.
Hãy nghĩ đến một thanh gỗ đặt các quả cân. Quả ở vị trí $x$ nặng $f(x)$, cả thảy nặng 1 kg.

### Hàm phân phối tích lũy
$F(x)=P(X\le x)$ cộng dồn mọi quả cân từ trái đến $x$. Đồ thị là cầu thang đi từ 0 lên 1. Chiều cao mỗi bậc chính là $f(x)$ tại đó. Nhờ vậy $P(a<X\le b)=F(b)-F(a)$.

### Kỳ vọng: điểm thăng bằng
$$\mu=E(X)=\sum_xx\,f(x)$$
Đặt ngón tay ở $\mu$ thì thanh gỗ nằm yên. Kỳ vọng không cần là giá trị có thể xảy ra: xúc xắc có $\mu=3.5$.

### Phương sai: rải rộng cỡ nào
Hai trò chơi cùng kỳ vọng có thể rất khác về độ hồi hộp. Đo bằng trung bình của **bình phương khoảng cách** đến $\mu$:
$$\sigma^2=V(X)=\sum_x(x-\mu)^2f(x)=E(X^2)-\mu^2$$
Bình phương để lệch trái và lệch phải không triệt tiêu nhau. **Độ lệch chuẩn** $\sigma=\sqrt{V(X)}$ có cùng đơn vị với $X$.

### Kỳ vọng của một hàm
Muốn $E[h(X)]$, thay $x$ bằng $h(x)$ và giữ nguyên các xác suất: $\sum h(x)f(x)$. Với hàm bậc nhất thì gọn hơn: dời thêm $b$ không làm thay đổi độ rải.
# Công thức
- **Điều kiện**: $f(x)\ge0$, $\sum f(x)=1$.
  ~ Chia một cái bánh cho các kết quả có thể xảy ra. Không ai nhận miếng âm, và chia hết đúng một cái bánh.
  > f(x)\ge0 | không có miếng âm
  > \sum f(x)=1 | chia hết cái bánh
  + a=0.2[0..0.5/0.05] b=0.5[0..0.5/0.05]
  = [[a]]+[[b]]+[[1-a-b]]=1 | miếng cuối là phần còn lại
  # 0..4 0..1.1 [x|f]: bars [a,b,1-a-b][k-1], 1, 3 @1
- **Tích lũy**: $F(x)=\sum_{x_i\le x}f(x_i)$.
  ~ "Nhiều nhất 2 khách" là gộp 0 khách, 1 khách và 2 khách. Đi từ trái sang, cộng dồn các cột.
  > x_i\le x | mọi giá trị từ $x$ trở xuống
  > f(x_i) | chiều cao cột
  + x=2[0..5]
  = F([[x]])=[[range(0,x).reduce((s,k)=>s+binom(k,5,0.5),0)]] | số mặt ngửa khi tung 5 đồng xu
  # -0.7..5.7 0..0.42 [x|f]: bars binom(k,5,0.5), 0, 5; bars binom(k,5,0.5), 0, x @1
- **Kỳ vọng**: $E(X)=\sum xf(x)$. Trung bình có trọng số.
  ~ Mua vé số 10 nghìn. Chơi rất nhiều lần thì trung bình mỗi vé trả về bao nhiêu? Lấy từng giải nhân với khả năng trúng.
  > x | giá trị giải
  > f(x) | khả năng trúng giải đó
  + g=1000[0..5000/100] p=0.002[0..0.01/0.001]
  = [[g]]\cdot[[p]]+0\cdot[[1-p]]=[[g*p]] | nghìn đồng mỗi vé
- **Phương sai**: $V(X)=E(X^2)-[E(X)]^2$.
  ~ Hai tiệm đều giao trung bình 30 phút. Tiệm này lúc nào cũng 30, tiệm kia khi 10 khi 50. Phương sai đo sự thất thường.
  > E(X^2) | trung bình của bình phương
  > [E(X)]^2 | bình phương của trung bình
  + d=20[0..30/5]
  = \frac{[[(30-d)**2]]+[[(30+d)**2]]}2-30^2=[[d*d]] | giao $[[30-d]]$ hoặc $[[30+d]]$ phút
- **Hàm bậc nhất**: $E(aX+b)=aE(X)+b$; $V(aX+b)=a^2V(X)$.
  ~ Đổi độ C sang độ F: nhân 1.8 rồi cộng 32. Cộng 32 chỉ dời chỗ, không làm nhiệt độ thất thường hơn.
  > aE(X)+b | trung bình dời theo
  > a^2 | độ tản chỉ chịu phép nhân, và chịu bình phương
  + a=2[-3..3/0.5] b=5[-10..10]
  = E=[[a]]\cdot4[[+b]]=[[4*a+b]],\ V=[[a*a]]\cdot9=[[9*a*a]] | khi $E(X)=4$, $V(X)=9$
# Ví dụ
**Đề.** Số lỗi $X$ trên một bảng mạch: $P(0)=0.6$, $P(1)=0.3$, $P(2)=0.1$. Mỗi lỗi sửa hết 20 nghìn, phí kiểm tra 5 nghìn. Tìm kỳ vọng và độ lệch chuẩn của chi phí.

**Bước 1.** $E(X)=0+0.3+0.2=0.5$.

**Bước 2.** $E(X^2)=0+0.3+0.4=0.7$, nên $V(X)=0.7-0.25=0.45$.

**Bước 3.** Chi phí $Y=20X+5$: $E(Y)=20\cdot0.5+5=15$ nghìn.

**Bước 4.** $V(Y)=400\cdot0.45=180$, $\sigma_Y\approx13.4$ nghìn. Phí cố định 5 nghìn không góp vào độ rải.
# Ngoài đời
Bảo hiểm sống nhờ kỳ vọng. Xe có xác suất 1% bị tai nạn tốn 200 triệu trong năm: chi phí kỳ vọng là 2 triệu. Công ty thu 2.6 triệu. Bạn trả thêm 600 nghìn để đổi một rủi ro lớn lấy một khoản nhỏ chắc chắn.
Phương sai cho công ty biết cần giữ bao nhiêu tiền dự phòng.
# Lỗi hay gặp
- Cộng các giá trị rồi chia đều, quên trọng số $f(x)$.
- Nhầm $E(X^2)$ với $[E(X)]^2$.
- Viết $V(aX+b)=aV(X)+b$. Phải là $a^2V(X)$, và $b$ biến mất.
- Quên kiểm tra tổng xác suất bằng 1.
# Câu hỏi
? 1 a=0.1|0.2|0.3 b=0.1|0.25|0.4
$X$ nhận các giá trị 0, 1, 2 với $P(0)=[[a]]$, $P(1)=[[b]]$. Tính $P(2)$.
= 1-a-b
v: root(p=>a+b+p-1,0,1)
k: Tổng mọi xác suất bằng 1.
s: $P(2)=1-[[a]]-[[b]]=[[1-a-b]]$.
? 1 a=0.1|0.2|0.3 b=0.2|0.3|0.4
$P(X=1)=[[a]]$, $P(X=2)=[[b]]$, $P(X=5)=[[1-a-b]]$. Tính $E(X)$.
= a+2*b+5*(1-a-b)
v: dot([1,2,5],[a,b,1-a-b])
k: Kỳ vọng là tổng của giá trị nhân xác suất.
s: $1\cdot[[a]]+2\cdot[[b]]+5\cdot[[1-a-b]]=[[a+2*b+5*(1-a-b)]]$.
? 2 a=0.2|0.3|0.4 b=0.3|0.4|0.5
$X$ nhận 0, 1, 2 với xác suất $[[a]]$, $[[b]]$, $[[1-a-b]]$. Tính $E(X)$ và $V(X)$.
= b+2*(1-a-b) ; b+4*(1-a-b)-(b+2*(1-a-b))**2
l: $E(X)$ ; $V(X)$
v: (m=>[m,a*m*m+b*(1-m)**2+(1-a-b)*(2-m)**2])(dot([0,1,2],[a,b,1-a-b]))
k: $V(X)=E(X^2)-[E(X)]^2$.
s: $E(X)=[[b]]+2\cdot[[1-a-b]]=[[b+2*(1-a-b)]]$. $E(X^2)=[[b]]+4\cdot[[1-a-b]]=[[b+4*(1-a-b)]]$. $V(X)=[[b+4*(1-a-b)-(b+2*(1-a-b))**2]]$.
? 2 m=2..9 v=1..5 a=2..4 b=-6..6!0
$E(X)=[[m]]$, $V(X)=[[v]]$. Tính kỳ vọng và phương sai của $Y=-[[a]]X [[+b]]$.
= -a*m+b ; a*a*v
l: $E(Y)$ ; $V(Y)$
v: (xs=>(ys=>[mean(ys),mean(ys.map(y=>(y-mean(ys))**2))])(xs.map(x=>-a*x+b)))([m-sqrt(v),m+sqrt(v)])
k: $E(aX+b)=aE(X)+b$. $V(aX+b)=a^2V(X)$.
s: $E(Y)=-[[a]]\cdot[[m]] [[+b]]=[[-a*m+b]]$. $V(Y)=[[a*a]]\cdot[[v]]=[[a*a*v]]$. Phương sai không âm dù hệ số âm.
? 2 p=0.2|0.35|0.5 q=0.6|0.7|0.85
$F(1)=[[p]]$, $F(3)=[[q]]$ với $X$ nhận giá trị nguyên. Tính $P(X=2\text{ hoặc }X=3)$ và $P(X>3)$.
= q-p ; 1-q
l: $P(2\le X\le3)$ ; $P(X>3)$
v: (w=>[w[1],w[2]])([p,q-p,1-q])
k: $P(a<X\le b)=F(b)-F(a)$.
s: $F(3)-F(1)=[[q-p]]$. $1-F(3)=[[1-q]]$.
? 3 c=10|20 g=50|100|200 p=0.02|0.05|0.08
Vé giá $[[c]]$ nghìn, trúng $[[g]]$ nghìn với xác suất $[[p]]$. Tính tiền lãi kỳ vọng của người chơi mỗi vé (nghìn đồng).
= p*g-c
v: p*(g-c)+(1-p)*(-c)
k: Lãi là tiền trúng trừ giá vé. Lấy trung bình có trọng số.
s: $[[p]]\cdot[[g]]-[[c]]=[[p*g-c]]$. Số âm nghĩa là chơi lâu thì mất tiền.
? 3 k=3..6
$f(x)=cx$ với $x=1,2,\dots,[[k]]$. Tìm $c$ và $E(X)$.
= 2/(k*(k+1)) ; (2*k+1)/3
l: $c$ ; $E(X)$
v: [1/S(x=>x,1,k), S(x=>x*x,1,k)/S(x=>x,1,k)]
k: Dùng điều kiện tổng bằng 1 để tìm hằng số, rồi mới tính kỳ vọng.
s: $c(1+\cdots+[[k]])=[[k*(k+1)/2]]c=1$, nên $c=\dfrac1{[[k*(k+1)/2]]}$. $E(X)=c\sum x^2=\dfrac{[[k*(k+1)*(2*k+1)/6]]}{[[k*(k+1)/2]]}\approx[[(2*k+1)/3]]$.
