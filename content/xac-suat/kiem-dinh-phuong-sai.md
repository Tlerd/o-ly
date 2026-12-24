time: 20
# Hình dung
Hai quán phở đều nấu trung bình 10 phút. Quán A luôn 9 tới 11 phút. Quán B lúc 3 phút, lúc 25 phút. Trung bình không phân biệt được hai quán. Phải kiểm định **phương sai**. Còn câu "bao nhiêu phần trăm tô bị nguội" thì cần kiểm định **tỉ lệ**.
@sim dist {"kind":"chi2","from":0,"to":18,"title":"Phương sai mẫu quá lớn thì rơi vào đuôi phải"}
# Bài giảng
### Phương sai
$$\chi_0^2=\frac{(n-1)s^2}{\sigma_0^2}$$
với $n-1$ bậc. Thường ta sợ dao động **quá lớn**, nên $H_1:\sigma^2>\sigma_0^2$, bác bỏ ở đuôi phải. Số liệu phải gần chuẩn; kiểm định này nhạy với giả thiết đó hơn hẳn kiểm định $t$.

### Tỉ lệ
$$z_0=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$$
Chú ý dưới căn dùng $p_0$, không dùng $\hat p$, vì mọi thứ được tính **với giả sử $H_0$ đúng**. Khoảng tin cậy thì dùng $\hat p$, vì ở đó không có $H_0$.

### Mẫu nhỏ
$np_0<5$ thì bỏ xấp xỉ chuẩn, cộng thẳng xác suất nhị thức.

### Bảng tóm tắt
Trung bình: $t$. Phương sai: khi bình phương. Tỉ lệ: $z$.
# Công thức
- **Phương sai**: $\chi_0^2=\dfrac{(n-1)s^2}{\sigma_0^2}$, $n-1$ bậc.
  ~ Máy rót nước hứa độ lệch không quá $\sigma_0$. Đo thử, lấy độ tản thấy được chia cho độ tản đã hứa.
  > (n-1)s^2 | độ tản thấy được
  > \sigma_0^2 | độ tản đã hứa
  + n=20[5..50] s=1.3[0.5..3/0.1]
  = \frac{[[n-1]]\cdot[[s*s]]}{1^2}=[[(n-1)*s*s]] | nếu đúng lời hứa thì quanh $[[n-1]]$
  = p=[[1-chi2cdf((n-1)*s*s,n-1)]] | khả năng hên xui mà tản cỡ này
- **Tỉ lệ**: $z_0=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}=\dfrac{x-np_0}{\sqrt{np_0(1-p_0)}}$.
  ~ Tung 100 lần ra 60 ngửa. Xu có gian không? Lệch 10 lần, mà mức lệch thường gặp là 5 lần.
  > \hat p-p_0 | tỉ lệ thấy trừ tỉ lệ nghi
  > x-np_0 | cùng ý đó, đếm bằng số lần
  > \sqrt{np_0(1-p_0)} | mức lệch thường gặp
  + x=60[30..70] n=100[80..200/10]
  = z_0=\frac{[[x]]-[[n/2]]}{[[sqrt(n)/2]]}=[[(x-n/2)/(sqrt(n)/2)]] | xu công bằng, $p_0=0.5$
- **Cỡ mẫu cho tỉ lệ**: $n=\left(\dfrac{z_{\alpha/2}\sqrt{p_0(1-p_0)}+z_\beta\sqrt{p(1-p)}}{p-p_0}\right)^2$.
  ~ Phân biệt 50% với 52% khó hơn phân biệt 50% với 70% rất nhiều. Hiệu càng nhỏ, càng phải hỏi nhiều người.
  > p-p_0 | hai tỉ lệ cách nhau bao xa
  > z_{\alpha/2} | để ít báo nhầm
  > z_\beta | để ít bỏ sót
  + p=0.55[0.51..0.9/0.01]
  = n=\left(\frac{1.96\cdot0.5+1.28\sqrt{[[p*(1-p)]]}}{[[p-0.5]]}\right)^2=[[((1.96*0.5+1.2816*sqrt(p*(1-p)))/(p-0.5))**2]] | người, $p_0=0.5$, bỏ sót 10%
# Ví dụ
**Đề.** 20 chai có $s^2=0.0153$. Yêu cầu $\sigma^2\le0.01$. Có bằng chứng vượt chuẩn ở mức 5% không?

**Bước 1.** $H_1:\sigma^2>0.01$.

**Bước 2.** $\chi_0^2=\dfrac{19\cdot0.0153}{0.01}=29.07$.

**Bước 3.** $\chi^2_{0.05,19}=30.14>29.07$. Chưa bác bỏ được, $p\approx0.065$. Đáng ngờ nhưng chưa đủ.
# Ngoài đời
Nhà máy chip nói tỉ lệ lỗi dưới 5%. Khách kiểm 200 con, thấy 4 lỗi (2%). $z_0=\dfrac{0.02-0.05}{\sqrt{0.05\cdot0.95/200}}=-1.95$, $p=0.026$. Đủ bằng chứng ở mức 5%. Cùng tỉ lệ 2% nhưng chỉ kiểm 50 con (1 lỗi) thì không kết luận được gì.
# Lỗi hay gặp
- Dùng $\hat p$ dưới căn khi kiểm định tỉ lệ.
- Quên nhân $n-1$ trong $\chi_0^2$.
- Đưa $s$ vào chỗ $s^2$.
- Dùng xấp xỉ chuẩn khi $np_0$ quá nhỏ.
# Câu hỏi
? 1 n=11|16|21|26 s=2|3|4 v=4|5|8
$n=[[n]]$, $s=[[s]]$, $H_0:\sigma^2=[[v]]$. Tính $\chi_0^2$.
= (n-1)*s*s/v
v: S(()=>s*s/v,1,n-1)
k: $\chi_0^2=\dfrac{(n-1)s^2}{\sigma_0^2}$.
s: $\dfrac{[[n-1]]\cdot[[s*s]]}{[[v]]}=[[(n-1)*s*s/v]]$.
? 1 n=100|200|400 p=0.1|0.2|0.5 d=4|6|10
$H_0:p=[[p]]$. Mẫu $[[n]]$ có $[[n*p+d]]$ thành công. Tính $z_0$.
= d/sqrt(n*p*(1-p))
v: ((n*p+d)/n-p)/sqrt(p*(1-p)/n)
k: $z_0=\dfrac{x-np_0}{\sqrt{np_0(1-p_0)}}$.
s: $\dfrac{[[d]]}{\sqrt{[[n*p*(1-p)]]}}\approx[[d/sqrt(n*p*(1-p))]]$.
? 2 n=10|15|20 r=1.5|1.8|2.2
$n=[[n]]$, $\dfrac{s^2}{\sigma_0^2}=[[r]]$, $H_1:\sigma^2>\sigma_0^2$. Tính giá trị p.
= 1-chi2cdf((n-1)*r,n-1)
v: I(x=>x**((n-3)/2)*exp(-x/2),(n-1)*r,inf)/(2**((n-1)/2)*gamma((n-1)/2))
k: Đuôi phải của khi bình phương $n-1$ bậc.
s: $\chi_0^2=[[(n-1)*r]]$. $P(\chi^2_{[[n-1]]}>[[(n-1)*r]])\approx[[1-chi2cdf((n-1)*r,n-1)]]$.
? 2 n=100|200 p=0.05|0.1 x=1..3
$H_0:p=[[p]]$, $H_1:p<[[p]]$. Mẫu $[[n]]$ có $[[x]]$ lỗi. Tính giá trị p **chính xác** bằng nhị thức.
= S(k=>binom(k,n,p),0,x)
v: S(k=>exp(lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1)+k*ln(p)+(n-k)*ln(1-p)),0,x)
k: $P(X\le x)$ với $X\sim B(n,p_0)$.
s: $\displaystyle\sum_{k=0}^{[[x]]}\binom{[[n]]}k[[p]]^k[[1-p]]^{[[n]]-k}\approx[[S(k=>binom(k,n,p),0,x)]]$.
? 2
Vì sao kiểm định tỉ lệ dùng $p_0(1-p_0)$ dưới căn?
* Vì giá trị p được tính với giả sử $H_0$ đúng
- Vì $\hat p$ luôn sai
- Vì $p_0$ lớn hơn $\hat p$
- Vì mẫu nhỏ
k: Mọi xác suất trong kiểm định đều tính dưới $H_0$.
s: Nếu $H_0$ đúng thì $V(\hat P)=\dfrac{p_0(1-p_0)}n$, biết chính xác, không cần ước lượng.
? 2 n=15|20|25 v=4|9|16
$H_0:\sigma^2=[[v]]$, $H_1:\sigma^2>[[v]]$, $n=[[n]]$, $\alpha=0.05$. Bác bỏ khi $s^2$ vượt bao nhiêu?
= v*chi2inv(0.95,n-1)/(n-1)
v: root(q=>chi2cdf((n-1)*q/v,n-1)-0.95,v,6*v)
k: $\dfrac{(n-1)s^2}{\sigma_0^2}>\chi^2_{0.05,n-1}$.
s: $\dfrac{[[v]]\cdot[[chi2inv(0.95,n-1)]]}{[[n-1]]}\approx[[v*chi2inv(0.95,n-1)/(n-1)]]$.
? 3 p=0.1|0.2 q=0.3|0.4
$H_0:p=[[p]]$, một phía $\alpha=0.05$. Muốn lực 0.9 khi $p=[[q]]$. Cần cỡ mẫu bao nhiêu?
= ceil(((PhiInv(0.95)*sqrt(p*(1-p))+PhiInv(0.9)*sqrt(q*(1-q)))/(q-p))**2)
v: range(1,3000).find(n=>Phi((p+PhiInv(0.95)*sqrt(p*(1-p)/n)-q)/sqrt(q*(1-q)/n))<=0.1)
k: Công thức cỡ mẫu với hai phương sai khác nhau dưới $H_0$ và $H_1$.
s: $\left(\dfrac{1.645\cdot[[sqrt(p*(1-p))]]+1.282\cdot[[sqrt(q*(1-q))]]}{[[q-p]]}\right)^2$, làm tròn lên $[[ceil(((PhiInv(0.95)*sqrt(p*(1-p))+PhiInv(0.9)*sqrt(q*(1-q)))/(q-p))**2)]]$.
