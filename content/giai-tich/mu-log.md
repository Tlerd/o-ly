time: 25
# Hình dung
Một tin đồn: mỗi giờ, ai biết tin lại kể cho một người mới. Số người biết là 1, 2, 4, 8, 16... Sau 20 giờ đã hơn một triệu người. Đó là hàm mũ.
Logarit hỏi ngược lại: muốn một triệu người biết thì cần mấy giờ? Hàm mũ đi tới, logarit đi lùi.
@sim graph {"title":"Hàm mũ và logarit soi gương qua đường chéo","f":["b^x","ln(x)/ln(b)","x"],"names":["bˣ","log cơ số b","y = x"],"params":{"b":["Cơ số b",1.1,4,0.05,2]},"view":[-4,6,-3,5]}
# Bài giảng
### Hàm ngược
Hàm ngược $f^{-1}$ hoàn tác việc của $f$: nếu $f(a)=b$ thì $f^{-1}(b)=a$. Muốn hoàn tác được, $f$ phải **một-một**: hai số khác nhau không cho cùng kết quả. Trên đồ thị, mỗi đường ngang cắt nhiều nhất một lần.
Cách tìm: viết $y=f(x)$, giải $x$ theo $y$. Đồ thị của $f^{-1}$ là ảnh gương của $f$ qua đường $y=x$.
Hàm $x^2$ không một-một trên cả trục số. Ta cắt lấy phần $x\ge0$, khi đó hàm ngược là $\sqrt x$. Với sin cũng vậy: cắt lấy $[-\frac\pi2;\frac\pi2]$ để có $\arcsin$.

### Hàm mũ
$f(x)=b^x$ với $b>0$, $b\ne1$. Cứ $x$ tăng 1 thì giá trị **nhân** với $b$. Hàm bậc nhất cộng đều, hàm mũ nhân đều. $b>1$ thì tăng, $0<b<1$ thì giảm.

### Số e từ đâu ra
Gửi 1 đồng với lãi 100% một năm. Tính lãi một lần được 2. Tính lãi $n$ lần, mỗi lần $\frac1n$, được $\left(1+\frac1n\right)^n$. Khi $n$ rất lớn, số này dừng lại ở $e\approx2.71828$.
Số $e$ là cơ số tự nhiên: tại $x=0$, đồ thị $e^x$ có độ dốc đúng bằng 1.

### Logarit
$\log_b x$ là số mũ cần đặt lên $b$ để được $x$. Viết $\ln x=\log_e x$.
Logarit biến nhân thành cộng, và kéo số mũ xuống đất. Đó là lý do ta dùng nó để giải phương trình có ẩn trên mũ.
# Công thức
- **Mũ**: $b^{x+y}=b^xb^y$; $(b^x)^y=b^{xy}$; $b^{-x}=\dfrac1{b^x}$.
  ~ Vi khuẩn gấp đôi mỗi giờ. Sau 2 giờ rồi thêm 3 giờ nữa là nhân $2^2$ rồi nhân $2^3$. Thời gian cộng, số lượng nhân.
  > b^{x+y} | tổng thời gian
  > b^xb^y | nhân hai lần tăng
  > \dfrac1{b^x} | lùi thời gian thì chia
  + x=2[0..5] y=3[0..5]
  = 2^{[[x]]}\cdot2^{[[y]]}=[[2**x]]\cdot[[2**y]]=[[2**(x+y)]] | nhân hai lần tăng
  = 2^{[[x]]+[[y]]}=[[2**(x+y)]] | cộng thời gian trước
- **Định nghĩa log**: $\log_bx=y\iff b^y=x$.
  ~ Vi khuẩn gấp đôi mỗi giờ, bao giờ thành 8 con? Log hỏi đúng câu đó: cần mũ mấy.
  > b | cơ số, mỗi bước nhân bao nhiêu
  > x | số muốn đạt
  > y | cần mấy bước
  + y=3[0..6]
  = 2^{[[y]]}=[[2**y]] | mũ: từ số bước ra kết quả
  = \log_2[[2**y]]=[[y]] | log: từ kết quả ra số bước
  # 0..9 -1..4 [x|]: curve ln(x)/ln(2), 0.05, 9; dot 2**y,y @1
- **Luật log**: $\ln(xy)=\ln x+\ln y$; $\ln\dfrac xy=\ln x-\ln y$; $\ln x^r=r\ln x$.
  ~ Thước loga của ngày xưa: nhân hai số bằng cách đặt hai đoạn thước nối nhau. Log biến nhân thành cộng.
  > \ln x+\ln y | nhân thành cộng
  > \ln x-\ln y | chia thành trừ
  > r\ln x | mũ thành nhân
  + x=2[1..9] y=3[1..9]
  = \ln([[x]]\cdot[[y]])=[[ln(x*y)]] | nhân trước, lấy log sau
  = [[ln(x)]]+[[ln(y)]]=[[ln(x*y)]] | lấy log trước, cộng sau
- **Đổi cơ số**: $\log_bx=\dfrac{\ln x}{\ln b}$.
  ~ Máy tính chỉ có phím $\ln$. Muốn log cơ số khác thì chia, giống đổi đô la sang đồng.
  > \ln x | log của số cần tính
  > \ln b | log của cơ số, dùng làm đơn vị đo
  + x=8[1..64] b=2[2..10]
  = \frac{\ln[[x]]}{\ln[[b]]}=\frac{[[ln(x)]]}{[[ln(b)]]}=[[ln(x)/ln(b)]] | số bước nhân $[[b]]$ để từ 1 thành $[[x]]$
- **Triệt nhau**: $e^{\ln x}=x$ với $x>0$; $\ln e^x=x$.
  ~ Khóa cửa rồi mở khóa thì cửa như cũ. $e$ mũ và $\ln$ là cặp khóa và mở.
  > e^{\ln x} | lấy log rồi lấy mũ
  > \ln e^x | lấy mũ rồi lấy log
  + x=3[1..9]
  = \ln[[x]]=[[ln(x)]],\quad e^{[[ln(x)]]}=[[x]] | quay về số ban đầu
  # -3..5 -3..5 [x|]: curve exp(x) @1; curve ln(x), 0.03, 5 @2; dash -3,-3,5,5
- **Lãi liên tục**: $A=Pe^{rt}$.
  ~ Gửi 100 triệu, lãi nhập vào gốc liên tục từng giây. Tiền sinh ra tiền, nên tăng theo hàm mũ.
  > P | tiền gốc
  > r | lãi mỗi năm
  > t | số năm
  > A | tiền nhận được
  + r=6[1..12] t=10[0..30]
  = 100\cdot e^{[[r/100]]\cdot[[t]]}=[[100*exp(r*t/100)]] | triệu đồng sau $[[t]]$ năm, lãi $[[r]]\%$
  # 0..30 0..800 [năm|triệu]: curve 100*exp(r*x/100) @1; dot t,100*exp(r*t/100) @3
# Ví dụ
**Đề.** Gửi 100 triệu, lãi 6% mỗi năm, nhập lãi hằng năm. Bao lâu thì thành 200 triệu?

**Bước 1.** Lập hàm: $100\cdot1.06^t=200$, nên $1.06^t=2$.

**Bước 2.** Lấy ln hai vế: $t\ln1.06=\ln2$.

**Bước 3.** $t=\dfrac{\ln2}{\ln1.06}\approx\dfrac{0.6931}{0.05827}\approx11.9$ năm.

**Mẹo.** Lấy 72 chia cho số phần trăm: $72/6=12$ năm. Quy tắc 72 đến từ chính công thức này.
# Ngoài đời
Độ pH là $-\log_{10}[H^+]$: pH giảm 1 thì axit đậm gấp 10. Thang độ lớn động đất cũng là logarit: thêm 1 độ thì biên độ rung gấp 10, năng lượng gấp khoảng 32 lần.
Tai người nghe theo tỉ lệ, nên độ ồn đo bằng decibel, cũng là logarit.
# Lỗi hay gặp
- Viết $\ln(x+y)=\ln x+\ln y$. Luật chỉ đúng với **tích**.
- Nhầm $f^{-1}(x)$ với $\dfrac1{f(x)}$.
- Lấy logarit của số âm hoặc số 0.
- Giải xong phương trình log mà không thử lại điều kiện $x>0$.
# Câu hỏi
? 1 b=2|3|5 n=2..4
Tính $\log_{[[b]]}[[b**n]]$.
= n
v: ln(b**n)/ln(b)
k: $\log_bx$ là số mũ đặt lên $b$ để được $x$.
s: Vì $[[b]]^{[[n]]}=[[b**n]]$, kết quả là $[[n]]$.
? 1 a=2..6 b=-7..7!0 c=-3..5
Cho $f(x)=[[a]]x [[+b]]$. Tính $f^{-1}([[a*c+b]])$.
= c
v: root(x=>a*x+b-(a*c+b),-50,50)
k: $f^{-1}(y)$ là số $x$ làm cho $f(x)=y$.
s: Giải $[[a]]x [[+b]]=[[a*c+b]]$: $[[a]]x=[[a*c]]$, nên $x=[[c]]$.
? 2 a=2..5 c=7..40
Giải $e^{[[a]]x}=[[c]]$.
= ln(c)/a
v: root(x=>exp(a*x)-c,0,5)
k: Lấy ln hai vế: $\ln e^{u}=u$.
s: $[[a]]x=\ln[[c]]$, nên $x=\dfrac{\ln[[c]]}{[[a]]}\approx[[ln(c)/a]]$.
? 2 r=3..12
Tiền gửi tăng $[[r]]\%$ mỗi năm, nhập lãi hằng năm. Sau bao nhiêu năm thì tiền gấp đôi?
= ln(2)/ln(1+r/100)
u: năm
v: root(t=>(1+r/100)**t-2,0,100)
k: Mỗi năm tiền nhân với $1+\dfrac{r}{100}$. Ẩn ở trên mũ thì dùng logarit.
s: $[[1+r/100]]^t=2$, nên $t=\dfrac{\ln2}{\ln[[1+r/100]]}\approx[[ln(2)/ln(1+r/100)]]$ năm.
? 2
Biểu thức nào bằng $2\ln x+\ln y-\ln z$ (với $x,y,z>0$)?
* $\ln\dfrac{x^2y}{z}$
- $\ln\dfrac{2xy}{z}$
- $\ln(x^2+y-z)$
- $\dfrac{\ln(x^2y)}{\ln z}$
v: near(2*ln(3)+ln(5)-ln(7), ln(9*5/7))
k: Hệ số phía trước leo lên mũ. Cộng log thành log của tích, trừ log thành log của thương.
s: $2\ln x=\ln x^2$. Cộng $\ln y$ thành $\ln(x^2y)$. Trừ $\ln z$ thành $\ln\dfrac{x^2y}z$.
? 3 h=3|5|6|8|12 p=10|20|25|30
Một thuốc có chu kỳ bán rã $[[h]]$ giờ. Sau bao lâu cơ thể chỉ còn $[[p]]\%$ lượng thuốc?
= h*ln(100/p)/ln(2)
u: giờ
v: root(t=>exp(-ln(2)/h*t)-p/100,0,200)
k: Sau mỗi $h$ giờ, lượng thuốc còn một nửa: phần còn lại là $\left(\tfrac12\right)^{t/h}$.
s: $\left(\tfrac12\right)^{t/[[h]]}=[[p/100]]$. Lấy ln: $t=[[h]]\cdot\dfrac{\ln([[100/p]])}{\ln2}\approx[[h*ln(100/p)/ln(2)]]$ giờ.
? 3 a=1..6 c=2..5
Giải $\ln x+\ln(x+[[a]])=\ln[[c*(c+a)]]$.
= c
v: root(x=>ln(x)+ln(x+a)-ln(c*(c+a)),0.01,50)
k: Gộp hai log thành log của tích, bỏ ln, giải bậc hai, rồi loại nghiệm không dương.
s: $x(x+[[a]])=[[c*(c+a)]]$, tức $x^2+[[a]]x-[[c*(c+a)]]=0$. Nghiệm là $[[c]]$ và $-[[a+c]]$. Loại nghiệm âm vì ln cần số dương. Vậy $x=[[c]]$.
