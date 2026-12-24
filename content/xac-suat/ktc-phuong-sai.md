time: 25
# Hình dung
Máy rót nước: trung bình đúng 500 ml vẫn chưa đủ. Nếu lúc 450 lúc 550 thì khách vẫn giận. Vậy phải ước lượng cả **độ dao động**. Và khi hỏi "bao nhiêu phần trăm khách hài lòng", ta cần tấm lưới cho một **tỉ lệ**.
@sim dist {"kind":"chi2","from":3,"to":19,"title":"Phân phối khi bình phương: lệch phải, nên lưới không cân đối"}
# Bài giảng
### Phương sai
Với số liệu chuẩn, $\dfrac{(n-1)S^2}{\sigma^2}$ theo phân phối khi bình phương với $n-1$ bậc tự do. Lật ngược bất đẳng thức:
$$\frac{(n-1)s^2}{\chi^2_{\alpha/2}}\le\sigma^2\le\frac{(n-1)s^2}{\chi^2_{1-\alpha/2}}$$
Số **lớn** ở mẫu cho cận **dưới**. Lưới không cân quanh $s^2$ vì phân phối lệch. Muốn lưới cho $\sigma$ thì lấy căn hai đầu.

### Tỉ lệ
$\hat p=\dfrac xn$ gần chuẩn khi $np$ và $n(1-p)$ đủ lớn (ít nhất 5):
$$\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}n}$$

### Cỡ mẫu cho tỉ lệ
Chưa biết $p$ thì dùng $p=0.5$: trường hợp xấu nhất, an toàn nhất. Với sai số 3% và tin cậy 95%, cần 1068 người. Đó là lý do hầu hết cuộc thăm dò hỏi khoảng 1000 người.

### Chọn công thức nào
Hỏi: tham số là **gì** ($\mu$, $\sigma^2$ hay $p$)? Có biết $\sigma$ không? Số liệu có gần chuẩn không? Ba câu trả lời dẫn tới đúng một công thức.
# Công thức
- **Phương sai**: $\left(\dfrac{(n-1)s^2}{\chi^2_{\alpha/2,n-1}};\ \dfrac{(n-1)s^2}{\chi^2_{1-\alpha/2,n-1}}\right)$.
  ~ Máy đóng gói lúc nhiều lúc ít. Muốn biết nó thất thường cỡ nào thì cũng giăng lưới, nhưng lưới lệch: bên phải dài hơn bên trái.
  > (n-1)s^2 | tổng bình phương độ lệch
  > \chi^2_{\alpha/2,n-1} | chia số lớn thì ra đầu nhỏ
  > \chi^2_{1-\alpha/2,n-1} | chia số nhỏ thì ra đầu lớn
  + n=20[5..60] s=2[0.5..5/0.5]
  = \left(\frac{[[(n-1)*s*s]]}{[[chi2inv(0.975,n-1)]]};\ \frac{[[(n-1)*s*s]]}{[[chi2inv(0.025,n-1)]]}\right)=([[(n-1)*s*s/chi2inv(0.975,n-1)]];\ [[(n-1)*s*s/chi2inv(0.025,n-1)]]) | tin cậy 95% cho $\sigma^2$, có $s^2=[[s*s]]$
- **Tỉ lệ**: $\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}n}$.
  ~ Khảo sát trước bầu cử: "42%, sai số 3 điểm". Con số 3 điểm từ đây mà ra.
  > \hat p | tỉ lệ thấy trong mẫu
  > \hat p(1-\hat p) | gần 50-50 thì khó đoán nhất
  > z_{\alpha/2} | 1.96 cho 95%
  + p=0.42[0.05..0.95/0.01] n=1000[100..3000/100]
  = [[p]]\pm1.96\sqrt{\frac{[[p*(1-p)]]}{[[n]]}}=[[p]]\pm[[1.96*sqrt(p*(1-p)/n)]] | tức là khoảng $[[196*sqrt(p*(1-p)/n)]]$ điểm phần trăm
- **Cỡ mẫu**: $n=\left(\dfrac{z_{\alpha/2}}E\right)^2p(1-p)$, lớn nhất khi $p=0.5$.
  ~ Phải hỏi bao nhiêu người? Chưa biết $p$ thì cứ lấy 0.5, trường hợp tốn người nhất, để chắc chắn đủ.
  > \dfrac{z_{\alpha/2}}E | muốn chắc và hẹp cỡ nào
  > p(1-p) | lớn nhất là 0.25 khi $p=0.5$
  + E=0.03[0.01..0.1/0.01] p=0.5[0.1..0.9/0.1]
  = \left(\frac{1.96}{[[E]]}\right)^2\cdot[[p*(1-p)]]=[[(1.96/E)**2*p*(1-p)]] | làm tròn lên $[[ceil((1.96/E)**2*p*(1-p))]]$ người
  # 0..1 0..0.3 [p|p(1-p)]: curve x*(1-x); dot p,p*(1-p) @1
# Ví dụ
**Đề.** 85 ổ trục, 10 cái bị lỗi. Tìm khoảng tin cậy 95% cho tỉ lệ lỗi.

**Bước 1.** $\hat p=\dfrac{10}{85}=0.118$. $n\hat p=10$ đủ lớn.

**Bước 2.** Sai số chuẩn $\sqrt{\dfrac{0.118\cdot0.882}{85}}=0.035$.

**Bước 3.** $0.118\pm1.96\cdot0.035=(0.049;\ 0.186)$.
# Ngoài đời
Báo viết: "Ứng viên A 51%, B 49%, sai số 3%". Nghĩa là A có thể ở đâu đó từ 48% tới 54%. Hai người **đang hòa**, chưa ai dẫn. Muốn phân biệt chênh 2 điểm phần trăm một cách chắc chắn, phải hỏi khoảng 10 nghìn người. Hầu như không tờ báo nào trả tiền cho cỡ mẫu đó.
# Lỗi hay gặp
- Đảo hai số khi bình phương, ra cận dưới lớn hơn cận trên.
- Dùng công thức phương sai cho số liệu không chuẩn. Công thức này rất nhạy với giả thiết chuẩn.
- Dùng công thức tỉ lệ khi chỉ có 1 hoặc 2 lần thành công.
- Quên lấy căn khi hỏi về $\sigma$.
# Câu hỏi
? 1 n=50|100|200|400 p=0.1|0.2|0.4|0.5
$n=[[n]]$, có $[[n*p]]$ người đồng ý. Tìm khoảng tin cậy 95% cho $p$.
= p-PhiInv(0.975)*sqrt(p*(1-p)/n) ; p+PhiInv(0.975)*sqrt(p*(1-p)/n)
l: cận dưới ; cận trên
v: [root(t=>Phi((p-t)/sqrt(p*(1-p)/n))-0.975,-0.2,p),root(t=>Phi((p-t)/sqrt(p*(1-p)/n))-0.025,p,1)]
k: $\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}n}$.
s: $\hat p=[[p]]$, sai số $1.96\cdot[[sqrt(p*(1-p)/n)]]=[[1.96*sqrt(p*(1-p)/n)]]$.
? 1 E=0.01|0.02|0.03|0.05 c=0.9|0.95|0.99
Chưa biết gì về $p$. Cần cỡ mẫu bao nhiêu để sai số không quá $[[E]]$ với tin cậy $[[100*c]]\%$?
= ceil((PhiInv((1+c)/2)/E)**2/4)
v: ceil(max(p=>p*(1-p),0,1)*(PhiInv((1+c)/2)/E)**2-1e-6)
k: Dùng $p=0.5$ cho trường hợp xấu nhất.
s: $\left(\dfrac{[[PhiInv((1+c)/2)]]}{[[E]]}\right)^2\cdot0.25$, làm tròn lên $[[ceil((PhiInv((1+c)/2)/E)**2/4)]]$.
? 2 n=10|15|20|25 s=2|3|5
Mẫu chuẩn $n=[[n]]$, $s=[[s]]$. Tìm khoảng tin cậy 95% cho $\sigma^2$.
= (n-1)*s*s/chi2inv(0.975,n-1) ; (n-1)*s*s/chi2inv(0.025,n-1)
l: cận dưới ; cận trên
v: [root(v=>chi2cdf((n-1)*s*s/v,n-1)-0.975,s*s/9,s*s),root(v=>chi2cdf((n-1)*s*s/v,n-1)-0.025,s*s,s*s*20)]
k: Chia cho số khi bình phương lớn để được cận dưới.
s: $\chi^2_{0.025}=[[chi2inv(0.975,n-1)]]$, $\chi^2_{0.975}=[[chi2inv(0.025,n-1)]]$, tử $[[(n-1)*s*s]]$.
? 2
Vì sao khoảng tin cậy cho $\sigma^2$ không đối xứng quanh $s^2$?
* Vì phân phối khi bình phương lệch phải
- Vì mẫu quá nhỏ
- Vì $s^2$ là ước lượng chệch
- Vì dùng phân phối $t$
k: Dáng của phân phối mẫu quyết định dáng của lưới.
s: Khi $n$ rất lớn, phân phối gần đối xứng và khoảng cũng cân dần.
? 2 n=100|400 x=30|45|60 k=4|9
Khoảng tin cậy cho tỉ lệ có sai số $0.0[[x]]$ với $n=[[n]]$. Muốn sai số nhỏ đi $\sqrt{[[k]]}$ lần, cần $n$ bao nhiêu?
= k*n
v: root(m=>sqrt(n/m)-1/sqrt(k),1,99999)
k: Sai số tỉ lệ với $\frac1{\sqrt n}$.
s: $[[n]]\cdot[[k]]=[[k*n]]$.
? 2 n=16|21|26 s=1|2|4
Mẫu chuẩn $n=[[n]]$, $s=[[s]]$. Tìm **cận trên** tin cậy 95% một phía cho $\sigma$.
= s*sqrt((n-1)/chi2inv(0.05,n-1))
v: root(t=>chi2cdf((n-1)*s*s/t/t,n-1)-0.05,s,9*s)
k: Một phía: dồn 5% về một bên, rồi lấy căn.
s: $\sigma\le\sqrt{\dfrac{[[(n-1)*s*s]]}{[[chi2inv(0.05,n-1)]]}}\approx[[s*sqrt((n-1)/chi2inv(0.05,n-1))]]$.
? 3 p=0.1|0.2|0.3 E=0.02|0.04|0.05
Khảo sát thử cho $\hat p\approx[[p]]$. Cần cỡ mẫu bao nhiêu để sai số không quá $[[E]]$ (95%)?
= ceil((PhiInv(0.975)/E)**2*p*(1-p))
v: range(1,3000).find(n=>PhiInv(0.975)*sqrt(p*(1-p)/n)<=E)
k: Có ước lượng trước thì thay vào $p(1-p)$, đỡ tốn mẫu hơn.
s: $\left(\dfrac{1.96}{[[E]]}\right)^2\cdot[[p]]\cdot[[1-p]]$, làm tròn lên $[[ceil((PhiInv(0.975)/E)**2*p*(1-p))]]$. Dùng 0.5 thì cần $[[ceil((PhiInv(0.975)/E)**2/4)]]$.
