time: 25
# Hình dung
Mưa lất phất trên sân gạch. Không ai điều khiển từng giọt, nhưng nhìn chung mỗi viên gạch nhận khoảng 3 giọt mỗi phút. Có viên 1 giọt, có viên 6 giọt.
Số giọt trên một viên gạch theo phân phối Poisson. Nó đếm những việc rơi **ngẫu nhiên** xuống thời gian hoặc không gian.
@sim dist {"kind":"poisson","from":0,"to":3}
# Bài giảng
### Từ nhị thức đến Poisson
Chia một giờ thành $n$ khoảnh khắc rất ngắn. Mỗi khoảnh khắc có cuộc gọi với xác suất rất nhỏ $p=\frac\lambda n$. Số cuộc gọi là nhị thức. Cho $n\to\infty$ mà giữ trung bình $np=\lambda$:
$$\binom nx\left(\frac\lambda n\right)^x\left(1-\frac\lambda n\right)^{n-x}\longrightarrow\frac{e^{-\lambda}\lambda^x}{x!}$$
Số $e^{-\lambda}$ đến từ giới hạn $\left(1-\frac\lambda n\right)^n$, cùng họ với lãi kép.

### Khi nào dùng được
1. Các sự kiện xảy ra độc lập.
2. Tốc độ trung bình không đổi.
3. Hai sự kiện không xảy ra đúng cùng một lúc.

### Đổi đơn vị trước tiên
Nếu có 6 cuộc gọi mỗi **giờ**, thì trong 20 **phút** trung bình có 2 cuộc. Luôn tính $\lambda$ cho đúng khoảng đang hỏi: $\lambda=\text{tốc độ}\times\text{độ dài}$.

### Dấu hiệu nhận ra
Poisson có trung bình **bằng** phương sai. Nếu số liệu có phương sai lớn hơn hẳn trung bình, các sự kiện đang tụ thành cụm, và mô hình Poisson không hợp.

### Dùng thay nhị thức
Khi $n$ lớn và $p$ nhỏ, tính Poisson với $\lambda=np$ dễ hơn nhiều mà kết quả gần như nhau.

### Quá trình Poisson
Sự kiện rơi rải rác theo thời gian hoặc không gian: cuộc gọi, vết xước trên dây. Mô hình đúng khi có ba điều:
- Trong một khoảng rất ngắn, gần như không có hai sự kiện cùng lúc.
- Xác suất có một sự kiện tỉ lệ với độ dài khoảng đó.
- Các khoảng rời nhau thì độc lập.

Số sự kiện trong khoảng dài $T$ có trung bình $\lambda T$. Nhớ đổi $\lambda$ và $T$ về cùng đơn vị.
# Công thức
- **Xác suất**: $P(X=x)=\dfrac{e^{-\lambda}\lambda^x}{x!}$, $x=0,1,2,\dots$
  ~ Quán nhỏ trung bình 4 khách mỗi giờ. Giờ này có đúng 6 khách không? Khách tới lẻ tẻ, không hẹn nhau, thì dùng Poisson.
  > \lambda^x | trung bình $\lambda$ lần, ta hỏi $x$ lần
  > x! | không phân biệt ai tới trước
  > e^{-\lambda} | chỉnh cho tổng bằng 1
  + lam=4[0.5..12/0.5] x=6[0..20]
  = \frac{e^{-[[lam]]}\cdot[[lam]]^{[[x]]}}{[[x]]!}=[[pois(x,lam)]] | đúng $[[x]]$ khách
  # -0.7..20.7 0..0.65 [khách|]: bars pois(k,lam), 0, 20; bars pois(k,lam), x, x @1
- **Trung bình và phương sai**: $\mu=\lambda$, $\sigma^2=\lambda$.
  ~ Trung bình 9 khách thì thường lệch khoảng 3 khách. Chỉ một số $\lambda$ cho cả trung bình lẫn độ thất thường.
  > \mu=\lambda | trung bình
  > \sigma^2=\lambda | phương sai cũng bằng đó
  + lam=9[1..25]
  = \sigma=\sqrt{[[lam]]}=[[sqrt(lam)]] | thường ở giữa $[[lam-sqrt(lam)]]$ và $[[lam+sqrt(lam)]]$
- **Không có gì xảy ra**: $P(X=0)=e^{-\lambda}$.
  ~ Trung bình 3 cuộc gọi mỗi giờ. Khả năng một giờ yên tĩnh hoàn toàn là khoảng 5%.
  > e^{-\lambda} | càng đông khách càng khó yên tĩnh
  + lam=3[0..8/0.5]
  = e^{-[[lam]]}=[[exp(-lam)]] | không có cuộc gọi nào
  # 0..8 0..1.1 [λ|]: curve exp(-x); dot lam,exp(-lam) @1
- **Đổi khoảng**: $\lambda_T=\lambda T$.
  ~ Một giờ 4 khách thì ba giờ 12 khách, nửa giờ 2 khách. Đổi khoảng thì phải đổi $\lambda$ trước khi tính.
  > \lambda | số trung bình mỗi giờ
  > T | số giờ đang xét
  + lam=4[1..10] T=3[0.5..8/0.5]
  = [[lam]]\cdot[[T]]=[[lam*T]] | khách trong $[[T]]$ giờ
- **Cộng**: hai Poisson độc lập cộng lại vẫn là Poisson, trung bình $\lambda_1+\lambda_2$.
  ~ Khách nam trung bình 2 người mỗi giờ, khách nữ 3 người. Gộp lại vẫn là khách tới lẻ tẻ, trung bình 5.
  > \lambda_1+\lambda_2 | cộng thẳng hai trung bình
  + a=2[0..8] b=3[0..8]
  = [[a]]+[[b]]=[[a+b]] | khách mỗi giờ
# Ví dụ
**Đề.** Dây đồng có trung bình 2.3 vết lỗi mỗi mm. Tính xác suất có đúng 2 vết trong 1 mm, và ít nhất 1 vết trong 2 mm.

**Bước 1.** Trong 1 mm: $\lambda=2.3$. $P(2)=\dfrac{e^{-2.3}\cdot2.3^2}{2}\approx0.265$.

**Bước 2.** Trong 2 mm: $\lambda=4.6$.

**Bước 3.** $P(X\ge1)=1-e^{-4.6}\approx0.990$.
# Ngoài đời
Tổng đài nhận trung bình 4 cuộc mỗi phút. Một phút có trên 8 cuộc chỉ xảy ra với xác suất khoảng 2%. Quản lý dựa vào đó để xếp số nhân viên.
Trong Thế chiến thứ hai, người ta chia nam London thành 576 ô để xem bom bay có nhắm vào khu nào không. Số bom mỗi ô khớp Poisson rất sát. Những cụm mà người dân thấy chỉ là ngẫu nhiên.
# Lỗi hay gặp
- Quên đổi $\lambda$ theo độ dài khoảng.
- Tính $P(X\ge1)$ bằng cách cộng mãi, thay vì $1-e^{-\lambda}$.
- Dùng Poisson khi tốc độ thay đổi, như lượng khách buổi trưa và nửa đêm.
- Nghĩ ngẫu nhiên thì phải rải đều. Ngẫu nhiên thật có cụm.
# Câu hỏi
? 1 l=1..5 x=0..4
$X$ theo Poisson với $\lambda=[[l]]$. Tính $P(X=[[x]])$.
= exp(-l)*l**x/fact(x)
v: C(1000000,x)*(l/1e6)**x*(1-l/1e6)**(1e6-x)
k: $P(X=x)=\dfrac{e^{-\lambda}\lambda^x}{x!}$.
s: $\dfrac{e^{-[[l]]}\cdot[[l]]^{[[x]]}}{[[fact(x)]]}\approx[[pois(x,l)]]$.
? 1 r=6|12|18|30 m=10|20|30
Một quầy có trung bình $[[r]]$ khách mỗi giờ. Trong $[[m]]$ phút, $\lambda$ bằng bao nhiêu?
= r*m/60
v: I(()=>r/60,0,m)
k: $\lambda$ bằng tốc độ nhân độ dài khoảng, cùng đơn vị.
s: $[[r]]\cdot\dfrac{[[m]]}{60}=[[r*m/60]]$.
? 2 r=0.5|0.8|1.2 t=2..4
Vải có trung bình $[[r]]$ lỗi mỗi mét. Tính xác suất có ít nhất một lỗi trong $[[t]]$ mét.
= 1-exp(-r*t)
v: S(k=>pois(k,r*t),1,80)
k: $P(X\ge1)=1-P(X=0)=1-e^{-\lambda}$.
s: $\lambda=[[r]]\cdot[[t]]=[[r*t]]$. $1-e^{-[[r*t]]}\approx[[1-exp(-r*t)]]$.
? 2 l=2..6
$X$ theo Poisson với $\lambda=[[l]]$. Tính $P(X\le2)$.
= exp(-l)*(1+l+l*l/2)
v: 1-S(k=>pois(k,l),3,120)
k: Cộng xác suất của 0, 1 và 2.
s: $e^{-[[l]]}\left(1+[[l]]+\dfrac{[[l*l]]}2\right)=[[1+l+l*l/2]]e^{-[[l]]}\approx[[exp(-l)*(1+l+l*l/2)]]$.
? 2 n=500|1000|2000 p=0.001|0.002|0.003
Mỗi chip hỏng với xác suất $[[p]]$, độc lập. Dùng xấp xỉ Poisson, tính xác suất không có chip hỏng nào trong $[[n]]$ chip.
= exp(-n*p)
v: pois(0,n*p)
k: $n$ lớn, $p$ nhỏ: dùng Poisson với $\lambda=np$.
s: $\lambda=[[n*p]]$. $e^{-[[n*p]]}\approx[[exp(-n*p)]]$. Nhị thức chính xác cho $[[(1-p)**n]]$: rất gần.
? 2
Số tai nạn mỗi ngày ở một nút giao có trung bình 2 và phương sai 9. Nhận xét nào hợp lý?
* Poisson không hợp, vì phương sai lớn hơn hẳn trung bình
- Poisson hợp với $\lambda=2$
- Poisson hợp với $\lambda=9$
- Poisson hợp với $\lambda=5.5$
v: 9>2*2
k: Poisson có trung bình bằng phương sai.
s: 9 lớn hơn 2 nhiều. Tai nạn có thể tụ theo ngày mưa hoặc ngày lễ, tức là tốc độ không cố định.
? 3 g=0.9|0.95|0.99 r=0.02|0.05|0.1
Đường ống có trung bình $[[r]]$ chỗ rò mỗi km. Đoạn ống dài nhất bao nhiêu km để xác suất không rò vẫn từ $[[g]]$ trở lên?
= -ln(g)/r
u: km
v: root(t=>pois(0,r*t+1e-15)-g,1e-6,100)
k: $P(X=0)=e^{-\lambda T}$. Giải theo $T$.
s: $e^{-[[r]]T}\ge[[g]]$, nên $T\le\dfrac{-\ln[[g]]}{[[r]]}\approx[[-ln(g)/r]]$ km.
