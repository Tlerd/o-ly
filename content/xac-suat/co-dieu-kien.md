time: 30
# Hình dung
Bạn đoán ngày sinh của một người: 1 trên 365. Có người mách: "sinh vào tháng Hai". Giờ chỉ còn 28 ngày để đoán.
Tin mới làm thế giới **co lại**. Xác suất có điều kiện là xác suất tính trong thế giới đã co đó.
@sim bayes {"p":0.2,"a":0.9,"b":0.8,"title":"Biết thêm một tin, đếm lại trong nhóm nhỏ"}
# Bài giảng
### Định nghĩa
$P(B\mid A)$ đọc là "xác suất của $B$ khi biết $A$ đã xảy ra". Ta chỉ nhìn vào phần $A$, và hỏi $B$ chiếm bao nhiêu trong đó:
$$P(B\mid A)=\frac{P(A\cap B)}{P(A)}$$
Ví dụ: 400 chi tiết, 40 cái có vết xước. Trong 40 cái đó có 10 cái hỏng. Vậy $P(\text{hỏng}\mid\text{xước})=\frac{10}{40}=0.25$, cao hơn nhiều so với tỉ lệ hỏng chung.

### Quy tắc nhân
Viết lại công thức trên: $P(A\cap B)=P(A)\,P(B\mid A)$. Muốn cả hai xảy ra, $A$ phải xảy ra trước, rồi $B$ xảy ra trong thế giới có $A$. Vẽ **cây xác suất**: nhân dọc theo nhánh, cộng giữa các nhánh.

### Xác suất toàn phần
Muốn biết tỉ lệ hỏng chung của nhà máy có hai dây chuyền, hãy tính riêng từng dây chuyền rồi cộng theo tỉ trọng:
$$P(B)=P(B\mid A)P(A)+P(B\mid A')P(A')$$
Đây là trung bình có trọng số.

### Độc lập
$A$ và $B$ **độc lập** khi biết $A$ không làm đổi xác suất của $B$: $P(B\mid A)=P(B)$. Khi đó, và chỉ khi đó:
$$P(A\cap B)=P(A)P(B)$$
Độc lập khác xung khắc. Nếu xung khắc và $A$ đã xảy ra, thì $B$ chắc chắn không xảy ra: đó là phụ thuộc rất mạnh.

### Hệ nối tiếp và song song
Hệ **nối tiếp** chạy khi mọi bộ phận chạy: nhân các xác suất. Hệ **song song** hỏng khi mọi bộ phận hỏng: lấy 1 trừ tích các xác suất hỏng.

### Nghịch lý Simpson
Bệnh viện A cứu được 95/100 ca nhẹ và 240/400 ca nặng. Bệnh viện B cứu được 360/400 ca nhẹ và 50/100 ca nặng.
- Ca nhẹ: A 95%, B 90%. A hơn.
- Ca nặng: A 60%, B 50%. A hơn.
- Gộp lại: A $\frac{335}{500}=67\%$, B $\frac{410}{500}=82\%$. **B hơn!**

Không có phép tính nào sai. A nhận nhiều ca nặng nên tỉ lệ chung bị kéo xuống. Trước khi so hai tỉ lệ gộp, hãy hỏi: hai bên có cùng cơ cấu không?
# Công thức
- **Có điều kiện**: $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$ với $P(A)>0$.
  ~ Biết trời đang nhiều mây thì đoán mưa khác hẳn. Ta chỉ nhìn các ngày nhiều mây, bỏ hết ngày nắng ra.
  > P(A) | chỉ giữ những ngày nhiều mây
  > P(A\cap B) | trong đó, ngày có mưa
  + a=0.4[0.2..1/0.05] c=0.2[0..0.2/0.05]
  = \frac{[[c]]}{[[a]]}=[[c/a]] | khả năng mưa khi đã nhiều mây
  # 0..1 0..1 bare: poly 0,0,0,1,1,1,1,0; poly 0,0,0,1,a,1,a,0 @1; poly 0,0,0,c/a,a,c/a,a,0 @3
- **Nhân**: $P(A\cap B)=P(A)P(B\mid A)$.
  ~ Phải qua hai cổng. Một nửa qua cổng đầu, trong số đó ba phần tư qua cổng sau. Vậy còn lại một nửa của ba phần tư.
  > P(A) | qua cổng đầu
  > P(B\mid A) | đã qua cổng đầu, qua tiếp cổng sau
  + a=0.5[0..1/0.05] b=0.75[0..1/0.05]
  = [[a]]\cdot[[b]]=[[a*b]] | qua cả hai
  # 0..1 0..1 bare: poly 0,0,0,1,1,1,1,0; poly 0,0,0,1,a,1,a,0 @1; poly 0,0,0,b,a,b,a,0 @3
- **Toàn phần**: $P(B)=\sum_iP(B\mid E_i)P(E_i)$, các $E_i$ chia trọn không gian mẫu.
  ~ Bóng đèn từ ba nhà máy, mỗi nơi tỉ lệ hỏng khác nhau. Tỉ lệ hỏng chung là trung bình, nơi nào giao nhiều thì nặng hơn.
  > P(E_i) | nhà máy $i$ giao bao nhiêu phần
  > P(B\mid E_i) | nhà máy $i$ hỏng bao nhiêu
  > \sum_i | cộng qua mọi nhà máy
  + w=0.7[0..1/0.05] a=0.02[0..0.2/0.01] b=0.1[0..0.2/0.01]
  = [[a]]\cdot[[w]]+[[b]]\cdot[[1-w]]=[[a*w+b*(1-w)]] | hỏng chung, hai nhà máy
- **Độc lập**: $P(A\cap B)=P(A)P(B)$.
  ~ Tung đồng xu ở Hà Nội không ảnh hưởng gì đồng xu ở Sài Gòn. Khi đó cứ nhân thẳng.
  > P(A)P(B) | nhân thẳng, không cần biết cái kia ra sao
  > P(A\cap B) | cả hai cùng xảy ra
  + a=0.5[0..1/0.1] b=0.3[0..1/0.1]
  = [[a]]\cdot[[b]]=[[a*b]] | cả hai cùng xảy ra
- **Song song**: $P(\text{chạy})=1-(1-p_1)(1-p_2)\cdots$.
  ~ Máy bay có hai động cơ, chỉ cần một cái chạy. Hệ chỉ chết khi mọi cái cùng chết.
  > 1-p_1 | cái thứ nhất hỏng
  > 1-p_2 | cái thứ hai hỏng
  + p=0.9[0.1..0.99/0.01] q=0.8[0.1..0.99/0.01]
  = 1-[[1-p]]\cdot[[1-q]]=[[1-(1-p)*(1-q)]] | hệ vẫn chạy
# Ví dụ
**Đề.** Máy 1 làm 60% sản phẩm, tỉ lệ hỏng 2%. Máy 2 làm 40%, tỉ lệ hỏng 5%. Lấy ngẫu nhiên một sản phẩm. Xác suất nó hỏng là bao nhiêu?

**Bước 1.** Nhánh máy 1: $0.6\cdot0.02=0.012$.

**Bước 2.** Nhánh máy 2: $0.4\cdot0.05=0.020$.

**Bước 3.** Cộng: $0.032$, tức 3.2%.

**Nhìn lại.** Kết quả nằm giữa 2% và 5%, gần 2% hơn vì máy 1 làm nhiều hơn.
# Ngoài đời
Máy bay hai động cơ thường được chứng nhận để bay tiếp với một động cơ: một hệ song song. Nếu mỗi động cơ hỏng độc lập với xác suất $10^{-5}$ trong một chuyến, cả hai cùng hỏng có xác suất $10^{-10}$.
Chữ "độc lập" là chỗ nguy hiểm. Tro núi lửa, hết nhiên liệu hay đàn chim làm hỏng cả hai cùng lúc. Khi đó phép nhân cho con số lạc quan quá mức.
# Lỗi hay gặp
- Đảo điều kiện: $P(A\mid B)$ khác $P(B\mid A)$. Hầu hết cá mập là cá, nhưng hầu hết cá không phải cá mập.
- Nhân xác suất khi chưa có lý do tin là độc lập.
- Nhầm độc lập với xung khắc.
- Nghĩ đồng xu "nợ" mặt ngửa sau năm lần sấp. Các lần tung độc lập với nhau.
# Câu hỏi
? 1 n=20..60 k=3..15
Trong $[[n]]$ sinh viên có xe máy, $[[k]]$ người cũng có xe đạp. Chọn một người có xe máy. Xác suất người đó có xe đạp là bao nhiêu?
= k/n
v: (k/200)/(n/200)
k: $P(B\mid A)$ chỉ đếm trong nhóm $A$.
s: Thế giới co lại còn $[[n]]$ người. Xác suất $\dfrac{[[k]]}{[[n]]}\approx[[k/n]]$.
? 1 a=0.2|0.4|0.5|0.6 b=0.1|0.25|0.3|0.7
Cho $P(A)=[[a]]$ và $P(B\mid A)=[[b]]$. Tính $P(A\cap B)$.
= a*b
v: root(x=>x/a-b,0,1)
k: Quy tắc nhân: $P(A\cap B)=P(A)P(B\mid A)$.
s: $[[a]]\cdot[[b]]=[[a*b]]$.
? 2 w=0.3|0.5|0.6|0.7 x=1..4 y=5..9
Dây chuyền A làm $[[100*w]]\%$ sản phẩm với tỉ lệ hỏng $[[x]]\%$. Dây chuyền B làm phần còn lại với tỉ lệ hỏng $[[y]]\%$. Tính xác suất một sản phẩm bất kỳ bị hỏng.
= (w*x+(1-w)*y)/100
v: (1e5*w*x/100+1e5*(1-w)*y/100)/1e5
k: Xác suất toàn phần: tính từng nhánh rồi cộng.
s: $[[w]]\cdot[[x/100]]+[[1-w]]\cdot[[y/100]]=[[(w*x+(1-w)*y)/100]]$.
? 2 p=0.9|0.95|0.8 q=0.85|0.7|0.99
Hai bộ phận chạy độc lập với xác suất $[[p]]$ và $[[q]]$. Tính xác suất hệ chạy khi nối tiếp và khi song song.
= p*q ; 1-(1-p)*(1-q)
l: Nối tiếp ; Song song
v: [p*q, p*q+p*(1-q)+(1-p)*q]
k: Nối tiếp cần mọi bộ phận chạy. Song song chỉ hỏng khi mọi bộ phận hỏng.
s: Nối tiếp: $[[p]]\cdot[[q]]=[[p*q]]$. Song song: $1-[[1-p]]\cdot[[1-q]]=[[1-(1-p)*(1-q)]]$.
? 2 r=3..7 b=3..7
Túi có $[[r]]$ bi đỏ, $[[b]]$ bi xanh. Lấy hai viên, không trả lại. Xác suất cả hai đỏ là bao nhiêu?
= r*(r-1)/((r+b)*(r+b-1))
v: C(r,2)/C(r+b,2)
k: Không trả lại thì lần hai phụ thuộc lần một: dùng quy tắc nhân có điều kiện.
s: $\dfrac{[[r]]}{[[r+b]]}\cdot\dfrac{[[r-1]]}{[[r+b-1]]}\approx[[r*(r-1)/((r+b)*(r+b-1))]]$.
? 2
$P(A)=0.5$, $P(B)=0.4$, $P(A\cap B)=0.2$. Câu nào đúng?
* $A$ và $B$ độc lập
- $A$ và $B$ xung khắc
- $P(B\mid A)=0.2$
- $P(A\cup B)=0.9$
v: near(0.5*0.4,0.2)
k: Độc lập khi $P(A\cap B)=P(A)P(B)$.
s: $0.5\cdot0.4=0.2$ đúng bằng phần giao, nên độc lập. $P(B\mid A)=0.4$ và $P(A\cup B)=0.7$.
? 3 p=0.6|0.7|0.8 g=0.99|0.999
Mỗi cảm biến phát hiện khói với xác suất $[[p]]$, độc lập nhau. Cần ít nhất bao nhiêu cảm biến để xác suất có cái phát hiện đạt từ $[[g]]$ trở lên?
= ceil(ln(1-g)/ln(1-p)-1e-9)
v: range(1,60).find(n=>1-(1-p)**n>=g-1e-12)
k: Hệ song song: $1-(1-p)^n\ge g$. Lấy logarit để tìm $n$.
s: $[[1-p]]^n\le[[1-g]]$, nên $n\ge\dfrac{\ln[[1-g]]}{\ln[[1-p]]}\approx[[ln(1-g)/ln(1-p)]]$. Làm tròn lên: $[[ceil(ln(1-g)/ln(1-p)-1e-9)]]$.
? 2
Trường A có tỉ lệ đậu cao hơn trường B ở cả khối tự nhiên lẫn khối xã hội, nhưng tỉ lệ đậu chung lại thấp hơn. Vì sao có thể như vậy?
* Trường A có nhiều học sinh ở khối khó đậu hơn
- Số liệu chắc chắn bị tính sai
- Hai khối phụ thuộc nhau
- Trường A có ít học sinh hơn
k: Tỉ lệ chung là trung bình có trọng số. Trọng số khác nhau thì thứ tự có thể đảo.
s: Đây là nghịch lý Simpson. Cơ cấu học sinh hai trường khác nhau nên không so thẳng tỉ lệ gộp được.
