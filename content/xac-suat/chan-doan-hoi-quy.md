time: 25
# Hình dung
Một nhóm bạn kéo co. Người ngồi ở đầu dây, dù nhẹ, cũng xoay được cả đội vì tay đòn dài. Trong hồi quy cũng có những điểm như vậy: ở xa trung tâm, một mình kéo cả đường thẳng. Phải biết chúng là ai **trước khi** tin mô hình.
@sim fit {"points":[[1,2],[2,2.5],[3,2],[4,3],[10,9]],"title":"Điểm ở x = 10 một mình quyết định độ dốc: kéo thử"}
# Bài giảng
### Đòn bẩy và ảnh hưởng
**Đòn bẩy** $h_{ii}$ đo $x_i$ xa trung tâm bao nhiêu. Tổng các $h_{ii}$ bằng $p$, nên trung bình là $\dfrac pn$. Trên $\dfrac{2p}n$ là đáng chú ý.
**Khoảng cách Cook** $D_i$ đo mô hình đổi bao nhiêu nếu **bỏ** điểm đó: kết hợp đòn bẩy và phần dư. $D_i>1$ là có ảnh hưởng.

### Phần dư chuẩn hóa
$r_i=\dfrac{e_i}{\sqrt{\hat\sigma^2(1-h_{ii})}}$. Ngoài khoảng $\pm2$ là đáng xem, ngoài $\pm3$ là lạ. Điểm có đòn bẩy cao kéo đường về phía mình nên phần dư thô của nó **nhỏ**, dễ bị bỏ qua.

### Biến phân loại
Loại A, B, C thành hai biến 0/1. Ba loại thì **hai** biến, không phải ba, không thì $X^TX$ suy biến.

### Đa cộng tuyến
Hai biến giải thích gần như nói cùng một chuyện (chiều cao tính bằng cm và inch). Hệ số nhảy lung tung, sai số chuẩn phình to. Đo bằng $VIF_j=\dfrac1{1-R_j^2}$; trên 10 là nặng, nhiều người cảnh giác từ 5.

### Chọn biến
- $C_p$ của Mallows: tốt khi $C_p\approx p$.
- Thử mọi tổ hợp nếu ít biến; từng bước nếu nhiều.
- Kiểm tra mô hình trên số liệu **mới**. PRESS làm giả điều đó: bỏ từng điểm, đoán lại điểm đó.
# Công thức
- **Đòn bẩy** (một biến): $h_{ii}=\dfrac1n+\dfrac{(x_i-\bar x)^2}{S_{xx}}$; $\sum h_{ii}=p$.
  ~ Bập bênh: người ngồi xa trục thì chỉ cần nhúc nhích là cả ván nghiêng. Điểm có $x$ xa giữa có đòn bẩy như vậy.
  > \dfrac1n | phần chia đều cho mọi điểm
  > (x_i-\bar x)^2 | ngồi xa trục cỡ nào
  > S_{xx} | cả nhóm ngồi trải rộng cỡ nào
  + x=8[0..15]
  = \bar x=[[(10+x)/5]],\ h=\frac15+\frac{([[x]]-[[(10+x)/5]])^2}{[[variance([1,2,3,4,x])*4]]}=[[0.2+(x-(10+x)/5)**2/(variance([1,2,3,4,x])*4)]] | điểm thứ năm, cùng với $x=1,2,3,4$
- **Cook**: $D_i=\dfrac{r_i^2}p\cdot\dfrac{h_{ii}}{1-h_{ii}}$.
  ~ Bỏ một điểm ra thì đường thẳng xê dịch bao nhiêu? Điểm vừa ngồi xa vừa lệch khỏi đường thì kéo mạnh nhất.
  > r_i^2 | lệch khỏi đường cỡ nào
  > \dfrac{h_{ii}}{1-h_{ii}} | đòn bẩy cỡ nào
  > p | số hệ số
  + r=2[0..4/0.1] h=0.4[0.05..0.95/0.05]
  = D=\frac{[[r*r]]}{2}\cdot\frac{[[h]]}{[[1-h]]}=[[r*r/2*h/(1-h)]] | trên 1 thì nên xem lại điểm này
- **VIF**: $\dfrac1{1-R_j^2}$.
  ~ Hai người kể cùng một chuyện thì không biết ai đóng góp gì. Yếu tố trùng nhau làm hệ số run lên bấy nhiêu lần.
  > \dfrac1{1-R_j^2} | $R_j^2$ là mức các yếu tố khác đoán được yếu tố $j$; phương sai bị thổi lên bao nhiêu lần
  + r=0.8[0..0.98/0.02]
  = \frac1{1-[[r]]}=[[1/(1-r)]] | trên 5 tới 10 là đáng lo
  # 0..1 0..22 [R²|VIF]: curve 1/(1-x), 0, 0.98; dot r,1/(1-r) @1
- **Mallows**: $C_p=\dfrac{SS_E(p)}{\hat\sigma^2}-n+2p$.
  ~ Chọn vali: mang ít thì thiếu đồ, mang nhiều thì nặng. Mô hình vừa đủ cho số này gần bằng $p$.
  > SS_E(p) | phần còn thiếu
  > 2p | tiền phạt vì mang thêm đồ
  > n | số lần đo
  + E=70[20..200/5] p=3[2..8]
  = C_p=\frac{[[E]]}{4}-20+2\cdot[[p]]=[[E/4-20+2*p]] | $\hat\sigma^2=4$, $n=20$; tốt khi gần $[[p]]$
- **PRESS**: $\sum\left(\dfrac{e_i}{1-h_{ii}}\right)^2$.
  ~ Giấu một điểm đi, kẻ đường bằng các điểm còn lại, rồi đoán điểm bị giấu. Như thi bằng đề chưa từng xem.
  > e_i | sai số khi điểm đó có mặt
  > 1-h_{ii} | điểm ngồi xa thì bị che giấu lỗi, chia để lộ ra
  + e=2[0..5/0.5] h=0.3[0..0.9/0.1]
  = \frac{[[e]]}{1-[[h]]}=[[e/(1-h)]] | sai số thật khi không được xem trước
# Ví dụ
**Đề.** $n=25$, $p=3$. Một điểm có $r=2.2$, $h=0.3$. Có đáng lo không?

**Bước 1.** Ngưỡng đòn bẩy: $\dfrac{2\cdot3}{25}=0.24<0.3$. Đòn bẩy cao.

**Bước 2.** $D=\dfrac{2.2^2}3\cdot\dfrac{0.3}{0.7}=0.69$.

**Bước 3.** Dưới 1 nhưng khá lớn. Nên chạy lại mô hình khi bỏ điểm này và so sánh.
# Ngoài đời
Năm 2010, một bài báo kinh tế nổi tiếng nói nợ công trên 90% GDP làm tăng trưởng âm. Một nghiên cứu sinh kiểm tra lại bảng tính, thấy bỏ sót vài nước ở cuối cột, và một năm duy nhất của New Zealand được tính nặng bằng cả chục năm của nước khác. Sửa lại, tăng trưởng thành dương 2.2%. Một điểm có ảnh hưởng đã góp phần định hướng chính sách.
# Lỗi hay gặp
- Xóa điểm có ảnh hưởng mà không tìm hiểu. Nó có thể là điểm quan trọng nhất.
- Chỉ nhìn phần dư thô để tìm điểm lạ.
- Tạo ba biến 0/1 cho ba loại.
- Nghĩ đa cộng tuyến làm hỏng dự đoán. Nó chủ yếu làm hỏng việc **giải thích từng hệ số**.
# Câu hỏi
? 1 r=0.5|0.8|0.9|0.95
Hồi quy $x_1$ theo các biến khác cho $R_1^2=[[r]]$. Tính $VIF_1$.
= 1/(1-r)
v: inv([[1,sqrt(r)],[sqrt(r),1]])[0][0]
k: $VIF=\dfrac1{1-R_j^2}$.
s: $\dfrac1{[[1-r]]}=[[1/(1-r)]]$. Sai số chuẩn phình $\sqrt{VIF}\approx[[sqrt(1/(1-r))]]$ lần.
? 1 k=3..7
Một biến phân loại có $[[k]]$ loại. Cần bao nhiêu biến 0/1 trong mô hình có hằng số?
= k-1
v: rank(range(1,k).map(i=>[1].concat(range(1,k).map(j=>+(i==j)))))-1
k: Một loại làm gốc so sánh.
s: Dùng cả $[[k]]$ biến thì tổng của chúng trùng cột số 1, $X^TX$ suy biến.
? 2 n=5|10|20 d=3..8 s=100|200
Hồi quy đơn, $n=[[n]]$, $x_i-\bar x=[[d]]$, $S_{xx}=[[s]]$. Tính đòn bẩy $h_{ii}$.
= 1/n+d*d/s
v: dot([1,d],mv(inv([[n,0],[0,s]]),[1,d]))
k: $h_{ii}=\frac1n+\frac{(x_i-\bar x)^2}{S_{xx}}$.
s: $\dfrac1{[[n]]}+\dfrac{[[d*d]]}{[[s]]}=[[1/n+d*d/s]]$. Trung bình là $\dfrac2{[[n]]}=[[2/n]]$.
? 2 r=1.5|2|2.5|3 h=0.2|0.4|0.5|0.6 p=2|3|4
$r_i=[[r]]$, $h_{ii}=[[h]]$, $p=[[p]]$. Tính khoảng cách Cook.
= r*r/p*h/(1-h)
v: (e=>(e/(1-h))**2*h/p)(r*sqrt(1-h))
k: $D_i=\dfrac{r_i^2}p\cdot\dfrac{h_{ii}}{1-h_{ii}}$.
s: $\dfrac{[[r*r]]}{[[p]]}\cdot\dfrac{[[h]]}{[[1-h]]}\approx[[r*r/p*h/(1-h)]]$. [[r*r/p*h/(1-h)>1?"Trên 1: có ảnh hưởng mạnh.":"Dưới 1."]]
? 2 n=20|30 p=3|4 s=2|4 e=60..120
$SS_E(p)=[[e]]$ với $p=[[p]]$, $n=[[n]]$, $\hat\sigma^2=[[s]]$ (mô hình đủ). Tính $C_p$.
= e/s-n+2*p
v: p+(e/(n-p)-s)*(n-p)/s
k: $C_p=\dfrac{SS_E}{\hat\sigma^2}-n+2p$.
s: $[[e/s]]-[[n]]+[[2*p]]=[[e/s-n+2*p]]$. So với $p=[[p]]$: gần bằng là tốt.
? 2
Điểm có đòn bẩy rất cao nhưng phần dư thô gần 0. Kết luận nào đúng?
* Có thể nó đã kéo đường thẳng về phía mình
- Chắc chắn nó không có ảnh hưởng gì
- Phải xóa nó ngay
- Mô hình chắc chắn đúng
k: Đòn bẩy cao tự làm phần dư nhỏ đi.
s: Nên thử bỏ điểm đó và xem hệ số thay đổi thế nào.
? 3 e=2..6 h=0.2|0.5|0.6|0.75
Điểm có phần dư thô $[[e]]$, đòn bẩy $[[h]]$. Nếu bỏ điểm này rồi đoán lại nó, sai số dự đoán là bao nhiêu?
= e/(1-h)
v: root(d=>d*(1-h)-e,0,99)
k: Phần dư PRESS: $e_{(i)}=\dfrac{e_i}{1-h_{ii}}$.
s: $\dfrac{[[e]]}{[[1-h]]}=[[e/(1-h)]]$. Lớn hơn hẳn phần dư thô.
