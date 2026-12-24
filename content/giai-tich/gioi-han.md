time: 25
# Hình dung
Bạn đi về phía cánh cửa. Bước nào cũng đi nửa quãng còn lại. Bạn chưa chạm cửa, nhưng ai nhìn cũng biết bạn đang đến đâu.
Giới hạn trả lời câu hỏi đó: **đang đi về đâu**. Nó không quan tâm bạn có đến nơi hay không.
@sim limit {}
# Bài giảng
Xét $f(x)=\dfrac{x^2-1}{x-1}$. Thay $x=1$ được $\frac00$: máy kẹt. Nhưng thử các số gần 1:

| $x$ | 0.9 | 0.99 | 1.01 | 1.1 |
|---|---|---|---|---|
| $f(x)$ | 1.9 | 1.99 | 2.01 | 2.1 |

Hai phía đều tiến về 2. Ta viết $\displaystyle\lim_{x\to1}f(x)=2$. Trên đồ thị, đó là một đường thẳng bị thủng một lỗ tại $x=1$.

### Vì sao cần giới hạn
Tốc độ trung bình là quãng đường chia thời gian. Tốc độ **đúng lúc này** thì khoảng thời gian bằng 0, tức $\frac00$. Diện tích hình cong thì phải cộng vô số mảnh mỏng. Cả hai bài toán lớn của giải tích đều kẹt ở cùng một chỗ, và giới hạn gỡ cả hai.

### Giới hạn một phía
Đi từ bên trái: $x\to a^-$. Đi từ bên phải: $x\to a^+$.
Giới hạn hai phía tồn tại **khi và chỉ khi** hai giới hạn một phía bằng nhau. Bậc cầu thang là ví dụ hỏng: từ trái thấy tầng dưới, từ phải thấy tầng trên.
@sim limit {"f":"|x|/x","a":0,"title":"Hai phía không gặp nhau","view":[-3,3,-2,2]}

### Giới hạn vô cực
$\displaystyle\lim_{x\to0}\frac1{x^2}=\infty$ nghĩa là hàm lớn vượt mọi mức khi $x$ đến gần 0. Đây là cách nói về kiểu **không có** giới hạn, vì $\infty$ không phải là số. Đường $x=0$ là **tiệm cận đứng**.

### Khi dao động mãi
$\sin\frac1x$ gần 0 nhảy giữa $-1$ và $1$ vô số lần. Nó không đi về đâu, nên không có giới hạn.
# Công thức
- **Giới hạn**: $\displaystyle\lim_{x\to a}f(x)=L$. $f(x)$ gần $L$ tùy ý khi $x$ đủ gần $a$, $x\neq a$.
  ~ Đi về phía cánh cửa. Giới hạn hỏi bạn đang tiến tới đâu, không hỏi cửa có mở không.
  > x\to a | $x$ lại gần $a$, không cần bằng $a$
  > f(x) | giá trị đang đo
  > L | con số mà nó tiến tới
  + h=0.5[0.01..1/0.01]
  = \frac{[[1+h]]^2-1}{[[1+h]]-1}=[[2+h]] | với $f=\frac{x^2-1}{x-1}$, tại $x=1$ không tính được
  = \to2 | kéo $h$ về 0
  # -1..3 0..4 [x|f]: curve x+1; circle 1,2,0.07 @3; dot 1+h,2+h @1; dot 1-h,2-h @2
- **Hai phía**: $\displaystyle\lim_{x\to a}f=L\iff\lim_{x\to a^-}f=\lim_{x\to a^+}f=L$.
  ~ Hai người đi từ hai đầu đường. Họ gặp nhau thì mới có điểm hẹn. Mỗi người tới một chỗ khác thì không có giới hạn.
  > \lim_{x\to a^-}f | đi từ bên trái
  > \lim_{x\to a^+}f | đi từ bên phải
  > L | cả hai phải tới cùng một số
  + g=0[0..2/0.5]
  = \text{trái}=1,\ \text{phải}=[[1+g]] | bằng nhau thì mới có giới hạn
  # -1..3 -1..4 [x|f]: line -1,0,1,1 @1; line 1,1+g,3,2+g @2; dot 1,1 @1; dot 1,1+g @2
- **Tốc độ tức thời**: $\displaystyle\lim_{h\to0}\frac{s(t+h)-s(t)}{h}$.
  ~ Camera chụp xe hai lần cách nhau một chút rồi chia. Hai lần chụp càng sát, tốc độ càng đúng với ngay lúc đó.
  > s(t+h)-s(t) | quãng đi được giữa hai lần chụp
  > \lim_{h\to0} | hai lần chụp sát nhau
  + h=1[0.01..2/0.01]
  = \frac{s(1+[[h]])-s(1)}{[[h]]}=[[5*(2+h)]] | với $s=5t^2$, kéo $h$ về 0 thì ra 10 m/s
  # 0..3 -5..45 [giây|mét]: curve 5*x*x; line 0,5-5*(2+h),3,5+10*(2+h) @3; dot 1,5,1+h,5*(1+h)**2 @1
- **Tiệm cận đứng** $x=a$: khi một phía có giới hạn $\pm\infty$.
  ~ Chia một cái bánh cho gần như không ai cả thì mỗi phần lớn vô cùng. Đồ thị dựng đứng lên sát một đường thẳng.
  > x=a | vạch mà đồ thị không chạm tới
  > \pm\infty | lớn mãi, không dừng ở số nào
  + h=0.5[0.05..1/0.05]
  = \frac{1}{[[h]]}=[[1/h]] | với $f=\frac1{x-1}$, đứng cách vạch $[[h]]$
  # -1..3 -10..10 [x|f]: curve 1/(x-1); dash 1,-10,1,10 @1; dot 1+h,1/h @2
# Ví dụ
**Đề.** Vật rơi được $s(t)=5t^2$ mét sau $t$ giây. Tìm tốc độ đúng lúc $t=2$.

**Bước 1.** Tốc độ trung bình từ 2 đến $2+h$: $\dfrac{5(2+h)^2-20}{h}$.

**Bước 2.** Khai triển: $\dfrac{20h+5h^2}{h}=20+5h$ với $h\ne0$.

**Bước 3.** Cho $h$ về 0: $20+5h\to20$.

**Trả lời.** 20 m/s. Ta không hề chia cho 0, vì đã rút gọn $h$ trước.
# Ngoài đời
Đồng hồ tốc độ và GPS không đo được "đúng lúc này". Chúng đo quãng đường trong một khoảng rất ngắn, thường dưới một giây, rồi chia. Khoảng càng ngắn thì càng gần tốc độ tức thời.
Cảm biến phanh ABS cũng làm vậy với tốc độ bánh xe, hàng chục lần mỗi giây, để biết bánh có sắp khóa cứng hay không.
# Lỗi hay gặp
- Nghĩ $\lim_{x\to a}f(x)$ phải bằng $f(a)$. Giới hạn bỏ qua giá trị tại $a$.
- Thấy $\frac00$ thì kết luận "không có giới hạn". Nó chỉ nói "chưa biết, làm tiếp".
- Chỉ thử một phía.
- Tin bảng số tuyệt đối. Với hàm dao động nhanh, bảng số có thể đánh lừa.
# Câu hỏi
? 1 a=1..6
Tính $\displaystyle\lim_{x\to[[a]]}\frac{x^2-[[a*a]]}{x-[[a]]}$.
= 2*a
v: lim(x=>(x*x-a*a)/(x-a), a)
k: Gặp $\frac00$ thì phân tích tử số và rút gọn. Giới hạn không cần giá trị tại điểm đó.
s: $\dfrac{(x-[[a]])(x+[[a]])}{x-[[a]]}=x+[[a]]\to[[2*a]]$.
? 1 p=1..5 q=6..9
Hàm $f(x)=\begin{cases}x+[[p]],&x<2\\ [[q]],&x=2\\ 3x+[[p-4]],&x>2\end{cases}$. Tính $\displaystyle\lim_{x\to2}f(x)$.
= p+2
v: (lim(x=>x+p,2,-1)+lim(x=>3*x+p-4,2,1))/2
k: So hai giới hạn một phía. Giá trị tại đúng $x=2$ không ảnh hưởng.
s: Trái: $2+[[p]]=[[p+2]]$. Phải: $6 [[+(p-4)]]=[[p+2]]$. Hai phía bằng nhau nên giới hạn là $[[p+2]]$, dù $f(2)=[[q]]$.
? 2 t=1..5 g=2..6
Vật đi được $s(t)=[[g]]t^2$ mét. Tính tốc độ tức thời lúc $t=[[t]]$ giây.
= 2*g*t
u: m/s
v: D(x=>g*x*x,t)
k: Tốc độ tức thời là giới hạn của tốc độ trung bình khi khoảng thời gian về 0.
s: $\dfrac{[[g]]([[t]]+h)^2-[[g*t*t]]}{h}=[[2*g*t]]+[[g]]h\to[[2*g*t]]$.
? 2 a=2..7
Tính $\displaystyle\lim_{x\to[[a]]^-}\frac{|x-[[a]]|}{x-[[a]]}$ và $\displaystyle\lim_{x\to[[a]]^+}\frac{|x-[[a]]|}{x-[[a]]}$.
= -1 ; 1
l: Bên trái ; Bên phải
v: [lim(x=>abs(x-a)/(x-a),a,-1), lim(x=>abs(x-a)/(x-a),a,1)]
k: $|u|=u$ khi $u>0$ và $|u|=-u$ khi $u<0$.
s: Bên trái $x-[[a]]<0$, nên tỉ số là $-1$. Bên phải là $1$. Hai phía khác nhau, giới hạn hai phía không tồn tại.
? 2 a=1..5
Khi $x\to[[a]]^-$, hàm $\dfrac{1}{x-[[a]]}$ đi về đâu?
* $-\infty$
- $+\infty$
- $0$
- $[[a]]$
v: 1/((a-1e-6)-a) < -1e5
k: Mẫu rất nhỏ thì phân số rất lớn. Dấu của mẫu quyết định dấu.
s: $x$ nhỏ hơn $[[a]]$ một chút, nên mẫu âm và rất nhỏ. Phân số âm và rất lớn về độ lớn: $-\infty$.
? 3 a=1..5 b=2..6
Tìm $k$ để $\displaystyle\lim_{x\to[[a]]}f(x)$ tồn tại, với $f(x)=kx+1$ khi $x<[[a]]$ và $f(x)=x^2+[[b]]$ khi $x>[[a]]$.
= (a*a+b-1)/a
v: root(k=>lim(x=>k*x+1,a,-1)-lim(x=>x*x+b,a,1),-100,100)
k: Giới hạn tồn tại khi hai giới hạn một phía bằng nhau.
s: Trái: $[[a]]k+1$. Phải: $[[a*a+b]]$. Cho bằng nhau: $k=\dfrac{[[a*a+b-1]]}{[[a]]}\approx[[(a*a+b-1)/a]]$.
? 3
Hàm nào **không** có giới hạn khi $x\to0$, kể cả giới hạn vô cực?
* $\sin\dfrac1x$
- $x\sin\dfrac1x$
- $\dfrac1{x^2}$
- $\dfrac{x^2}{x}$
v: abs(sin(1/(2/(pi*201)))-sin(1/(2/(pi*203))))>1
k: Dao động mãi giữa hai mức thì không tiến về đâu.
s: $\sin\frac1x$ nhận cả $1$ và $-1$ ở sát 0 tùy ý. $x\sin\frac1x$ bị kẹp giữa $\pm|x|$ nên về 0.
