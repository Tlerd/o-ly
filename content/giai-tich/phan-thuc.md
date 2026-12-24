time: 25
# Hình dung
Trộn sơn đỏ và xanh ra tím thì dễ. Nhìn màu tím rồi nói "gồm mấy phần đỏ, mấy phần xanh" mới khó. Cộng hai phân số thì dễ, phân thức đơn giản là làm **ngược lại**: từ một phân số to, tách ra những phân số nhỏ dễ tích phân.
@sim graph {"f":["5/((x-1)(x+4))","1/(x-1) - 1/(x+4)"],"names":["Gộp","Tách"],"view":[1.05,6,-0.5,4],"x":2,"title":"Hai cách viết, cùng một đường"}
# Bài giảng
### Quy trình
1. Bậc tử lớn hơn hoặc bằng bậc mẫu: **chia đa thức** trước.
2. Phân tích mẫu thành nhân tử.
3. Mỗi nhân tử cho một phần:
   - $(x-a)$: $\dfrac A{x-a}$.
   - $(x-a)^2$: $\dfrac A{x-a}+\dfrac B{(x-a)^2}$.
   - $x^2+bx+c$ không phân tích được: $\dfrac{Ax+B}{x^2+bx+c}$.
4. Tìm hệ số, rồi tích phân từng phần.

### Mẹo che tay
Muốn tìm $A$ ở $\dfrac A{x-a}$: lấy tay **che** nhân tử $(x-a)$ trong phân thức gốc, rồi thay $x=a$ vào phần còn lại. Chỉ dùng cho nhân tử bậc nhất không lặp.

### Kết quả luôn là ba khuôn
Logarit, lũy thừa âm, arctan. Vì vậy **mọi** phân thức đều tích phân được.

### Các chiến lược khác
Bảng tích phân và phần mềm đại số là công cụ hợp lệ. Nhưng phải biết biến đổi bài toán về đúng dạng trong bảng, và phải thử lại bằng đạo hàm. Một số hàm như $e^{-x^2}$ **không có** nguyên hàm viết bằng hàm quen thuộc. Không phải bạn dở.

### Nhân tử bậc hai lặp lại
Mẫu có $(x^2+bx+c)^2$ không phân tích được thì cần đủ mọi bậc:
$$\frac{Ax+B}{x^2+bx+c}+\frac{Cx+D}{(x^2+bx+c)^2}$$
Đếm nhanh để khỏi sót: số hệ số cần tìm luôn bằng bậc của mẫu.
# Công thức
- $\displaystyle\int\frac{dx}{x-a}=\ln|x-a|+C$; $\displaystyle\int\frac{dx}{(x-a)^2}=-\frac1{x-a}+C$.
  ~ Hai viên gạch cơ bản. Mọi phân thức đều tháo được thành các viên này rồi tính từng viên.
  > \ln|x-a| | mẫu bậc 1 thì ra $\ln$
  > \frac1{x-a} | mẫu bậc 2 thì ra phân số
  + a=1[-2..2]
  = \Big[\ln|x[[+(-a)]]|\Big]_3^5=[[ln((5-a)/(3-a))]] | từ 3 tới 5
- **Che tay**: $\dfrac{p(x)}{(x-a)(x-b)}$ có $A=\dfrac{p(a)}{a-b}$, $B=\dfrac{p(b)}{b-a}$.
  ~ Trộn hai loại sơn ra màu này, hỏi mỗi loại bao nhiêu. Thay $x=a$ thì loại kia biến mất, chỉ còn loại cần tìm.
  > \dfrac{p(a)}{a-b} | che $(x-a)$ rồi thay $x=a$
  > \dfrac{p(b)}{b-a} | che $(x-b)$ rồi thay $x=b$
  + a=1[-3..3] b=4[4..6]
  = A=\frac{[[a+5]]}{[[a-b]]}=[[(a+5)/(a-b)]],\ B=\frac{[[b+5]]}{[[b-a]]}=[[(b+5)/(b-a)]] | với $p(x)=x+5$
  = A+B=[[(a+5)/(a-b)+(b+5)/(b-a)]] | phải bằng hệ số của $x$ là 1
- $\displaystyle\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C$.
  ~ Mẫu này tách thành hai viên gạch bằng nhau và trái dấu, nên hai $\ln$ trừ nhau.
  > \frac1{2a} | mỗi viên góp bấy nhiêu
  > \frac{x-a}{x+a} | hai $\ln$ trừ nhau thành chia
  + a=2[1..3]
  = \frac1{x^2-[[a*a]]}=\frac1{[[2*a]]}\left(\frac1{x-[[a]]}-\frac1{x+[[a]]}\right) | tách trước, tích phân sau
# Ví dụ
**Đề.** Tính $\displaystyle\int\frac{3x+1}{(x-1)(x+3)}\,dx$.

**Bước 1.** Che $(x-1)$, thay $x=1$: $A=\dfrac44=1$.

**Bước 2.** Che $(x+3)$, thay $x=-3$: $B=\dfrac{-8}{-4}=2$.

**Bước 3.** $\ln|x-1|+2\ln|x+3|+C$.
# Ngoài đời
Tin đồn trong trường 1000 học sinh lan theo $y'=ky(1000-y)$. Muốn giải phải tích phân $\dfrac1{y(1000-y)}=\dfrac1{1000}\left(\dfrac1y+\dfrac1{1000-y}\right)$. Phân thức đơn giản cho ra đường cong chữ S: chậm, bùng nổ, rồi bão hòa. Dịch bệnh và doanh số điện thoại mới cũng theo dáng đó.
# Lỗi hay gặp
- Quên chia đa thức khi bậc tử không nhỏ hơn bậc mẫu.
- Nhân tử lặp $(x-a)^2$ mà chỉ viết một phần.
- Với mẫu bậc hai, viết tử là $A$ thay vì $Ax+B$.
- Quên dấu trừ: $\displaystyle\int\frac{dx}{5-x}=-\ln|5-x|+C$.
# Câu hỏi
? 1 a=1..5 b=-5..-1 A=1..4 B=-3..4!0
$\dfrac{[[A+B]]x [[+(-A*b-B*a)]]}{(x-[[a]])(x+[[-b]])}=\dfrac A{x-[[a]]}+\dfrac B{x+[[-b]]}$. Tìm $A$, $B$.
if: A+B!=0&&A*b+B*a!=0&&A+B!=1
= A ; B
l: $A$ ; $B$
v: solve([[1,1],[-b,-a]],[A+B,-A*b-B*a])
k: Mẹo che tay.
s: Thay $x=[[a]]$: $A=\dfrac{[[(A+B)*a-A*b-B*a]]}{[[a-b]]}=[[A]]$. Thay $x=[[b]]$: $B=\dfrac{[[(A+B)*b-A*b-B*a]]}{[[b-a]]}=[[B]]$.
? 1
Bước đầu tiên với $\displaystyle\int\frac{x^3}{x^2-1}\,dx$ là gì?
* Chia đa thức
- Viết ngay $\dfrac A{x-1}+\dfrac B{x+1}$
- Đặt $u=x^3$
- Đặt $x=\sec\theta$
k: Bậc tử phải nhỏ hơn bậc mẫu.
s: $\dfrac{x^3}{x^2-1}=x+\dfrac x{x^2-1}$. Sau đó mới tách.
? 2 a=1..4 c=1..4
Tính $\displaystyle\int_0^{[[c]]}\frac{dx}{(x+[[a]])(x+[[a+1]])}$.
= ln((c+a)*(a+1)/((c+a+1)*a))
v: I(x=>1/((x+a)*(x+a+1)),0,c)
k: Tách thành $\dfrac1{x+a}-\dfrac1{x+a+1}$.
s: $\left[\ln\dfrac{x+[[a]]}{x+[[a+1]]}\right]_0^{[[c]]}=\ln\dfrac{[[c+a]]\cdot[[a+1]]}{[[c+a+1]]\cdot[[a]]}\approx[[ln((c+a)*(a+1)/((c+a+1)*a))]]$.
? 2 a=3..6
Tính $\displaystyle\int_0^{[[a-1]]}\frac{dx}{[[a*a]]-x^2}$.
= ln(2*a-1)/(2*a)
v: I(x=>1/(a*a-x*x),0,a-1)
k: $\dfrac1{a^2-x^2}=\dfrac1{2a}\left(\dfrac1{a-x}+\dfrac1{a+x}\right)$.
s: $\dfrac1{[[2*a]]}\left[\ln\dfrac{[[a]]+x}{[[a]]-x}\right]_0^{[[a-1]]}=\dfrac{\ln[[2*a-1]]}{[[2*a]]}\approx[[ln(2*a-1)/(2*a)]]$.
? 2 A=1..4 B=1..5 t=1..3
Tính $\displaystyle\int_0^{[[t]]}\frac{[[A]]x+[[A+B]]}{(x+1)^2}\,dx$.
= A*ln(1+t)+B*(1-1/(1+t))
v: I(x=>(A*x+A+B)/(x+1)**2,0,t)
k: Nhân tử lặp: $\dfrac A{x+1}+\dfrac B{(x+1)^2}$.
s: $[[A]]x+[[A+B]]=[[A]](x+1)+[[B]]$. Tích phân: $[[A]]\ln[[1+t]]+[[B]]\left(1-\dfrac1{[[1+t]]}\right)\approx[[A*ln(1+t)+B*(1-1/(1+t))]]$.
? 3 a=1..3 b=1..3
Tính $\displaystyle\int_0^{[[a]]}\frac{x^2+[[b]]x+[[a*a]]}{(x+1)(x^2+[[a*a]])}\,dx-\int_0^{[[a]]}\frac{[[b]]x}{(x+1)(x^2+[[a*a]])}\,dx$.
= ln(1+a)
v: I(x=>1/(x+1),0,a)
k: Gộp hai tích phân cùng cận rồi rút gọn trước khi tách.
s: Tử còn $x^2+[[a*a]]$, rút gọn với mẫu: $\displaystyle\int_0^{[[a]]}\dfrac{dx}{x+1}=\ln[[1+a]]\approx[[ln(1+a)]]$.
? 3 b=1..4
Tính $\displaystyle\int_1^{[[b+1]]}\frac{dx}{x(x^2+1)}$.
= ln(b+1)-ln(((b+1)**2+1)/2)/2
v: I(x=>1/(x*(x*x+1)),1,b+1)
k: $\dfrac1{x(x^2+1)}=\dfrac1x-\dfrac x{x^2+1}$.
s: $\left[\ln x-\dfrac12\ln(x^2+1)\right]_1^{[[b+1]]}\approx[[ln(b+1)-ln(((b+1)**2+1)/2)/2]]$.
