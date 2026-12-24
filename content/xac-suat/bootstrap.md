time: 20
# Hình dung
Bạn chỉ có một mẫu 20 số. Muốn biết trung vị dao động thế nào nếu lấy mẫu lại, nhưng không có tiền lấy thêm. Mẹo: coi mẫu đang có là **cả thế giới thu nhỏ**, bỏ vào túi, bốc ra 20 số **có trả lại**. Làm mười nghìn lần. Độ dao động hiện ra.
@sim bootstrap
# Bài giảng
### Bootstrap
1. Từ mẫu $n$ số, bốc có hoàn lại $n$ số.
2. Tính thống kê quan tâm (trung vị, tỉ số, bất cứ gì).
3. Lặp vài nghìn lần.
4. Độ lệch chuẩn của các kết quả là **sai số chuẩn**. Phân vị 2.5% và 97.5% là khoảng tin cậy 95%.

Không cần công thức, không cần giả thiết chuẩn. Nhưng mẫu gốc phải đại diện tốt: bootstrap không tạo ra thông tin mới.

### Khoảng dự đoán
Khoảng tin cậy nói về **trung bình**. Khoảng dự đoán nói về **một giá trị mới**. Nó rộng hơn hẳn, vì ngoài sự không chắc về $\mu$ còn có dao động của chính giá trị mới:
$$\bar x\pm t_{\alpha/2,n-1}\,s\sqrt{1+\frac1n}$$
Mẫu to vô cùng thì khoảng tin cậy co về 0, còn khoảng dự đoán vẫn rộng khoảng $\pm2\sigma$.

### Khoảng dung sai
Khoảng chứa ít nhất 95% **mọi cá thể**, với độ tin cậy 95%. Dùng hệ số $k$ tra bảng: $\bar x\pm ks$.

### Ba câu hỏi, ba khoảng
Trung bình ở đâu? Tin cậy. Cái tiếp theo ở đâu? Dự đoán. Phần lớn sản phẩm ở đâu? Dung sai.
# Công thức
- **Bootstrap**: $\widehat{SE}=\operatorname{sd}(\hat\theta^*_1,\dots,\hat\theta^*_B)$.
  ~ Chỉ có một rổ 10 quả táo. Bốc một quả, cân, bỏ lại, bốc tiếp cho đủ 10, ghi trung bình. Làm nghìn lần thì biết trung bình hay lệch cỡ nào.
  > \hat\theta^*_1 | kết quả lần bốc lại thứ nhất
  > \hat\theta^*_B | kết quả lần bốc lại cuối cùng
  > \operatorname{sd} | các kết quả tản cỡ nào
  + B=50[5..300/5]
  = \widehat{SE}=[[(()=>{const r=rng(7),d=[4,7,8,9,12,15,16,20];const m=range(1,B).map(()=>mean(d.map(()=>d[floor(r()*8)])));return sd(m)})()]] | $[[B]]$ lần bốc lại từ 8 số đo; công thức $s/\sqrt n$ cho $[[sd([4,7,8,9,12,15,16,20])/sqrt(8)]]$
- **Dự đoán**: $\bar x\pm t_{\alpha/2,n-1}\,s\sqrt{1+\dfrac1n}$.
  ~ Đoán trung bình cả lớp thì dễ, đoán chiều cao người sắp bước vào cửa thì khó hơn nhiều. Số 1 trong căn là phần thất thường của riêng người đó.
  > 1 | người mới tự lệch bao nhiêu
  > \dfrac1n | trung bình của ta cũng lệch chút
  > s | độ tản từng người
  + n=20[2..100] s=6[1..12]
  = \pm[[tinv(0.975,n-1)*s*sqrt(1+1/n)]] | đoán một người mới
  = \pm[[tinv(0.975,n-1)*s*sqrt(1/n)]] | đoán trung bình
- **Dung sai**: $\bar x\pm ks$, $k$ từ bảng.
  ~ May áo sao cho 95% khách mặc vừa, chứ không phải chỉ vừa người trung bình. Vì vậy khoảng này rộng.
  > k | lớn hơn $1.96$ để bù chỗ ta chưa biết chắc
  > s | độ tản đo được
  + k=2.75[2..4/0.05] s=6[1..12]
  = 165\pm[[k]]\cdot[[s]]=([[165-k*s]];\ [[165+k*s]]) | cm; với 20 người, muốn trùm 95% thì $k\approx2.75$
- **Số mẫu bootstrap khác nhau có thứ tự**: $n^n$.
  ~ Mỗi lượt bốc có $n$ lựa chọn, và bốc $n$ lượt. Chỉ 10 quả táo đã có 10 tỉ cách bốc.
  > n^n | $n$ lựa chọn, nhân với nhau $n$ lần
  + n=5[2..10]
  = [[n]]^{[[n]]}=[[n**n]] | cách bốc lại
# Ví dụ
**Đề.** $n=22$, $\bar x=13.71$, $s=3.55$. Tìm khoảng tin cậy và khoảng dự đoán 95%.

**Bước 1.** $t_{0.025,21}=2.080$.

**Bước 2.** Tin cậy: $13.71\pm2.080\cdot\dfrac{3.55}{\sqrt{22}}=13.71\pm1.57$.

**Bước 3.** Dự đoán: $13.71\pm2.080\cdot3.55\sqrt{1+\frac1{22}}=13.71\pm7.55$. Rộng gần gấp năm.
# Ngoài đời
App giao đồ ăn hiện "25 đến 35 phút". Đó phải là khoảng **dự đoán** cho đơn của bạn, không phải khoảng tin cậy cho thời gian trung bình. Nếu công ty báo khoảng tin cậy (ví dụ 29 đến 31 phút, vì họ có hàng triệu đơn) thì phần lớn khách sẽ thấy đơn của mình trễ hoặc sớm hơn lời hứa.
# Lỗi hay gặp
- Bốc **không** hoàn lại: mẫu nào cũng y hệt mẫu gốc, không có dao động.
- Dùng khoảng tin cậy để dự đoán một cá thể.
- Tin bootstrap cứu được mẫu quá nhỏ hoặc lấy sai cách.
- Quên số 1 dưới căn của khoảng dự đoán.
# Câu hỏi
? 1 x=20|50 s=2|4|5 n=9|16|25
$\bar x=[[x]]$, $s=[[s]]$, $n=[[n]]$, số liệu chuẩn. Tìm khoảng **dự đoán** 95% cho một giá trị mới.
= x-tinv(0.975,n-1)*s*sqrt(1+1/n) ; x+tinv(0.975,n-1)*s*sqrt(1+1/n)
l: cận dưới ; cận trên
v: [-1,1].map(q=>root(y=>tcdf((y-x)/hypot(s,s/sqrt(n)),n-1)-(0.5+q*0.475),x-9*s,x+9.1*s))
k: Thêm 1 dưới căn: $\sqrt{1+\frac1n}$.
s: $t=[[tinv(0.975,n-1)]]$. Sai số $[[tinv(0.975,n-1)*s*sqrt(1+1/n)]]$.
? 1
Bootstrap lấy mẫu lại thế nào?
* Có hoàn lại, cùng cỡ với mẫu gốc
- Không hoàn lại, cùng cỡ với mẫu gốc
- Lấy thêm số liệu mới từ tổng thể
- Chọn một nửa mẫu gốc
k: Hoàn lại tạo ra dao động giữa các mẫu.
s: Không hoàn lại mà cùng cỡ thì chỉ là xáo thứ tự.
? 2 n=4|9|16|25
Tỉ số độ rộng của khoảng dự đoán so với khoảng tin cậy (cùng mức, cùng mẫu $n=[[n]]$) bằng bao nhiêu?
= sqrt(n+1)
v: sqrt(1+1/n)/(1/sqrt(n))
k: $\dfrac{\sqrt{1+1/n}}{1/\sqrt n}$.
s: $\sqrt{[[n]]+1}\approx[[sqrt(n+1)]]$ lần.
? 2 n=3..6
Mẫu gốc có $[[n]]$ số khác nhau. Tính xác suất một mẫu bootstrap **không** chứa số đầu tiên.
= (1-1/n)**n
v: binom(0,n,1/n)
k: Mỗi lần bốc trượt với xác suất $1-\frac1n$, các lần độc lập.
s: $\left(\dfrac{[[n-1]]}{[[n]]}\right)^{[[n]]}\approx[[(1-1/n)**n]]$. Khi $n$ lớn tiến về $e^{-1}\approx0.37$.
? 2 a=2..5 b=6..9 c=10..14 d=15..19
Năm thống kê bootstrap (minh họa): $[[a]],[[b]],[[c]],[[d]],[[a+b]]$. Tính ước lượng sai số chuẩn.
= sd([a,b,c,d,a+b])
v: sqrt((a*a+b*b+c*c+d*d+(a+b)**2-(2*a+2*b+c+d)**2/5)/4)
k: Sai số chuẩn là độ lệch chuẩn của các thống kê bootstrap.
s: Trung bình $[[(2*a+2*b+c+d)/5]]$, $\widehat{SE}\approx[[sd([a,b,c,d,a+b])]]$. Thực tế dùng vài nghìn mẫu, không phải năm.
? 2
Kỹ sư muốn khoảng chứa ít nhất 99% **các bu lông** sản xuất ra. Dùng khoảng nào?
* Khoảng dung sai
- Khoảng tin cậy cho $\mu$
- Khoảng dự đoán cho một bu lông
- Khoảng tin cậy cho $\sigma^2$
k: Trung bình, cái tiếp theo, hay phần lớn cá thể?
s: Yêu cầu nói về một tỉ lệ của cả tổng thể.
? 3 s=2|5|10
Mẫu rất lớn ($n\to\infty$), $\bar x=100$, $s=[[s]]$, số liệu chuẩn. Khoảng dự đoán 95% tiến về nửa độ rộng bao nhiêu?
= PhiInv(0.975)*s
v: root(e=>2*Phi(e/s)-1-0.95,0,60)
k: $t\to z$, $\sqrt{1+\frac1n}\to1$.
s: $1.96\cdot[[s]]\approx[[PhiInv(0.975)*s]]$. Không bao giờ về 0.
