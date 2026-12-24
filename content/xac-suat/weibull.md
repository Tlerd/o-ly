time: 25
# Hình dung
Đời một cái máy có ba giai đoạn. Mới mua: lỗi do sản xuất, hỏng sớm. Trung niên: hỏng vì tai nạn ngẫu nhiên. Về già: hỏng vì mòn. Vẽ tỉ lệ hỏng theo thời gian sẽ được hình **bồn tắm**.
Weibull có một núm vặn $\beta$ để tả cả ba giai đoạn.
@sim dist {"kind":"weibull","b":2,"d":3,"from":0,"to":2}
# Bài giảng
### Weibull
$$P(X>x)=e^{-(x/\delta)^\beta}$$
- $\beta<1$: hỏng sớm, càng sống lâu càng bền.
- $\beta=1$: đúng là phân phối mũ, không có trí nhớ.
- $\beta>1$: mòn dần, càng cũ càng dễ hỏng.

$\delta$ là tuổi mà 63.2% số máy đã hỏng, bất kể $\beta$. Thử thay $x=\delta$: $1-e^{-1}=0.632$.

### Lognormal
Cộng nhiều ảnh hưởng nhỏ thì ra chuẩn. **Nhân** nhiều ảnh hưởng nhỏ thì ra lognormal, vì logarit biến nhân thành cộng. Nếu $\ln X$ chuẩn với trung bình $\theta$ và độ lệch chuẩn $\omega$ thì $X$ lognormal. Nó lệch phải, nên trung bình lớn hơn trung vị.
@sim dist {"kind":"lognormal","from":0,"to":2}

### Beta
Dành cho đại lượng nằm giữa 0 và 1: tỉ lệ, phần trăm hoàn thành. Hai tham số $\alpha$, $\beta$ kéo khối lượng về phía 1 hoặc phía 0.
@sim dist {"kind":"beta","from":0,"to":0.4}
# Công thức
- **Weibull**: $F(x)=1-e^{-(x/\delta)^\beta}$, $\mu=\delta\,\Gamma\left(1+\frac1\beta\right)$, $\sigma^2=\delta^2\Gamma\left(1+\frac2\beta\right)-\mu^2$.
  ~ Đồ điện tử hay hỏng lúc mới mua hoặc lúc đã cũ. $\beta$ cho biết kiểu hỏng: dưới 1 là hỏng sớm, trên 1 là hỏng vì mòn.
  > \delta | tuổi thọ cỡ bao nhiêu
  > \beta | kiểu hỏng: sớm, đều hay mòn dần
  > e^{-(x/\delta)^\beta} | phần còn chạy tới lúc $x$
  + d=5[1..8/0.5] b=2[0.5..5/0.5] x=4[0..12/0.5]
  = F([[x]])=1-e^{-([[x]]/[[d]])^{[[b]]}}=[[1-exp(-((x/d)**b))]] | đã hỏng trước $[[x]]$ năm
  = \mu=[[d*gamma(1+1/b)]] | tuổi thọ trung bình
  # 0..12 0..0.8 [năm|f]: curve b/d*(x/d)**(b-1)*exp(-((x/d)**b)), 0.02, 12 @1
- **Lognormal**: $P(X\le x)=\Phi\left(\dfrac{\ln x-\theta}\omega\right)$, $E(X)=e^{\theta+\omega^2/2}$, $V(X)=e^{2\theta+\omega^2}(e^{\omega^2}-1)$.
  ~ Thu nhập: đa số vừa phải, vài người rất cao, không ai âm. Lấy $\ln$ thì lại thành hình chuông.
  > \ln x | đo bằng "gấp mấy lần" thay cho "thêm bao nhiêu"
  > \theta | tâm chuông sau khi lấy $\ln$
  > \omega | bề rộng chuông sau khi lấy $\ln$
  + th=2[0..3/0.1] w=0.6[0.2..1.2/0.1]
  = \text{trung vị }e^{[[th]]}=[[exp(th)]] | một nửa ở dưới mức này
  = E=e^{[[th]]+[[w*w]]/2}=[[exp(th+w*w/2)]] | trung bình bị vài số lớn kéo lên
  # 0..30 0..0.35 [x|f]: curve exp(-((ln(x)-th)**2)/(2*w*w))/(x*w*sqrt(2*pi)), 0.02, 30 @1; dash exp(th),0,exp(th),0.35 @2; dash exp(th+w*w/2),0,exp(th+w*w/2),0.35 @3
- **Beta**: $f(x)=\dfrac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}x^{\alpha-1}(1-x)^{\beta-1}$, $\mu=\dfrac\alpha{\alpha+\beta}$, $\sigma^2=\dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$.
  ~ Tỉ lệ ném trúng của một người là số từ 0 tới 1 mà ta chưa biết chắc. Thấy 7 lần trúng 3 lần trượt thì ta tin nó ở quanh 0.7.
  > \alpha | giống như số lần trúng
  > \beta | giống như số lần trượt
  > \dfrac\alpha{\alpha+\beta} | tỉ lệ trúng trung bình
  + a=7[1..20] b=3[1..20]
  = \mu=\frac{[[a]]}{[[a+b]]}=[[a/(a+b)]] | càng nhiều lần thử, đỉnh càng nhọn
  # 0..1 0..6 [tỉ lệ|f]: curve exp(lgamma(a+b)-lgamma(a)-lgamma(b))*x**(a-1)*(1-x)**(b-1), 0.002, 0.998 @1; dash a/(a+b),0,a/(a+b),6 @2
# Ví dụ
**Đề.** Ổ bi có tuổi thọ Weibull, $\beta=2$, $\delta=5000$ giờ. Tính xác suất chạy quá 6000 giờ, và tuổi mà 10% số ổ bi đã hỏng.

**Bước 1.** $P(X>6000)=e^{-(1.2)^2}=e^{-1.44}\approx0.237$.

**Bước 2.** $1-e^{-(x/5000)^2}=0.1$, nên $(x/5000)^2=-\ln0.9=0.1054$.

**Bước 3.** $x=5000\sqrt{0.1054}\approx1623$ giờ. Ngành ổ bi gọi số này là tuổi thọ $L_{10}$.
# Ngoài đời
Hãng hàng không thay cánh tuabin theo lịch vì $\beta>1$: cánh cũ nguy hiểm hơn cánh mới. Nếu $\beta\le1$ thì thay sớm là phí tiền, vì cánh mới không bền hơn cánh cũ. Chỉ một tham số quyết định chính sách bảo trì.
# Lỗi hay gặp
- Quên lũy thừa $\beta$ áp lên cả phân số $\dfrac x\delta$.
- Coi $\theta$ là trung bình của lognormal. Nó là trung bình của $\ln X$.
- Thay máy phòng ngừa khi $\beta\le1$.
- Lẫn $\beta$ của Weibull với $\beta$ của phân phối Beta.
# Câu hỏi
? 1 b=0.5|1|2|3 d=2|5|10 k=0.5|1|2
Tuổi thọ Weibull với $\beta=[[b]]$, $\delta=[[d]]$ năm. Tính $P(X>[[k*d]])$.
= exp(-(k**b))
v: 1-I(x=>b/d*(x/d)**(b-1)*exp(-((x/d)**b)),0,k*d)
k: $P(X>x)=e^{-(x/\delta)^\beta}$.
s: $\dfrac x\delta=[[k]]$. $e^{-[[k]]^{[[b]]}}\approx[[exp(-(k**b))]]$.
? 1
Số liệu hỏng hóc cho $\beta=0.6$. Điều đó gợi ý gì?
* Máy hay hỏng lúc mới, nên chạy thử trước khi giao
- Máy mòn dần, nên thay sớm
- Tỉ lệ hỏng không đổi theo tuổi
- Máy không bao giờ hỏng
v: 0.6*10**(0.6-1)<0.6*1**(0.6-1)
k: $\beta<1$: tỉ lệ hỏng giảm theo tuổi.
s: Lỗi sản xuất lộ ra sớm. Chạy thử để loại máy lỗi, rồi những máy còn lại bền hơn.
? 2 t=1..3 w=0.5|0.8|1 x=5|10|20
$X$ lognormal với $\theta=[[t]]$, $\omega=[[w]]$. Tính $P(X\le[[x]])$.
= Phi((ln(x)-t)/w)
v: I(u=>phi((ln(u)-t)/w)/(u*w),0,x)
k: Lấy logarit rồi chuẩn hóa.
s: $z=\dfrac{\ln[[x]]-[[t]]}{[[w]]}\approx[[(ln(x)-t)/w]]$. $\Phi(z)\approx[[Phi((ln(x)-t)/w)]]$.
? 2 t=0..3 w=0.4|0.5|1
$X$ lognormal với $\theta=[[t]]$, $\omega=[[w]]$. Tính trung vị và trung bình.
= exp(t) ; exp(t+w*w/2)
l: trung vị ; trung bình
v: [root(x=>Phi((ln(x)-t)/w)-0.5,1e-3,500),I(z=>exp(t+w*z)*phi(z),-12,12)]
k: Trung vị $e^\theta$, trung bình $e^{\theta+\omega^2/2}$.
s: $e^{[[t]]}\approx[[exp(t)]]$ và $e^{[[t+w*w/2]]}\approx[[exp(t+w*w/2)]]$. Lệch phải nên trung bình lớn hơn.
? 2 a=1..6 b=1..6
Tỉ lệ công việc xong theo Beta với $\alpha=[[a]]$, $\beta=[[b]]$. Tính trung bình và phương sai.
= a/(a+b) ; a*b/((a+b)**2*(a+b+1))
l: $\mu$ ; $\sigma^2$
v: (B=>[I(x=>x**a*(1-x)**(b-1),0,1)/B,I(x=>(x-a/(a+b))**2*x**(a-1)*(1-x)**(b-1),0,1)/B])(I(x=>x**(a-1)*(1-x)**(b-1),0,1))
k: $\mu=\dfrac\alpha{\alpha+\beta}$, $\sigma^2=\dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$.
s: $\mu=\dfrac{[[a]]}{[[a+b]]}\approx[[a/(a+b)]]$, $\sigma^2=\dfrac{[[a*b]]}{[[(a+b)**2]]\cdot[[a+b+1]]}\approx[[a*b/((a+b)**2*(a+b+1))]]$.
? 3 b=1.5|2|3 d=1000|4000|8000 q=0.05|0.1
Ổ bi có tuổi thọ Weibull với $\beta=[[b]]$, $\delta=[[d]]$ giờ. Sau bao nhiêu giờ thì $[[100*q]]\%$ số ổ đã hỏng?
= d*(-ln(1-q))**(1/b)
u: giờ
v: root(x=>1-exp(-((x/d)**b))-q,1e-6,d)
k: Giải $1-e^{-(x/\delta)^\beta}=q$.
s: $x=[[d]]\left(-\ln[[1-q]]\right)^{1/[[b]]}\approx[[d*(-ln(1-q))**(1/b)]]$ giờ.
? 3 d=10|100|500
Tuổi thọ Weibull với $\beta=2$, $\delta=[[d]]$. Tính trung bình, biết $\Gamma(1.5)=\dfrac{\sqrt\pi}2$.
= d*sqrt(pi)/2
v: I(x=>exp(-((x/d)**2)),0,8*d)
k: $\mu=\delta\,\Gamma\left(1+\frac1\beta\right)$.
s: $[[d]]\cdot\dfrac{\sqrt\pi}2\approx[[d*sqrt(pi)/2]]$.
