time: 20
# Hình dung
Hai con đường chạy cạnh nhau, giữa chúng là bãi cỏ. Muốn biết bãi cỏ rộng bao nhiêu, cứ đi dọc đường, mỗi bước đo khoảng cách giữa hai con đường rồi cộng lại.
@sim area
# Bài giảng
### Lát cắt đứng
Tại $x$, lát cắt cao (trên trừ dưới) $=f(x)-g(x)$, rộng $dx$:
$$A=\int_a^b[f(x)-g(x)]\,dx$$
Không cần biết hai đường nằm trên hay dưới trục hoành. Khoảng cách vẫn là trên trừ dưới.

### Bốn bước
1. Vẽ phác.
2. Tìm giao điểm: $f(x)=g(x)$.
3. Xem ai ở trên trong từng khoảng.
4. Tích phân, tách khoảng nếu hai đường **đổi chỗ**.

### Lát cắt ngang
Đôi khi đường biên trái phải đơn giản hơn trên dưới. Khi đó tính theo $y$: $A=\displaystyle\int_c^d[\text{phải}-\text{trái}]\,dy$. Chọn hướng nào khỏi phải tách miền.
# Công thức
- **Theo $x$**: $A=\displaystyle\int_a^b[f(x)-g(x)]\,dx$ với $f\ge g$.
  ~ Tính đất giữa hai con đường: cắt thành dải dọc, mỗi dải cao bằng đường trên trừ đường dưới.
  > f(x)-g(x) | chiều cao một dải
  > dx | bề ngang một dải
  > \int_a^b | cộng mọi dải từ trái sang phải
  + x=1[0.1..1.9/0.1]
  = 2\cdot[[x]]-[[x]]^2=[[2*x-x*x]] | chiều cao dải tại $x=[[x]]$
  = A=\int_0^2(2x-x^2)dx=\frac43 | cả miếng đất
  # -0.4..2.4 -0.4..4.4 [x|y]: area 2*x, 0, 2, x*x @2; curve 2*x; curve x*x; line x,x*x,x,2*x @1
- **Đường đổi chỗ**: $A=\displaystyle\int_a^b|f(x)-g(x)|\,dx$.
  ~ Hai đường vặn nhau như thừng thì chỗ này đường kia ở trên, chỗ khác ngược lại. Dấu trị tuyệt đối giữ cho dải nào cũng dương.
  > |f(x)-g(x)| | khoảng cách, không cần biết ai ở trên
  + b=4[0.5..6/0.1]
  = \int_0^{[[b]]}|\sin x-\cos x|dx=[[I((x)=>abs(sin(x)-cos(x)),0,b)]] | cộng tất cả phần dương
  # 0..6.3 -1.4..1.4 [x|]: area sin(x), 0, b, cos(x) @1; curve sin(x) @2; curve cos(x) @3
- **Theo $y$**: $A=\displaystyle\int_c^d[u(y)-v(y)]\,dy$ với $u$ ở bên phải.
  ~ Có miếng đất cắt dọc thì rối, cắt ngang lại gọn. Khi đó dải nằm ngang, dài bằng bên phải trừ bên trái.
  > u(y)-v(y) | chiều dài dải ngang
  > dy | bề dày một dải
  + y=1[-0.9..1.9/0.1]
  = ([[y]]+2)-[[y]]^2=[[y+2-y*y]] | dải ngang giữa $x=y^2$ và $x=y+2$
  = A=\int_{-1}^2(y+2-y^2)dy=4.5 | cả miếng
  # -0.5..4.6 -1.6..2.6 [x|y]: param t*t, t, -1.5, 2.1 @3; param t+2, t, -1.5, 2.1 @2; line y*y,y,y+2,y @1
# Ví dụ
**Đề.** Tính diện tích giữa $y^2=x$ và $y=x-2$.

**Bước 1.** Giao điểm: $y^2=y+2$, nên $y=-1$ và $y=2$.

**Bước 2.** Tính theo $y$: bên phải là $x=y+2$, bên trái là $x=y^2$.

**Bước 3.** $\displaystyle\int_{-1}^2(y+2-y^2)dy=\left[\frac{y^2}2+2y-\frac{y^3}3\right]_{-1}^2=4.5$. Tính theo $x$ sẽ phải tách làm hai miền.
# Ngoài đời
Kinh tế học đo bất bình đẳng bằng một diện tích. Đường cong Lorenz $L(x)$ cho biết phần thu nhập của nhóm $x$ nghèo nhất. Xã hội hoàn toàn công bằng có $L(x)=x$. Hệ số Gini là hai lần diện tích giữa đường thẳng đó và $L(x)$: $0$ là bằng nhau tuyệt đối, gần $1$ là một người giữ tất cả.
# Lỗi hay gặp
- Lấy dưới trừ trên, ra số âm.
- Không tách khoảng khi hai đường cắt nhau giữa chừng.
- Trộn: lát cắt ngang mà cận lại lấy theo $x$.
- Quên giải giao điểm, đoán từ hình.
# Câu hỏi
? 1 a=1..5 b=1..3
Tính diện tích giữa $y=x^2+[[a]]$ và trục hoành, từ $x=0$ đến $x=[[b]]$.
= b**3/3+a*b
v: I(x=>x*x+a,0,b)
k: $A=\int(\text{trên}-\text{dưới})dx$.
s: $\dfrac{[[b]]^3}3+[[a]]\cdot[[b]]\approx[[b**3/3+a*b]]$.
? 1 k=1..6
Tính diện tích giữa $y=[[k]]x$ và $y=x^2$.
= k**3/6
v: I(x=>k*x-x*x,0,k)
k: Giao điểm $x=0$ và $x=k$, đường thẳng ở trên.
s: $\displaystyle\int_0^{[[k]]}([[k]]x-x^2)dx=\dfrac{[[k**3]]}2-\dfrac{[[k**3]]}3\approx[[k**3/6]]$.
? 2 a=1..5
Tính diện tích giữa $y=[[2*a*a]]-x^2$ và $y=x^2$.
= 8*a**3/3
v: I(x=>2*a*a-2*x*x,-a,a)
k: Giao điểm: $2x^2=[[2*a*a]]$.
s: $x=\pm[[a]]$. $\displaystyle\int_{-[[a]]}^{[[a]]}([[2*a*a]]-2x^2)dx=\dfrac{8\cdot[[a**3]]}3\approx[[8*a**3/3]]$.
? 2 a=1..4
Tính diện tích giữa $y=x^3$ và $y=[[a*a]]x$ (cả hai phần).
= a**4/2
v: I(x=>abs(x**3-a*a*x),-a,0)+I(x=>abs(x**3-a*a*x),0,a)
k: Hai đường đổi chỗ tại 0, phải tách khoảng.
s: Hai phần đối xứng bằng nhau: $2\displaystyle\int_0^{[[a]]}([[a*a]]x-x^3)dx=2\cdot\dfrac{[[a**4]]}4=[[a**4/2]]$. Không tách thì ra 0.
? 2 c=1..4
Tính diện tích giữa $x=y^2$ và $x=[[c*c]]$.
= 4*c**3/3
v: I(y=>c*c-y*y,-c,c)
k: Tính theo $y$: phải trừ trái.
s: $\displaystyle\int_{-[[c]]}^{[[c]]}([[c*c]]-y^2)dy=\dfrac{4\cdot[[c**3]]}3\approx[[4*c**3/3]]$.
? 2
Khi nào nên tính diện tích theo $y$?
* Khi biên trái và biên phải viết đơn giản theo $y$ mà theo $x$ thì phải tách miền
- Khi đồ thị nằm trên trục hoành
- Khi diện tích lớn
- Không bao giờ nên
k: Chọn hướng cắt để mỗi lát chỉ chạm đúng một cặp đường.
s: Ví dụ giữa parabol nằm ngang và đường thẳng, lát ngang chỉ cần một tích phân.
? 3 n=2..5
Đường cong Lorenz $L(x)=x^{[[n]]}$. Tính hệ số Gini $G=2\displaystyle\int_0^1[x-L(x)]\,dx$.
= 1-2/(n+1)
v: 2*I(x=>x-x**n,0,1)
k: Gini là hai lần diện tích giữa đường bình đẳng và đường Lorenz.
s: $2\left(\dfrac12-\dfrac1{[[n+1]]}\right)\approx[[1-2/(n+1)]]$.
