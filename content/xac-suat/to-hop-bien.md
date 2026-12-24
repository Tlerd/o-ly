time: 30
# Hình dung
Một thùng hàng gồm 12 chai nước. Mỗi chai nặng hơi khác nhau. Cả thùng thì sao? Trung bình cộng lại là chuyện hiển nhiên. Nhưng độ dao động **không** gấp 12, vì chai nặng bù cho chai nhẹ. Nó chỉ gấp $\sqrt{12}\approx3.5$ lần.
Mẹo "phương sai thì cộng, độ lệch chuẩn thì không" là cả bài này.
@sim scatter {"r":0.6,"title":"Chuẩn hai chiều: đám mây hình elip"}
# Bài giảng
### Tổ hợp tuyến tính
$Y=c_1X_1+c_2X_2$. Trung bình luôn cộng thẳng, dù độc lập hay không:
$$E(Y)=c_1\mu_1+c_2\mu_2$$
Phương sai thì có thêm số hạng tương tác, và hệ số bị **bình phương**:
$$V(Y)=c_1^2\sigma_1^2+c_2^2\sigma_2^2+2c_1c_2\sigma_{12}$$
Độc lập thì số hạng cuối biến mất. Hệ số $-1$ bình phương thành 1, nên $V(X_1-X_2)$ cũng là **tổng** hai phương sai. Trừ đi không làm giảm bất định.

### Trung bình mẫu
$\bar X$ của $n$ biến độc lập cùng phân phối: $E(\bar X)=\mu$, $V(\bar X)=\dfrac{\sigma^2}n$. Đây là nền móng của toàn bộ phần thống kê phía sau.

### Tổng các biến chuẩn
Tổ hợp tuyến tính của các biến chuẩn độc lập vẫn là chuẩn. Chỉ cần tính trung bình và phương sai rồi tra bảng.

### Đa thức
Nhị thức có hai kết quả. Nhiều kết quả (loại A, B, C) thì dùng phân phối đa thức. Nhìn riêng một loại, nó lại là nhị thức.

### Chuẩn hai chiều
Mật độ hình quả đồi, đường đồng mức là elip, nghiêng theo $\rho$. Riêng trường hợp này, $\rho=0$ **đủ** để kết luận độc lập.
# Công thức
- **Trung bình**: $E\left(\sum c_iX_i\right)=\sum c_i\mu_i$.
- **Phương sai**: $V\left(\sum c_iX_i\right)=\sum c_i^2\sigma_i^2+2\sum_{i<j}c_ic_j\sigma_{ij}$.
- **Trung bình mẫu**: $E(\bar X)=\mu$, $V(\bar X)=\dfrac{\sigma^2}n$.
- **Đa thức**: $P=\dfrac{n!}{x_1!\cdots x_k!}p_1^{x_1}\cdots p_k^{x_k}$.
- **Chuẩn hai chiều**: $E(Y|x)=\mu_Y+\rho\dfrac{\sigma_Y}{\sigma_X}(x-\mu_X)$, $V(Y|x)=\sigma_Y^2(1-\rho^2)$.
# Ví dụ
**Đề.** Trục có đường kính chuẩn $\mu=9.95$, $\sigma=0.02$ mm. Lỗ chuẩn $\mu=10$, $\sigma=0.03$ mm. Xác suất trục không lọt lỗ?

**Bước 1.** Khe hở $Y=\text{lỗ}-\text{trục}$: $\mu_Y=0.05$.

**Bước 2.** $\sigma_Y=\sqrt{0.02^2+0.03^2}=0.036$. Cộng phương sai dù đang trừ hai biến.

**Bước 3.** $P(Y<0)=\Phi\left(\dfrac{-0.05}{0.036}\right)=\Phi(-1.39)\approx0.083$.
# Ngoài đời
Thang máy ghi "13 người, 900 kg". Một người trung bình 62 kg, độ lệch chuẩn 10 kg. Tổng 13 người có trung bình 806 kg và độ lệch chuẩn $10\sqrt{13}\approx36$ kg, không phải 130 kg. Vượt 900 kg cách 2.6 độ lệch chuẩn: khoảng 5 phần nghìn. Nhà thiết kế còn thêm hệ số an toàn rất lớn phía sau con số đó.
# Lỗi hay gặp
- Cộng độ lệch chuẩn thay vì cộng phương sai.
- Trừ phương sai khi tính $V(X-Y)$.
- Quên bình phương hệ số.
- Lẫn $V(2X)=4\sigma^2$ với $V(X_1+X_2)=2\sigma^2$. Nhân đôi một chai khác với lấy hai chai.
# Câu hỏi
? 1 a=5..20 b=5..20 s=1..4 t=1..4
$X$, $Y$ độc lập, $\mu_X=[[a]]$, $\sigma_X=[[s]]$, $\mu_Y=[[b]]$, $\sigma_Y=[[t]]$. Tính trung bình và độ lệch chuẩn của $X-Y$.
= a-b ; sqrt(s*s+t*t)
l: $\mu$ ; $\sigma$
v: [dot([1,-1],[a,b]),sqrt(dot([1,-1],mv([[s*s,0],[0,t*t]],[1,-1])))]
k: Phương sai của hiệu hai biến độc lập là **tổng** hai phương sai.
s: $\mu=[[a-b]]$. $\sigma=\sqrt{[[s*s]]+[[t*t]]}\approx[[sqrt(s*s+t*t)]]$.
? 1 s=2..12 n=4|9|16|25|100
$X_1,\dots,X_{[[n]]}$ độc lập, cùng $\sigma=[[s]]$. Tính độ lệch chuẩn của $\bar X$.
= s/sqrt(n)
v: sqrt(n*s*s)/n
k: $V(\bar X)=\dfrac{\sigma^2}n$.
s: $\dfrac{[[s]]}{\sqrt{[[n]]}}=[[s/sqrt(n)]]$.
? 2 a=2..3 b=-3..-1 s=1..4 t=1..4 c=-3..3!0
$\sigma_X^2=[[s*s+3]]$, $\sigma_Y^2=[[t*t+3]]$, $\sigma_{XY}=[[c]]$. Tính $V([[a]]X [[+b]]Y)$.
= a*a*(s*s+3)+b*b*(t*t+3)+2*a*b*c
v: dot([a,b],mv([[s*s+3,c],[c,t*t+3]],[a,b]))
k: $V=c_1^2\sigma_1^2+c_2^2\sigma_2^2+2c_1c_2\sigma_{12}$.
s: $[[a*a]]\cdot[[s*s+3]]+[[b*b]]\cdot[[t*t+3]]+2\cdot[[a]]\cdot([[b]])\cdot([[c]])=[[a*a*(s*s+3)+b*b*(t*t+3)+2*a*b*c]]$.
? 2 n=6..15 m=50..70 s=5|8|10 z=1|1.5|2 L:=round(n*m+z*s*sqrt(n))
Cân nặng mỗi người chuẩn với $\mu=[[m]]$, $\sigma=[[s]]$ kg, độc lập. Tính xác suất tổng $[[n]]$ người vượt $[[L]]$ kg.
= 1-Phi((L-n*m)/(s*sqrt(n)))
v: Phi((m-L/n)/(s/sqrt(n)))
k: Tổng chuẩn: $\mu=n\mu$, $\sigma=\sigma\sqrt n$.
s: $\mu=[[n*m]]$, $\sigma=[[s]]\sqrt{[[n]]}\approx[[s*sqrt(n)]]$. $z=[[(L-n*m)/(s*sqrt(n))]]$. $P\approx[[1-Phi((L-n*m)/(s*sqrt(n)))]]$.
? 2 a=0.5|0.6 b=0.2|0.3 x=2..3 y=1..2 c:=round((1-a-b)*10)/10
Sản phẩm loại A, B, C có xác suất $[[a]]$, $[[b]]$, $[[c]]$. Lấy $[[x+y+1]]$ sản phẩm. Tính xác suất có $[[x]]$ loại A, $[[y]]$ loại B, 1 loại C.
= fact(x+y+1)/fact(x)/fact(y)*a**x*b**y*c
v: C(x+y+1,x)*C(y+1,y)*a**x*b**y*c
k: Phân phối đa thức.
s: $\dfrac{[[x+y+1]]!}{[[x]]!\,[[y]]!\,1!}\cdot[[a]]^{[[x]]}\cdot[[b]]^{[[y]]}\cdot[[c]]\approx[[fact(x+y+1)/fact(x)/fact(y)*a**x*b**y*c]]$.
? 2
$X$ là khối lượng một chai. So $V(2X)$ với $V(X_1+X_2)$, trong đó $X_1$, $X_2$ là hai chai độc lập.
* $V(2X)$ gấp đôi $V(X_1+X_2)$
- Bằng nhau
- $V(2X)$ bằng một nửa $V(X_1+X_2)$
- $V(2X)$ gấp bốn lần $V(X_1+X_2)$
v: 4*7==2*(7+7)
k: Hệ số bị bình phương. Biến độc lập thì cộng phương sai.
s: $V(2X)=4\sigma^2$, còn $V(X_1+X_2)=2\sigma^2$. Hai chai khác nhau bù trừ cho nhau.
? 3 m=160|165|170 s=5|6 r=0.5|0.6|0.8 w=55|60 t=6|8 d=5|10
Chiều cao $X$ và cân nặng $Y$ theo chuẩn hai chiều: $\mu_X=[[m]]$, $\sigma_X=[[s]]$, $\mu_Y=[[w]]$, $\sigma_Y=[[t]]$, $\rho=[[r]]$. Với người cao $[[m+d]]$ cm, tính trung bình và độ lệch chuẩn của cân nặng.
= w+r*t/s*d ; t*sqrt(1-r*r)
l: $\mu$ ; $\sigma$
v: (f=>{const Z=I(f,w-90,w+130),M=I(y=>y*f(y),w-90,w+130)/Z;return [M,sqrt(I(y=>(y-M)**2*f(y),w-90,w+130)/Z)]})(y=>exp(-((d/s)**2-2*r*d/s*(y-w)/t+((y-w)/t)**2)/(2*(1-r*r))))
k: $E(Y|x)=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)$, $\sigma_{Y|x}=\sigma_Y\sqrt{1-\rho^2}$.
s: $[[w]]+[[r]]\cdot\dfrac{[[t]]}{[[s]]}\cdot[[d]]\approx[[w+r*t/s*d]]$. $\sigma=[[t]]\sqrt{1-[[r]]^2}\approx[[t*sqrt(1-r*r)]]$.
