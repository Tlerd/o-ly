time: 25
# Hình dung
Bạn cân mỗi sáng: 60.1, 59.8, 60.3... Nhúc nhích là bình thường. Nhưng hôm nay 63! Phải xem lại: cân hỏng, hay hôm qua ăn cưới? Biểu đồ kiểm soát trả lời câu hỏi đó cho nhà máy: **khi nào nên lo, khi nào nên để yên**.
@sim control
# Bài giảng
### Hai loại dao động
**Ngẫu nhiên**: hàng nghìn nguyên nhân nhỏ, luôn có, là bản tính của quy trình. **Đặc biệt**: dao mòn, lô nguyên liệu lỗi, thợ mới. Chỉ săn loại hai. Chỉnh máy vì dao động ngẫu nhiên làm mọi thứ **tệ hơn**.

### Biểu đồ
Đường giữa ở trung bình, hai giới hạn ở $\pm3\sigma$ của **thống kê được vẽ**. Điểm ra ngoài: dừng lại tìm nguyên nhân. Vì sao 3? Báo động nhầm chỉ 0.27%, khoảng 370 điểm một lần.

### Nhóm con hợp lý
Mỗi giờ lấy 5 sản phẩm **liên tiếp**. Trong nhóm chỉ có dao động ngẫu nhiên, giữa các nhóm mới lộ thay đổi.

### X-bar và R
Mỗi nhóm tính trung bình $\bar x$ và biên độ $r$ = lớn nhất trừ nhỏ nhất. $\hat\sigma=\dfrac{\bar r}{d_2}$. Đọc biểu đồ **R trước**: nếu độ dao động chưa ổn thì giới hạn của X-bar vô nghĩa.

### Từng số riêng lẻ
Mỗi lần chỉ có một số: dùng biên độ trượt $MR=|x_i-x_{i-1}|$, $\hat\sigma=\dfrac{\overline{MR}}{1.128}$.

### Quy tắc bổ sung
Không điểm nào ra ngoài nhưng 8 điểm liền cùng một phía cũng đáng ngờ, như tung đồng xu 8 lần toàn ngửa.

### Biểu đồ S
Nhóm con lớn (trên 10) hoặc cỡ thay đổi thì biên độ $r$ bỏ phí thông tin, vì nó chỉ nhìn hai số ở hai đầu. Khi đó dùng độ lệch chuẩn $s$ của từng nhóm: $\hat\sigma=\dfrac{\bar s}{c_4}$, đọc y như biểu đồ R.

### Đường cảnh báo và luật Western Electric
Kẻ thêm đường ở $\pm1\sigma$ và $\pm2\sigma$. Đường $\pm2\sigma$ là **đường cảnh báo**. Báo động khi có một trong bốn điều:
1. Một điểm ngoài $3\sigma$.
2. Hai trong ba điểm liên tiếp ngoài $2\sigma$, cùng một phía.
3. Bốn trong năm điểm liên tiếp ngoài $1\sigma$, cùng một phía.
4. Tám điểm liên tiếp cùng một phía đường giữa.

Thêm luật thì bắt dịch chuyển nhỏ nhanh hơn, nhưng báo nhầm cũng nhiều hơn.
# Công thức
- **X-bar**: $\bar{\bar x}\pm A_2\bar r$, $A_2=\dfrac3{d_2\sqrt n}$.
  ~ Quán đo nhiệt độ 5 ly mỗi giờ, ghi trung bình lên biểu đồ. Ở giữa hai vạch là chuyện thường. Ra ngoài thì đi tìm nguyên nhân.
  > \bar{\bar x} | trung bình của mọi giờ
  > \bar r | trong một giờ, các ly thường chênh bao nhiêu
  > A_2 | đổi độ chênh đó thành 3 lần mức lệch của trung bình
  + r=4[1..10] n=5[2..5]
  = A_2=\frac3{[[([1.128,1.693,2.059,2.326].at(n-2))]]\sqrt{[[n]]}}=[[3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))]] | mỗi lần đo $[[n]]$ ly
  = 70\pm[[3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))*r]] | hai vạch, độ C
  # 0..13 50..90 [giờ|°C]: line 0,70,13,70; dash 0,70+3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))*r,13,70+3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))*r @3; dash 0,70-3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))*r,13,70-3/(([1.128,1.693,2.059,2.326].at(n-2))*sqrt(n))*r @3; dots 70+2*sin(k*2.4), 1, 12 @1
- **R**: $D_3\bar r$ và $D_4\bar r$.
  ~ Trung bình ổn mà ly nóng ly nguội thì vẫn dở. Biểu đồ này canh độ chênh giữa các ly trong cùng một giờ.
  > D_3\bar r | vạch dưới
  > D_4\bar r | vạch trên
  + r=4[1..10]
  = 0\cdot[[r]]=0,\quad2.114\cdot[[r]]=[[2.114*r]] | hai vạch khi mỗi lần đo 5 ly
- **Hằng số $d_2$**: $n=2$: 1.128; $n=3$: 1.693; $n=4$: 2.059; $n=5$: 2.326.
  ~ Đo càng nhiều ly thì chênh giữa ly nóng nhất và nguội nhất càng lớn. $d_2$ cho biết độ chênh đó thường bằng mấy lần $\sigma$.
  > d_2 | độ chênh trung bình, tính theo $\sigma$
  + r=4[1..10] n=5[2..5]
  = \hat\sigma=\frac{[[r]]}{[[([1.128,1.693,2.059,2.326].at(n-2))]]}=[[r/([1.128,1.693,2.059,2.326].at(n-2))]] | đổi độ chênh thành $\sigma$
- **Riêng lẻ**: $\bar x\pm3\dfrac{\overline{MR}}{1.128}$.
  ~ Mỗi ngày chỉ đo được một số thì lấy chênh lệch giữa hôm nay với hôm qua thay cho độ chênh trong nhóm.
  > \overline{MR} | hai ngày liền nhau thường chênh bao nhiêu
  > 1.128 | $d_2$ của nhóm hai số
  > 3 | ba lần độ lệch chuẩn
  + m=2[0.5..6/0.5]
  = 50\pm3\cdot\frac{[[m]]}{1.128}=50\pm[[3*m/1.128]] | hai vạch
- **ARL** $=\dfrac1p$, $p$ là xác suất một điểm ra ngoài.
  ~ Chuông báo nhầm trung bình bao lâu một lần? Mỗi điểm có 0.27% khả năng ra ngoài vạch thì khoảng 370 điểm mới nhầm một lần.
  > p | khả năng một điểm ra ngoài vạch
  + d=0[0..4/0.1]
  = p=[[1-Phi(3-d)+Phi(-3-d)]] | khi trung bình lệch đi $[[d]]\sigma_{\bar X}$
  = ARL=[[1/(1-Phi(3-d)+Phi(-3-d))]] | số điểm trung bình tới lúc chuông kêu
# Ví dụ
**Đề.** 20 nhóm cỡ 5: $\bar{\bar x}=33.3$, $\bar r=5.8$. Tìm giới hạn cho X-bar và ước lượng $\sigma$.

**Bước 1.** $A_2=\dfrac3{2.326\sqrt5}=0.577$.

**Bước 2.** $33.3\pm0.577\cdot5.8=33.3\pm3.35$, tức $(29.95;\ 36.65)$.

**Bước 3.** $\hat\sigma=\dfrac{5.8}{2.326}=2.49$.
# Ngoài đời
Walter Shewhart vẽ biểu đồ kiểm soát đầu tiên năm 1924 cho nhà máy điện thoại. Sau chiến tranh, Deming mang nó sang Nhật và các hãng xe Nhật nổi tiếng về chất lượng từ đó. Bệnh viện ngày nay dùng cùng biểu đồ để theo dõi số ca nhiễm trùng: tháng này tăng 2 ca là may rủi hay có vấn đề ở phòng mổ?
# Lỗi hay gặp
- Lẫn giới hạn **kiểm soát** (quy trình tự nói) với giới hạn **kỹ thuật** (khách yêu cầu).
- Dùng $\pm3\sigma$ thay vì $\pm3\dfrac\sigma{\sqrt n}$ cho X-bar.
- Chỉnh máy sau mỗi điểm lệch nhẹ.
- Đọc X-bar khi biểu đồ R đang ngoài kiểm soát.
# Câu hỏi
? 1 m=50|75|100 r=4|6|10 n=4|5 d:=n==4?2.059:2.326
Nhóm cỡ $[[n]]$ ($d_2=[[d]]$), $\bar{\bar x}=[[m]]$, $\bar r=[[r]]$. Tìm hai giới hạn kiểm soát của X-bar.
= m-3*r/(d*sqrt(n)) ; m+3*r/(d*sqrt(n))
l: dưới ; trên
v: [-1,1].map(q=>root(x=>(x-m)/(r/d/sqrt(n))-3*q,0,200.1))
k: $\bar{\bar x}\pm\dfrac{3\bar r}{d_2\sqrt n}$.
s: $\hat\sigma=\dfrac{[[r]]}{[[d]]}=[[r/d]]$, sai số chuẩn $[[r/d/sqrt(n)]]$, nhân 3 được $[[3*r/(d*sqrt(n))]]$.
? 1
Một điểm nằm trong giới hạn kiểm soát nhưng ngoài giới hạn kỹ thuật của khách. Nghĩa là gì?
* Quy trình ổn định nhưng không đủ tốt cho yêu cầu
- Quy trình có nguyên nhân đặc biệt
- Biểu đồ vẽ sai
- Không có vấn đề gì
k: Hai loại giới hạn trả lời hai câu hỏi khác nhau.
s: Phải cải tiến bản thân quy trình, không phải đi tìm sự cố.
? 2 n=4|5|9 d=1|1.5|2
Nhóm cỡ $[[n]]$, giới hạn $3\sigma$. Trung bình dịch $[[d]]\sigma$. Tính xác suất một điểm báo động (chỉ kể phía dịch).
= 1-Phi(3-d*sqrt(n))
v: I(x=>phi(x-d*sqrt(n)),3,inf)
k: $\bar X$ dịch $\delta\sqrt n$ lần sai số chuẩn.
s: $1-\Phi(3-[[d]]\sqrt{[[n]]})=1-\Phi([[3-d*sqrt(n)]])\approx[[1-Phi(3-d*sqrt(n))]]$.
? 2 p=0.02|0.05|0.1|0.2|0.25
Xác suất mỗi điểm báo động là $[[p]]$. Trung bình bao nhiêu điểm thì báo (ARL)?
= 1/p
v: S(k=>k*p*(1-p)**(k-1),1,2000)
k: Số điểm tới lần đầu theo phân phối hình học.
s: $\dfrac1{[[p]]}=[[1/p]]$ điểm.
? 2 a=10..14 b=10..14 c=10..14 d=10..14
Bốn số riêng lẻ: $[[a]],[[b]],[[c]],[[d]]$. Tính biên độ trượt trung bình $\overline{MR}$.
= (abs(b-a)+abs(c-b)+abs(d-c))/3
v: mean([hypot(b-a,0),hypot(c-b,0),hypot(d-c,0)])
k: $MR_i=|x_i-x_{i-1}|$.
s: $\dfrac{[[abs(b-a)]]+[[abs(c-b)]]+[[abs(d-c)]]}3\approx[[(abs(b-a)+abs(c-b)+abs(d-c))/3]]$.
? 2 k=6..9
Quy trình ổn định, đối xứng quanh đường giữa. Xác suất $[[k]]$ điểm liên tiếp cùng nằm một phía (trên hoặc dưới) là bao nhiêu?
= 2*0.5**k
v: binom(0,k,0.5)+binom(k,k,0.5)
k: Mỗi điểm như một lần tung đồng xu.
s: $2\cdot0.5^{[[k]]}=[[2*0.5**k]]$. Hiếm, nên thấy là nên nghi.
? 3 n=4|5|9|16 d=1|1.5
Trung bình dịch $[[d]]\sigma$, nhóm cỡ $[[n]]$, giới hạn $3\sigma$, mỗi giờ một nhóm. Trung bình sau bao nhiêu giờ thì phát hiện?
= 1/(1-Phi(3-d*sqrt(n))+Phi(-3-d*sqrt(n)))
u: giờ
v: 1/(1-I(x=>phi(x-d*sqrt(n)),-3,3))
k: $ARL=\dfrac1p$ với $p$ là xác suất ra ngoài sau khi dịch.
s: $p\approx[[1-Phi(3-d*sqrt(n))]]$, $ARL\approx[[1/(1-Phi(3-d*sqrt(n))+Phi(-3-d*sqrt(n)))]]$ giờ. Nhóm to phát hiện nhanh hơn.
