time: 20
# Hình dung
Histogram xáo trộn số liệu như xáo bài: nó cho biết có bao nhiêu lá, nhưng quên **thứ tự**. Doanh số tăng đều từ tháng 1 tới tháng 12, và doanh số nhảy lung tung, có thể cho cùng một histogram. Muốn thấy câu chuyện theo thời gian, phải vẽ theo thời gian.
@sim qq
# Bài giảng
### Biểu đồ chuỗi thời gian
Trục ngang là thời gian. Tìm ba thứ: **xu hướng** (đi lên hay xuống), **chu kỳ** (lặp lại theo mùa), **bước nhảy** (từ hôm đổi máy). Luôn vẽ hình này trước khi tính bất cứ gì, vì trung bình của một dãy có xu hướng không nói được nhiều.

### Biểu đồ phân tán
Mỗi điểm là một cặp $(x,y)$. Nhìn ba điều: hướng, độ chặt, và **dáng**. Hệ số tương quan mẫu
$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\sum(y_i-\bar y)^2}}$$
tóm tắt độ chặt quanh một **đường thẳng**. Nhà thống kê Anscombe dựng bốn bộ số có cùng $r=0.816$, cùng đường hồi quy, mà hình khác hẳn: một bộ là đường cong, một bộ có điểm lạ. Vì vậy phải vẽ.

### Đồ thị xác suất
Câu hỏi: số liệu có gần chuẩn không? Xếp số liệu tăng dần. Số thứ $j$ đáng lẽ nằm ở phân vị $\dfrac{j-0.5}n$ của phân phối chuẩn. Vẽ số thật theo điểm $z$ lý thuyết. Chuẩn thì các điểm nằm trên **đường thẳng**.
- Cong hình chữ C: lệch.
- Hai đầu xòe ra: đuôi dày, hay có số cực đoan.
- Mẫu dưới 20 số thì đường hơi lượn sóng là bình thường.

Mẹo "bút chì to": đặt một cây bút chì to dọc theo các điểm, che hết được là chấp nhận.
# Công thức
- **Vị trí phân vị**: $\dfrac{j-0.5}n$; điểm lý thuyết $z_j=\Phi^{-1}\left(\dfrac{j-0.5}n\right)$.
  ~ Hỏi: nếu dữ liệu thật sự hình chuông thì người thứ $j$ trong hàng nên đứng ở đâu? So chỗ nên đứng với chỗ đang đứng.
  > j | đứng thứ mấy trong hàng
  > j-0.5 | lấy chính giữa ô của người đó
  > \Phi^{-1} | đổi từ phần trăm ra vị trí trên chuông
  + j=3[1..10]
  = \frac{[[j]]-0.5}{10}=[[(j-0.5)/10]] | phần hàng đứng trước, $n=10$
  = z=[[PhiInv((j-0.5)/10)]] | nơi nên đứng
  # -4..4 0..0.45 [z|]: area exp(-x*x/2)/sqrt(2*pi), -4, PhiInv((j-0.5)/10) @1; curve exp(-x*x/2)/sqrt(2*pi)
- **Đọc từ đồ thị**: đường thẳng $x=\mu+\sigma z$, nên giá trị tại $z=0$ là $\mu$, độ dốc là $\sigma$.
  ~ Nếu dữ liệu hình chuông thì các chấm nằm trên đường thẳng. Đường cắt ở đâu là trung bình, dốc bao nhiêu là độ lệch chuẩn.
  > \mu | độ cao tại $z=0$
  > \sigma z | mỗi bước $z$ lên thêm $\sigma$
  + mu=50[30..70/5] sigma=8[2..15]
  = x(1)-x(0)=[[mu+sigma]]-[[mu]]=[[sigma]] | độ dốc chính là $\sigma$
  # -3..3 0..110 [z|x]: line -3,mu-3*sigma,3,mu+3*sigma @1; dot 0,mu @2; dot 1,mu+sigma @3
- **Tương quan mẫu**: $r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$.
  ~ Cùng lên cùng xuống thì gần 1, ngược nhau thì gần $-1$. Đo bằng cm hay mét cũng ra cùng số.
  > S_{xy} | cùng lên cùng xuống cỡ nào
  > S_{xx}S_{yy} | độ tản của từng thứ, để bỏ đơn vị
  + p=5[-3..9]
  = r=[[corr([1,2,3,4],[1,3,2,p])]] | bốn điểm, điểm cuối cao $[[p]]$
  # 0..5 -4..10 [x|y]: dot 1,1,2,3,3,2 @1; dot 4,p @2
# Ví dụ
**Đề.** Mẫu 5 số đã xếp: 172, 175, 178, 183, 190. Tìm điểm $z$ ứng với số nhỏ nhất và ước lượng $\mu$ từ đồ thị.

**Bước 1.** $\dfrac{1-0.5}5=0.1$, $z_1=\Phi^{-1}(0.1)=-1.28$.

**Bước 2.** Số ở giữa ứng với $\dfrac{2.5}5=0.5$, $z=0$.

**Bước 3.** Tại $z=0$ đường thẳng đi gần 178 đến 180, nên $\mu$ khoảng 179.
# Ngoài đời
Năm 1986, tối trước khi phóng tàu Challenger, kỹ sư lo ngại vòng đệm hỏng khi trời lạnh. Họ chỉ vẽ những lần bay **có** hư hỏng, và không thấy liên hệ với nhiệt độ. Nếu thêm cả những lần bay không hư hỏng vào biểu đồ phân tán, mối liên hệ hiện ra rất rõ. Thiếu một phần số liệu trên hình, quyết định sai hoàn toàn.
# Lỗi hay gặp
- Vẽ histogram cho số liệu có xu hướng theo thời gian.
- Chỉ báo cáo $r$ mà không vẽ hình.
- Kéo dài trục hoặc cắt gốc trục để làm quá sự khác biệt.
- Loại bỏ phân phối chuẩn chỉ vì mẫu nhỏ hơi lượn sóng.
# Câu hỏi
? 1 n=10|20|25|50 j=1..5
Mẫu $[[n]]$ số. Số nhỏ thứ $[[j]]$ ứng với điểm $z$ lý thuyết nào?
= PhiInv((j-0.5)/n)
v: root(z=>Phi(z)-(j-0.5)/n,-5,5.1)
k: $z_j=\Phi^{-1}\left(\frac{j-0.5}n\right)$.
s: $\dfrac{[[j-0.5]]}{[[n]]}=[[(j-0.5)/n]]$, $z=[[PhiInv((j-0.5)/n)]]$.
? 1
Bạn có doanh số theo từng tháng trong 5 năm. Nên vẽ gì đầu tiên?
* Biểu đồ chuỗi thời gian
- Histogram
- Đồ thị xác suất chuẩn
- Biểu đồ thân và lá
k: Số liệu có thứ tự thời gian thì phải giữ thứ tự.
s: Xu hướng và mùa vụ biến mất trong ba loại hình còn lại.
? 2 m=20..90 s=2..9 z=1|2
Trên đồ thị xác suất chuẩn, đường thẳng đi qua điểm $(z=0;\ x=[[m]])$ và $(z=[[z]];\ x=[[m+z*s]])$. Ước lượng $\mu$ và $\sigma$.
= m ; s
l: $\mu$ ; $\sigma$
v: solve([[1,0],[1,z]],[m,m+z*s])
k: $x=\mu+\sigma z$: tung độ gốc là $\mu$, độ dốc là $\sigma$.
s: $\mu=[[m]]$. Độ dốc $\dfrac{[[z*s]]}{[[z]]}=[[s]]$.
? 2 a=20..60 b=20..60 r=0.3|0.6|0.9
$S_{xx}=[[a]]$, $S_{yy}=[[b]]$, $S_{xy}=[[round(r*sqrt(a*b))]]$. Tính $r$.
= round(r*sqrt(a*b))/sqrt(a*b)
v: root(q=>q*sqrt(a)*sqrt(b)-round(r*sqrt(a*b)),-1,1.1)
k: $r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$.
s: $\dfrac{[[round(r*sqrt(a*b))]]}{\sqrt{[[a*b]]}}\approx[[round(r*sqrt(a*b))/sqrt(a*b)]]$.
? 2
Trên đồ thị xác suất chuẩn, các điểm uốn cong rõ như chữ C. Số liệu có lẽ
* bị lệch về một phía
- chuẩn
- có phương sai bằng 0
- có tương quan mạnh
k: Đường thẳng là chuẩn. Cong một chiều là lệch.
s: Một đuôi dài hơn đuôi kia làm đường cong về một phía. Thử lấy logarit rồi vẽ lại.
? 2
Bốn bộ số của Anscombe có cùng trung bình, cùng $r$, cùng đường hồi quy. Bài học là gì?
* Luôn vẽ số liệu trước khi tin các con số tóm tắt
- Tương quan luôn sai
- Cần mẫu lớn hơn
- Bốn bộ số giống hệt nhau
k: Con số tóm tắt không cho thấy dáng.
s: Một bộ là đường cong, một bộ bị một điểm lạ kéo. Chỉ hình vẽ mới lộ ra.
? 3 n=8|12|16 m=50|100 s=4|5|10
Nếu số liệu chuẩn đúng với $\mu=[[m]]$, $\sigma=[[s]]$ và $n=[[n]]$, số **lớn nhất** nên nằm quanh giá trị nào theo đồ thị xác suất?
= m+s*PhiInv((n-0.5)/n)
v: root(x=>Phi((x-m)/s)-(1-0.5/n),m,m+6*s)
k: Số thứ $n$ ứng với phân vị $\dfrac{n-0.5}n$.
s: $z=\Phi^{-1}([[(n-0.5)/n]])=[[PhiInv((n-0.5)/n)]]$. $x=[[m]]+[[s]]z\approx[[m+s*PhiInv((n-0.5)/n)]]$.
