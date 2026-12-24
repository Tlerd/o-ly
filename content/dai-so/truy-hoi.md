time: 30
# Hình dung
Đàn thỏ tháng này phụ thuộc đàn thỏ tháng trước và tháng trước nữa. Muốn biết tháng thứ 100, có cần tính từng tháng một không?
Không. Mỗi bước là nhân với cùng một ma trận. Đi 100 bước là lũy thừa 100. Mà lũy thừa thì trị riêng làm giúp.
@sim series {"a":"1.618034^n/2.236068","mode":"sequence","n":8,"from":1,"y":[-2,60],"title":"Số Fibonacci gần bằng φⁿ/√5"}
# Bài giảng
### Truy hồi thành ma trận
Dãy $x_{k+2}=x_{k+1}+x_k$. Đặt $v_k=\begin{bmatrix}x_k\\x_{k+1}\end{bmatrix}$. Khi đó $v_{k+1}=\begin{bmatrix}0&1\\1&1\end{bmatrix}v_k$, nên $v_k=A^kv_0$.

### Lối tắt
Trị riêng của ma trận này chính là nghiệm của phương trình đặc trưng: thay $x_k$ bằng $\lambda^k$, được $\lambda^2=\lambda+1$. Nghiệm tổng quát:
$$x_k=c_1\lambda_1^k+c_2\lambda_2^k$$
Hai điều kiện đầu cho $c_1$, $c_2$. Nếu $\lambda$ lặp, dùng $(c_1+c_2k)\lambda^k$.

### Ai thắng về lâu dài
Trị riêng có **trị tuyệt đối lớn nhất** quyết định tất cả. Với Fibonacci, tỉ số hai số liền nhau tiến tới tỉ lệ vàng 1.618. Lớn hơn 1 thì nổ ra, nhỏ hơn 1 thì tắt dần.

### Phiên bản liên tục
Hệ $\mathbf f'=A\mathbf f$ là anh em của $v_{k+1}=Av_k$. Chỉ thay $\lambda^k$ bằng $e^{\lambda t}$:
$$\mathbf f(t)=c_1x_1e^{\lambda_1t}+c_2x_2e^{\lambda_2t}$$
Ở đây ranh giới là 0: $\lambda<0$ tắt dần, $\lambda>0$ nổ ra.
# Công thức
- **Truy hồi bậc hai**: $x_{k+2}=ax_{k+1}+bx_k$ có phương trình đặc trưng $\lambda^2=a\lambda+b$.
  ~ Tháng sau phụ thuộc hai tháng trước. Đoán rằng mỗi tháng nhân cùng một số $\lambda$, rồi hỏi số đó là bao nhiêu.
  > ax_{k+1} | ảnh hưởng của tháng vừa rồi
  > bx_k | ảnh hưởng của tháng trước nữa
  > \lambda | mỗi tháng nhân bao nhiêu
  + a=1[1..4] b=2[1..6]
  = \lambda=\frac{[[a]]\pm\sqrt{[[a*a+4*b]]}}2=[[(a+sqrt(a*a+4*b))/2]],\ [[(a-sqrt(a*a+4*b))/2]] | hai cách tăng
- **Nghiệm**: $x_k=c_1\lambda_1^k+c_2\lambda_2^k$ khi $\lambda_1\ne\lambda_2$.
  ~ Hai người cùng đẩy xe: một người khỏe dần, một người yếu dần. Lâu dài chỉ thấy sức của người khỏe.
  > \lambda_1^k | người khỏe hơn
  > \lambda_2^k | người yếu hơn
  > c_1 | lúc đầu góp bao nhiêu
  + k=5[0..12]
  = \frac{2^{[[k]]}-(-1)^{[[k]]}}3=[[(2**k-(-1)**k)/3]] | với $x_{k+2}=x_{k+1}+2x_k$, bắt đầu 0, 1
  = \frac{2^{[[k]]}}3=[[2**k/3]] | chỉ giữ số trội cũng gần đúng
- **Hệ động lực**: $v_k=A^kv_0=\sum c_i\lambda_i^kx_i$.
  ~ Tách đoàn quân thành các nhóm đi thẳng. Mỗi nhóm mỗi ngày dài thêm $\lambda$ lần, rồi ghép lại.
  > \lambda_i^k | nhóm $i$ sau $k$ bước
  > x_i | hướng đi của nhóm $i$
  > c_i | nhóm $i$ lúc đầu mạnh cỡ nào
  + k=2[0..5]
  = A^{[[k]]}(1;0)=\tfrac12\cdot3^{[[k]]}(1;1)+\tfrac12(1;-1)=([[(3**k+1)/2]];[[(3**k-1)/2]]) | với $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$
- **Hệ vi phân**: $\mathbf f(t)=\sum c_ix_ie^{\lambda_it}$, với $c$ lấy từ $\mathbf f(0)$.
  ~ Như trên nhưng thời gian chảy liên tục, nên nhân từng bước được thay bằng $e$ mũ.
  > e^{\lambda_it} | nhóm $i$ lớn lên liên tục
  > \mathbf f(0) | lúc bắt đầu, cho biết $c$
  + L=-0.5[-2..1/0.5] t=2[0..5/0.5]
  = e^{[[L]]\cdot[[t]]}=[[exp(L*t)]] | $\lambda$ âm thì tắt dần, dương thì bùng lên
  # 0..5 0..5 [t|]: curve exp(L*x) @1; dot t,exp(L*t) @2
# Ví dụ
**Đề.** Cho $x_0=1$, $x_1=4$, $x_{k+2}=x_{k+1}+6x_k$. Tìm công thức.

**Bước 1.** $\lambda^2-\lambda-6=0$, nên $\lambda=3$ và $\lambda=-2$.

**Bước 2.** $c_1+c_2=1$, $3c_1-2c_2=4$. Giải: $c_1=\dfrac65$, $c_2=-\dfrac15$.

**Bước 3.** $x_k=\dfrac{6\cdot3^k-(-2)^k}5$. Thử $x_2=\dfrac{54-4}5=10=4+6$. Đúng.
# Ngoài đời
Cú và chuột trong rừng: mỗi năm số cú và số chuột năm sau là tổ hợp tuyến tính của năm nay. Nếu trị riêng lớn nhất là 0.98, cả hai loài đang giảm 2% mỗi năm và sẽ biến mất. Nhà bảo tồn dùng con số đó để biết cần tăng tỉ lệ sống của con non thêm bao nhiêu thì trị riêng vượt 1.
# Lỗi hay gặp
- Quên điều kiện đầu nên không tìm $c_1$, $c_2$.
- Lẫn ranh giới: dãy rời rạc so $|\lambda|$ với 1, hệ vi phân so $\lambda$ với 0.
- Viết sai thứ tự hệ số trong phương trình đặc trưng.
- Dùng hai nghiệm giống nhau khi $\lambda$ lặp.
# Câu hỏi
? 1 p=2..5 q=-4..1!0
Phương trình đặc trưng của $x_{k+2}=[[p+q]]x_{k+1} [[+(-p*q)]]x_k$ có hai nghiệm nào? Số lớn trước.
= p ; q
l: $\lambda_1$ ; $\lambda_2$
v: eig([[0,1],[-p*q,p+q]])
k: Thay $x_k=\lambda^k$.
s: $\lambda^2-([[p+q]])\lambda [[+p*q]]=(\lambda-[[p]])(\lambda-([[q]]))=0$.
? 1
Hệ $\mathbf f'=A\mathbf f$ có trị riêng $-1$ và $-3$. Về lâu dài thì sao?
* Mọi nghiệm tiến về 0
- Mọi nghiệm tiến ra vô cùng
- Nghiệm dao động mãi
- Vì $|-3|>1$ nên nghiệm nổ ra
v: exp(-20)<1e-6
k: Nghiệm là tổ hợp của $e^{\lambda t}$.
s: $e^{-t}$ và $e^{-3t}$ đều tắt. So $\lambda$ với 0, không so với 1.
? 2 p=2..4 q=-3..1!0 c=1..3 d=1..3
$x_0=[[c+d]]$, $x_1=[[c*p+d*q]]$, $x_{k+2}=[[p+q]]x_{k+1} [[+(-p*q)]]x_k$. Biết $x_k=c_1([[p]])^k+c_2([[q]])^k$. Tìm $c_1$, $c_2$.
= c ; d
l: $c_1$ ; $c_2$
v: solve([[1,1],[p,q]],[c+d,c*p+d*q])
k: Dùng hai điều kiện đầu lập hệ hai ẩn.
s: $c_1+c_2=[[c+d]]$ và $[[p]]c_1+([[q]])c_2=[[c*p+d*q]]$. Giải được $c_1=[[c]]$, $c_2=[[d]]$.
? 2 a=1..3 b=2..4 n=6..8
Dãy $x_0=0$, $x_1=1$, $x_{k+2}=[[a]]x_{k+1}+[[b]]x_k$. Khi $k$ lớn, tỉ số $\dfrac{x_{k+1}}{x_k}$ tiến tới số nào?
= (a+sqrt(a*a+4*b))/2
v: (w=>w[1]/w[0])(mv(mpow([[0,1],[b,a]],120),[0,1]))
k: Trị riêng có trị tuyệt đối lớn nhất quyết định.
s: $\lambda^2-[[a]]\lambda-[[b]]=0$, nghiệm lớn là $\dfrac{[[a]]+\sqrt{[[a*a+4*b]]}}2\approx[[(a+sqrt(a*a+4*b))/2]]$.
? 2 p=1..3 q=-3..-1 t=0.2|0.5
Hệ $\mathbf f'=\begin{bmatrix}[[p]]&0\\0&[[q]]\end{bmatrix}\mathbf f$ với $\mathbf f(0)=(2;5)$. Tính hai tọa độ của $\mathbf f([[t]])$.
= 2*exp(p*t) ; 5*exp(q*t)
l: $f_1$ ; $f_2$
v: ode((s,y)=>[p*y[0],q*y[1]],0,[2,5],t)
k: Hệ chéo tách thành hai phương trình $y'=\lambda y$.
s: $2e^{[[p*t]]}\approx[[2*exp(p*t)]]$, $5e^{[[q*t]]}\approx[[5*exp(q*t)]]$.
? 3 s=0.5|0.6|0.8 r=0.2|0.4
Chim non sống sót thành chim trưởng thành với tỉ lệ $[[r]]$. Chim trưởng thành sống tiếp với tỉ lệ $[[s]]$. Mỗi chim trưởng thành đẻ trung bình $m$ chim non mỗi năm: $\begin{bmatrix}0&m\\[[r]]&[[s]]\end{bmatrix}$. Tìm $m$ để đàn giữ nguyên số lượng về lâu dài.
= (1-s)/r
v: root(m=>eig([[0,m],[r,s]])[0]-1,0.01,20)
k: Ổn định khi trị riêng lớn nhất bằng 1.
s: Đặt $\lambda=1$ vào $\lambda^2-[[s]]\lambda-[[r]]m=0$: $m=\dfrac{1-[[s]]}{[[r]]}=[[(1-s)/r]]$.
? 3 a=1..3 t=0.3|0.5|1
Hệ $f_1'=[[a]]f_1+f_2$, $f_2'=f_1+[[a]]f_2$ với $f_1(0)=2$, $f_2(0)=0$. Tính $f_1([[t]])$.
= exp((a+1)*t)+exp((a-1)*t)
v: ode((s,y)=>[a*y[0]+y[1],y[0]+a*y[1]],0,[2,0],t)[0]
k: Trị riêng $a\pm1$ với vectơ riêng $(1;1)$ và $(1;-1)$.
s: $(2;0)=1(1;1)+1(1;-1)$, nên $f_1=e^{[[a+1]]t}+e^{[[a-1]]t}\approx[[exp((a+1)*t)+exp((a-1)*t)]]$.
