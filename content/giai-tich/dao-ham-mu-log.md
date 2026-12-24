time: 25
# Hình dung
Một đàn vi khuẩn càng đông thì sinh càng nhanh. Đàn gấp đôi thì mỗi phút cũng có gấp đôi con mới. Tốc độ tăng **tỉ lệ với chính số đang có**.
Hàm $e^x$ là trường hợp đẹp nhất: tốc độ tăng của nó **bằng đúng** giá trị của nó. Cao 5 thì dốc 5.
@sim tangent {"f":"e^x","view":[-3,3,-1,9],"x":1,"h":0,"title":"Độ dốc của e^x luôn bằng độ cao của nó"}
# Bài giảng
### Vì sao có số e
Với $f(x)=b^x$:
$$\frac{b^{x+h}-b^x}{h}=b^x\cdot\frac{b^h-1}{h}$$
Phân số bên phải chỉ phụ thuộc $b$. Với $b=2$ nó tiến tới 0.693. Với $b=3$ nó tiến tới 1.099. Có một số ở giữa làm nó bằng đúng 1. Số đó là $e\approx2.71828$, nên $(e^x)'=e^x$.
Với cơ số khác, viết $b^x=e^{x\ln b}$ rồi dùng quy tắc xích: $(b^x)'=b^x\ln b$.

### Logarit
$y=\ln x$ nghĩa là $e^y=x$. Đạo hàm ẩn: $e^y y'=1$, nên $y'=\dfrac1x$. Càng đi xa, logarit càng bò chậm.

### Mẹo lấy logarit trước
Gặp tích dài, thương dài, hoặc $x$ nằm ở cả cơ số lẫn số mũ như $x^x$, hãy lấy $\ln$ hai vế trước:
$$\ln y=x\ln x\Rightarrow\frac{y'}y=\ln x+1\Rightarrow y'=x^x(\ln x+1)$$
Logarit biến nhân thành cộng, và cộng thì dễ lấy đạo hàm.

### Tỉ lệ thay đổi tương đối
$\dfrac{y'}{y}=(\ln y)'$ cho biết $y$ tăng **bao nhiêu phần trăm** mỗi đơn vị. Kinh tế học dùng con số này nhiều hơn $y'$.
# Công thức
- **Mũ**: $(e^u)'=u'e^u$; $(b^u)'=u'b^u\ln b$.
  ~ Đàn thỏ càng đông thì đẻ càng nhanh. Với $e^x$, tốc độ tăng bằng đúng số đang có.
  > u' | tốc độ của số mũ
  > e^u | bằng chính nó
  > \ln b | phí phải trả khi cơ số không phải $e$
  + x=1[-1..2/0.1]
  = e^{[[x]]}=[[exp(x)]] | độ cao và độ dốc bằng nhau
  # -2..3 -1..9 [x|y]: curve exp(x); dot x,exp(x) @1; line x-1,0,x+1,2*exp(x) @2
- **Logarit**: $(\ln u)'=\dfrac{u'}u$; $(\log_b u)'=\dfrac{u'}{u\ln b}$.
  ~ Có 10 nghìn, thêm 1 nghìn là nhiều. Có 1 triệu, thêm 1 nghìn chẳng thấm. $\ln$ đo phần thêm so với cái đang có.
  > u' | thêm bao nhiêu
  > u | đang có bao nhiêu
  > u\ln b | cơ số khác $e$ thì chia thêm $\ln b$
  + u=2[0.5..8/0.5]
  = \frac1{[[u]]}=[[1/u]] | độ dốc của $\ln u$
  # 0..9 -2..3 [u|]: curve ln(x), 0.05, 9; dot u,ln(u) @1; line 0,ln(u)-1,9,ln(u)+(9-u)/u @2
- **Đạo hàm logarit**: $y'=y\,(\ln y)'$.
  ~ Doanh thu bằng giá nhân số lượng. Giá tăng 2%, lượng tăng 3% thì doanh thu tăng khoảng 5%. Lấy $\ln$ để cộng các phần trăm.
  > (\ln y)' | tăng bao nhiêu phần của chính nó
  > y | nhân lại để ra số thật
  + x=2[1..3/0.5]
  = (\ln x^x)'=\ln[[x]]+1=[[ln(x)+1]] | với $y=x^x$
  = y'=[[x**x]]\cdot[[ln(x)+1]]=[[x**x*(ln(x)+1)]] | nhân lại với $y$
- **Số e**: $\lim\limits_{h\to0}\dfrac{e^h-1}h=1$.
  ~ Trong mọi hàm mũ, chỉ $e^x$ đi qua điểm $(0;1)$ với độ dốc đúng 1. Số $e$ được chọn vì vậy.
  > e^h-1 | lên cao bao nhiêu
  > h | đi ngang bao nhiêu
  > 1 | độ dốc đúng bằng 1
  + b=2.7[1.5..4/0.1] h=0.5[0.01..1/0.01]
  = \frac{e^{[[h]]}-1}{[[h]]}=[[(exp(h)-1)/h]] | kéo $h$ về 0
  = \text{cơ số }[[b]]:\ \text{dốc }[[ln(b)]] | chỉ $b=e\approx2.718$ cho dốc 1
  # -2..2 -0.5..4 [x|y]: curve b**x @1; curve 1+x @2; dot 0,1 @3
# Ví dụ
**Đề.** Tính đạo hàm của $y=x^2e^{-3x}$ và tìm chỗ $y'=0$ với $x>0$.

**Bước 1.** Quy tắc tích: $y'=2xe^{-3x}+x^2\cdot(-3e^{-3x})$.

**Bước 2.** Đặt nhân tử chung: $y'=xe^{-3x}(2-3x)$.

**Bước 3.** $e^{-3x}$ không bao giờ bằng 0, nên $x=\dfrac23$.
# Ngoài đời
Nồng độ thuốc trong máu sau khi uống tăng lên rồi giảm, thường theo dạng $C(t)=kte^{-at}$. Đạo hàm bằng 0 tại $t=\dfrac1a$: đó là lúc thuốc mạnh nhất. Với $a=0.5$ mỗi giờ, đỉnh rơi vào giờ thứ 2.
Gửi tiết kiệm lãi kép liên tục 6% mỗi năm: $A=Pe^{0.06t}$. Với 100 triệu, tiền đang tăng 6 triệu mỗi năm ở lúc đầu và 7.2 triệu mỗi năm sau ba năm ($e^{0.18}\approx1.2$ lần).
# Lỗi hay gặp
- Dùng quy tắc lũy thừa cho hàm mũ: $(2^x)'$ không phải $x2^{x-1}$.
- Quên $\ln b$ khi cơ số khác $e$.
- Quên đạo hàm của số mũ: $(e^{3x})'=3e^{3x}$.
- Viết $(\ln 5x)'=\dfrac1{5x}$. Đúng là $\dfrac5{5x}=\dfrac1x$.
# Câu hỏi
? 1 a=-3..4!0,1 t=0..1
Cho $f(x)=e^{[[a]]x}$. Tính $f'([[t]])$.
= a*exp(a*t)
v: D(x=>exp(a*x),t)
k: $(e^u)'=u'e^u$.
s: $[[a]]e^{[[a*t]]}\approx[[a*exp(a*t)]]$.
? 1 a=2..9
Đạo hàm của $\ln([[a]]x)$ với $x>0$ là gì?
* $\dfrac1x$
- $\dfrac1{[[a]]x}$
- $\dfrac{[[a]]}{x}$
- $[[a]]\ln x$
v: near(D(x=>ln(a*x),2),0.5)
k: $(\ln u)'=\dfrac{u'}u$.
s: $\dfrac{[[a]]}{[[a]]x}=\dfrac1x$. Cũng vì $\ln([[a]]x)=\ln[[a]]+\ln x$.
? 2 b=2..5 t=1..3
Cho $f(x)=[[b]]^x$. Tính $f'([[t]])$.
= b**t*ln(b)
v: D(x=>b**x,t)
k: $(b^x)'=b^x\ln b$.
s: $[[b**t]]\ln[[b]]\approx[[b**t*ln(b)]]$.
? 2 a=1..5 t=1..4
Cho $f(x)=\ln(x^2+[[a]])$. Tính $f'([[t]])$.
= 2*t/(t*t+a)
v: D(x=>ln(x*x+a),t)
k: $(\ln u)'=\dfrac{u'}u$.
s: $\dfrac{2x}{x^2+[[a]]}=\dfrac{[[2*t]]}{[[t*t+a]]}\approx[[2*t/(t*t+a)]]$.
? 2 a=0.2|0.25|0.4|0.5 k=5|10|20
Nồng độ thuốc $C(t)=[[k]]te^{-[[a]]t}$ (mg/l, $t$ tính bằng giờ). Sau bao nhiêu giờ nồng độ cao nhất?
= 1/a
u: giờ
v: argmax(t=>k*t*exp(-a*t),0,40)
k: Đỉnh ở chỗ $C'=0$. Dùng quy tắc tích.
s: $C'=[[k]]e^{-[[a]]t}(1-[[a]]t)=0$ khi $t=\dfrac1{[[a]]}=[[1/a]]$ giờ.
? 3 t=2..4
Cho $f(x)=x^x$. Tính $f'([[t]])$.
= t**t*(ln(t)+1)
v: D(x=>x**x,t)
k: Lấy logarit hai vế: $\ln y=x\ln x$.
s: $\dfrac{y'}y=\ln x+1$. $f'([[t]])=[[t**t]](\ln[[t]]+1)\approx[[t**t*(ln(t)+1)]]$.
? 3 a=2..5 b=2..4 c=1..3
Cho $y=\dfrac{(x+1)^{[[a]]}(x+2)^{[[b]]}}{(x+3)^{[[c]]}}$. Tính tỉ lệ $\dfrac{y'}y$ tại $x=0$.
= a+b/2-c/3
v: D(x=>(x+1)**a*(x+2)**b/(x+3)**c,0)/(2**b/3**c)
k: $\dfrac{y'}y=(\ln y)'$. Logarit biến tích thành tổng.
s: $\ln y=[[a]]\ln(x+1)+[[b]]\ln(x+2)-[[c]]\ln(x+3)$. Đạo hàm tại 0: $[[a]]+\dfrac{[[b]]}2-\dfrac{[[c]]}3\approx[[a+b/2-c/3]]$.
