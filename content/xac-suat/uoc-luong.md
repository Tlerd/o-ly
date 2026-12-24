time: 30
# Hình dung
Hai người ném phi tiêu. Người thứ nhất ném chụm nhưng luôn lệch sang trái. Người thứ hai ném tỏa quanh hồng tâm. Ai giỏi hơn?
Mỗi công thức ước lượng là một người ném. **Độ chệch** là khoảng lệch của cụm so với tâm. **Phương sai** là độ tỏa. Người giỏi cần cả hai nhỏ.
@story bia-ban

Giờ tự tay thử:
@sim graph {"f":["x^7 (1-x)^3 * 450"],"names":["L(p)"],"view":[-0.05,1.05,-0.15,1.3],"x":0.7,"title":"Tung 10 lần được 7 ngửa: hợp lý nhất khi p = 0.7"}
# Bài giảng
### Không chệch
$\hat\Theta$ không chệch khi $E(\hat\Theta)=\theta$: ném vô số lần thì trung bình rơi đúng tâm. $\bar X$ không chệch cho $\mu$. $S^2$ chia $n-1$ không chệch cho $\sigma^2$.

### Sai số bình phương trung bình
$$MSE(\hat\Theta)=V(\hat\Theta)+(\text{độ chệch})^2$$
Đôi khi chấp nhận chệch một chút để đổi lấy phương sai nhỏ hơn nhiều là món hời.

### Phương pháp mômen
Cho mômen của mẫu bằng mômen của mô hình rồi giải. Phân phối mũ có trung bình $\dfrac1\lambda$, vậy $\hat\lambda=\dfrac1{\bar x}$. Nhanh, dễ, đôi khi kém chính xác.

### Hợp lý cực đại
Hỏi ngược: "với giá trị $\theta$ nào thì số liệu ta **đã thấy** dễ xảy ra nhất?" Viết xác suất của toàn bộ mẫu thành hàm của $\theta$, gọi là $L(\theta)$, rồi tìm chỗ lớn nhất. Vì tích dài khó lấy đạo hàm, ta dùng $\ln L$.

### Vì sao người ta thích nó
Với mẫu lớn: gần như không chệch, phương sai gần nhỏ nhất có thể, và gần chuẩn. Lại có tính **bất biến**: MLE của $\sigma$ là căn của MLE của $\sigma^2$.

### Bayes
Có niềm tin trước về $\theta$ thì kết hợp nó với số liệu. Kết quả là trung bình có trọng số giữa niềm tin cũ và số liệu mới. Số liệu nhiều thì niềm tin cũ mờ dần.

### Hậu nghiệm bằng con số
Niềm tin ban đầu gọi là phân phối **tiên nghiệm**, niềm tin sau khi có số liệu gọi là **hậu nghiệm**. Hậu nghiệm tỉ lệ với hợp lý nhân tiên nghiệm. Với trung bình của phân phối chuẩn, tiên nghiệm $N(\mu_0,\sigma_0^2)$ cho ước lượng Bayes
$$\hat\mu=\frac{(\sigma^2/n)\,\mu_0+\sigma_0^2\,\bar x}{\sigma_0^2+\sigma^2/n}$$
$n$ lớn thì $\sigma^2/n$ nhỏ, và $\hat\mu$ tiến về $\bar x$.

### So hai ước lượng
Tỉ số $\dfrac{MSE(\hat\Theta_1)}{MSE(\hat\Theta_2)}$ gọi là **hiệu quả tương đối**. Nhỏ hơn 1 thì cái thứ nhất tốt hơn. Trong các ước lượng không chệch, cái có phương sai nhỏ nhất gọi là **MVUE**. Với phân phối chuẩn, $\bar X$ là MVUE của $\mu$.
# Công thức
- **Độ chệch**: $E(\hat\Theta)-\theta$; **MSE** $=V(\hat\Theta)+\text{chệch}^2$.
  ~ Hai xạ thủ. Người A bắn chụm nhưng lệch hẳn sang góc, người B quanh tâm nhưng tản mác. Sai tổng cộng gồm cả lệch và tản.
  > E(\hat\Theta)-\theta | tâm chùm đạn cách hồng tâm bao xa
  > V(\hat\Theta) | chùm đạn tản bao nhiêu
  > \text{chệch}^2 | độ lệch, bình phương để cùng đơn vị
  + b=2[-3..3/0.5] v=1[0.2..4/0.2]
  = MSE=[[v]]+([[b]])^2=[[v+b*b]] | sai tổng cộng
  # -5..5 -3.6..3.6 bare: circle 0,0,3; circle 0,0,1; circle b,0,sqrt(v) @1; line 0,0,b,0 @2; dot 0,0 @3
- **Hợp lý**: $L(\theta)=\prod f(x_i;\theta)$, giải $\dfrac{d\ln L}{d\theta}=0$.
  ~ Có vết chân trong vườn. Ai trong các nghi phạm khớp với vết chân nhất? Chọn $\theta$ làm cho dữ liệu đã thấy dễ xảy ra nhất.
  > \prod f(x_i;\theta) | khả năng thấy đúng bộ dữ liệu này
  > \dfrac{d\ln L}{d\theta} | bằng 0 là đang ở đỉnh
  + k=7[1..9] p=0.5[0.05..0.95/0.05]
  = L=[[p]]^{[[k]]}\cdot[[1-p]]^{[[10-k]]}=[[p**k*(1-p)**(10-k)]] | thấy $[[k]]$ ngửa trong 10 lần tung; đỉnh ở $\frac{[[k]]}{10}$
  # 0..1 0..1.15 [p|L so với đỉnh]: curve (x*10/k)**k*((1-x)*10/(10-k))**(10-k) @1; dot p,(p*10/k)**k*((1-p)*10/(10-k))**(10-k) @2; dash k/10,0,k/10,1.1 @3
- **MLE quen thuộc**: Bernoulli $\hat p=\bar x$; mũ $\hat\lambda=\dfrac1{\bar x}$; chuẩn $\hat\mu=\bar x$, $\hat\sigma^2=\dfrac{\sum(x_i-\bar x)^2}n$.
  ~ Những đáp án nghe rất tự nhiên: tỉ lệ thật đoán bằng tỉ lệ thấy được, trung bình thật đoán bằng trung bình mẫu.
  > \bar x | tỉ lệ hoặc trung bình thấy được
  > \dfrac1{\bar x} | chờ trung bình 5 phút thì mỗi phút 1/5 lần
  > \dfrac{\sum(x_i-\bar x)^2}n | chia $n$, hơi nhỏ hơn thật một chút
  + m=5[1..20]
  = \hat\lambda=\frac1{[[m]]}=[[1/m]] | mỗi phút, khi chờ trung bình $[[m]]$ phút
- **Bayes cho trung bình chuẩn**: $\hat\mu=\dfrac{(\sigma^2/n)\mu_0+\sigma_0^2\bar x}{\sigma_0^2+\sigma^2/n}$.
  ~ Trước khi đo bạn đã có ý kiến sẵn. Đo ít thì vẫn tin ý kiến cũ, đo nhiều thì tin số liệu. Kết quả nằm giữa hai bên.
  > \mu_0 | ý kiến có sẵn
  > \bar x | số liệu vừa đo
  > \sigma_0^2 | ý kiến cũ mơ hồ cỡ nào
  + n=4[1..50] x=10[0..20]
  = \hat\mu=\frac{([[4/n]])\cdot5+1\cdot[[x]]}{1+[[4/n]]}=[[(4/n*5+x)/(1+4/n)]] | $\mu_0=5$, $\sigma_0=1$, $\sigma=2$
  # -1..21 -1..1.5 bare: line 0,0,20,0; dot 5,0 @1; dot x,0 @2; dot (4/n*5+x)/(1+4/n),0.3 @3; text 5,-0.5,'ý kiến cũ' @1; text x,-0.8,'số liệu' @2
- **Bayes cho trung bình**: $\hat\mu=\dfrac{(\sigma^2/n)\mu_0+\sigma_0^2\bar x}{\sigma_0^2+\sigma^2/n}$.
  ~ Quán mới có một đánh giá 5 sao. Bạn chưa tin ngay, vì quán thường chỉ khoảng 4 sao. Càng nhiều đánh giá, bạn càng tin con số trung bình của chính quán đó.
  > \mu_0 | niềm tin trước khi có số liệu
  > \bar x | số liệu nói gì
  > \sigma_0^2 | niềm tin cũ lỏng lẻo cỡ nào. Càng lỏng thì càng nghe số liệu
  + n=4[1..40]
  = \hat\mu=\frac{\frac1{[[n]]}\cdot4+0.25\cdot5}{0.25+\frac1{[[n]]}}=[[(4/n+1.25)/(0.25+1/n)]] | với $\mu_0=4,\ \bar x=5,\ \sigma=1,\ \sigma_0=0.5$
  # 0..41 3.8..5.2 [n|sao]: curve (4/x+1.25)/(0.25+1/x); dash 0,4,41,4 @1; dash 0,5,41,5 @2; dot n,(4/n+1.25)/(0.25+1/n) @3
# Ví dụ
**Đề.** Thời gian chờ 5 khách: 2, 5, 1, 8, 4 phút, theo phân phối mũ. Tìm $\hat\lambda$ bằng hợp lý cực đại.

**Bước 1.** $L=\lambda^5e^{-\lambda\sum x_i}=\lambda^5e^{-20\lambda}$.

**Bước 2.** $\ln L=5\ln\lambda-20\lambda$.

**Bước 3.** $\dfrac5\lambda-20=0$, nên $\hat\lambda=0.25$ mỗi phút, tức trung bình 4 phút.
# Ngoài đời
Trong Thế chiến thứ hai, quân Đồng minh đoán số xe tăng Đức từ số sê-ri của xe bắt được. MLE là số lớn nhất $m$, nhưng nó luôn hụt, tức là chệch. Sửa thành $m+\dfrac mk-1$ với $k$ xe thì hết chệch. Con số đó sát sổ sách nhà máy tìm được sau chiến tranh hơn hẳn báo cáo tình báo.
# Lỗi hay gặp
- Coi $L(\theta)$ là xác suất của $\theta$. Nó là xác suất của **số liệu**, xem như hàm của $\theta$.
- Quên rằng MLE của $\sigma^2$ chia cho $n$ nên hơi chệch.
- Chỉ chọn ước lượng không chệch mà bỏ qua phương sai.
- Lấy đạo hàm bằng 0 khi cực đại nằm ở biên, như phân phối đều.
# Câu hỏi
? 1 n=20|40|50 k=3..18
Tung $[[n]]$ lần được $[[k]]$ lần ngửa. Tìm ước lượng hợp lý cực đại của $p$.
= k/n
v: argmax(p=>k*ln(p+1e-12)+(n-k)*ln(1-p+1e-12),0.001,0.999)
k: $L(p)=p^k(1-p)^{n-k}$.
s: $\dfrac kp-\dfrac{n-k}{1-p}=0$ cho $\hat p=\dfrac{[[k]]}{[[n]]}=[[k/n]]$.
? 1 v=2..9 b=-3..3!0
Một ước lượng có phương sai $[[v]]$ và độ chệch $[[b]]$. Tính MSE.
= v+b*b
v: mean([b-sqrt(v),b+sqrt(v)].map(t=>t*t))
k: $MSE=V+\text{chệch}^2$.
s: $[[v]]+([[b]])^2=[[v+b*b]]$.
? 2 a=1..9 b=1..9 c=1..9 d=1..9
Bốn thời gian chờ theo phân phối mũ: $[[a]],\ [[b]],\ [[c]],\ [[d]]$. Tìm $\hat\lambda$ hợp lý cực đại.
= 4/(a+b+c+d)
v: argmax(l=>4*ln(l)-l*(a+b+c+d),0.01,2)
k: $\ln L=n\ln\lambda-\lambda\sum x_i$.
s: $\dfrac4\lambda=[[a+b+c+d]]$, nên $\hat\lambda\approx[[4/(a+b+c+d)]]$.
? 2 s=2..6 a=0.2|0.3|0.4
$X_1,X_2$ độc lập, cùng $\mu$ và $\sigma^2=[[s*s]]$. $\hat\Theta=[[a]]X_1+[[round((1-a)*10)/10]]X_2$. Tính phương sai của $\hat\Theta$.
= (a*a+(1-a)**2)*s*s
v: dot([a,1-a],mv([[s*s,0],[0,s*s]],[a,1-a]))
k: Hệ số bị bình phương. Tổng hệ số bằng 1 nên không chệch.
s: $([[a]]^2+[[round((1-a)*10)/10]]^2)\cdot[[s*s]]\approx[[(a*a+(1-a)**2)*s*s]]$. Lớn hơn $\dfrac{\sigma^2}2=[[s*s/2]]$ của trung bình thường.
? 2
Vì sao phương sai mẫu chia cho $n-1$ thay vì $n$?
* Để $E(S^2)=\sigma^2$, tức là không chệch
- Để phương sai nhỏ hơn
- Vì một số liệu luôn bị bỏ đi
- Vì định lý giới hạn trung tâm yêu cầu
v: near(mean([0,0,1,1].map((x,i)=>variance([x,[0,1,0,1][i]]))),0.25)
k: Không chệch: trung bình của ước lượng bằng tham số.
s: Số liệu nằm gần $\bar x$ hơn gần $\mu$, nên tổng bình phương bị hụt. Chia cho số nhỏ hơn để bù.
? 3 m=50|60 t=4|9 v=36|64 n=9|16 x=54|66
Trước khi đo, bạn tin $\mu$ chuẩn với trung bình $[[m]]$, phương sai $[[t]]$. Đo $[[n]]$ lần, $\bar x=[[x]]$, $\sigma^2=[[v]]$. Tính ước lượng Bayes của $\mu$.
= (v/n*m+t*x)/(t+v/n)
v: argmin(u=>(u-m)**2/t+n*(u-x)**2/v,30,90)
k: Trung bình có trọng số giữa niềm tin cũ và số liệu.
s: $\dfrac{\sigma^2}n=[[v/n]]$. $\dfrac{[[v/n]]\cdot[[m]]+[[t]]\cdot[[x]]}{[[t]]+[[v/n]]}\approx[[(v/n*m+t*x)/(t+v/n)]]$. Nằm giữa $[[m]]$ và $[[x]]$.
? 3 a=2..9 b=2..9 c=2..9
Mật độ $f(x)=(\theta+1)x^\theta$, $0<x<1$. Mẫu $0.[[a]],\ 0.[[b]],\ 0.[[c]]$. Tìm $\hat\theta$ hợp lý cực đại.
= -1-3/(ln(a/10)+ln(b/10)+ln(c/10))
v: argmax(t=>3*ln(t+1)+t*ln(a*b*c/1000),-0.99,12)
k: $\ln L=n\ln(\theta+1)+\theta\sum\ln x_i$.
s: $\dfrac3{\theta+1}=-\sum\ln x_i=[[-ln(a*b*c/1000)]]$, nên $\hat\theta\approx[[-1-3/ln(a*b*c/1000)]]$.
? 3 m=40..60 x=62..80 n=4|9|16|25 s=6|10|12 t=2..5
Trước khi đo, ta tin $\mu\sim N([[m]],[[t]]^2)$. Đo $n=[[n]]$ mẫu với $\sigma=[[s]]$, được $\bar x=[[x]]$. Tìm ước lượng Bayes của $\mu$.
= (s*s/n*m+t*t*x)/(t*t+s*s/n)
v: argmin(u=>(u-m)**2/(2*t*t)+n*(u-x)**2/(2*s*s),0,120)
k: Trung bình có trọng số giữa $\mu_0$ và $\bar x$.
s: $\sigma^2/n=[[s*s/n]]$, $\sigma_0^2=[[t*t]]$. $\hat\mu\approx[[(s*s/n*m+t*t*x)/(t*t+s*s/n)]]$.
