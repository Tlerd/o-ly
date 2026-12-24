time: 25
# Hình dung
Trái Đất cong, nhưng sân nhà bạn phẳng. Nhìn đủ gần, đường cong nào trơn cũng giống đường thẳng. Vậy khi cần tính nhanh ở gần một điểm, cứ đi theo **đường tiếp tuyến** thay cho đường cong.
Newton dùng mẹo đó để tìm nghiệm: trượt theo tiếp tuyến xuống trục hoành, đứng dậy, trượt tiếp.
@sim newton
# Bài giảng
### Xấp xỉ tuyến tính
Tiếp tuyến tại $a$ là $L(x)=f(a)+f'(a)(x-a)$. Gần $a$, $f(x)\approx L(x)$.
Muốn tính $\sqrt{4.1}$? Chọn $a=4$ vì căn của 4 đẹp. $L(4.1)=2+\dfrac14\cdot0.1=2.025$. Giá trị đúng là 2.02485.

### Vi phân và sai số
$dy=f'(x)\,dx$ là phần nhích của $y$ khi $x$ nhích $dx$. Nếu bạn đo cạnh hình lập phương sai 1%, thể tích sai khoảng 3%, vì $\dfrac{dV}V=3\dfrac{dx}x$.

### Phương pháp Newton
Cần giải $f(x)=0$ mà không có công thức. Bắt đầu từ $x_0$ đoán đại khái. Thay đường cong bằng tiếp tuyến, tìm chỗ tiếp tuyến cắt trục hoành:
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$
Khi đã gần nghiệm, số chữ số đúng **gấp đôi** sau mỗi bước.

### Khi nào Newton hỏng
- Tiếp tuyến gần nằm ngang: nó ném bạn đi rất xa.
- Điểm bắt đầu xấu: chạy vòng tròn hoặc rơi vào nghiệm khác.
- Hàm có góc nhọn ở nghiệm.

Kéo điểm bắt đầu trong mô phỏng về gần 0 để thấy cú ném đó.

### Lặp đi lặp lại một phép tính
Newton là một ví dụ của **quá trình lặp**: $x_{n+1}=F(x_n)$. Dãy có thể đi về một điểm, nhảy vòng tròn giữa vài điểm, hoặc **hỗn loạn**: xê dịch điểm đầu một chút thì về sau khác hẳn. $F(x)=rx(1-x)$ có đủ ba kiểu: $r=2.8$ đi về một số, $r=3.2$ nhảy qua lại hai số, $r=4$ hỗn loạn.
# Công thức
- **Tuyến tính hóa**: $L(x)=f(a)+f'(a)(x-a)$.
  ~ Bản đồ thành phố vẽ phẳng dù Trái Đất cong. Trong khoảng gần, đường thẳng thay đường cong vẫn dùng tốt.
  > f(a) | giá trị ở chỗ dễ tính
  > f'(a) | độ dốc ở đó
  > (x-a) | đi xa chỗ đó bao nhiêu
  + x=4.4[1..8/0.1]
  = 2+\frac14([[x]]-4)=[[2+(x-4)/4]] | đoán $\sqrt{[[x]]}$ từ $\sqrt4=2$
  = \sqrt{[[x]]}=[[sqrt(x)]] | số thật; càng gần 4 càng đúng
  # 0..9 0..3.6 [x|căn]: curve sqrt(x); line 0,1,9,3.25 @2; dot 4,2 @1; dot x,2+(x-4)/4 @3
- **Vi phân**: $dy=f'(x)\,dx$.
  ~ Đo cạnh gạch lệch một chút thì diện tích lệch bao nhiêu? Lấy độ dốc nhân với phần lệch.
  > f'(x) | phóng to sai số bao nhiêu lần
  > dx | đo lệch bao nhiêu
  > dy | kết quả lệch bao nhiêu
  + x=30[10..60/5] d=0.1[0.1..1/0.1]
  = dy=2\cdot[[x]]\cdot[[d]]=[[2*x*d]] | cm², gạch vuông cạnh $[[x]]$ cm đo lệch $[[d]]$ cm
- **Sai số tương đối**: $\dfrac{\Delta y}{y}\approx\dfrac{f'(x)\,\Delta x}{f(x)}$.
  ~ Lệch 1 cm khi đo bàn thì nhiều, khi đo sân bóng thì chẳng là gì. Vì vậy so phần lệch với chính số đo.
  > \Delta y | lệch bao nhiêu
  > y | trên tổng bao nhiêu
  + p=1[0.5..5/0.5] n=3[1..4]
  = [[n]]\cdot[[p]]\%=[[n*p]]\% | cạnh lệch $[[p]]\%$ thì $x^{[[n]]}$ lệch từng này
- **Newton**: $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$.
  ~ Dò đường xuống trục ngang: đứng ở đâu thì trượt theo tiếp tuyến ở đó, chạm trục thì đứng lại trượt tiếp. Vài lần là tới nghiệm.
  > x_n | chỗ đang đứng
  > f(x_n) | còn cao bao nhiêu
  > f'(x_n) | dốc cỡ nào
  + x=3[1..4/0.1]
  = [[x]]-\frac{[[x*x-2]]}{[[2*x]]}=[[x-(x*x-2)/(2*x)]] | một lần trượt, tìm $\sqrt2\approx1.4142$
  # -0.5..4.5 -3..14 [x|y]: curve x*x-2; line x-(x*x-2)/(2*x),0,x,x*x-2 @1; dash x,0,x,x*x-2 @2; dot x,x*x-2 @2; dot x-(x*x-2)/(2*x),0 @3
- **Căn bậc hai**: với $f=x^2-c$, $x_{n+1}=\dfrac12\left(x_n+\dfrac c{x_n}\right)$.
  ~ Muốn hình vuông có diện tích 2. Đoán cạnh $x$, cạnh kia phải là $2/x$. Một cạnh dài, một cạnh ngắn, nên lấy trung bình.
  > x_n | cạnh đang đoán
  > \dfrac c{x_n} | cạnh kia để đủ diện tích
  > \dfrac12 | lấy trung bình hai cạnh
  + c=2[1..20] x=3[1..6/0.5]
  = \frac12([[x]]+[[c/x]])=[[(x+c/x)/2]] | lần 1
  = [[((x+c/x)/2+c/((x+c/x)/2))/2]]\approx[[sqrt(c)]] | lần 2, so với căn thật
# Ví dụ
**Đề.** Tìm $\sqrt2$ bằng Newton, bắt đầu từ $x_0=1.5$, làm hai bước.

**Bước 1.** $f(x)=x^2-2$, $f'(x)=2x$.

**Bước 2.** $x_1=1.5-\dfrac{0.25}{3}=1.416667$.

**Bước 3.** $x_2=1.416667-\dfrac{0.006944}{2.833333}\approx1.414216$. Giá trị đúng: 1.414214.
# Ngoài đời
Máy tính bỏ túi tính căn bằng một biến thể của Newton. Máy thu GPS cũng vậy: nó giải hệ phương trình khoảng cách tới các vệ tinh bằng cách tuyến tính hóa, sửa, rồi lặp lại vài lần.
Thợ cơ khí tiện viên bi đường kính 20 mm với dung sai 0.02 mm. Sai số tương đối 0.1% ở đường kính cho sai số khoảng 0.3% ở khối lượng.
# Lỗi hay gặp
- Chọn $a$ xa điểm cần tính, hoặc chọn $a$ không tính đẹp được.
- Dùng xấp xỉ tuyến tính ở xa $a$. Nó chỉ tốt khi ở gần.
- Quên trừ: viết $x_{n+1}=\dfrac{f}{f'}$.
- Dừng Newton quá sớm. Hãy dừng khi hai bước liền nhau khớp đủ số chữ số cần dùng.
# Câu hỏi
? 1 r=2..9 d=0.1|0.2|0.3
Dùng tiếp tuyến tại $a=[[r*r]]$ để xấp xỉ $\sqrt{[[r*r+d]]}$ (ghi ít nhất 4 chữ số lẻ).
= r+d/(2*r)
v: r+D(x=>sqrt(x),r*r)*d
k: $L(x)=f(a)+f'(a)(x-a)$ với $f'(x)=\dfrac1{2\sqrt x}$.
s: $[[r]]+\dfrac{1}{[[2*r]]}\cdot[[d]]\approx[[r+d/(2*r)]]$. Giá trị đúng: $[[sqrt(r*r+d)]]$.
? 1 c=2..9 g=2..3
Tìm nghiệm của $x^2-[[c]]=0$ bằng Newton, bắt đầu từ $x_0=[[g]]$. Tính $x_1$.
= (g+c/g)/2
v: g-(g*g-c)/D(x=>x*x-c,g)
k: $x_1=x_0-\dfrac{f(x_0)}{f'(x_0)}$.
s: $[[g]]-\dfrac{[[g*g-c]]}{[[2*g]]}\approx[[(g+c/g)/2]]$.
? 2 p=1|2|3
Đo bán kính một quả cầu với sai số $[[p]]\%$. Dùng vi phân, thể tích sai khoảng bao nhiêu phần trăm?
= 3*p
u: %
v: D(e=>100*(1+e)**3,0)*p/100
k: $\dfrac{dV}V=\dfrac{4\pi r^2dr}{\frac43\pi r^3}=3\dfrac{dr}r$.
s: $3\cdot[[p]]\%=[[3*p]]\%$.
? 2 h=0.01|0.02|0.05
Dùng tiếp tuyến tại $0$ để xấp xỉ $e^{[[h]]}$.
= 1+h
v: exp(0)+D(exp,0)*h
k: Gần 0, $e^x\approx1+x$.
s: $f(0)=1$, $f'(0)=1$, nên $L=1+[[h]]=[[1+h]]$.
? 2 c=3..12
Tính $\sqrt[3]{[[c]]}$ bằng Newton với $f(x)=x^3-[[c]]$, $x_0=2$. Tính $x_1$.
= 2-(8-c)/12
v: 2-(8-c)/D(x=>x**3-c,2)
k: $f'(x)=3x^2$, tại 2 bằng 12.
s: $x_1=2-\dfrac{8-[[c]]}{12}\approx[[2-(8-c)/12]]$.
? 3 g=1|2
Tìm nghiệm của $x^3+x-3=0$ bằng Newton, bắt đầu từ $x_0=[[g]]$. Tính $x_2$ (ghi ít nhất 4 chữ số lẻ).
= (x=>x-(x**3+x-3)/(3*x*x+1))(g-(g**3+g-3)/(3*g*g+1))
v: [g,0].reduce((x)=>x-(x**3+x-3)/D(t=>t**3+t-3,x),g)
k: Lặp công thức Newton hai lần.
s: $x_1=[[g]]-\dfrac{[[g**3+g-3]]}{[[3*g*g+1]]}\approx[[g-(g**3+g-3)/(3*g*g+1)]]$. Thay tiếp vào công thức được $x_2$. Nghiệm đúng khoảng 1.2134.
? 3
Newton với $f(x)=x^2-2$ mà bắt đầu ở $x_0=0$ thì sao?
* Hỏng ngay, vì $f'(0)=0$ và tiếp tuyến nằm ngang
- Hội tụ về 0
- Hội tụ về $\sqrt2$ sau vài bước
- Nhảy qua lại giữa $1$ và $-1$
k: Newton chia cho $f'(x_n)$.
s: Tiếp tuyến tại 0 song song với trục hoành, nên không cắt trục. Hãy chọn điểm bắt đầu khác.
