time: 30
# Hình dung
Poisson đếm **bao nhiêu** cuộc gọi trong một giờ. Phân phối mũ đo phải **chờ bao lâu** tới cuộc kế tiếp. Cùng một dòng chảy, hai câu hỏi.
Điều kỳ lạ: bạn đã chờ 10 phút rồi, thời gian còn phải chờ vẫn y như lúc mới đến. Cuộc gọi không biết bạn đang chờ.
@sim dist {"kind":"exp","l":0.5,"from":0,"to":2}
# Bài giảng
### Từ Poisson ra mũ
"Phải chờ quá $x$" nghĩa là "trong $x$ đơn vị thời gian không có sự kiện nào". Poisson cho xác suất đó là $e^{-\lambda x}$. Vậy
$$P(X>x)=e^{-\lambda x},\qquad f(x)=\lambda e^{-\lambda x}$$
Trung bình $\dfrac1\lambda$: 4 cuộc mỗi giờ thì trung bình cách nhau 15 phút.

### Không có trí nhớ
$P(X>s+t\mid X>s)=P(X>t)$. Hợp với linh kiện điện tử hỏng vì cú sốc ngẫu nhiên. Không hợp với lốp xe, vì lốp mòn dần: càng cũ càng dễ hỏng. Lốp xe cần Weibull ở bài sau.

### Erlang và Gamma
Chờ sự kiện thứ $r$ là cộng $r$ lần chờ mũ. Kết quả là phân phối Erlang, trung bình $\dfrac r\lambda$. Cho $r$ nhận cả số lẻ thì được Gamma. Hàm gamma $\Gamma(r)$ là giai thừa mở rộng: $\Gamma(r)=(r-1)!$ khi $r$ nguyên.
@sim dist {"kind":"gamma","from":0,"to":3}

### Mẹo tính Erlang
"Sự kiện thứ $r$ tới sau thời điểm $x$" nghĩa là "tới $x$ mới có ít hơn $r$ sự kiện". Đổi về tổng Poisson, khỏi phải tích phân.
# Công thức
- **Mũ**: $f(x)=\lambda e^{-\lambda x}$, $P(X>x)=e^{-\lambda x}$, $\mu=\sigma=\dfrac1\lambda$.
- **Không trí nhớ**: $P(X>s+t\mid X>s)=e^{-\lambda t}$.
- **Gamma**: $f(x)=\dfrac{\lambda^rx^{r-1}e^{-\lambda x}}{\Gamma(r)}$, $\mu=\dfrac r\lambda$, $\sigma^2=\dfrac r{\lambda^2}$.
- **Erlang**: $P(X>x)=\displaystyle\sum_{k=0}^{r-1}\dfrac{e^{-\lambda x}(\lambda x)^k}{k!}$.
# Ví dụ
**Đề.** Khách vào tiệm trung bình 6 người mỗi giờ. Tính xác suất chờ hơn 15 phút mới có khách, và xác suất khách thứ ba tới sau 30 phút.

**Bước 1.** Đổi đơn vị: $\lambda=0.1$ mỗi phút.

**Bước 2.** $P(X>15)=e^{-1.5}\approx0.223$.

**Bước 3.** Khách thứ ba tới sau 30 phút nghĩa là trong 30 phút có 0, 1 hoặc 2 khách, $\lambda x=3$: $e^{-3}(1+3+4.5)\approx0.423$.
# Ngoài đời
Hãng ổ cứng ghi "thời gian trung bình giữa hai lần hỏng: 1 triệu giờ". Không ai chạy một ổ suốt 114 năm. Họ chạy 1000 ổ trong 1000 giờ và đếm số ổ hỏng, rồi dùng tính không trí nhớ của phân phối mũ. Với ổ chạy 1 năm (8760 giờ), xác suất hỏng là $1-e^{-0.00876}\approx0.9\%$.
# Lỗi hay gặp
- Lẫn $\lambda$ với trung bình. Trung bình là $\dfrac1\lambda$.
- Quên đổi đơn vị: $\lambda$ mỗi giờ mà $x$ tính bằng phút.
- Dùng phân phối mũ cho thứ bị mòn.
- Lẫn "đếm sự kiện" (Poisson) với "đo thời gian chờ" (mũ).
# Câu hỏi
? 1 m=5|10|20|50 x=5|10|15|30
Thời gian chờ theo phân phối mũ, trung bình $[[m]]$ phút. Tính xác suất chờ hơn $[[x]]$ phút.
= exp(-x/m)
v: 1-I(t=>exp(-t/m)/m,0,x)
k: $P(X>x)=e^{-\lambda x}$ với $\lambda=\dfrac1\mu$.
s: $e^{-[[x]]/[[m]]}\approx[[exp(-x/m)]]$.
? 1 r=2..12
Xe tới trạm theo Poisson, trung bình $[[r]]$ xe mỗi giờ. Trung bình hai xe cách nhau bao nhiêu phút?
= 60/r
u: phút
v: I(t=>t*r/60*exp(-r*t/60),0,inf)
k: Trung bình của phân phối mũ là $\dfrac1\lambda$.
s: $\dfrac{60}{[[r]]}\approx[[60/r]]$ phút.
? 2 l=0.1|0.2|0.5 s=3..9 t=2..5
Bóng đèn có tuổi thọ mũ với $\lambda=[[l]]$ mỗi năm. Nó đã sáng $[[s]]$ năm. Tính xác suất nó sáng thêm ít nhất $[[t]]$ năm.
= exp(-l*t)
v: exp(-l*(s+t))/exp(-l*s)
k: Phân phối mũ không có trí nhớ.
s: $[[s]]$ năm đã qua không ảnh hưởng: $e^{-[[l]]\cdot[[t]]}\approx[[exp(-l*t)]]$.
? 2 r=2..5 l=0.5|1|2
Tổng của $[[r]]$ lần chờ mũ độc lập, mỗi lần có $\lambda=[[l]]$. Tính trung bình và độ lệch chuẩn của tổng.
= r/l ; sqrt(r)/l
l: $\mu$ ; $\sigma$
v: [I(x=>x*l**r*x**(r-1)*exp(-l*x)/gamma(r),0,inf),sqrt(I(x=>(x-r/l)**2*l**r*x**(r-1)*exp(-l*x)/gamma(r),0,inf))]
k: Erlang: $\mu=\dfrac r\lambda$, $\sigma^2=\dfrac r{\lambda^2}$.
s: $\mu=\dfrac{[[r]]}{[[l]]}=[[r/l]]$, $\sigma=\dfrac{\sqrt{[[r]]}}{[[l]]}\approx[[sqrt(r)/l]]$.
? 2
Tuổi thọ của thứ nào **khó** theo phân phối mũ nhất?
* Lốp xe mòn dần theo quãng đường
- Cầu chì chỉ đứt khi có sét đánh ngẫu nhiên
- Nguyên tử phóng xạ
- Thời gian tới cuộc gọi kế tiếp ở tổng đài đông khách
k: Phân phối mũ không có trí nhớ: cũ và mới như nhau.
s: Lốp cũ dễ hỏng hơn lốp mới, nên nó có trí nhớ.
? 3 l=0.2|0.5|1 x=2..5
Sự kiện xảy ra theo Poisson với $\lambda=[[l]]$ mỗi phút. Tính xác suất sự kiện **thứ hai** tới sau $[[x]]$ phút.
= exp(-l*x)*(1+l*x)
v: 1-I(t=>l*l*t*exp(-l*t),0,x)
k: Tới $x$ mới có 0 hoặc 1 sự kiện.
s: $\lambda x=[[l*x]]$. $e^{-[[l*x]]}(1+[[l*x]])\approx[[exp(-l*x)*(1+l*x)]]$.
? 3 m=1000|2000|5000 g=0.9|0.95|0.99
Linh kiện có tuổi thọ mũ, trung bình $[[m]]$ giờ. Nên bảo hành bao nhiêu giờ để xác suất **không** hỏng trong thời gian bảo hành là $[[g]]$?
= -m*ln(g)
u: giờ
v: root(t=>exp(-t/m)-g,0,m)
k: Giải $e^{-t/\mu}=g$.
s: $t=-[[m]]\ln[[g]]\approx[[-m*ln(g)]]$ giờ. Ngắn hơn trung bình rất nhiều.
