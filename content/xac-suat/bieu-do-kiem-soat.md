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
# Công thức
- **X-bar**: $\bar{\bar x}\pm A_2\bar r$, $A_2=\dfrac3{d_2\sqrt n}$.
- **R**: $D_3\bar r$ và $D_4\bar r$.
- **Hằng số $d_2$**: $n=2$: 1.128; $n=3$: 1.693; $n=4$: 2.059; $n=5$: 2.326.
- **Riêng lẻ**: $\bar x\pm3\dfrac{\overline{MR}}{1.128}$.
- **ARL** $=\dfrac1p$, $p$ là xác suất một điểm ra ngoài.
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
