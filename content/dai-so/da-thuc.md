time: 25
# Hình dung
Ba điểm trên giấy thì có đúng một parabol đi qua. Bốn điểm thì đúng một đường bậc ba. Mỗi điểm là một ràng buộc, mỗi hệ số là một ô trống. Số ô bằng số ràng buộc thì đáp án duy nhất.
Phương trình vi phân cũng có ô trống: nghiệm của phương trình bậc $n$ lập thành không gian $n$ chiều.
@sim graph {"f":["1 + 2(x-1) - (x-1)(x-3)"],"view":[-2,6,-6,6],"x":3,"title":"Parabol duy nhất qua (1; 1), (3; 5), (0; −4)"}
# Bài giảng
### Nội suy Lagrange
Muốn đa thức qua các điểm $(a_i;b_i)$. Dựng những "công tắc" $\delta_i(x)$: bằng 1 tại $a_i$ và bằng 0 tại các điểm khác. Ví dụ với ba điểm:
$$\delta_0(x)=\frac{(x-a_1)(x-a_2)}{(a_0-a_1)(a_0-a_2)}$$
Rồi cộng: $p=b_0\delta_0+b_1\delta_1+b_2\delta_2$. Các $\delta_i$ là một cơ sở của $P_n$, và tọa độ trong cơ sở đó chính là các giá trị $b_i$. Không phải giải hệ.

### Khai triển quanh a
$1,(x-a),(x-a)^2,\dots$ cũng là cơ sở. Tọa độ là $\dfrac{p^{(k)}(a)}{k!}$, tức định lý Taylor.

### Phương trình vi phân
Xét $f''+af'+bf=0$. Cộng hai nghiệm ra nghiệm, nhân nghiệm với số ra nghiệm. Vậy tập nghiệm là không gian vectơ, và nó có chiều 2.
Thử $f=e^{\lambda x}$: được $\lambda^2+a\lambda+b=0$.
- Hai nghiệm thực: cơ sở $e^{\lambda_1x},e^{\lambda_2x}$.
- Nghiệm kép: $e^{\lambda x},xe^{\lambda x}$.
- Nghiệm phức $p\pm qi$: $e^{px}\cos qx,\ e^{px}\sin qx$. Đây là dao động.
# Công thức
- **Lagrange**: $p(x)=\sum b_i\delta_i(x)$, $\delta_i(x)=\prod_{j\ne i}\dfrac{x-a_j}{a_i-a_j}$.
  ~ Mỗi điểm có một "công tắc" chỉ sáng tại đúng điểm đó, tắt ở mọi điểm khác. Nhân công tắc với độ cao rồi cộng thì đồ thị qua hết các điểm.
  > b_i | độ cao cần đạt ở điểm $i$
  > \delta_i(x) | công tắc: 1 tại $a_i$, 0 tại các điểm khác
  > x-a_j | làm cho nó bằng 0 tại điểm $j$
  + p=1[-3..4] q=3[-3..4] r=2[-3..4]
  = p(3)=1\cdot([[p]])-3\cdot([[q]])+3\cdot([[r]])=[[p-3*q+3*r]] | qua $(0;[[p]]),(1;[[q]]),(2;[[r]])$ rồi đoán tại 3
  # -0.8..3 -5..7 [x|y]: curve p*(x-1)*(x-2)/2-q*x*(x-2)+r*x*(x-1)/2 @2; dot 0,p,1,q,2,r @1
- **Taylor cho đa thức**: $p(x)=\sum\dfrac{p^{(k)}(a)}{k!}(x-a)^k$.
  ~ Đứng ở chỗ khác mà tả cùng một ngôi nhà. Đa thức không đổi, chỉ đổi điểm đứng từ 0 sang $a$.
  > p^{(k)}(a) | đứng tại $a$ mà đo các đạo hàm
  > (x-a)^k | khoảng cách tính từ $a$
  + a=1[-3..3]
  = x^2=[[a*a]][[+2*a]](x[[+(-a)]])+(x[[+(-a)]])^2 | cùng một đa thức, nhìn từ $[[a]]$
- **Phương trình bậc hai**: $f''+af'+bf=0\to\lambda^2+a\lambda+b=0$.
  ~ Thử nghiệm dạng $e^{\lambda x}$: mỗi lần lấy đạo hàm chỉ nhân thêm $\lambda$. Phương trình khó thành phương trình bậc hai.
  > f'' | thành $\lambda^2$
  > af' | thành $a\lambda$
  > bf | thành $b$
  + a=3[-4..5] b=2[-4..2]
  = \lambda=\frac{[[0-a]]\pm\sqrt{[[a*a-4*b]]}}2 | trong căn âm thì nghiệm lượn sóng
- **Dao động điều hòa**: $f''=-\omega^2f\Rightarrow f=c_1\cos\omega x+c_2\sin\omega x$.
  ~ Xích đu: càng lệch xa càng bị kéo về mạnh. Vì thế nó đu qua đu lại mãi.
  > -\omega^2f | lực kéo về, tỉ lệ với độ lệch
  > \cos\omega x | thả tay từ chỗ lệch nhất
  > \sin\omega x | đẩy một cái từ giữa
  + w=2[1..5] c=1[-2..2/0.5] d=1[-2..2/0.5]
  = f=[[c]]\cos[[w]]x[[+d]]\sin[[w]]x | biên độ $[[Math.hypot(c,d)]]$
  # 0..6.3 -3.2..3.2 [thời gian|lệch]: curve c*cos(w*x)+d*sin(w*x) @1
# Ví dụ
**Đề.** Giải $f''+f'-6f=0$ với $f(0)=0$, $f'(0)=5$.

**Bước 1.** $\lambda^2+\lambda-6=0$: $\lambda=2$, $\lambda=-3$.

**Bước 2.** $f=c_1e^{2x}+c_2e^{-3x}$. $c_1+c_2=0$ và $2c_1-3c_2=5$.

**Bước 3.** $c_1=1$, $c_2=-1$. $f=e^{2x}-e^{-3x}$.
# Ngoài đời
Giảm xóc xe máy là phương trình $mf''+cf'+kf=0$. Lực cản $c$ nhỏ: nghiệm phức, xe nhún mãi sau mỗi ổ gà. $c$ quá lớn: xe cứng đơ, trở về chậm. Nghiệm kép là ranh giới, trở về nhanh nhất mà không nhún. Kỹ sư chỉnh gần chỗ đó.
# Lỗi hay gặp
- Dùng $n$ điểm mà tìm đa thức bậc $n$. $n$ điểm cho bậc không quá $n-1$.
- Quên nhân $x$ khi nghiệm kép.
- Bỏ phần ảo khi nghiệm phức, nên mất phần sin.
- Lấy giá trị đầu nhưng quên điều kiện của đạo hàm.
# Câu hỏi
? 1 a=-3..4 b=-3..4 c=-3..4
Đa thức bậc không quá 2 có $p(0)=[[a]]$, $p(1)=[[b]]$, $p(2)=[[c]]$. Tính $p(3)$.
= a-3*b+3*c
v: (w=>w[0]+3*w[1]+9*w[2])(solve([[1,0,0],[1,1,1],[1,2,4]],[a,b,c]))
k: Nội suy Lagrange, hoặc sai phân bậc ba bằng 0.
s: $\delta_0(3)=1$, $\delta_1(3)=-3$, $\delta_2(3)=3$. $p(3)=[[a]]-3([[b]])+3([[c]])=[[a-3*b+3*c]]$.
? 1 p=1..4 q=-5..-1
Phương trình $f'' [[+(-(p+q))]]f' [[+p*q]]f=0$ có nghiệm $e^{\lambda x}$ với hai giá trị $\lambda$ nào? Số lớn trước.
if: p+q!=0
= p ; q
l: $\lambda_1$ ; $\lambda_2$
v: eig([[0,1],[-p*q,p+q]])
k: Thay $e^{\lambda x}$ được phương trình bậc hai.
s: $\lambda^2 [[+(-(p+q))]]\lambda [[+p*q]]=(\lambda-[[p]])(\lambda+[[-q]])=0$.
? 2 w=2..5 a=1..5 b=1..5
$f''=-[[w*w]]f$, $f(0)=[[a]]$, $f'(0)=[[b*w]]$. Tính $f\left(\frac\pi{[[2*w]]}\right)$.
= b
v: ode((x,y)=>[y[1],-w*w*y[0]],0,[a,b*w],pi/(2*w))[0]
k: $f=c_1\cos\omega x+c_2\sin\omega x$.
s: $c_1=[[a]]$, $\omega c_2=[[b*w]]$ nên $c_2=[[b]]$. Tại đó $\cos=0$, $\sin=1$, nên $f=[[b]]$.
? 2 p=1..3 q=-3..-1 t=0.5|1
$f''-([[p+q]])f' [[+p*q]]f=0$, $f(0)=2$, $f'(0)=[[p+q]]$. Tính $f([[t]])$.
= exp(p*t)+exp(q*t)
v: ode((x,y)=>[y[1],(p+q)*y[1]-p*q*y[0]],0,[2,p+q],t)[0]
k: Tìm $\lambda$, rồi tìm $c_1,c_2$ từ hai điều kiện đầu.
s: $\lambda=[[p]],[[q]]$. $c_1+c_2=2$ và $[[p]]c_1 [[+q]]c_2=[[p+q]]$ cho $c_1=c_2=1$. $f([[t]])\approx[[exp(p*t)+exp(q*t)]]$.
? 2
Nghiệm của $f''-6f'+9f=0$ là
* $(c_1+c_2x)e^{3x}$
- $c_1e^{3x}+c_2e^{3x}$
- $c_1e^{3x}+c_2e^{-3x}$
- $c_1\cos3x+c_2\sin3x$
v: near(D2(x=>x*exp(3*x),0.4)-6*D(x=>x*exp(3*x),0.4)+9*0.4*exp(1.2),0,1e-4)
k: Nghiệm kép thì nhân thêm $x$.
s: $(\lambda-3)^2=0$. Đáp án thứ hai chỉ là một hàm viết hai lần, chiều 1.
? 3 k=1..3 a=1..4
$f''-[[2*k]]f' [[+k*k]]f=0$, $f(0)=0$, $f'(0)=[[a]]$. Tính $f(1)$.
= a*exp(k)
v: ode((x,y)=>[y[1],2*k*y[1]-k*k*y[0]],0,[0,a],1)[0]
k: Nghiệm kép $\lambda=k$: $f=(c_1+c_2x)e^{kx}$.
s: $f(0)=0$ cho $c_1=0$. $f'(0)=c_2=[[a]]$. $f(1)=[[a]]e^{[[k]]}\approx[[a*exp(k)]]$.
? 3 m=1..4 k=4|9|16|25
Vật nặng $[[m]]$ kg trên lò xo $k=[[k*m]]$ N/m, có giảm chấn: $[[m]]f''+cf'+[[k*m]]f=0$. Tìm $c$ để vật trở về nhanh nhất mà không dao động.
= 2*m*sqrt(k)
v: root(c=>c*c-4*m*m*k,0.1,100)
k: Ranh giới giữa dao động và không dao động là nghiệm kép.
s: $c^2-4\cdot[[m]]\cdot[[k*m]]=0$, nên $c=[[2*m*sqrt(k)]]$.
