time: 30
# Hình dung
Lái xe trên đường cong. **Đạo hàm bậc nhất** cho biết đang lên dốc hay xuống dốc. **Đạo hàm bậc hai** cho biết vô lăng đang bẻ về phía nào. Chỗ bạn trả thẳng lái để bẻ sang phía kia là điểm uốn.
Còn khi nhìn về tận chân trời, con đường duỗi ra gần như thẳng. Đường thẳng đó là tiệm cận.
@sim derivative {"f":"x^3/3 - x","view":[-3,3,-3,4]}
# Bài giảng
### Tăng, giảm và dấu của $f'$
$f'>0$: đi lên. $f'<0$: đi xuống. Đổi dấu từ dương sang âm: vừa qua đỉnh. Từ âm sang dương: vừa qua đáy. Không đổi dấu: không có cực trị.

### Lồi lõm và dấu của $f''$
$f''>0$: đồ thị ngửa lên như cái chén, giữ được nước. $f''<0$: úp xuống như cái nón. Điểm uốn là nơi $f''$ **đổi dấu**.

### Kiểm tra bằng $f''$
Tại điểm $f'(c)=0$: nếu $f''(c)>0$ thì đáy chén, cực tiểu. Nếu $f''(c)<0$ thì đỉnh nón, cực đại. Nếu $f''(c)=0$ thì không kết luận được, quay về xét dấu $f'$.

### Giới hạn ở vô cùng
Với phân thức, chỉ số hạng bậc cao nhất đáng kể khi $x$ rất lớn. So bậc tử với bậc mẫu:
- Tử nhỏ hơn: giới hạn 0, tiệm cận ngang $y=0$.
- Bằng nhau: giới hạn là tỉ số hai hệ số đầu.
- Tử hơn đúng một bậc: có tiệm cận xiên, tìm bằng phép chia đa thức.

### Vẽ đồ thị
Tập xác định, giao với trục, tiệm cận, bảng dấu $f'$, bảng dấu $f''$, rồi nối các điểm chính.
# Công thức
- **Tăng, giảm**: $f'>0$ tăng, $f'<0$ giảm.
  ~ Đi từ trái sang phải. Đường lên dốc là tăng, xuống dốc là giảm.
  > f'>0 | đang lên dốc
  > f'<0 | đang xuống dốc
  + x=2[-2..2/0.1]
  = f'([[x]])=[[3*x*x-3]] | với $f=x^3-3x$; dương là đang lên
  # -2.4..2.4 -4..4 [x|y]: curve x**3-3*x; line x-0.6,x**3-3*x-0.6*(3*x*x-3),x+0.6,x**3-3*x+0.6*(3*x*x-3) @1; dot x,x**3-3*x @1
- **Lõm lên, lõm xuống**: $f''>0$, $f''<0$. Điểm uốn: $f''$ đổi dấu.
  ~ Đường cong như cái bát thì đựng được nước, như cái ô thì nước chảy đi. Điểm uốn là chỗ từ ô chuyển sang bát, như lúc tay lái đổi chiều đánh.
  > f''>0 | cái bát, độ dốc đang tăng
  > f''<0 | cái ô, độ dốc đang giảm
  + x=1[-2..2/0.1]
  = f''([[x]])=6\cdot[[x]]=[[6*x]] | với $f=x^3-3x$; đổi dấu tại 0
  # -2.4..2.4 -4..4 [x|y]: curve x**3-3*x, -2.4, 0 @3; curve x**3-3*x, 0, 2.4 @1; dot x,x**3-3*x @2
- **Kiểm tra bậc hai**: $f'(c)=0,\ f''(c)>0$ là cực tiểu; $f''(c)<0$ là cực đại.
  ~ Đứng ở chỗ phẳng. Nếu xung quanh là cái bát thì bạn ở đáy. Nếu là cái ô thì bạn ở đỉnh.
  > f'(c)=0 | đang đứng chỗ phẳng
  > f''(c)>0 | xung quanh cong lên, ta ở đáy
  > f''(c)<0 | xung quanh cong xuống, ta ở đỉnh
  + a=1[-2..2/0.5]
  = f''=2\cdot[[a]]=[[2*a]] | với $f=[[a]]x^2$ tại 0
  # -2..2 -5..5 [x|y]: curve a*x*x; dot 0,0 @1
- **Tiệm cận ngang**: $\lim\limits_{x\to\pm\infty}f(x)=L$.
  ~ Ly trà nóng để lâu sẽ nguội về nhiệt độ phòng, càng lâu càng sát nhưng không vượt qua.
  > x\to\pm\infty | đi mãi về một phía
  > L | mức mà đồ thị áp sát
  + x=5[0..20]
  = f([[x]])=[[25+60*exp(-0.3*x)]] | nhiệt độ ly trà, phòng $25^\circ$C
  # 0..20 0..90 [phút|°C]: curve 25+60*exp(-0.3*x); dash 0,25,20,25 @1; dot x,25+60*exp(-0.3*x) @2
- **Tiệm cận đứng**: $\lim\limits_{x\to a}|f(x)|=\infty$.
  ~ Chia tiền cho số người gần bằng 0 thì mỗi người nhận con số khổng lồ. Đồ thị dựng đứng sát vạch.
  > x\to a | tiến sát vạch
  > \infty | vọt lên hoặc tụt xuống mãi
  + h=0.5[0.1..1/0.1]
  = \frac1{[[h]]^2}=[[1/(h*h)]] | với $f=\frac1{(x-2)^2}$, cách vạch $[[h]]$
  # 0..4 0..20 [x|y]: curve 1/(x-2)**2; dash 2,0,2,20 @1; dot 2+h,1/(h*h) @2
# Ví dụ
**Đề.** Khảo sát $f(x)=x^3-6x^2+9x$.

**Bước 1.** $f'=3x^2-12x+9=3(x-1)(x-3)$. Dương trước 1, âm giữa 1 và 3, dương sau 3.

**Bước 2.** Cực đại tại $x=1$, $f(1)=4$. Cực tiểu tại $x=3$, $f(3)=0$.

**Bước 3.** $f''=6x-12$, đổi dấu tại $x=2$. Điểm uốn $(2;2)$.
@sim graph {"f":["x^3 - 6x^2 + 9x"],"view":[-1,5,-3,6],"x":2,"title":"Đỉnh ở x = 1, uốn ở x = 2, đáy ở x = 3"}
# Ngoài đời
Trong một đợt dịch, tổng số ca luôn tăng nên $f'>0$. Nhưng bác sĩ chờ **điểm uốn**: ngày mà số ca mới mỗi ngày đạt đỉnh rồi bắt đầu giảm. Từ đó đường cong chuyển từ ngửa sang úp, và bệnh viện biết phần khó nhất đã qua.
# Lỗi hay gặp
- Gọi mọi chỗ $f''=0$ là điểm uốn. Với $x^4$ tại 0, $f''=0$ mà không đổi dấu.
- Nhầm "đang tăng" với "tăng ngày càng nhanh".
- Tưởng đồ thị không bao giờ cắt tiệm cận ngang. Nó có thể cắt.
- Gọi $x=a$ là tiệm cận đứng khi tử và mẫu cùng bằng 0. Có thể đó chỉ là lỗ hổng.
# Câu hỏi
? 1 a=2..9 b=2..9 c=1..9
Tính $\displaystyle\lim_{x\to\infty}\frac{[[a]]x^2+[[c]]x}{[[b]]x^2+1}$.
= a/b
v: lim(x=>(a*x*x+c*x)/(b*x*x+1),inf)
k: Bậc tử bằng bậc mẫu: giới hạn là tỉ số hệ số đầu.
s: $\dfrac{[[a]]}{[[b]]}\approx[[a/b]]$.
? 1
Tại $c$ có $f'(c)=0$ và $f''(c)=-3$. Kết luận nào đúng?
* $f$ có cực đại tại $c$
- $f$ có cực tiểu tại $c$
- $c$ là điểm uốn
- Không kết luận được
v: argmax(x=>-1.5*x*x,-1,1)<1e-3
k: Kiểm tra bằng đạo hàm bậc hai.
s: $f''<0$: đồ thị úp xuống, nên điểm nằm ngang là đỉnh.
? 2 m=1..4
Tìm hoành độ điểm uốn của $f(x)=x^3-[[3*m]]x^2+x$.
= m
v: root(x=>D2(t=>t**3-3*m*t*t+t,x),-10,10)
k: Điểm uốn: $f''$ đổi dấu.
s: $f''=6x-[[6*m]]=0$ tại $x=[[m]]$, và đổi dấu ở đó.
? 2 p=0..2 q=3..5
$f(x)=x^3-\dfrac{[[3*(p+q)]]}{2}x^2+[[3*p*q]]x$. Tìm hoành độ cực đại và cực tiểu.
= p ; q
l: cực đại ; cực tiểu
v: [argmax(x=>x**3-1.5*(p+q)*x*x+3*p*q*x,p-1,q),argmin(x=>x**3-1.5*(p+q)*x*x+3*p*q*x,p,q+1)]
k: Xét dấu $f'$: dương sang âm là cực đại.
s: $f'=3(x-[[p]])(x-[[q]])$. Dương, rồi âm, rồi dương. Cực đại tại $[[p]]$, cực tiểu tại $[[q]]$.
? 2 a=2..6 b=1..5
Tìm tiệm cận đứng $x=\dots$ và tiệm cận ngang $y=\dots$ của $f(x)=\dfrac{[[a]]x+1}{x-[[b]]}$.
= b ; a
l: $x$ ; $y$
v: [root(x=>1/((a*x+1)/(x-b)),b-0.5,b+0.7),round(lim(x=>(a*x+1)/(x-b),inf)*1000)/1000]
k: Đứng: mẫu bằng 0, tử khác 0. Ngang: giới hạn ở vô cùng.
s: Mẫu bằng 0 tại $[[b]]$. Tỉ số hệ số đầu là $[[a]]$.
? 3 a=1..4 c=2..6
Tiệm cận xiên của $f(x)=\dfrac{[[a]]x^2+[[c]]x+1}{x+1}$ là $y=mx+n$. Tìm $m$ và $n$.
= a ; c-a
l: $m$ ; $n$
v: [round(1e3*lim(x=>(a*x*x+c*x+1)/(x+1)/x,inf))/1e3,round(1e3*lim(x=>(a*x*x+c*x+1)/(x+1)-a*x,inf))/1e3]
k: Chia đa thức: phần nguyên là tiệm cận xiên.
s: $[[a]]x^2+[[c]]x+1=(x+1)([[a]]x [[+(c-a)]])+[[1-c+a]]$. Vậy $y=[[a]]x [[+(c-a)]]$.
? 3 s=1..5
Tìm hoành độ dương của điểm uốn của đường cong chuông $f(x)=e^{-x^2/[[2*s*s]]}$.
= s
v: root(x=>D2(t=>exp(-t*t/(2*s*s)),x),0.2*s,1.8*s)
k: Tính $f''$ rồi tìm nơi đổi dấu.
s: $f''=\dfrac{1}{[[s*s]]}e^{-x^2/[[2*s*s]]}\left(\dfrac{x^2}{[[s*s]]}-1\right)=0$ khi $x=\pm[[s]]$. Trong thống kê, đó chính là một độ lệch chuẩn.
