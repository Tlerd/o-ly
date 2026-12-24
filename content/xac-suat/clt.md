time: 30
# Hình dung
Gieo một con xúc xắc: sáu mặt đều như nhau, hình phẳng lì. Gieo hai con rồi lấy trung bình: ở giữa bắt đầu nhô lên. Gieo mười con: thành **quả chuông**.
Chuyện lạ là bắt đầu từ hình gì cũng ra quả chuông. Thử đổi sang tổng thể rất lệch trong mô phỏng rồi tăng $n$.
@sim clt
# Bài giảng
### Thống kê là biến ngẫu nhiên
Lấy mẫu khác thì $\bar x$ khác. Vậy $\bar X$ có phân phối của riêng nó, gọi là **phân phối mẫu**. Toàn bộ suy luận thống kê đứng trên ý này.

### Định lý giới hạn trung tâm
$X_1,\dots,X_n$ độc lập, cùng phân phối, trung bình $\mu$, phương sai $\sigma^2$ hữu hạn. Khi $n$ lớn:
$$Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\approx N(0,1)$$
Bất kể $X$ có dáng gì. Thường $n\ge30$ là đủ. Nếu $X$ gần đối xứng thì vài số đã đủ. Nếu $X$ rất lệch thì cần nhiều hơn.

### Sai số chuẩn
$\dfrac\sigma{\sqrt n}$ đo độ dao động của $\bar X$. Căn bậc hai là tin buồn: muốn chính xác gấp đôi phải lấy mẫu gấp **bốn**.

### Phân biệt hai độ lệch
$\sigma$: từng người khác nhau bao nhiêu. $\dfrac\sigma{\sqrt n}$: các **trung bình** khác nhau bao nhiêu. Tăng $n$ không làm mọi người giống nhau hơn, chỉ làm trung bình ổn định hơn.

### Hiệu hai trung bình
$\bar X_1-\bar X_2$ có trung bình $\mu_1-\mu_2$, phương sai $\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}$.
# Công thức
- **Sai số chuẩn**: $\sigma_{\bar X}=\dfrac\sigma{\sqrt n}$, ước lượng bằng $\dfrac s{\sqrt n}$.
- **CLT**: $Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\to N(0,1)$.
- **Hai mẫu**: $Z=\dfrac{\bar X_1-\bar X_2-(\mu_1-\mu_2)}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}$.
# Ví dụ
**Đề.** Thời gian phục vụ một khách lệch phải, $\mu=4$ phút, $\sigma=3$ phút. Tính xác suất trung bình của 36 khách vượt 5 phút.

**Bước 1.** $n=36$ đủ lớn, dùng CLT dù số liệu lệch.

**Bước 2.** Sai số chuẩn: $\dfrac3{\sqrt{36}}=0.5$.

**Bước 3.** $z=\dfrac{5-4}{0.5}=2$. $P\approx1-0.977=0.023$.
# Ngoài đời
Một cuộc thăm dò hỏi 1000 người để đoán ý của 100 triệu người. Nghe vô lý, nhưng sai số chỉ phụ thuộc cỡ **mẫu**, không phụ thuộc cỡ dân số: $\sqrt{\dfrac{0.25}{1000}}\approx1.6\%$. Giống nếm canh: một thìa là đủ cho nồi to hay nồi nhỏ, miễn là đã **khuấy đều**, tức chọn ngẫu nhiên.
# Lỗi hay gặp
- Nghĩ CLT nói số liệu trở thành chuẩn. Chỉ **trung bình** trở thành chuẩn.
- Quên chia $\sqrt n$ khi hỏi về $\bar X$.
- Dùng CLT cho mẫu nhỏ từ tổng thể rất lệch.
- Tin mẫu lớn chữa được mẫu lấy sai cách.
# Câu hỏi
? 1 s=6|12|18|30 n=9|16|36|100
$\sigma=[[s]]$, $n=[[n]]$. Tính sai số chuẩn của $\bar X$.
= s/sqrt(n)
v: sqrt(n*s*s/(n*n))
k: $\sigma_{\bar X}=\dfrac\sigma{\sqrt n}$.
s: $\dfrac{[[s]]}{[[sqrt(n)]]}=[[s/sqrt(n)]]$.
? 1
Muốn sai số chuẩn giảm còn **một phần ba**, cỡ mẫu phải tăng mấy lần?
* 9 lần
- 3 lần
- 6 lần
- $\sqrt3$ lần
v: near(1/sqrt(9),1/3)
k: Sai số chuẩn tỉ lệ với $\dfrac1{\sqrt n}$.
s: $\sqrt{9}=3$.
? 2 m=50|100 s=10|15|20 n=36|49|64 k=1|1.5|2
Tổng thể có $\mu=[[m]]$, $\sigma=[[s]]$, dáng bất kỳ. Lấy $[[n]]$ số. Tính $P(\bar X>[[m+k*s/sqrt(n)]])$ (số đã làm tròn).
= 1-Phi(k)
v: 0.5-I(phi,0,k)
k: CLT: chuẩn hóa bằng $\dfrac\sigma{\sqrt n}$.
s: Sai số chuẩn $[[s/sqrt(n)]]$, $z=[[k]]$. $1-\Phi([[k]])\approx[[1-Phi(k)]]$.
? 2 s=5|8|12 n=25|64|100 d=1|2
$\sigma=[[s]]$, $n=[[n]]$. Tính xác suất $\bar X$ cách $\mu$ không quá $[[d]]$.
= 2*Phi(d*sqrt(n)/s)-1
v: I(phi,-d*sqrt(n)/s,d*sqrt(n)/s)
k: $P(|Z|\le z)=2\Phi(z)-1$.
s: $z=\dfrac{[[d]]}{[[s/sqrt(n)]]}=[[d*sqrt(n)/s]]$. $2\Phi(z)-1\approx[[2*Phi(d*sqrt(n)/s)-1]]$.
? 2 a=3|4|5 b=2|4|6 n=25|36 m=36|49 d=1|2
Hai tổng thể có cùng trung bình, $\sigma_1=[[a]]$, $\sigma_2=[[b]]$, $n_1=[[n]]$, $n_2=[[m]]$. Tính $P(\bar X_1-\bar X_2>[[d]])$.
= 1-Phi(d/sqrt(a*a/n+b*b/m))
v: Phi(-d/hypot(a/sqrt(n),b/sqrt(m)))
k: Phương sai của hiệu là tổng hai phương sai.
s: Sai số chuẩn $\sqrt{\dfrac{[[a*a]]}{[[n]]}+\dfrac{[[b*b]]}{[[m]]}}\approx[[sqrt(a*a/n+b*b/m)]]$. $z=[[d/sqrt(a*a/n+b*b/m)]]$, $P\approx[[1-Phi(d/sqrt(a*a/n+b*b/m))]]$.
? 2
Phát biểu nào đúng về định lý giới hạn trung tâm?
* Khi $n$ lớn, trung bình mẫu gần chuẩn, dù tổng thể không chuẩn
- Khi $n$ lớn, từng số liệu trở nên gần chuẩn
- Chỉ đúng khi tổng thể là chuẩn
- Cỡ dân số càng lớn thì cần mẫu càng lớn
k: CLT nói về $\bar X$, không nói về từng $X$.
s: Lấy thêm số liệu từ tổng thể lệch thì histogram của số liệu vẫn lệch.
? 3 s=10|20|30 d=1|2|3 p=0.95|0.99
$\sigma=[[s]]$. Cần cỡ mẫu nhỏ nhất bao nhiêu để $\bar X$ cách $\mu$ không quá $[[d]]$ với xác suất ít nhất $[[p]]$?
= ceil((PhiInv((1+p)/2)*s/d)**2)
v: range(1,7000).find(n=>2*Phi(d*sqrt(n)/s)-1>=p)
k: $\dfrac{d\sqrt n}\sigma\ge z$. Giải $n$ rồi làm tròn lên.
s: $z=[[PhiInv((1+p)/2)]]$. $n\ge\left(\dfrac{z\cdot[[s]]}{[[d]]}\right)^2\approx[[(PhiInv((1+p)/2)*s/d)**2]]$, làm tròn lên $[[ceil((PhiInv((1+p)/2)*s/d)**2)]]$.
