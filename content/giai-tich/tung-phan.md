time: 25
# Hình dung
Khiêng cái tủ nặng qua cửa hẹp: không khiêng nổi cả cái, nên tháo ngăn kéo ra khiêng riêng. Tích phân từng phần cũng vậy: một tích phân khó được đổi thành một phần dễ, cộng với một tích phân **khác** nhẹ hơn.
@sim ftc {"f":"t e^(-t)","view":[-0.5,8,-0.2,1.3],"title":"Cộng dồn t·e^(−t): tiến tới 1"}
# Bài giảng
### Quy tắc tích đọc ngược
$(uv)'=u'v+uv'$. Tích phân hai vế rồi chuyển vế:
$$\int u\,dv=uv-\int v\,du$$

### Chọn $u$ thế nào
$u$ nên là thứ **đơn giản đi khi lấy đạo hàm**. $dv$ phải là thứ bạn tích phân được. Thứ tự ưu tiên cho $u$, nhớ bằng LIATE: **L**ogarit, lượng giác ngược (**I**nverse), đa thức (**A**lgebraic), lượng giác (**T**rig), mũ (**E**xponential).

### Làm nhiều lần
$\int x^2e^xdx$: mỗi lần bớt được một bậc của $x$, làm hai lần.

### Trò vòng tròn
$\int e^x\sin x\,dx$: làm hai lần thì tích phân ban đầu **xuất hiện lại**. Đừng nản: gọi nó là $I$, chuyển vế rồi giải như phương trình.

### Khi chỉ có một hàm
$\int\ln x\,dx$: lấy $dv=dx$. Được $x\ln x-x+C$. $\int\arctan x\,dx$ cũng vậy.
# Công thức
- **Từng phần**: $\displaystyle\int u\,dv=uv-\int v\,du$.
  ~ Hình chữ nhật $u\times v$ bị một đường cong chia làm hai miếng. Biết cả hình và một miếng thì suy ra miếng kia.
  > uv | cả hình chữ nhật
  > \int v\,du | miếng dễ tính
  > \int u\,dv | miếng cần tìm
  + x=2[0.5..3/0.5]
  = \int_0^{[[x]]}xe^xdx=[[x]]e^{[[x]]}-(e^{[[x]]}-1)=[[x*exp(x)-exp(x)+1]] | $u=x$, $dv=e^xdx$
  # -0.3..3.3 -0.4..4.4 [v|u]: poly 0,0,x,0,x,x*x/3+0.5,0,x*x/3+0.5 @2; curve x*x/3+0.5, 0, 3 @1
- **Có cận**: $\displaystyle\int_a^bu\,dv=\Big[uv\Big]_a^b-\int_a^bv\,du$.
  ~ Vẫn là hai miếng trong một hình chữ nhật, nhưng có điểm đầu và điểm cuối nên phải trừ góc đầu.
  > \Big[uv\Big]_a^b | hình chữ nhật cuối trừ hình chữ nhật đầu
  > \int_a^bv\,du | miếng dễ tính
  + b=3[1..5]
  = \Big[x\ln x\Big]_1^{[[b]]}-\int_1^{[[b]]}1\,dx=[[b*ln(b)]]-[[b-1]]=[[b*ln(b)-b+1]] | tích phân của $\ln x$
- $\displaystyle\int\ln x\,dx=x\ln x-x+C$.
  ~ $\ln x$ đứng một mình thì coi như nhân với 1. Lấy đạo hàm $\ln x$ cho nó biến mất, còn 1 thì thành $x$.
  > x\ln x | hình chữ nhật $u\times v$
  > -x | miếng dễ: $\int x\cdot\frac1x\,dx$
  + b=3[1..5/0.5]
  = \int_1^{[[b]]}\ln x\,dx=[[b*ln(b)-b+1]] | diện tích phần tô
  # 0..5.4 -1.5..2 [x|]: area ln(x), 1, b @1; curve ln(x), 0.1, 5.4
- $\displaystyle\int xe^{ax}dx=\dfrac{e^{ax}}{a^2}(ax-1)+C$.
  ~ $x$ lấy đạo hàm một lần là hết, còn $e^{ax}$ thì mãi vẫn thế. Vậy cho $x$ làm $u$.
  > e^{ax} | không đổi dạng
  > a^2 | chia cho $a$ hai lần
  > ax-1 | phần còn lại của $x$
  + a=-1[-3..-1/0.5] b=3[1..6]
  = \int_0^{[[b]]}xe^{[[a]]x}dx=[[(exp(a*b)*(a*b-1)+1)/(a*a)]] | diện tích phần tô
  # -0.3..6.3 -0.05..0.42 [x|]: area x*exp(a*x), 0, b @1; curve x*exp(a*x), 0, 6.3
# Ví dụ
**Đề.** Tính $\displaystyle\int_0^{\pi}x\sin x\,dx$.

**Bước 1.** $u=x$, $dv=\sin x\,dx$. Vậy $du=dx$, $v=-\cos x$.

**Bước 2.** $\Big[-x\cos x\Big]_0^\pi+\displaystyle\int_0^\pi\cos x\,dx$.

**Bước 3.** $\pi+0=\pi$.
# Ngoài đời
Một công ty dự kiến lợi nhuận tăng đều theo thời gian, $100t$ triệu mỗi năm. Tiền tương lai đáng giá ít hơn tiền hôm nay, nên phải nhân $e^{-0.05t}$. Giá trị hiện tại của 10 năm là $\displaystyle\int_0^{10}100te^{-0.05t}dt$, đúng khuôn từng phần. Kết quả khoảng 3608 triệu, trong khi cộng thẳng là 5000 triệu.
# Lỗi hay gặp
- Quên dấu trừ trước $\int v\,du$.
- Chọn $u$ là hàm mũ, làm tích phân mới khó hơn.
- Lần thứ hai đổi vai $u$ và $dv$, quay lại điểm xuất phát.
- Quên thay cận vào phần $uv$.
# Câu hỏi
? 1 a=1..4
Tính $\displaystyle\int_0^1xe^{[[a]]x}dx$.
= (exp(a)*(a-1)+1)/(a*a)
v: I(x=>x*exp(a*x),0,1)
k: $u=x$, $dv=e^{ax}dx$.
s: $\left[\dfrac{xe^{[[a]]x}}{[[a]]}-\dfrac{e^{[[a]]x}}{[[a*a]]}\right]_0^1\approx[[(exp(a)*(a-1)+1)/(a*a)]]$.
? 1
Với $\displaystyle\int x^2\ln x\,dx$, nên chọn $u$ là gì?
* $\ln x$
- $x^2$
- $x^2\ln x$
- $dx$
k: LIATE: logarit được ưu tiên làm $u$.
s: Đạo hàm của $\ln x$ là $\dfrac1x$, đơn giản đi. Còn $x^2$ thì tích phân dễ.
? 2 n=1..3 b=2..4
Tính $\displaystyle\int_1^{[[b]]}x^{[[n]]}\ln x\,dx$.
= b**(n+1)*ln(b)/(n+1)-(b**(n+1)-1)/(n+1)**2
v: I(x=>x**n*ln(x),1,b)
k: $u=\ln x$, $dv=x^ndx$.
s: $\left[\dfrac{x^{[[n+1]]}\ln x}{[[n+1]]}\right]_1^{[[b]]}-\dfrac1{[[n+1]]}\displaystyle\int_1^{[[b]]}x^{[[n]]}dx\approx[[b**(n+1)*ln(b)/(n+1)-(b**(n+1)-1)/(n+1)**2]]$.
? 2 a=1..4
Tính $\displaystyle\int_0^{\pi/2}x\cos([[a]]x)\,dx$.
= pi*sin(a*pi/2)/(2*a)+(cos(a*pi/2)-1)/(a*a)
v: I(x=>x*cos(a*x),0,pi/2)
k: $u=x$, $v=\dfrac{\sin ax}a$.
s: $\left[\dfrac{x\sin[[a]]x}{[[a]]}+\dfrac{\cos[[a]]x}{[[a*a]]}\right]_0^{\pi/2}\approx[[pi*sin(a*pi/2)/(2*a)+(cos(a*pi/2)-1)/(a*a)]]$.
? 2 b=1..3
Tính $\displaystyle\int_0^{[[b]]}\arctan x\,dx$.
= b*atan(b)-ln(1+b*b)/2
v: I(atan,0,b)
k: $u=\arctan x$, $dv=dx$.
s: $[[b]]\arctan[[b]]-\displaystyle\int_0^{[[b]]}\dfrac{x}{1+x^2}dx=[[b]]\arctan[[b]]-\dfrac12\ln[[1+b*b]]\approx[[b*atan(b)-ln(1+b*b)/2]]$.
? 3 a=1..3 b=1..3
Tính $\displaystyle\int_0^{\pi}e^{-[[a]]x}\sin([[b]]x)\,dx$.
= b*(1-exp(-a*pi)*cos(b*pi))/(a*a+b*b)
v: I(x=>exp(-a*x)*sin(b*x),0,pi)
k: Từng phần hai lần rồi giải theo tích phân ban đầu.
s: $\displaystyle\int e^{-[[a]]x}\sin[[b]]x\,dx=\dfrac{e^{-[[a]]x}(-[[a]]\sin[[b]]x-[[b]]\cos[[b]]x)}{[[a*a+b*b]]}$. Thay cận: $\approx[[b*(1-exp(-a*pi)*cos(b*pi))/(a*a+b*b)]]$.
? 3 r=0.05|0.1 T=5|10|20 c=10|100
Lợi nhuận $[[c]]t$ triệu mỗi năm, chiết khấu liên tục $[[100*r]]\%$. Tính giá trị hiện tại của $[[T]]$ năm.
= c*(1-exp(-r*T)*(1+r*T))/(r*r)
u: triệu
v: I(t=>c*t*exp(-r*t),0,T)
k: $\displaystyle\int_0^Tct\,e^{-rt}dt$, từng phần với $u=t$.
s: $\dfrac{c}{r^2}\left[1-e^{-rT}(1+rT)\right]=\dfrac{[[c]]}{[[r]]^2}\left[1-e^{-[[r*T]]}\cdot[[1+r*T]]\right]\approx[[c*(1-exp(-r*T)*(1+r*T))/(r*r)]]$ triệu.
