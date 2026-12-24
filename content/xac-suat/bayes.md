time: 30
# Hình dung
Sáng ra sân thấy ướt. Trời mưa đêm qua, hay ai đó tưới cây? Nếu đang mùa khô, bạn nghiêng về tưới cây. Nếu đang mùa mưa, bạn nghĩ đến mưa.
Bạn vừa dùng định lý Bayes: ghép điều **đã tin từ trước** với điều **vừa thấy** để đoán nguyên nhân.
@story xet-nghiem

Giờ tự tay thử:
@sim bayes {}
# Bài giảng
### Lật ngược điều kiện
Ta thường biết $P(\text{dấu hiệu}\mid\text{nguyên nhân})$: máy hỏng thì đèn đỏ sáng 95% số lần. Nhưng ta cần $P(\text{nguyên nhân}\mid\text{dấu hiệu})$: đèn đỏ sáng, máy có hỏng thật không?
Phần giao viết được hai cách: $P(A\cap B)=P(A\mid B)P(B)=P(B\mid A)P(A)$. Chia cho $P(B)$:
$$P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}$$

### Đọc bằng người thật thay vì phần trăm
Một bệnh có ở 1% dân số. Xét nghiệm phát hiện 95% người bệnh, và báo nhầm 5% người khỏe. Bạn dương tính. Khả năng có bệnh là bao nhiêu?
Lấy 1000 người. 10 người bệnh, trong đó khoảng 9.5 người dương tính. 990 người khỏe, trong đó 49.5 người dương tính nhầm. Tổng dương tính là 59. Người bệnh thật chiếm $\frac{9.5}{59}\approx16\%$.
Con số nhỏ vì người khỏe **quá đông**: 5% của nhóm đông vẫn lớn hơn 95% của nhóm ít. Bỏ qua điều này gọi là **bỏ quên tỉ lệ nền**.
Ở bảng trên, hãy tăng tỉ lệ mắc bệnh và xem câu trả lời đổi nhanh thế nào.

### Trước và sau
$P(A)$ là niềm tin **trước**. $P(A\mid B)$ là niềm tin **sau** khi thấy bằng chứng. Có bằng chứng thứ hai, lấy niềm tin sau làm niềm tin trước rồi tính tiếp.

### Biến ngẫu nhiên
**Biến ngẫu nhiên** $X$ gán một con số cho mỗi kết quả. Tung ba đồng xu, $X$ là số mặt ngửa.
- **Rời rạc**: đếm được, như số lỗi trên một trang.
- **Liên tục**: đo được trên một khoảng, như chiều dài, thời gian.

Viết $X$ hoa cho biến, $x$ thường cho giá trị đã đo.
# Công thức
- **Bayes**: $P(A\mid B)=\dfrac{P(B\mid A)P(A)}{P(B)}$.
  ~ Xét nghiệm dương tính chưa chắc có bệnh. Hãy đếm: trong mọi người dương tính, bao nhiêu người bệnh thật?
  > P(A) | trước khi xét nghiệm, bao nhiêu người bệnh
  > P(B\mid A) | bệnh thì máy báo đúng cỡ nào
  > P(B) | tất cả người dương tính, thật lẫn nhầm
  + p=1[0.5..50/0.5] s=95[50..100] f=5[1..30]
  = \frac{[[s/100]]\cdot[[p/100]]}{[[s*p/1e4+f*(100-p)/1e4]]}=[[s*p/(s*p+f*(100-p))]] | $[[p]]\%$ người bệnh, máy đúng $[[s]]\%$, báo nhầm $[[f]]\%$
  # 0..1 0..1 bare: poly 0,0,0,1,1,1,1,0; poly 0,0,0,s/100,p/100,s/100,p/100,0 @3; poly p/100,0,p/100,f/100,1,f/100,1,0 @1; text 0.6,0.55,'hồng: bệnh thật, vàng: báo nhầm'
- **Mẫu số**: $P(B)=P(B\mid A)P(A)+P(B\mid A')P(A')$.
  ~ Có hai con đường dẫn tới dương tính: bệnh thật, hoặc khỏe mà máy nhầm. Cộng cả hai.
  > P(B\mid A)P(A) | bệnh thật và máy báo đúng
  > P(B\mid A')P(A') | khỏe mà máy báo nhầm
  + p=1[0.5..50/0.5] f=5[1..30]
  = 1000\cdot([[0.95*p/100]]+[[f/100*(1-p/100)]])=[[1000*(0.95*p/100+f/100*(1-p/100))]] | người dương tính trong 1000 người
- **Nhiều nguyên nhân**: $P(E_i\mid B)=\dfrac{P(B\mid E_i)P(E_i)}{\sum_jP(B\mid E_j)P(E_j)}$. Nhánh của mình chia tổng mọi nhánh.
  ~ Bánh bị cháy, do lò nào? Lò làm nhiều bánh và hay cháy thì đáng nghi nhất. So phần của nó với tất cả.
  > P(B\mid E_i)P(E_i) | số bánh cháy từ lò $i$
  > \sum_jP(B\mid E_j)P(E_j) | tất cả bánh cháy
  + a=0.02[0.01..0.2/0.01] b=0.05[0.01..0.2/0.01] c=0.1[0.01..0.2/0.01]
  = \frac{0.5\cdot[[a]]}{0.5\cdot[[a]]+0.3\cdot[[b]]+0.2\cdot[[c]]}=[[0.5*a/(0.5*a+0.3*b+0.2*c)]] | khả năng do lò 1; ba lò làm 50%, 30%, 20%
- **Độ nhạy**: $P(+\mid\text{bệnh})$. **Độ đặc hiệu**: $P(-\mid\text{khỏe})$.
  ~ Chuông báo cháy tốt cần hai điều: có cháy thì kêu, không cháy thì im. Giỏi một điều chưa đủ.
  > P(+\mid\text{bệnh}) | có cháy thì kêu
  > P(-\mid\text{khỏe}) | không cháy thì im
  + s=95[50..100] d=95[50..100]
  = \text{bỏ sót }[[100-s]]\%,\ \text{báo nhầm }[[100-d]]\% | hai kiểu sai
# Ví dụ
**Đề.** Máy 1 làm 60% sản phẩm, hỏng 2%. Máy 2 làm 40%, hỏng 5%. Gặp một sản phẩm hỏng. Xác suất nó do máy 2 làm là bao nhiêu?

**Bước 1.** Nhánh máy 1: $0.6\cdot0.02=0.012$. Nhánh máy 2: $0.4\cdot0.05=0.020$.

**Bước 2.** Tổng: $0.032$.

**Bước 3.** Nhánh máy 2 chia tổng: $\dfrac{0.020}{0.032}=0.625$.

**Nhìn lại.** Trước khi thấy hỏng, máy 2 chỉ có 40%. Bằng chứng nâng nó lên 62.5%.
# Ngoài đời
Bộ lọc thư rác đếm xem chữ "trúng thưởng" hay xuất hiện trong thư rác hơn thư thường bao nhiêu lần. Mỗi chữ là một bằng chứng, và Bayes cập nhật dần xác suất thư là rác.
Bác sĩ thường cho xét nghiệm lần hai sau một kết quả dương tính. Lần hai bắt đầu từ mức 16% thay vì 1%, nên câu trả lời rõ hơn nhiều.
# Lỗi hay gặp
- Coi $P(\text{bệnh}\mid+)$ bằng độ nhạy.
- Quên nhánh báo nhầm ở mẫu số.
- Bỏ quên tỉ lệ nền.
- Nhân bằng chứng thứ hai như thể độc lập, dù hai xét nghiệm sai cùng một kiểu.
# Câu hỏi
? 1 a=0.2|0.3|0.4 b=0.5|0.6|0.8 c=0.5|0.64|0.7
Cho $P(A)=[[a]]$, $P(B\mid A)=[[b]]$, $P(B)=[[c]]$. Tính $P(A\mid B)$.
= a*b/c
v: 1-(c-a*b)/c
k: $P(A\mid B)=\dfrac{P(B\mid A)P(A)}{P(B)}$.
s: $\dfrac{[[b]]\cdot[[a]]}{[[c]]}=[[a*b/c]]$.
? 1
Biến ngẫu nhiên nào là liên tục?
* Thời gian chờ xe buýt
- Số cuộc gọi trong một giờ
- Số sản phẩm hỏng trong lô 100
- Số mặt ngửa khi tung 3 đồng xu
k: Rời rạc thì đếm được. Liên tục thì đo được trên một khoảng.
s: Thời gian có thể là 3.27 phút hay bất cứ số nào trong khoảng. Ba biến còn lại chỉ nhận số nguyên.
? 2 w=0.5|0.6|0.7|0.8 x=1..3 y=4..8
Máy A làm $[[100*w]]\%$ hàng, hỏng $[[x]]\%$. Máy B làm phần còn lại, hỏng $[[y]]\%$. Một sản phẩm bị hỏng. Xác suất nó do máy B làm là bao nhiêu?
= (1-w)*y/(w*x+(1-w)*y)
v: 1-(w*x/100)/(w*x/100+(1-w)*y/100)
k: Bayes: nhánh của máy B chia cho tổng mọi nhánh.
s: Nhánh A: $[[w*x/100]]$. Nhánh B: $[[(1-w)*y/100]]$. Tỉ số: $\dfrac{[[(1-w)*y/100]]}{[[(w*x+(1-w)*y)/100]]}\approx[[(1-w)*y/(w*x+(1-w)*y)]]$.
? 2 p=0.005|0.01|0.02|0.1 a=0.9|0.95|0.99 b=0.9|0.95|0.98
Bệnh có tỉ lệ $[[100*p]]\%$. Xét nghiệm có độ nhạy $[[a]]$, độ đặc hiệu $[[b]]$. Một người dương tính có bệnh với xác suất bao nhiêu?
= p*a/(p*a+(1-p)*(1-b))
v: (N=>N*p*a/(N*p*a+(N-N*p)*(1-b)))(100000)
k: Tính dương tính thật và dương tính giả, rồi lấy phần thật chia tổng.
s: Thật: $[[p]]\cdot[[a]]=[[p*a]]$. Giả: $[[1-p]]\cdot[[1-b]]=[[(1-p)*(1-b)]]$. Tỉ số $\approx[[p*a/(p*a+(1-p)*(1-b))]]$.
? 2
Xét nghiệm có độ nhạy 99%. Bệnh rất hiếm. Vì sao người dương tính vẫn có thể ít khả năng mắc bệnh?
* Vì nhóm khỏe quá đông nên số báo nhầm vượt số báo đúng
- Vì độ nhạy 99% là quá thấp
- Vì xét nghiệm hai lần luôn cho kết quả ngược
- Vì $P(+\mid\text{bệnh})=P(\text{bệnh}\mid+)$
k: Tỉ lệ nền quyết định hai nhóm to nhỏ thế nào trước khi xét nghiệm.
s: Một phần nhỏ của nhóm rất đông vẫn có thể nhiều người hơn gần như cả nhóm rất ít.
? 3 p=0.01|0.02|0.05 a=0.9|0.95 b=0.9|0.95
Bệnh có tỉ lệ $[[p]]$, độ nhạy $[[a]]$, độ đặc hiệu $[[b]]$. Một người dương tính **hai lần**, hai lần xét nghiệm độc lập. Xác suất có bệnh là bao nhiêu?
= p*a*a/(p*a*a+(1-p)*(1-b)**2)
v: (f=>f(f(p)))(q=>q*a/(q*a+(1-q)*(1-b)))
k: Lấy xác suất sau lần một làm xác suất trước của lần hai, hoặc bình phương hai tỉ lệ dương tính.
s: Thật: $[[p]]\cdot[[a]]^2=[[p*a*a]]$. Giả: $[[1-p]]\cdot[[1-b]]^2=[[(1-p)*(1-b)**2]]$. Tỉ số $\approx[[p*a*a/(p*a*a+(1-p)*(1-b)**2)]]$.
? 3 a=0.5|0.4|0.3 b=0.3|0.2 x=0.1|0.2 y=0.4|0.5 z=0.8|0.9
Ba nguyên nhân có xác suất $[[a]]$, $[[b]]$, $[[1-a-b]]$. Dấu hiệu xuất hiện với xác suất $[[x]]$, $[[y]]$, $[[z]]$ tương ứng. Thấy dấu hiệu, xác suất của nguyên nhân thứ ba là bao nhiêu?
= (1-a-b)*z/(a*x+b*y+(1-a-b)*z)
v: (w=>w[2]/sum(w))([a*x,b*y,(1-a-b)*z])
k: Mỗi nhánh là tích "trước" nhân "dấu hiệu". Chia nhánh cần tìm cho tổng.
s: Ba nhánh: $[[a*x]]$, $[[b*y]]$, $[[(1-a-b)*z]]$. Tổng $[[a*x+b*y+(1-a-b)*z]]$. Tỉ số $\approx[[(1-a-b)*z/(a*x+b*y+(1-a-b)*z)]]$.
