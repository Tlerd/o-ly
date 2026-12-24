time: 30
# Hình dung
Bắt cá trong nước đục. Dùng lao đâm một phát thì gần như chắc chắn trượt. Dùng **lưới** thì có cơ hội. $\bar x$ là cây lao. Khoảng tin cậy là tấm lưới.
"95%" nói về **người quăng lưới**: quăng nhiều lần thì 95% số lần bắt được. Còn tấm lưới vừa kéo lên thì có cá hoặc không.
@sim ci
# Bài giảng
### Dựng lưới
CLT cho biết $\bar X$ nằm trong $\mu\pm1.96\dfrac\sigma{\sqrt n}$ với xác suất 95%. Lật ngược câu đó: $\mu$ nằm trong $\bar X\pm1.96\dfrac\sigma{\sqrt n}$ cũng với xác suất 95%.

### Ba núm chỉnh độ rộng
- Tin cậy cao hơn: lưới rộng hơn.
- Mẫu lớn hơn: lưới hẹp hơn, theo $\sqrt n$.
- Tổng thể ồn hơn: lưới rộng hơn.

### Không biết $\sigma$: phân phối t
Thực tế hầu như không ai biết $\sigma$. Thay bằng $s$ thì thêm một nguồn bất định, nên quả chuông dày đuôi hơn: phân phối $t$ với $n-1$ bậc tự do. Mẫu nhỏ thì $t$ khác $z$ rõ rệt. Mẫu trên 40 thì gần như nhau.
@sim dist {"kind":"t","from":-2,"to":2}

### Chọn cỡ mẫu
Muốn sai số không quá $E$: $n=\left(\dfrac{z\sigma}E\right)^2$, luôn làm tròn **lên**.

### Một phía
Chỉ quan tâm "ít nhất bao nhiêu" thì dồn cả $\alpha$ về một phía, dùng $z_\alpha$ thay vì $z_{\alpha/2}$.
# Công thức
- **Biết $\sigma$**: $\bar x\pm z_{\alpha/2}\dfrac\sigma{\sqrt n}$.
  ~ Bắt cá bằng lưới thay vì bằng lao. Lưới rộng thì dễ trúng, nhưng nói chung chung hơn. Làm 100 lần thì khoảng 95 lần lưới trùm được số thật.
  > \bar x | tâm lưới
  > z_{\alpha/2} | muốn chắc hơn thì số này lớn hơn
  > \dfrac\sigma{\sqrt n} | trung bình thường lệch cỡ này
  + z=1.96[1..3/0.02] n=25[4..200]
  = 100\pm[[z]]\cdot\frac{10}{\sqrt{[[n]]}}=100\pm[[z*10/sqrt(n)]] | $\sigma=10$; chắc $[[(2*Phi(z)-1)*100]]\%$
  # 80..120 -1..1.4 bare: line 80,0,120,0; line 100-z*10/sqrt(n),0.3,100+z*10/sqrt(n),0.3 @1; dot 100,0.3 @2
- **Không biết $\sigma$**: $\bar x\pm t_{\alpha/2,\,n-1}\dfrac s{\sqrt n}$, tổng thể gần chuẩn.
  ~ Không biết độ tản thật, phải đoán từ mẫu. Thêm một điều không chắc nên lưới phải rộng hơn chút.
  > t_{\alpha/2,\,n-1} | thay $z$, lớn hơn khi mẫu ít
  > s | độ tản đoán từ mẫu
  > \sqrt n | đo nhiều thì hẹp lại
  + n=5[2..60] s=10[1..20]
  = t=[[tinv(0.975,n-1)]] | so với $z=1.96$; mẫu càng ít càng rộng
  = \pm[[tinv(0.975,n-1)*s/sqrt(n)]] | nửa bề rộng lưới, tin cậy 95%
  # 1..60 1.5..5 [n|t]: curve tinv(0.975,x-1), 3, 60; dash 1,1.96,60,1.96 @1; dot n,tinv(0.975,n-1) @2
- **Cỡ mẫu**: $n=\left(\dfrac{z_{\alpha/2}\,\sigma}E\right)^2$, làm tròn lên.
  ~ Muốn lưới hẹp cỡ $E$ thì phải đo bao nhiêu lần? Hẹp gấp đôi thì phải đo gấp bốn.
  > z_{\alpha/2} | muốn chắc cỡ nào
  > \sigma | dữ liệu tản cỡ nào
  > E | sai tối đa cho phép
  + s=10[1..20] E=2[0.5..5/0.5]
  = n=\left(\frac{1.96\cdot[[s]]}{[[E]]}\right)^2=[[(1.96*s/E)**2]]\to[[ceil((1.96*s/E)**2)]] | làm tròn lên cho chắc
- **Hệ số hay dùng**: $z_{0.05}=1.645$, $z_{0.025}=1.96$, $z_{0.005}=2.576$.
  ~ Ba số hay dùng, tương ứng tin cậy 90%, 95% và 99%. Càng muốn chắc thì vạch càng ra xa.
  > 1.645 | bỏ 5% mỗi bên
  > 1.96 | bỏ 2.5% mỗi bên
  > 2.576 | bỏ 0.5% mỗi bên
  + z=1.96[0.5..3/0.02]
  = \text{giữa hai vạch }[[(2*Phi(z)-1)*100]]\% | phần nằm trong
  # -4..4 0..0.45 [z|]: area exp(-x*x/2)/sqrt(2*pi), -z, z @1; curve exp(-x*x/2)/sqrt(2*pi)
# Ví dụ
**Đề.** Đo 16 viên gạch: $\bar x=52$ MPa, $s=4$ MPa. Tìm khoảng tin cậy 95% cho $\mu$.

**Bước 1.** Không biết $\sigma$, dùng $t$ với 15 bậc: $t_{0.025,15}=2.131$.

**Bước 2.** Sai số: $2.131\cdot\dfrac4{\sqrt{16}}=2.13$.

**Bước 3.** $(49.87;\ 54.13)$ MPa. Dùng nhầm $z$ sẽ ra lưới hẹp hơn 8% và tự tin quá mức.
# Ngoài đời
Guinness thuê nhà hóa học William Gosset để giữ chất lượng bia. Mỗi mẻ thử rất tốn, nên mẫu chỉ có vài số, và công thức $z$ cho kết quả sai. Ông tìm ra phân phối $t$ năm 1908. Hãng bia không cho nhân viên công bố, nên ông ký tên "Student". Vì vậy ngày nay có tên "Student's t".
# Lỗi hay gặp
- Nói "có 95% xác suất $\mu$ nằm trong $(49.87;54.13)$". $\mu$ là một số cố định. 95% là tỉ lệ thành công của phương pháp.
- Dùng $z$ khi phải dùng $t$.
- Quên chia $\sqrt n$.
- Hiểu nhầm rằng 95% **số liệu** nằm trong khoảng này.
# Câu hỏi
? 1 x=50|80|120 s=6|10|15 n=25|36|100 c=0.9|0.95|0.99
$\bar x=[[x]]$, $\sigma=[[s]]$ đã biết, $n=[[n]]$. Tìm khoảng tin cậy $[[100*c]]\%$ cho $\mu$.
= x-PhiInv((1+c)/2)*s/sqrt(n) ; x+PhiInv((1+c)/2)*s/sqrt(n)
l: cận dưới ; cận trên
v: [root(m=>1-Phi((x-m)/(s/sqrt(n)))-(1-c)/2,x-9*s,x),root(m=>Phi((x-m)/(s/sqrt(n)))-(1-c)/2,x,x+9*s)]
k: $\bar x\pm z_{\alpha/2}\dfrac\sigma{\sqrt n}$.
s: $z=[[PhiInv((1+c)/2)]]$, sai số $[[PhiInv((1+c)/2)*s/sqrt(n)]]$.
? 1
Khoảng tin cậy 95% là $(10;14)$. Cách hiểu nào đúng?
* Phương pháp này cho khoảng chứa $\mu$ trong 95% số lần lấy mẫu
- 95% số liệu nằm giữa 10 và 14
- $\mu$ dao động giữa 10 và 14
- $\bar x$ có 95% khả năng nằm giữa 10 và 14
k: 95% là tính chất của phương pháp, không phải của một khoảng cụ thể.
s: $\bar x$ chắc chắn bằng 12, nằm ngay giữa. $\mu$ là số cố định.
? 2 x=20|35|60 s=3|5|8 n=9|12|16|25
Mẫu chuẩn, $\bar x=[[x]]$, $s=[[s]]$, $n=[[n]]$. Tìm khoảng tin cậy 95% cho $\mu$.
= x-tinv(0.975,n-1)*s/sqrt(n) ; x+tinv(0.975,n-1)*s/sqrt(n)
l: cận dưới ; cận trên
v: [-1,1].map(q=>x+q*s/sqrt(n)*root(t=>I(u=>(1+u*u/(n-1))**(-n/2),0,t)/I(u=>(1+u*u/(n-1))**(-n/2),0,inf)-0.95,0,9))
k: Không biết $\sigma$: dùng $t$ với $n-1$ bậc tự do.
s: $t_{0.025,[[n-1]]}=[[tinv(0.975,n-1)]]$. Sai số $[[tinv(0.975,n-1)*s/sqrt(n)]]$.
? 2 s=5|12|20 e=1|2|3 c=0.9|0.95|0.99
$\sigma=[[s]]$. Cần mẫu nhỏ nhất bao nhiêu để sai số của khoảng tin cậy $[[100*c]]\%$ không quá $[[e]]$?
= ceil((PhiInv((1+c)/2)*s/e)**2)
v: range(1,3000).find(n=>PhiInv((1+c)/2)*s/sqrt(n)<=e)
k: $n=\left(\dfrac{z\sigma}E\right)^2$, làm tròn lên.
s: $\left(\dfrac{[[PhiInv((1+c)/2)]]\cdot[[s]]}{[[e]]}\right)^2\approx[[(PhiInv((1+c)/2)*s/e)**2]]$, làm tròn lên $[[ceil((PhiInv((1+c)/2)*s/e)**2)]]$.
? 2 a=10..30 w=2..8
Khoảng tin cậy cho $\mu$ là $([[a]];[[a+2*w]])$ với $n=25$. Nếu lấy $n=100$ mà $\bar x$, $\sigma$ không đổi thì khoảng mới là gì?
= a+w/2 ; a+3*w/2
l: cận dưới ; cận trên
v: [-1,1].map(q=>a+w+q*w*sqrt(25)/sqrt(100))
k: Sai số tỉ lệ với $\dfrac1{\sqrt n}$.
s: Tâm $[[a+w]]$, sai số cũ $[[w]]$. Mẫu gấp 4 nên sai số còn $[[w/2]]$.
? 2 x=100|250 s=10|20 n=16|25
Mẫu chuẩn, $\bar x=[[x]]$, $s=[[s]]$, $n=[[n]]$. Tìm **cận dưới** tin cậy 95% một phía cho $\mu$.
= x-tinv(0.95,n-1)*s/sqrt(n)
v: root(m=>tcdf((x-m)/(s/sqrt(n)),n-1)-0.95,x-5*s,x)
k: Một phía: dồn cả $\alpha$ về một bên, dùng $t_{\alpha,n-1}$.
s: $t_{0.05,[[n-1]]}=[[tinv(0.95,n-1)]]$. $[[x]]-[[tinv(0.95,n-1)]]\cdot\dfrac{[[s]]}{\sqrt{[[n]]}}\approx[[x-tinv(0.95,n-1)*s/sqrt(n)]]$.
? 3 c=0.9|0.95 k=3..6
Có $[[k]]$ khoảng tin cậy độc lập, mỗi khoảng ở mức $[[100*c]]\%$. Tính xác suất **tất cả** đều chứa tham số của mình.
= c**k
v: binom(k,k,c)
k: Các biến cố độc lập thì nhân xác suất.
s: $[[c]]^{[[k]]}\approx[[c**k]]$. Làm càng nhiều khoảng, càng dễ có ít nhất một khoảng trượt.
