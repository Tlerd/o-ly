time: 25
# Hình dung
Thợ cắt gỗ nhận đơn: thanh gỗ phải dài 2 m, sai không quá 1 cm. Thợ hỏi lại máy: vặn núm lệch bao nhiêu thì gỗ vẫn đạt?
Khách khó tính hơn, sai không quá 1 mm. Thợ lại tìm được mức vặn núm nhỏ hơn. Nếu thợ **luôn** đáp ứng được, dù khách khó đến đâu, thì ta nói giới hạn đúng là 2 m.
@sim epsilon {}
# Bài giảng
"Gần" là từ mơ hồ. Định nghĩa này biến nó thành một trò chơi có luật.

### Luật chơi
1. Đối thủ đưa một số $\varepsilon>0$: sai số cho phép ở **đầu ra**.
2. Bạn đáp một số $\delta>0$: độ lệch cho phép ở **đầu vào**.
3. Bạn thắng ván đó nếu mọi $x$ cách $a$ dưới $\delta$ (trừ chính $a$) đều cho $f(x)$ cách $L$ dưới $\varepsilon$.

Nếu bạn có cách thắng **mọi** ván, thì $\displaystyle\lim_{x\to a}f(x)=L$.

Viết bằng ký hiệu: với mọi $\varepsilon>0$, có $\delta>0$ sao cho
$$0<|x-a|<\delta\ \Longrightarrow\ |f(x)-L|<\varepsilon$$

### Đọc hai giá trị tuyệt đối
$|x-a|$ là **khoảng cách** từ $x$ đến $a$. Dấu $0<$ nói rằng ta bỏ qua $x=a$. Trên hình: dải vàng phải đủ hẹp để đồ thị trong đó nằm gọn trong dải xanh.

### Cách tìm δ
Bắt đầu từ cái cần: $|f(x)-L|<\varepsilon$. Biến đổi để lộ ra $|x-a|$. Với $f(x)=3x+1$ tại $a=2$, $L=7$:
$$|3x+1-7|=3|x-2|<\varepsilon\iff|x-2|<\frac\varepsilon3$$
Vậy $\delta=\varepsilon/3$ luôn thắng. Hàm dốc gấp 3 thì đầu vào phải chặt gấp 3.

### Khi hàm cong
Với $x^2$ tại $a=2$: $|x^2-4|=|x-2||x+2|$. Thừa số $|x+2|$ không cố định, nên ta chặn nó trước. Hứa rằng $\delta\le1$, thì $1<x<3$ và $|x+2|<5$. Khi đó chỉ cần $5|x-2|<\varepsilon$. Chọn $\delta=\min(1,\varepsilon/5)$.

### Chứng minh không có giới hạn
Chỉ cần **một** $\varepsilon$ làm bạn thua mãi. Với hàm nhảy từ 0 lên 1, chọn $\varepsilon=\frac14$: dải vàng hẹp đến đâu cũng chứa cả hai mức.
# Công thức
- **Định nghĩa**: $\forall\varepsilon>0\ \exists\delta>0:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon$.
  ~ Khách đặt ống dài 20 cm, cho sai tối đa $\varepsilon$. Thợ phải chỉnh máy lệch dưới mức nào ($\delta$) thì ống luôn đạt? Lần nào khách khó hơn, thợ cũng chỉnh được thì đó là giới hạn.
  > \varepsilon | sai số khách cho phép
  > \delta | độ lệch máy cho phép
  > |f(x)-L|<\varepsilon | sản phẩm đạt yêu cầu
  + e=1[0.2..2/0.2]
  = \delta=\frac{[[e]]}{2}=[[e/2]] | với $f=2x$ tại $x=1$
  # -0.5..2.5 -1..5 [x|f]: poly 1-e/2,-1,1-e/2,5,1+e/2,5,1+e/2,-1 @2; dash -0.5,2-e,2.5,2-e @1; dash -0.5,2+e,2.5,2+e @1; curve 2*x; dot 1,2 @3
- **Hàm bậc nhất** $mx+b$: $\delta=\dfrac{\varepsilon}{|m|}$.
  ~ Vòi nước nhạy gấp 3 thì tay phải vặn nhẹ gấp 3. Hàm dốc bao nhiêu thì $\delta$ phải nhỏ đi bấy nhiêu.
  > \varepsilon | sai số cho phép ở đầu ra
  > |m| | hàm phóng to sai số bao nhiêu lần
  > \delta | sai số cho phép ở đầu vào
  + m=3[1..6] e=0.6[0.1..2/0.1]
  = \delta=\frac{[[e]]}{[[m]]}=[[e/m]] | lệch dưới mức này thì đầu ra đạt
- **Hàm cong**: chọn $\delta=\min\left(1,\dfrac\varepsilon M\right)$, với $M$ chặn thừa số còn lại.
  ~ Đường cong có chỗ dốc, chỗ thoải. Trước hết đứng trong khoảng 1 bước quanh $a$, xem chỗ dốc nhất là $M$, rồi chọn theo chỗ đó cho chắc.
  > 1 | không đi quá xa điểm $a$
  > \dfrac\varepsilon M | đủ nhỏ cho chỗ dốc nhất
  > \min | lấy số nhỏ hơn để thỏa cả hai
  + e=2[0.5..10/0.5]
  = \delta=\min(1,\tfrac{[[e]]}{7})=[[Math.min(1,e/7)]] | với $x^2$ tại 3: khi $|x-3|<1$ thì $|x+3|<7$
- **Bất đẳng thức tam giác**: $|u+v|\le|u|+|v|$.
  ~ Đi từ nhà tới chợ rồi tới trường không bao giờ ngắn hơn đi thẳng từ nhà tới trường.
  > |u+v| | đi thẳng
  > |u|+|v| | đi vòng qua chợ
  + u=3[-5..5] v=-2[-5..5]
  = |[[u+v]]|=[[abs(u+v)]]\le[[abs(u)]]+[[abs(v)]]=[[abs(u)+abs(v)]] | cùng dấu thì bằng nhau
# Ví dụ
**Đề.** Chứng minh $\displaystyle\lim_{x\to1}(5x-2)=3$.

**Nháp.** $|5x-2-3|=5|x-1|$. Muốn nhỏ hơn $\varepsilon$ thì cần $|x-1|<\varepsilon/5$.

**Chứng minh.** Cho $\varepsilon>0$ bất kỳ. Chọn $\delta=\varepsilon/5$. Nếu $0<|x-1|<\delta$ thì
$$|(5x-2)-3|=5|x-1|<5\cdot\frac\varepsilon5=\varepsilon.$$
Xong. Phần nháp đi ngược, phần chứng minh đi xuôi.
# Ngoài đời
Bản vẽ cơ khí ghi "trục 20 ± 0.01 mm". Số 0.01 là $\varepsilon$. Kỹ sư phải tìm $\delta$: nhiệt độ, tốc độ dao được phép lệch bao nhiêu. Dung sai càng chặt thì điều kiện máy càng chặt, và chi phí càng cao.
# Lỗi hay gặp
- Chọn $\delta$ trước rồi mới nghe $\varepsilon$. Thứ tự là $\varepsilon$ trước.
- Để $\delta$ phụ thuộc vào $x$. Nó chỉ được phụ thuộc $\varepsilon$.
- Tưởng phải tìm $\delta$ lớn nhất. $\delta$ nhỏ hơn vẫn thắng.
- Thử vài $\varepsilon$ rồi kết luận. Phải đúng với **mọi** $\varepsilon$.
# Câu hỏi
? 1 m=2..8 b=-5..5!0 a=1..5 e=0.1|0.2|0.5
Cho $\displaystyle\lim_{x\to[[a]]}([[m]]x [[+b]])=[[m*a+b]]$ và $\varepsilon=[[e]]$. Tìm $\delta$ lớn nhất.
= e/m
v: root(d=>(m*(a+d)+b)-(m*a+b)-e,0,5)
k: Với hàm bậc nhất, sai số đầu ra bằng $|m|$ lần sai số đầu vào.
s: $[[m]]|x-[[a]]|<[[e]]$, nên $\delta=\dfrac{[[e]]}{[[m]]}\approx[[e/m]]$.
? 1
Trong định nghĩa, vì sao viết $0<|x-a|$?
* Vì giới hạn không xét giá trị tại đúng $x=a$
- Vì khoảng cách không thể âm
- Vì $\delta$ phải dương
- Vì $f(a)$ phải bằng $L$
k: Giới hạn mô tả nơi hàm đang đi tới, không phải giá trị tại điểm đó.
s: $0<|x-a|$ tương đương $x\ne a$. Nhờ vậy hàm bị thủng lỗ tại $a$ vẫn có giới hạn.
? 2 a=2..5 e=0.1|0.2|0.3
Cho $f(x)=x^2$, $a=[[a]]$, $L=[[a*a]]$, $\varepsilon=[[e]]$. Tìm $\delta$ lớn nhất dùng được ở cả hai phía.
= sqrt(a*a+e)-a
v: root(d=>(a+d)**2-a*a-e,0,1)
k: Giải $|x^2-L|<\varepsilon$ để có khoảng của $x$, rồi lấy khoảng cách ngắn hơn đến $a$.
s: $\sqrt{[[a*a-e]]}<x<\sqrt{[[a*a+e]]}$. Phía phải gần hơn: $\delta=\sqrt{[[a*a+e]]}-[[a]]\approx[[sqrt(a*a+e)-a]]$.
? 2 a=2..6
Với $x^2$ tại $a=[[a]]$, ta hứa $\delta\le1$. Khi đó $|x+[[a]]|$ nhỏ hơn số nào (chặn tốt nhất)?
= 2*a+1
v: max(x=>abs(x+a),a-1,a+1)
k: $|x-a|<1$ cho $a-1<x<a+1$. Cộng thêm $a$ vào cả ba vế.
s: $[[a-1]]<x<[[a+1]]$, nên $[[2*a-1]]<x+[[a]]<[[2*a+1]]$. Chọn $\delta=\min(1,\varepsilon/[[2*a+1]])$.
? 2 m=2..5 k=2..4
Với hàm dốc $[[m]]$, đối thủ giảm $\varepsilon$ đi $[[k]]$ lần. $\delta$ lớn nhất giảm đi bao nhiêu lần?
= k
v: (1/m)/((1/k)/m)
k: $\delta=\varepsilon/|m|$ tỉ lệ thuận với $\varepsilon$.
s: $\dfrac{\varepsilon}{[[m]]}$ thành $\dfrac{\varepsilon}{[[k*m]]}$: nhỏ đi $[[k]]$ lần.
? 3 a=1..4 e=0.05|0.1
Cho $f(x)=\dfrac1x$, $a=[[a]]$, $L=\dfrac1{[[a]]}$, $\varepsilon=[[e]]$. Tìm $\delta$ lớn nhất dùng được ở cả hai phía.
= a-1/(1/a+e)
v: root(d=>1/(a-d)-1/a-e,0,a*0.9)
k: Giải bất đẳng thức cho cả hai phía rồi lấy phía hẹp hơn.
s: Phía trái: $\dfrac1x<\dfrac1{[[a]]}+[[e]]$ cho $x>[[1/(1/a+e)]]$. Phía trái dốc hơn nên hẹp hơn. $\delta=[[a]]-[[1/(1/a+e)]]\approx[[a-1/(1/a+e)]]$.
? 3
Hàm $f(x)=0$ khi $x<0$, $f(x)=1$ khi $x\ge0$. Với $L=\frac12$, giá trị $\varepsilon$ nào làm bạn chắc chắn thua?
* $\varepsilon=0.4$
- $\varepsilon=0.6$
- $\varepsilon=1$
- $\varepsilon=2$
v: abs(0-0.5)>0.4 && abs(0-0.5)<0.6
k: Bạn thua khi trong mọi dải quanh $a$ đều có $x$ với $|f(x)-L|\ge\varepsilon$.
s: Ở gần 0, $|f(x)-\frac12|=0.5$ luôn. Với $\varepsilon=0.4$ thì $0.5\ge0.4$: thua. Với $\varepsilon$ lớn hơn 0.5 thì thắng, nhưng thắng vài ván là chưa đủ.
