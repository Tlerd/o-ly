time: 20
# Hình dung
Hai xe buýt cùng tới trung bình lúc 7 giờ. Xe nào **đúng giờ** hơn? So độ dao động. Với phương sai, ta không trừ mà **chia**: tỉ số gần 1 là ngang nhau, xa 1 là khác nhau.
@sim dist {"kind":"f","from":0,"to":3,"title":"Phân phối F: tỉ số hai phương sai mẫu"}
# Bài giảng
### Kiểm định F
Hai mẫu chuẩn độc lập, $H_0:\sigma_1^2=\sigma_2^2$:
$$f_0=\frac{s_1^2}{s_2^2}$$
theo phân phối $F$ với $n_1-1$ và $n_2-1$ bậc tự do. Thứ tự hai bậc quan trọng: tử trước, mẫu sau. Mẹo: đặt phương sai mẫu **lớn hơn** lên tử, chỉ phải nhìn đuôi phải.
Cận trái: $f_{1-\alpha,u,v}=\dfrac1{f_{\alpha,v,u}}$. Đảo số và đảo bậc.

### Hai tỉ lệ
$H_0:p_1=p_2$. Nếu đúng thì gộp hai mẫu để ước lượng tỉ lệ chung:
$$\hat p=\frac{x_1+x_2}{n_1+n_2},\qquad z_0=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)\left(\frac1{n_1}+\frac1{n_2}\right)}}$$
Khoảng tin cậy cho $p_1-p_2$ thì **không** gộp, vì ở đó không giả sử hai tỉ lệ bằng nhau.

### Bảng chọn cho hai mẫu
- Trung bình, độc lập: $t$ gộp hoặc Welch.
- Trung bình, theo cặp: $t$ trên hiệu.
- Phương sai: $F$.
- Tỉ lệ: $z$.
- Không chuẩn: Wilcoxon.
# Công thức
- **F**: $f_0=\dfrac{s_1^2}{s_2^2}$, bậc $n_1-1,\ n_2-1$; $f_{1-\alpha,u,v}=\dfrac1{f_{\alpha,v,u}}$.
  ~ Hai máy rót, máy nào thất thường hơn? Lấy độ tản máy này chia máy kia. Gần 1 là như nhau.
  > \dfrac{s_1^2}{s_2^2} | gần 1 là như nhau
  > f_{\alpha,v,u} | đổi vai hai máy thì lật ngược phân số
  + a=3[1..6/0.5] b=2[1..6/0.5] n=15[5..40]
  = f_0=\frac{[[a*a]]}{[[b*b]]}=[[a*a/(b*b)]] | vạch trên 2.5% là $[[Finv(0.975,n-1,n-1)]]$
- **Khoảng tin cậy cho $\sigma_1^2/\sigma_2^2$**: $\left(\dfrac{s_1^2}{s_2^2}f_{1-\alpha/2,n_2-1,n_1-1};\ \dfrac{s_1^2}{s_2^2}f_{\alpha/2,n_2-1,n_1-1}\right)$.
  ~ Giăng lưới quanh tỉ số. Lưới không chứa 1 thì hai máy khác nhau thật.
  > \dfrac{s_1^2}{s_2^2} | tỉ số thấy trong mẫu
  > f_{1-\alpha/2,n_2-1,n_1-1} | kéo về đầu dưới
  > f_{\alpha/2,n_2-1,n_1-1} | kéo về đầu trên
  + q=2.25[0.2..6/0.05] n=15[5..60]
  = ([[q*Finv(0.025,n-1,n-1)]];\ [[q*Finv(0.975,n-1,n-1)]]) | tỉ số mẫu $[[q]]$, tin cậy 95%
- **Hai tỉ lệ**: $z_0$ với $\hat p$ gộp; khoảng tin cậy với hai $\hat p$ riêng.
  ~ Quảng cáo A có 40/200 người bấm, B có 25/200. Khi kiểm định "như nhau" thì gộp chung một tỉ lệ. Khi hỏi "hơn bao nhiêu" thì để riêng.
  > \hat p | tỉ lệ người bấm
  > z_0 | lệch mấy lần mức thường gặp
  + a=40[5..100] b=25[5..100]
  = z_0=\frac{[[a/200]]-[[b/200]]}{[[sqrt((a+b)/400*(1-(a+b)/400)*2/200)]]}=[[(a-b)/200/sqrt((a+b)/400*(1-(a+b)/400)*2/200)]] | gộp $\hat p=[[(a+b)/400]]$
# Ví dụ
**Đề.** Nhóm dùng thảo dược: 27 trong 100 người khỏi. Nhóm giả dược: 19 trong 100. Có khác nhau không?

**Bước 1.** $\hat p=\dfrac{46}{200}=0.23$.

**Bước 2.** $z_0=\dfrac{0.27-0.19}{\sqrt{0.23\cdot0.77\cdot0.02}}=1.34$.

**Bước 3.** $p=0.18$. Chưa đủ bằng chứng thảo dược có tác dụng.
# Ngoài đời
Năm 1954, vắc xin bại liệt được thử trên khoảng 400 nghìn trẻ em Mỹ, chia ngẫu nhiên. Nhóm tiêm vắc xin có 28 ca trên 100 nghìn trẻ, nhóm giả dược 71 ca. Bệnh hiếm nên phải thử trên số người khổng lồ mới thấy khác biệt. Với 1000 trẻ mỗi nhóm, có lẽ cả hai nhóm đều không có ca nào.
# Lỗi hay gặp
- Đưa $s$ thay vì $s^2$ vào tỉ số $F$.
- Đảo bậc tự do của tử và mẫu.
- Dùng $\hat p$ gộp trong khoảng tin cậy.
- Dùng kiểm định $F$ khi số liệu không chuẩn. Nó rất nhạy.
# Câu hỏi
? 1 a=3..8 b=2..5 n=8|10|12 m=10|12|16
$s_1=[[a]]$, $n_1=[[n]]$; $s_2=[[b]]$, $n_2=[[m]]$. Tính $f_0=\dfrac{s_1^2}{s_2^2}$ và bậc tự do của tử.
= a*a/(b*b) ; n-1
l: $f_0$ ; bậc tử
v: [root(f=>f*b*b-a*a,0,99),range(2,n).length]
k: Tỉ số **phương sai**, bậc $n_1-1$ và $n_2-1$.
s: $\dfrac{[[a*a]]}{[[b*b]]}\approx[[a*a/(b*b)]]$, bậc $[[n-1]]$ và $[[m-1]]$.
? 1 n=100|200 x=20..40 y=10..19
Mẫu 1: $[[x]]$ trên $[[n]]$. Mẫu 2: $[[y]]$ trên $[[n]]$. Tính $\hat p$ gộp và $z_0$.
= (x+y)/(2*n) ; (x-y)/n/sqrt((x+y)/(2*n)*(1-(x+y)/(2*n))*2/n)
l: $\hat p$ ; $z_0$
v: (O=>[(x+y)/(2*n),sqrt(2*n*(O[0]*O[3]-O[1]*O[2])**2/((x+y)*(2*n-x-y)*n*n))])([x,y,n-x,n-y])
k: Dưới $H_0$ hai tỉ lệ bằng nhau nên gộp.
s: $\hat p=\dfrac{[[x+y]]}{[[2*n]]}=[[(x+y)/(2*n)]]$. $z_0=\dfrac{[[(x-y)/n]]}{[[sqrt((x+y)/(2*n)*(1-(x+y)/(2*n))*2/n)]]}\approx[[(x-y)/n/sqrt((x+y)/(2*n)*(1-(x+y)/(2*n))*2/n)]]$. $z_0^2$ đúng bằng $\chi_0^2$ của bảng $2\times2$.
? 2 u=5|8|10 v=6|9|12 a=0.05|0.025
Biết $f_{[[a]],[[v]],[[u]]}=[[Finv(1-a,v,u)]]$. Tính $f_{[[1-a]],[[u]],[[v]]}$.
= 1/Finv(1-a,v,u)
v: Finv(a,u,v)
k: $f_{1-\alpha,u,v}=\dfrac1{f_{\alpha,v,u}}$.
s: $\dfrac1{[[Finv(1-a,v,u)]]}\approx[[1/Finv(1-a,v,u)]]$.
? 2 f=1.8|2.5|3.2|4 n=9|11|16 m=9|13|16
$f_0=[[f]]$ với $n_1=[[n]]$, $n_2=[[m]]$, $H_1:\sigma_1^2>\sigma_2^2$. Tính giá trị p.
= 1-Fcdf(f,n-1,m-1)
v: 1-betaI((n-1)*f/((n-1)*f+m-1),(n-1)/2,(m-1)/2)
k: Đuôi phải của $F$ với $n_1-1$ và $n_2-1$ bậc.
s: $P(F_{[[n-1]],[[m-1]]}>[[f]])\approx[[1-Fcdf(f,n-1,m-1)]]$.
? 2 n=200|400 m=200|500 p=0.3|0.4 q=0.2|0.25
$\hat p_1=[[p]]$ ($n_1=[[n]]$), $\hat p_2=[[q]]$ ($n_2=[[m]]$). Tìm khoảng tin cậy 95% cho $p_1-p_2$.
= p-q-PhiInv(0.975)*sqrt(p*(1-p)/n+q*(1-q)/m) ; p-q+PhiInv(0.975)*sqrt(p*(1-p)/n+q*(1-q)/m)
l: cận dưới ; cận trên
v: [0.975,0.025].map(z=>root(x=>Phi((p-q-x)/hypot(sqrt(p*(1-p)/n),sqrt(q*(1-q)/m)))-z,-0.9,0.91))
k: Khoảng tin cậy không gộp tỉ lệ.
s: Sai số chuẩn $\approx[[sqrt(p*(1-p)/n+q*(1-q)/m)]]$, nhân 1.96 được $[[1.96*sqrt(p*(1-p)/n+q*(1-q)/m)]]$.
? 2
So sánh thời gian trung bình của **hai người thợ**, mỗi người làm 10 sản phẩm khác nhau, phương sai có vẻ rất khác. Dùng gì?
* Kiểm định $t$ Welch
- Kiểm định $t$ theo cặp
- Kiểm định $F$
- Kiểm định $z$ cho hai tỉ lệ
k: Tham số là trung bình, hai mẫu độc lập, phương sai không bằng nhau.
s: Không có cặp tự nhiên. $F$ chỉ trả lời câu hỏi về phương sai.
? 3 n=8|10|13 r=2|3|4
$n_1=n_2=[[n]]$, $\dfrac{s_1^2}{s_2^2}=[[r]]$. Tìm cận dưới của khoảng tin cậy 95% cho $\dfrac{\sigma_1^2}{\sigma_2^2}$.
= r/Finv(0.975,n-1,n-1)
v: root(t=>Fcdf(r/t,n-1,n-1)-0.975,0.05,r)
k: Hai bậc bằng nhau nên $f_{1-\alpha/2}=\dfrac1{f_{\alpha/2}}$.
s: $f_{0.025,[[n-1]],[[n-1]]}=[[Finv(0.975,n-1,n-1)]]$. $\dfrac{[[r]]}{[[Finv(0.975,n-1,n-1)]]}\approx[[r/Finv(0.975,n-1,n-1)]]$. [[r/Finv(0.975,n-1,n-1)<1?"Nhỏ hơn 1 nên chưa kết luận khác nhau.":"Lớn hơn 1: hai phương sai khác nhau."]]
