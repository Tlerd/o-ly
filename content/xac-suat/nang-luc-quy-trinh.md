time: 25
# Hình dung
Lái xe vào gara. Gara là **yêu cầu của khách** (rộng bao nhiêu), xe là **độ dao động của máy** (to bao nhiêu). Gara rộng gấp đôi xe thì dễ. Rộng vừa bằng xe thì sớm muộn cũng quẹt. Và nếu lái lệch một bên thì gara rộng cũng vô ích.
@sim dist {"kind":"normal","from":-3,"to":3,"title":"Vùng vàng: phần sản phẩm nằm trong yêu cầu"}
# Bài giảng
### Hai chỉ số
$$C_p=\frac{USL-LSL}{6\sigma},\qquad C_{pk}=\min\left(\frac{USL-\mu}{3\sigma};\ \frac{\mu-LSL}{3\sigma}\right)$$
$C_p$: gara rộng gấp mấy lần xe, **giả sử lái chính giữa**. $C_{pk}$: có tính cả lái lệch. Luôn $C_{pk}\le C_p$, bằng nhau khi đúng tâm.
Cách biệt lớn: chỉ cần chỉnh lại tâm, thường rẻ. Cả hai đều thấp: phải giảm dao động, thường đắt.

### Bao nhiêu là đủ
$C_p=1$: 0.27% phế phẩm. $1.33$: mức tối thiểu hay dùng. $2$: "sáu sigma".
Chỉ tính khi quy trình **đã ổn định**. Quy trình lộn xộn thì không có $\sigma$ nào để nói.

### Biểu đồ cho số đếm
- **P**: tỉ lệ sản phẩm lỗi trong mẫu $n$, dựa vào nhị thức.
- **U** (và C): **số lỗi** trên mỗi đơn vị, dựa vào Poisson. Một chiếc áo có thể có nhiều lỗi.

Giới hạn dưới ra âm thì lấy 0.

### Hiệu quả của biểu đồ
Nhìn ARL: khi mọi thứ ổn thì muốn dài (ít báo nhầm), khi có dịch chuyển thì muốn ngắn. Shewhart bắt dịch chuyển lớn rất nhanh, nhưng chậm với dịch nhỏ dưới $1.5\sigma$.

### Biểu đồ NP và giới hạn tự nhiên
Mẫu luôn cùng cỡ $n$ thì vẽ thẳng **số** sản phẩm lỗi cho dễ hiểu, gọi là biểu đồ **NP**: $n\bar p\pm3\sqrt{n\bar p(1-\bar p)}$.

$\mu\pm3\sigma$ là **giới hạn tự nhiên**: quy trình tự nó trải ra tới đâu. Còn LSL và USL là điều **khách hàng** đòi hỏi. Hai cặp số này không liên quan nhau, và không vẽ chung trên biểu đồ của trung bình mẫu.
# Công thức
- **Năng lực**: $C_p=\dfrac{USL-LSL}{6\sigma}$, $C_{pk}=\min\left(\dfrac{USL-\mu}{3\sigma};\dfrac{\mu-LSL}{3\sigma}\right)$.
  ~ Đỗ xe vào nhà: cửa rộng gấp mấy lần xe? Đó là $C_p$. Xe rộng vừa mà đi lệch một bên thì vẫn quẹt, $C_{pk}$ tính cả chuyện lệch.
  > USL-LSL | cửa rộng bao nhiêu
  > 6\sigma | xe rộng bao nhiêu
  > \min | nhìn bên sát tường hơn
  + mu=50[44..56/0.5] sigma=1.5[0.5..4/0.1]
  = C_p=\frac{56-44}{6\cdot[[sigma]]}=[[12/(6*sigma)]] | cửa từ 44 tới 56
  = C_{pk}=[[Math.min((56-mu)/(3*sigma),(mu-44)/(3*sigma))]] | nên từ 1.33 trở lên
  # 40..60 0..0.85 [x|]: curve exp(-((x-mu)**2)/(2*sigma*sigma))/(sigma*sqrt(2*pi)) @1; dash 44,0,44,0.8 @3; dash 56,0,56,0.8 @3
- **P**: $\bar p\pm3\sqrt{\dfrac{\bar p(1-\bar p)}n}$.
  ~ Mỗi ngày kiểm 100 cái bánh, đếm số cái hỏng. Tỉ lệ hỏng lên xuống bao nhiêu thì vẫn là bình thường?
  > \bar p | tỉ lệ hỏng thường ngày
  > \dfrac{\bar p(1-\bar p)}n | thất thường do chỉ kiểm $n$ cái
  > 3 | ba lần độ lệch chuẩn
  + p=0.05[0.01..0.3/0.01] n=100[20..500/20]
  = [[p]]\pm[[3*sqrt(p*(1-p)/n)]]=(\,[[Math.max(0,p-3*sqrt(p*(1-p)/n))]];\ [[p+3*sqrt(p*(1-p)/n)]]\,) | số âm thì lấy 0
- **U**: $\bar u\pm3\sqrt{\dfrac{\bar u}n}$; **C**: $\bar c\pm3\sqrt{\bar c}$.
  ~ Đếm vết xước trên mỗi tấm kính. Vết xước xuất hiện lẻ tẻ như Poisson, nên trung bình cũng chính là phương sai.
  > \bar u | số vết trung bình trên một đơn vị
  > \bar c | số vết trung bình trên cả sản phẩm
  > \sqrt{\bar c} | Poisson: độ lệch chuẩn là căn của trung bình
  + c=9[1..30]
  = [[c]]\pm3\sqrt{[[c]]}=([[Math.max(0,c-3*sqrt(c))]];\ [[c+3*sqrt(c)]]) | vết mỗi tấm
- **Biểu đồ NP**: $n\bar p\pm3\sqrt{n\bar p(1-\bar p)}$.
  ~ Mỗi ngày kiểm 100 cái bánh, bình thường méo khoảng 5 cái. Hôm nay méo 8 cái thì có đáng lo không? Giới hạn này trả lời.
  > n\bar p | số lỗi trung bình mỗi mẫu
  > 3\sqrt{n\bar p(1-\bar p)} | ba lần độ dao động của nhị thức
  + n=100[50..400/50] q=5[1..20]
  = UCL=[[n*q/100]]+3\sqrt{[[n*q/100*(1-q/100)]]}=[[n*q/100+3*sqrt(n*q/100*(1-q/100))]] | vượt mức này thì đi tìm nguyên nhân
  = LCL=[[n*q/100-3*sqrt(n*q/100*(1-q/100))<0?0:n*q/100-3*sqrt(n*q/100*(1-q/100))]] | âm thì lấy 0
# Ví dụ
**Đề.** Yêu cầu $20\pm0.6$ mm. Quy trình ổn định, $\mu=20.2$, $\sigma=0.15$. Tính chỉ số và lời khuyên.

**Bước 1.** $C_p=\dfrac{1.2}{0.9}=1.33$.

**Bước 2.** $C_{pk}=\min\left(\dfrac{0.4}{0.45};\dfrac{0.8}{0.45}\right)=0.89$.

**Bước 3.** Gara đủ rộng nhưng lái lệch phải. Chỉnh tâm về 20.0 là đủ: phế phẩm giảm từ 0.38% còn khoảng 0.006%.
# Ngoài đời
Motorola đặt ra "sáu sigma" thập niên 1980: giới hạn kỹ thuật cách tâm $6\sigma$. Dù tâm trôi đi $1.5\sigma$, vẫn chỉ 3.4 lỗi trên một triệu. Nghe quá mức cần thiết? Điện thoại có hàng nghìn linh kiện. Mỗi cái đạt 99.73% thì 1000 cái cùng tốt chỉ còn khoảng 7%.
# Lỗi hay gặp
- Tính $C_p$ khi quy trình chưa ổn định.
- Báo cáo $C_p$ đẹp mà giấu $C_{pk}$ xấu.
- Lẫn "sản phẩm lỗi" (biểu đồ P) với "số lỗi" (biểu đồ U, C).
- Quên lấy giới hạn dưới bằng 0 khi nó âm.
# Câu hỏi
? 1 w=6|9|12|15 s=1|1.5|2
$USL-LSL=[[w]]$, $\sigma=[[s]]$. Tính $C_p$.
= w/(6*s)
v: (w/2)/(3*s)
k: $C_p=\dfrac{USL-LSL}{6\sigma}$.
s: $\dfrac{[[w]]}{[[6*s]]}\approx[[w/(6*s)]]$.
? 1 c=50|100 h=6|9|12 d=1..3 s=1|2
Yêu cầu $[[c]]\pm[[h]]$, $\mu=[[c+d]]$, $\sigma=[[s]]$. Tính $C_{pk}$.
= (h-d)/(3*s)
v: min(t=>t<0.5?(c+h-c-d)/(3*s):(c+d-c+h)/(3*s),0,1)
k: Lấy phía gần giới hạn hơn.
s: Phía trên: $\dfrac{[[h-d]]}{[[3*s]]}$. Phía dưới: $\dfrac{[[h+d]]}{[[3*s]]}$. Nhỏ hơn là $[[(h-d)/(3*s)]]$.
? 2 h=3|4 d=0|1|1.5
Yêu cầu là tâm $\pm[[h]]\sigma$, trung bình lệch tâm $[[d]]\sigma$. Tính tỉ lệ sản phẩm **ngoài** yêu cầu.
= 1-Phi(h-d)+Phi(-h-d)
v: 1-I(x=>phi(x-d),-h,h)
k: Cộng hai đuôi của phân phối chuẩn.
s: $P(Z>[[h-d]])+P(Z<-[[h+d]])\approx[[1-Phi(h-d)+Phi(-h-d)]]$.
? 2 p=0.05|0.1|0.2 n=50|100|200
Biểu đồ P: $\bar p=[[p]]$, $n=[[n]]$. Tìm giới hạn dưới và trên.
= p-3*sqrt(p*(1-p)/n)>0?p-3*sqrt(p*(1-p)/n):0 ; p+3*sqrt(p*(1-p)/n)
l: dưới ; trên
v: (e=>[e>p?0:p-e,p+e])(3*sqrt(n*p*(1-p))/n)
k: $\bar p\pm3\sqrt{\frac{\bar p(1-\bar p)}n}$, âm thì lấy 0.
s: $3\sqrt{\dfrac{[[p]]\cdot[[1-p]]}{[[n]]}}=[[3*sqrt(p*(1-p)/n)]]$.
? 2 c=4|9|16|25 n=1|4|5
Mỗi mẫu $[[n]]$ đơn vị, trung bình $\bar u=[[c]]$ lỗi mỗi đơn vị. Tìm giới hạn trên của biểu đồ U.
= c+3*sqrt(c/n)
v: (n*c+3*sqrt(n*c))/n
k: $\bar u+3\sqrt{\frac{\bar u}n}$.
s: $[[c]]+3\sqrt{\dfrac{[[c]]}{[[n]]}}\approx[[c+3*sqrt(c/n)]]$.
? 2
$C_p=1.6$ nhưng $C_{pk}=0.7$. Việc đầu tiên nên làm là
* chỉnh trung bình về giữa
- mua máy mới ít dao động hơn
- nới giới hạn kỹ thuật
- không làm gì
k: Chênh lệch giữa $C_p$ và $C_{pk}$ là do lệch tâm.
s: Đưa về giữa thì $C_{pk}$ tăng lên 1.6.
? 3 k=100|500|1000 z=3|4|5
Thiết bị có $[[k]]$ linh kiện độc lập, mỗi cái đạt nếu nằm trong $\pm[[z]]\sigma$ (đúng tâm). Tính xác suất mọi linh kiện đều đạt.
= (2*Phi(z)-1)**k
v: exp(k*ln(I(phi,-z,z)))
k: Độc lập thì nhân xác suất.
s: Mỗi cái $[[2*Phi(z)-1]]$. Lũy thừa $[[k]]$: $\approx[[(2*Phi(z)-1)**k]]$.
? 2 n=100|200|400 q=4..12
Mỗi mẫu $[[n]]$ sản phẩm, tỉ lệ lỗi trung bình $\bar p=[[q/100]]$. Tìm giới hạn trên của biểu đồ NP.
= n*q/100+3*sqrt(n*q/100*(1-q/100))
v: n*(q/100+3*sqrt(q/100*(1-q/100)/n))
k: $n\bar p+3\sqrt{n\bar p(1-\bar p)}$.
s: $n\bar p=[[n*q/100]]$. $UCL\approx[[n*q/100+3*sqrt(n*q/100*(1-q/100))]]$.
