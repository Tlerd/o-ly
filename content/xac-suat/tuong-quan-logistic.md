time: 25
# Hình dung
Học thêm một giờ thì xác suất đậu tăng bao nhiêu? Đường thẳng sẽ đoán xác suất 130% cho người học nhiều, âm cho người học ít: vô lý. Cần một đường **chữ S** kẹt giữa 0 và 1. Đó là hồi quy logistic.
@sim graph {"f":["1/(1+exp(-(a+b x)))"],"params":{"a":["β₀",-8,2,0.1,-4],"b":["β₁",0.1,3,0.1,1]},"view":[-1,10,-0.15,1.2],"title":"Xác suất đậu theo số giờ học"}
# Bài giảng
### Tương quan
$$r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$$
Không có đơn vị, từ $-1$ tới 1, và $r^2=R^2$. Quan hệ với độ dốc: $\hat\beta_1=r\sqrt{\dfrac{S_{yy}}{S_{xx}}}$. Kiểm định $\rho=0$: $t_0=\dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$, đúng bằng kiểm định độ dốc.

### Nắn thẳng
Nhiều đường cong thành thẳng sau khi biến đổi:
- $Y=\beta_0e^{\beta_1x}$: lấy $\ln Y$.
- $Y=\beta_0x^{\beta_1}$: lấy $\ln$ cả hai.
- $Y=\beta_0+\beta_1\dfrac1x$: đặt $z=\dfrac1x$.

### Logistic
$Y$ chỉ là 0 hoặc 1. Mô hình hóa **xác suất**:
$$p=\frac1{1+e^{-(\beta_0+\beta_1x)}}\iff\ln\frac p{1-p}=\beta_0+\beta_1x$$
$\dfrac p{1-p}$ là **tỉ lệ cược** (odds). Cược 3 nghĩa là 3 đậu cho 1 rớt, $p=0.75$.

### Đọc hệ số
$x$ tăng 1 thì odds nhân với $e^{\beta_1}$, gọi là **tỉ số odds**. Xác suất bằng 0.5 tại $x=-\dfrac{\beta_0}{\beta_1}$. Hệ số tìm bằng hợp lý cực đại, không phải bình phương tối thiểu.
# Công thức
- **Tương quan**: $r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$; $t_0=\dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$.
  ~ Vệt chấm càng hẹp thì $r$ càng gần $\pm1$. Chỉ có vài chấm thì $r$ lớn cũng có thể do hên xui, nên phải xét cả $n$.
  > S_{xy} | cùng lên cùng xuống cỡ nào
  > n-2 | nhiều chấm thì đáng tin hơn
  > 1-r^2 | phần chưa giải thích được
  + r=0.6[-0.95..0.95/0.05] n=20[4..100]
  = t_0=\frac{[[r]]\sqrt{[[n-2]]}}{\sqrt{1-[[r*r]]}}=[[r*sqrt(n-2)/sqrt(1-r*r)]] | quá khoảng 2 là có liên quan thật
- **Khoảng cho $\rho$**: $\tanh\left(\operatorname{arctanh}r\pm\dfrac{z_{\alpha/2}}{\sqrt{n-3}}\right)$.
  ~ $r$ bị kẹt giữa $-1$ và 1 nên lưới hai bên không đều. Kéo nó ra thước dài vô tận, giăng lưới, rồi ép trở lại.
  > \operatorname{arctanh}r | kéo ra thước dài
  > \dfrac{z_{\alpha/2}}{\sqrt{n-3}} | nửa bề rộng lưới trên thước đó
  > \tanh | ép trở lại giữa $-1$ và 1
  + r=0.8[-0.95..0.95/0.05] n=20[5..200]
  = ([[tanh(atanh(r)-1.96/sqrt(n-3))]];\ [[tanh(atanh(r)+1.96/sqrt(n-3))]]) | tin cậy 95%, lệch về phía 0
- **Logistic**: $p=\dfrac1{1+e^{-(\beta_0+\beta_1x)}}$; odds $=\dfrac p{1-p}$; tỉ số odds $=e^{\beta_1}$.
  ~ Học càng nhiều giờ càng dễ đậu, nhưng khả năng đậu không thể quá 100%. Đường chữ S giữ nó luôn từ 0 tới 1.
  > \beta_0+\beta_1x | điểm cộng dồn, từ âm tới dương vô hạn
  > \dfrac p{1-p} | "ăn mấy thua một"
  > e^{\beta_1} | thêm 1 giờ học thì tỉ lệ ăn thua nhân lên bấy nhiêu
  + b=1[0.2..3/0.1] x=5[0..10/0.5]
  = p=\frac1{1+e^{-(-4+[[b]]\cdot[[x]])}}=[[1/(1+exp(4-b*x))]] | khả năng đậu, $\beta_0=-4$
  = e^{[[b]]}=[[exp(b)]] | mỗi giờ nhân tỉ lệ ăn thua
  # 0..10 0..1.1 [giờ|p]: curve 1/(1+exp(4-b*x)); dot x,1/(1+exp(4-b*x)) @1
# Ví dụ
**Đề.** $\ln\dfrac p{1-p}=-4+0.8x$, $x$ là số giờ học. Tính xác suất đậu khi học 6 giờ và ý nghĩa của 0.8.

**Bước 1.** $-4+4.8=0.8$.

**Bước 2.** $p=\dfrac1{1+e^{-0.8}}=0.69$.

**Bước 3.** Mỗi giờ thêm, odds nhân $e^{0.8}\approx2.23$. Học 5 giờ thì $p=0.5$.
# Ngoài đời
Tối trước khi phóng tàu Challenger năm 1986, trời dự báo gần 0 °C. Dùng 23 lần bay trước, hồi quy logistic cho xác suất hỏng vòng đệm theo nhiệt độ: ở 20 °C chỉ khoảng 15%, ở 0 °C gần như chắc chắn. Mô hình đơn giản này, nếu được chạy, đã nói "đừng phóng".
# Lỗi hay gặp
- Đọc $\beta_1$ như lượng tăng của xác suất. Nó là lượng tăng của **log odds**.
- Lẫn odds với xác suất.
- Tương quan cao rồi kết luận nhân quả.
- Dự đoán $\ln Y$ rồi quên lấy $e$ mũ để trở về $Y$.
# Câu hỏi
? 1 a=-6..-2 b=1|2|0.5 x=1..6
$\ln\dfrac p{1-p}=[[a]]+[[b]]x$. Tính $p$ tại $x=[[x]]$.
= 1/(1+exp(-(a+b*x)))
v: root(p=>ln(p/(1-p))-(a+b*x),1e-9,1-1e-9)
k: $p=\dfrac1{1+e^{-(\beta_0+\beta_1x)}}$.
s: Số mũ $[[a]]+[[b*x]]=[[a+b*x]]$. $p\approx[[1/(1+exp(-(a+b*x)))]]$.
? 1 p=0.2|0.25|0.5|0.6|0.75|0.8|0.9
Xác suất đậu là $[[p]]$. Tính odds.
= p/(1-p)
v: root(o=>o/(1+o)-p,0,20)
k: Odds $=\dfrac p{1-p}$.
s: $\dfrac{[[p]]}{[[1-p]]}\approx[[p/(1-p)]]$.
? 2 r=0.3|0.5|0.7|0.8 n=12|18|27
$r=[[r]]$, $n=[[n]]$. Tính $t_0$ cho $H_0:\rho=0$ và giá trị p hai phía.
= r*sqrt(n-2)/sqrt(1-r*r) ; 2*(1-tcdf(r*sqrt(n-2)/sqrt(1-r*r),n-2))
l: $t_0$ ; p
v: (F=>[sqrt(F),1-Fcdf(F,1,n-2)])(r*r*(n-2)/(1-r*r))
k: $t_0=\dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$, $n-2$ bậc.
s: $t_0\approx[[r*sqrt(n-2)/sqrt(1-r*r)]]$, $p\approx[[2*(1-tcdf(r*sqrt(n-2)/sqrt(1-r*r),n-2))]]$.
? 2 b=0.2|0.5|0.7|1 k=2|3
Logistic có $\beta_1=[[b]]$. $x$ tăng $[[k]]$ đơn vị thì odds nhân với bao nhiêu?
= exp(b*k)
v: (o=>o(k)/o(0))(x=>(p=>p/(1-p))(1/(1+exp(1-b*x))))
k: Mỗi đơn vị nhân $e^{\beta_1}$.
s: $e^{[[b]]\cdot[[k]]}\approx[[exp(b*k)]]$.
? 2 r=0.4|0.6|0.8 u=2..5 v=6..12
$r=[[r]]$, $s_x=[[u]]$, $s_y=[[v]]$. Tính độ dốc hồi quy của $y$ theo $x$.
= r*v/u
v: root(b=>b*u*u-r*u*v,-1,20)
k: $\hat\beta_1=r\dfrac{s_y}{s_x}$.
s: $[[r]]\cdot\dfrac{[[v]]}{[[u]]}\approx[[r*v/u]]$.
? 2
Số liệu theo quy luật $Y=\beta_0e^{\beta_1x}$. Vẽ gì thì ra đường thẳng?
* $\ln Y$ theo $x$
- $Y$ theo $\ln x$
- $\ln Y$ theo $\ln x$
- $\dfrac1Y$ theo $x$
k: Lấy logarit hai vế.
s: $\ln Y=\ln\beta_0+\beta_1x$. Còn $\ln Y$ theo $\ln x$ dành cho hàm lũy thừa.
? 3 r=0.5|0.7|0.8 n=28|52|103
$r=[[r]]$, $n=[[n]]$. Tìm khoảng tin cậy 95% cho $\rho$.
= tanh(atanh(r)-PhiInv(0.975)/sqrt(n-3)) ; tanh(atanh(r)+PhiInv(0.975)/sqrt(n-3))
l: cận dưới ; cận trên
v: [0.975,0.025].map(q=>root(p=>Phi((ln((1+r)/(1-r))-ln((1+p)/(1-p)))/2*sqrt(n-3))-q,-0.9,0.9999))
k: Biến đổi Fisher: $\operatorname{arctanh}r$ gần chuẩn với độ lệch $\frac1{\sqrt{n-3}}$.
s: $\operatorname{arctanh}[[r]]=[[atanh(r)]]$, cộng trừ $[[1.96/sqrt(n-3)]]$, rồi lấy tanh.
