time: 30
# Hình dung
Gói mì ghi 75 g. Cân 25 gói, trung bình 74.2 g. Công ty ăn gian, hay chỉ là may rủi? Câu trả lời nằm ở tỉ số
$$\frac{\text{khoảng lệch}}{\text{độ dao động bình thường của trung bình}}$$
Lệch 0.8 g là nhiều nếu trung bình thường chỉ dao động 0.2 g, là ít nếu nó dao động 1 g.
@sim dist {"kind":"t","from":-2,"to":2,"title":"Phân phối t: thống kê rơi ra ngoài vùng giữa là đáng ngờ"}
# Bài giảng
### Kiểm định z và t
Biết $\sigma$: $z_0=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$. Không biết (gần như luôn vậy): $t_0=\dfrac{\bar x-\mu_0}{s/\sqrt n}$ với $n-1$ bậc tự do.

### Bảy bước
Tham số, $H_0$, $H_1$, thống kê, quy tắc bác bỏ, tính toán, kết luận **bằng lời của bài toán**.

### Cỡ mẫu
Muốn phát hiện độ lệch $\delta$ với lực $1-\beta$:
$$n\approx\frac{(z_{\alpha/2}+z_\beta)^2\sigma^2}{\delta^2}$$
Độ lệch nhỏ đi một nửa thì cần mẫu gấp bốn.

### Có ý nghĩa thống kê, có ý nghĩa thực tế
Với một triệu gói mì, lệch 0.02 g cũng cho $p<0.001$. Không khách hàng nào quan tâm 0.02 g. Luôn báo cáo kèm khoảng tin cậy.

### Kiểm định tương đương
Muốn chứng minh **giống nhau** (thuốc nội tương đương thuốc ngoại) thì không thể dùng "không bác bỏ $H_0$". Phải đảo vai: $H_0$ là "khác nhau quá mức cho phép $\delta$", và làm hai kiểm định một phía (TOST).

### Gộp giá trị p
Nhiều nghiên cứu nhỏ độc lập, gộp theo Fisher: $-2\sum\ln p_i$ theo khi bình phương $2m$ bậc.
# Công thức
- **z**: $z_0=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$; **t**: $t_0=\dfrac{\bar x-\mu_0}{s/\sqrt n}$, $n-1$ bậc.
  ~ Hộp sữa ghi 180 ml, đo 25 hộp trung bình chỉ 178. Hãng gian hay hên xui? Xem 2 ml đó bằng mấy lần mức lệch thường gặp.
  > \bar x-\mu_0 | lệch khỏi lời quảng cáo bao nhiêu
  > \sigma/\sqrt n | mức lệch thường gặp, khi biết $\sigma$
  > s/\sqrt n | mức lệch thường gặp, đoán từ mẫu
  + x=178[174..186/0.5] s=5[1..10] n=25[4..100]
  = t_0=\frac{[[x]]-180}{[[s]]/\sqrt{[[n]]}}=[[(x-180)/(s/sqrt(n))]] | lần mức lệch thường gặp
- **Bác bỏ hai phía**: $|t_0|>t_{\alpha/2,n-1}$.
  ~ Vẽ hai vạch, giữa hai vạch là "bình thường". Ra ngoài vạch, bên nào cũng được, thì kết luận là khác thật.
  > |t_0| | cách giữa bao xa, không kể bên nào
  > t_{\alpha/2,n-1} | vị trí vạch
  + t=2.3[-4..4/0.1] n=10[3..60]
  = |[[t]]|=[[abs(t)]],\quad\text{vạch }[[tinv(0.975,n-1)]] | $[[abs(t)>tinv(0.975,n-1)?'ngoài vạch: bác bỏ':'trong vạch: chưa đủ bằng chứng']]$
  # -4.5..4.5 0..0.45 [t|]: area exp(-x*x/2)/sqrt(2*pi), 0-tinv(0.975,n-1), tinv(0.975,n-1) @2; curve exp(-x*x/2)/sqrt(2*pi); line t,0,t,0.4 @1
- **Cỡ mẫu**: $n\approx\dfrac{(z_{\alpha/2}+z_\beta)^2\sigma^2}{\delta^2}$ (một phía: thay $z_{\alpha/2}$ bằng $z_\alpha$).
  ~ Muốn nghe tiếng muỗi thì cần phòng rất yên. Muốn phát hiện lệch nhỏ thì phải đo rất nhiều.
  > z_{\alpha/2} | để ít kết tội oan
  > z_\beta | để ít bỏ sót
  > \delta^2 | lệch nhỏ một nửa thì cần gấp bốn
  + d=0.5[0.1..2/0.1]
  = n\approx\frac{(1.96+1.28)^2}{[[d]]^2}=[[(1.96+1.2816)**2/(d*d)]] | $\alpha=0.05$, bỏ sót 10%, $\sigma=1$
- **Fisher**: $\chi_0^2=-2\sum\ln p_i$, $2m$ bậc.
  ~ Nhiều nhân chứng, ai cũng hơi nghi nhưng không ai chắc. Gộp các mối nghi lại có khi thành chắc chắn.
  > \ln p_i | mối nghi của từng nghiên cứu
  > 2m | $m$ nghiên cứu, mỗi cái góp 2 bậc
  + a=0.08[0.01..1/0.01] b=0.1[0.01..1/0.01] c=0.07[0.01..1/0.01]
  = \chi_0^2=-2(\ln[[a]]+\ln[[b]]+\ln[[c]])=[[-2*(ln(a)+ln(b)+ln(c))]] | 6 bậc
  = p=[[1-chi2cdf(-2*(ln(a)+ln(b)+ln(c)),6)]] | gộp lại
# Ví dụ
**Đề.** 15 đầu gậy golf có hệ số nảy trung bình 0.83725, $s=0.02456$. Có bằng chứng $\mu>0.82$ không, mức 5%?

**Bước 1.** $H_0:\mu=0.82$, $H_1:\mu>0.82$.

**Bước 2.** $t_0=\dfrac{0.83725-0.82}{0.02456/\sqrt{15}}=2.72$.

**Bước 3.** $t_{0.05,14}=1.761<2.72$, $p\approx0.008$. Bác bỏ $H_0$: hệ số nảy vượt 0.82.
# Ngoài đời
Thuốc gốc (generic) muốn được bán phải chứng minh **tương đương** với thuốc hiệu. Cơ quan quản lý yêu cầu khoảng tin cậy 90% của tỉ số nồng độ thuốc trong máu nằm trọn trong 80% tới 125%. Nếu chỉ cần "không thấy khác biệt", một công ty lười có thể thử trên 3 người, chẳng thấy gì, rồi tuyên bố giống nhau.
# Lỗi hay gặp
- Dùng $z$ khi $\sigma$ được tính từ mẫu nhỏ.
- Lẫn $n$ với $n-1$ bậc tự do.
- Kết luận "không khác" từ một mẫu nhỏ.
- Quên nhân đôi p cho kiểm định hai phía.
# Câu hỏi
? 1 m=50|75|100 d=1|2|3 s=4|5|8 n=16|25|36
$H_0:\mu=[[m]]$. Mẫu $n=[[n]]$ có $\bar x=[[m+d]]$, $s=[[s]]$. Tính $t_0$.
= d*sqrt(n)/s
v: root(t=>m+t*s/sqrt(n)-(m+d),-1,30)
k: $t_0=\dfrac{\bar x-\mu_0}{s/\sqrt n}$.
s: $\dfrac{[[d]]}{[[s/sqrt(n)]]}=[[d*sqrt(n)/s]]$.
? 1 n=10|15|20|25 t=1.5|2|2.5|3
Kiểm định $t$ hai phía, $n=[[n]]$, $t_0=[[t]]$. Tính giá trị p.
= 2*(1-tcdf(t,n-1))
v: 1-I(u=>(1+u*u/(n-1))**(-n/2),0,t)/I(u=>(1+u*u/(n-1))**(-n/2),0,inf)
k: Dùng phân phối $t$ với $n-1$ bậc, nhân đôi phần đuôi.
s: $2\,P(T_{[[n-1]]}>[[t]])\approx[[2*(1-tcdf(t,n-1))]]$.
? 2 s=2|4|6 d=1|2|3
$\sigma=[[s]]$. Kiểm định hai phía $\alpha=0.05$, muốn lực 0.9 khi lệch $[[d]]$. Cần $n$ bao nhiêu?
= ceil((PhiInv(0.975)+PhiInv(0.9))**2*s*s/d/d)
v: range(1,3000).find(n=>Phi(d*sqrt(n)/s-PhiInv(0.975))>=0.9)
k: $n=\dfrac{(z_{\alpha/2}+z_\beta)^2\sigma^2}{\delta^2}$, làm tròn lên.
s: $\dfrac{(1.96+1.282)^2\cdot[[s*s]]}{[[d*d]]}\approx[[(PhiInv(0.975)+PhiInv(0.9))**2*s*s/d/d]]$, làm tròn lên.
? 2 a=0.1|0.2 b=0.08|0.15 c=0.06|0.12
Ba nghiên cứu độc lập có $p=[[a]],[[b]],[[c]]$. Tính thống kê Fisher và giá trị p gộp.
= -2*ln(a*b*c) ; 1-chi2cdf(-2*ln(a*b*c),6)
l: $\chi_0^2$ ; p gộp
v: (q=>[-2*(ln(a)+ln(b)+ln(c)),q*(1-ln(q)+ln(q)**2/2)])(a*b*c)
k: $-2\sum\ln p_i$ theo khi bình phương $2m=6$ bậc.
s: $\chi_0^2=[[-2*ln(a*b*c)]]$, $p\approx[[1-chi2cdf(-2*ln(a*b*c),6)]]$. Từng nghiên cứu yếu, gộp lại mạnh hơn.
? 2
Muốn chứng minh hai loại thuốc **tương đương**, nên làm gì?
* Đặt $H_0$ là "khác nhau quá mức cho phép" rồi bác bỏ nó
- Kiểm định $H_0:\mu_1=\mu_2$ và không bác bỏ được
- Lấy mẫu thật nhỏ
- Tăng $\alpha$ lên 0.5
k: Chỉ bác bỏ mới là bằng chứng mạnh.
s: Không bác bỏ có thể chỉ vì mẫu nhỏ, không phải vì giống nhau.
? 2 l=48|49 u=53|55 m=47|50|56
Khoảng tin cậy 95% cho $\mu$ là $([[l]];[[u]])$. Kiểm định hai phía $H_0:\mu=[[m]]$ ở mức 5%: nhập 1 nếu bác bỏ, 0 nếu không.
= m<l||m>u?1:0
v: abs(m-(l+u)/2)>(u-l)/2?1:0
k: Bác bỏ đúng khi $\mu_0$ nằm ngoài khoảng tin cậy.
s: $[[m]]$ nằm [[m<l||m>u?"ngoài":"trong"]] khoảng $([[l]];[[u]])$.
? 3 n=25|100|400 d=0.2|0.5
$\sigma=2$, kiểm định z hai phía $\alpha=0.05$. Trung bình thật lệch $[[d]]$, $n=[[n]]$. Tính lực (cộng cả hai đuôi).
= Phi(d*sqrt(n)/2-PhiInv(0.975))+Phi(-d*sqrt(n)/2-PhiInv(0.975))
v: 1-I(x=>phi(x-d*sqrt(n)/2),-PhiInv(0.975),PhiInv(0.975))
k: Khi $H_1$ đúng, $Z\sim N(\delta\sqrt n/\sigma,1)$.
s: Tâm $[[d*sqrt(n)/2]]$. Lực $\approx[[Phi(d*sqrt(n)/2-PhiInv(0.975))+Phi(-d*sqrt(n)/2-PhiInv(0.975))]]$.
