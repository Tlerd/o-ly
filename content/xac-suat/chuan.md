time: 35
# Hình dung
Thả hàng nghìn viên bi qua một bảng đinh. Mỗi cây đinh đẩy bi sang trái hoặc phải một chút, ngẫu nhiên. Ở đáy, bi chất thành hình **quả chuông**: nhiều ở giữa, thưa dần ra hai bên.
Chiều cao người, sai số đo, trọng lượng gói mì: hễ một con số là tổng của nhiều ảnh hưởng nhỏ thì nó có dáng chuông.
@sim dist {"kind":"normal","from":-1,"to":1}
# Bài giảng
### Hai con số nói hết
$\mu$ cho biết chuông đặt ở đâu. $\sigma$ cho biết chuông rộng cỡ nào. Dáng thì luôn giống nhau.

### Quy tắc 68, 95, 99.7
Trong vòng 1, 2, 3 độ lệch chuẩn quanh trung bình có 68%, 95%, 99.7% số liệu. Vượt quá $3\sigma$ là chuyện hiếm: khoảng 3 phần nghìn.

### Chuẩn hóa
Không có công thức đẹp cho diện tích dưới chuông, nên người ta lập một bảng duy nhất cho chuông chuẩn tắc $\mu=0$, $\sigma=1$. Mọi chuông khác đổi về nó:
$$Z=\frac{X-\mu}\sigma$$
$z$ trả lời câu "cách trung bình **mấy độ lệch chuẩn**?". Nhờ vậy so được điểm Toán 8 với chiều cao 1.80 m.

### Tính ngược
Biết xác suất, tìm ngưỡng: tra $z$ rồi đổi lại $x=\mu+z\sigma$. Nhớ vài số: $z_{0.05}=1.645$, $z_{0.025}=1.96$, $z_{0.01}=2.326$.

### Xấp xỉ nhị thức và Poisson
Nhị thức với $np>5$ và $n(1-p)>5$ có dáng gần chuông. Nhị thức là cột rời, chuông là đường liền, nên nới thêm nửa đơn vị: $P(X\le x)\approx\Phi\left(\dfrac{x+0.5-np}{\sqrt{np(1-p)}}\right)$. Poisson làm tương tự với $\lambda>5$.
# Công thức
- **Mật độ**: $f(x)=\dfrac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$.
- **Chuẩn hóa**: $P(X\le x)=\Phi\left(\dfrac{x-\mu}\sigma\right)$.
- **Đối xứng**: $\Phi(-z)=1-\Phi(z)$.
- **Khoảng**: $P(a<X<b)=\Phi(z_b)-\Phi(z_a)$.
- **Xấp xỉ nhị thức**: $\mu=np$, $\sigma=\sqrt{np(1-p)}$, kèm hiệu chỉnh $\pm0.5$.
# Ví dụ
**Đề.** Gói mì có khối lượng chuẩn, $\mu=75$ g, $\sigma=0.8$ g. Bao nhiêu phần trăm gói nhẹ hơn 74 g? Muốn chỉ 1% nhẹ hơn 74 g thì chỉnh $\mu$ thành bao nhiêu?

**Bước 1.** $z=\dfrac{74-75}{0.8}=-1.25$. $\Phi(-1.25)\approx0.106$, tức 10.6%.

**Bước 2.** Cần $\Phi(z)=0.01$, nên $z=-2.326$.

**Bước 3.** $\mu=74+2.326\cdot0.8\approx75.86$ g.
# Ngoài đời
Hãng giày sản xuất bao nhiêu đôi mỗi cỡ? Chiều dài bàn chân nam gần chuẩn. Hãng lấy diện tích dưới chuông giữa hai cỡ liền nhau rồi nhân với số khách. Vì vậy cỡ giữa luôn nhiều, cỡ rất to và rất nhỏ thì hiếm.
# Lỗi hay gặp
- Chia cho phương sai thay vì độ lệch chuẩn.
- Tra $\Phi(z)$ cho câu hỏi "lớn hơn" mà quên lấy 1 trừ.
- Quên hiệu chỉnh 0.5 khi xấp xỉ biến đếm.
- Áp dáng chuông cho mọi thứ. Thu nhập và thời gian chờ thường lệch hẳn.
# Câu hỏi
? 1 m=50..100 s=2..9 k=-2|-1.5|-1|0.5|1|2 x:=m+k*s
$X$ chuẩn với $\mu=[[m]]$, $\sigma=[[s]]$. Tính $P(X\le[[x]])$.
= Phi(k)
v: I(t=>phi((t-m)/s)/s,m-9*s,x)
k: Chuẩn hóa: $z=\dfrac{x-\mu}\sigma$.
s: $z=\dfrac{[[x]]-[[m]]}{[[s]]}=[[k]]$. $\Phi([[k]])\approx[[Phi(k)]]$.
? 1
Điểm thi chuẩn với $\mu=70$, $\sigma=5$. Khoảng bao nhiêu phần trăm điểm nằm giữa 60 và 80?
* 95%
- 68%
- 99.7%
- 50%
v: near(Phi(2)-Phi(-2),0.95,0.01)
k: Quy tắc 68, 95, 99.7.
s: 60 và 80 cách trung bình đúng $2\sigma$.
? 2 m=10..20 s=1..3 a=0.5|1|1.5 b=0.5|1|2
$X$ chuẩn với $\mu=[[m]]$, $\sigma=[[s]]$. Tính $P([[m-a*s]]<X<[[m+b*s]])$.
= Phi(a)+Phi(b)-1
v: I(t=>phi((t-m)/s)/s,m-a*s,m+b*s)
k: $\Phi(z_b)-\Phi(z_a)$.
s: $\Phi([[b]])-\Phi(-[[a]])\approx[[Phi(b)]]-[[Phi(-a)]]=[[Phi(a)+Phi(b)-1]]$.
? 2 m=100|200|500 s=5|8|10 p=0.9|0.95|0.99
$X$ chuẩn với $\mu=[[m]]$, $\sigma=[[s]]$. Tìm $x$ sao cho $P(X\le x)=[[p]]$.
= m+s*PhiInv(p)
v: root(x=>Phi((x-m)/s)-p,m,m+8*s)
k: Tra $z$ rồi đổi lại $x=\mu+z\sigma$.
s: $z=[[PhiInv(p)]]$. $x=[[m]]+[[PhiInv(p)]]\cdot[[s]]\approx[[m+s*PhiInv(p)]]$.
? 2 n=100|200|400 p=0.2|0.4|0.5 k=-1|0|1 x:=round(n*p+k*sqrt(n*p*(1-p)))
$X$ nhị thức với $n=[[n]]$, $p=[[p]]$. Dùng xấp xỉ chuẩn có hiệu chỉnh, tính $P(X\le[[x]])$.
= Phi((x+0.5-n*p)/sqrt(n*p*(1-p)))
v: 0.5+I(phi,0,(x+0.5-n*p)/sqrt(n*p*(1-p)))
k: $\mu=np$, $\sigma=\sqrt{np(1-p)}$, cộng thêm 0.5.
s: $z=\dfrac{[[x]]+0.5-[[n*p]]}{[[sqrt(n*p*(1-p))]]}=[[(x+0.5-n*p)/sqrt(n*p*(1-p))]]$. $\Phi(z)\approx[[Phi((x+0.5-n*p)/sqrt(n*p*(1-p)))]]$. Giá trị chính xác: $[[S(k=>exp(lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1)+k*ln(p)+(n-k)*ln(1-p)),0,x)]]$.
? 3 t=0.2|0.3|0.5 q=0.95|0.99
Đường kính trục phải nằm trong $\mu\pm[[t]]$ mm. Quy trình chuẩn và đúng tâm. $\sigma$ lớn nhất bao nhiêu để ít nhất $[[100*q]]\%$ trục đạt?
= t/PhiInv((1+q)/2)
u: mm
v: root(s=>2*Phi(t/s)-1-q,1e-3,5)
k: Hai đuôi bằng nhau: $2\Phi\left(\dfrac t\sigma\right)-1=q$.
s: $\Phi(z)=[[(1+q)/2]]$ cho $z=[[PhiInv((1+q)/2)]]$. $\sigma=\dfrac{[[t]]}{z}\approx[[t/PhiInv((1+q)/2)]]$ mm.
? 3 a=0.1|0.2 b=0.05|0.1 x=60 y=80
$X$ chuẩn. $P(X<[[x]])=[[a]]$ và $P(X>[[y]])=[[b]]$. Tìm $\mu$ và $\sigma$.
= (x*PhiInv(1-b)-y*PhiInv(a))/(PhiInv(1-b)-PhiInv(a)) ; (y-x)/(PhiInv(1-b)-PhiInv(a))
l: $\mu$ ; $\sigma$
v: solve([[1,PhiInv(a)],[1,PhiInv(1-b)]],[x,y])
k: Mỗi điều kiện cho một phương trình $x=\mu+z\sigma$.
s: $[[x]]=\mu+([[PhiInv(a)]])\sigma$ và $[[y]]=\mu+[[PhiInv(1-b)]]\sigma$. Trừ nhau được $\sigma\approx[[(y-x)/(PhiInv(1-b)-PhiInv(a))]]$, rồi thay lại được $\mu$.
