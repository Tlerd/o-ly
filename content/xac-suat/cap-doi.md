time: 20
# Hình dung
Thử giày mới có làm chạy nhanh hơn không. Cách dở: 10 người đi giày cũ, 10 người **khác** đi giày mới. Người nhanh người chậm khác nhau quá, che mất hiệu quả của giày. Cách hay: **mỗi người chạy cả hai đôi**, chỉ xét hiệu của chính người đó. Người nhanh hay chậm bị triệt tiêu.
@sim scatter {"r":0.9,"title":"Hai lần đo trên cùng một người đi cùng nhau: tương quan cao"}
# Bài giảng
### Biến hai mẫu thành một
Mỗi cặp lấy hiệu $d_j=x_{1j}-x_{2j}$. Rồi làm kiểm định $t$ **một mẫu** trên các hiệu, với $H_0:\mu_D=0$.

### Vì sao mạnh hơn
$$V(\bar D)=\frac{\sigma_1^2+\sigma_2^2-2\sigma_{12}}n$$
Hai số đo trong cặp đi cùng nhau thì hiệp phương sai dương, phần trừ đi lớn. Nhiễu giữa các người biến mất.

### Cái giá
Bậc tự do giảm từ $2n-2$ còn $n-1$. Nếu trong cặp không tương quan thì ghép cặp chỉ thiệt. Vì vậy ghép cặp khi các đối tượng **khác nhau nhiều**.

### Nhận ra bài toán cặp
Trước và sau trên cùng người. Mắt trái và mắt phải. Hai thiết bị đo cùng mẫu. Hai loại phân bón trên cùng thửa. Dấu hiệu: xáo thứ tự một cột thì mất thông tin.

### Vẫn cần ngẫu nhiên
Tung đồng xu để chọn đôi giày chạy trước. Không thì lượt sau chậm chỉ vì mệt.
# Công thức
- **Thống kê**: $t_0=\dfrac{\bar d}{s_D/\sqrt n}$, $n-1$ bậc, $n$ là số **cặp**.
  ~ Cân trước và sau khi ăn kiêng, trên cùng một người. Chỉ nhìn hiệu của từng người thì chuyện ai mập ai ốm sẵn không còn làm rối.
  > \bar d | trung bình mỗi người giảm bao nhiêu
  > s_D | các hiệu tản cỡ nào
  > \sqrt n | số người, không phải số lần cân
  + d=1.5[0..5/0.1] s=2[0.5..5/0.5] n=16[4..50]
  = t_0=\frac{[[d]]}{[[s]]/\sqrt{[[n]]}}=[[d/(s/sqrt(n))]] | $[[n-1]]$ bậc
- **Khoảng tin cậy**: $\bar d\pm t_{\alpha/2,n-1}\dfrac{s_D}{\sqrt n}$.
  ~ Mỗi người giảm trung bình bao nhiêu ký? Giăng lưới quanh hiệu trung bình.
  > \bar d | tâm lưới
  > t_{\alpha/2,n-1} | muốn chắc cỡ nào
  > \dfrac{s_D}{\sqrt n} | mức lệch thường gặp
  + d=1.5[0..5/0.1] s=2[0.5..5/0.5] n=16[4..50]
  = [[d]]\pm[[tinv(0.975,n-1)*s/sqrt(n)]]=([[d-tinv(0.975,n-1)*s/sqrt(n)]];\ [[d+tinv(0.975,n-1)*s/sqrt(n)]]) | ký, tin cậy 95%
- **Phương sai của hiệu**: $\sigma_D^2=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2$.
  ~ Người nặng trước thì sau cũng nặng: hai lần cân đi cùng nhau. Lấy hiệu thì phần đi cùng tự hủy, còn lại rất ít nhiễu.
  > 2\rho\sigma_1\sigma_2 | phần đi cùng nhau, được trừ bớt
  > \sigma_1^2+\sigma_2^2 | nếu không ghép cặp thì phải chịu cả
  + r=0.9[-1..1/0.1]
  = 100+100-2\cdot[[r]]\cdot100=[[200-200*r]] | $\sigma_1=\sigma_2=10$; $\rho$ càng cao càng lợi
  # -1..1 0..420 [ρ|phương sai hiệu]: curve 200-200*x; dot r,200-200*r @1
# Ví dụ
**Đề.** Chín dầm cầu, đo độ bền bằng hai phương pháp. $\bar d=0.2769$, $s_D=0.1350$. Hai phương pháp có khác nhau không?

**Bước 1.** Cùng dầm nên theo cặp, $n=9$.

**Bước 2.** $t_0=\dfrac{0.2769}{0.1350/3}=6.15$.

**Bước 3.** $t_{0.025,8}=2.306$. Bác bỏ mạnh: hai phương pháp cho kết quả khác nhau.
# Ngoài đời
Thử kem chống nắng: bôi loại A lên tay trái, loại B lên tay phải của **cùng** một người, chọn tay bằng cách tung đồng xu. Da mỗi người bắt nắng khác nhau rất nhiều, nhưng hai tay của một người thì gần giống. 20 người thử theo cặp cho kết quả rõ bằng cả trăm người chia hai nhóm.
# Lỗi hay gặp
- Dùng kiểm định hai mẫu độc lập cho số liệu theo cặp.
- Lấy $n$ là tổng số lần đo thay vì số cặp.
- Trộn dấu: lúc lấy trước trừ sau, lúc sau trừ trước.
- Quên ngẫu nhiên hóa thứ tự.
# Câu hỏi
? 1 a=1..3 b=2..5 c=-1..1 d=3..6
Bốn hiệu theo cặp: $[[a]],[[b]],[[c]],[[d]]$. Tính $\bar d$ và $t_0$.
= mean([a,b,c,d]) ; mean([a,b,c,d])/(sd([a,b,c,d])/2)
l: $\bar d$ ; $t_0$
v: (q=>[(a+b+c+d)/4,(a+b+c+d)/2/sqrt((q-(a+b+c+d)**2/4)/3)])(a*a+b*b+c*c+d*d)
k: Kiểm định $t$ một mẫu trên các hiệu.
s: $\bar d=[[mean([a,b,c,d])]]$, $s_D=[[sd([a,b,c,d])]]$, $t_0=\dfrac{\bar d}{s_D/2}\approx[[mean([a,b,c,d])/(sd([a,b,c,d])/2)]]$.
? 1
Tình huống nào là số liệu theo cặp?
* Huyết áp của 20 người trước và sau khi uống thuốc
- Điểm của 20 học sinh lớp A và 20 học sinh lớp B
- Lương của 30 nam và 30 nữ chọn ngẫu nhiên
- Tuổi thọ của 10 pin hãng X và 10 pin hãng Y
k: Mỗi số ở cột này có một "bạn đời" ở cột kia.
s: Trước và sau của cùng một người ghép với nhau.
? 2 d=1..4 s=2..6 n=9|16|25
$n=[[n]]$ cặp, $\bar d=[[d]]$, $s_D=[[s]]$. Tìm khoảng tin cậy 95% cho $\mu_D$.
= d-tinv(0.975,n-1)*s/sqrt(n) ; d+tinv(0.975,n-1)*s/sqrt(n)
l: cận dưới ; cận trên
v: [0.975,0.025].map(q=>root(x=>tcdf((d-x)*sqrt(n)/s,n-1)-q,-30,30.1))
k: $\bar d\pm t_{\alpha/2,n-1}\frac{s_D}{\sqrt n}$.
s: $t=[[tinv(0.975,n-1)]]$, sai số $[[tinv(0.975,n-1)*s/sqrt(n)]]$.
? 2 s=5|10 r=0.5|0.8|0.9
Hai lần đo cùng $\sigma=[[s]]$, tương quan $\rho=[[r]]$. Tính độ lệch chuẩn của hiệu $D$.
= s*sqrt(2*(1-r))
v: sqrt(dot([1,-1],mv([[s*s,r*s*s],[r*s*s,s*s]],[1,-1])))
k: $\sigma_D^2=\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2$.
s: $\sqrt{2\cdot[[s*s]](1-[[r]])}\approx[[s*sqrt(2*(1-r))]]$. Không ghép cặp thì là $[[s*sqrt(2)]]$.
? 2 r=0.5|0.75|0.8|0.9
Tương quan trong cặp là $[[r]]$, hai phương sai bằng nhau. Ghép cặp làm phương sai của $\bar D$ nhỏ đi bao nhiêu lần so với hai mẫu độc lập cùng cỡ?
= 1/(1-r)
v: 2/dot([1,-1],mv([[1,r],[r,1]],[1,-1]))
k: So $2\sigma^2$ với $2\sigma^2(1-\rho)$.
s: $\dfrac1{1-[[r]]}=[[1/(1-r)]]$ lần: như có thêm từng đó lần số liệu.
? 2
Khi nào ghép cặp **không** có lợi?
* Khi hai số đo trong cặp gần như không tương quan
- Khi các đối tượng rất khác nhau
- Khi đo cùng một người hai lần
- Khi số liệu gần chuẩn
k: Lợi ích đến từ hiệp phương sai dương.
s: Không tương quan thì phương sai không giảm mà mất $n-1$ bậc tự do.
? 3 s=4|6|8 r=0.75|0.875 d=1|2
Mỗi lần đo có $\sigma=[[s]]$, tương quan $[[r]]$. Kiểm định hai phía $\alpha=0.05$, lực 0.9, hiệu cần phát hiện $[[d]]$. Cần bao nhiêu cặp (xấp xỉ $z$)?
= ceil((PhiInv(0.975)+PhiInv(0.9))**2*2*s*s*(1-r)/d/d)
v: range(1,2000).find(n=>Phi(d*sqrt(n)/(s*sqrt(2-2*r))-PhiInv(0.975))>=0.9)
k: Dùng $\sigma_D^2=2\sigma^2(1-\rho)$ trong công thức cỡ mẫu một mẫu.
s: $\sigma_D^2=[[2*s*s*(1-r)]]$. $\dfrac{(1.96+1.282)^2\cdot[[2*s*s*(1-r)]]}{[[d*d]]}$, làm tròn lên $[[ceil((PhiInv(0.975)+PhiInv(0.9))**2*2*s*s*(1-r)/d/d)]]$.
