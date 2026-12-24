time: 30
# Hình dung
Tòa án: bị cáo **vô tội cho tới khi có đủ bằng chứng**. Kiểm định cũng vậy. Giả thuyết $H_0$ là "không có gì đặc biệt". Ta chỉ bác bỏ nó khi số liệu quá khó xảy ra nếu $H_0$ đúng. Không đủ bằng chứng thì tha, nhưng "tha" không có nghĩa là "chứng minh vô tội".
@sim power
# Bài giảng
### Hai giả thuyết
$H_0$: chưa có gì thay đổi, luôn chứa dấu bằng. $H_1$: điều ta nghi ngờ. $H_1$ một phía hay hai phía phải quyết định **trước** khi xem số liệu.

### Hai kiểu sai
| | $H_0$ đúng | $H_0$ sai |
|---|---|---|
| Bác bỏ $H_0$ | Sai loại I ($\alpha$): kết án oan | Đúng |
| Không bác bỏ | Đúng | Sai loại II ($\beta$): bỏ lọt |

Giảm $\alpha$ thì $\beta$ tăng, nếu giữ nguyên $n$. Muốn giảm cả hai phải tăng cỡ mẫu.

### Giá trị p
Xác suất thấy số liệu **ít nhất bất thường như vậy**, nếu $H_0$ đúng. Nhỏ hơn $\alpha$ thì bác bỏ. P nhỏ nghĩa là "nếu vô tội thì chuyện này lạ lắm".

### Giá trị p KHÔNG phải
- Không phải xác suất $H_0$ đúng.
- Không cho biết hiệu ứng **lớn** hay nhỏ. Mẫu khổng lồ làm một khác biệt vô nghĩa cũng có p nhỏ.

### Lực kiểm định
$1-\beta$: xác suất phát hiện được khi hiệu ứng có thật. Thường muốn ít nhất 0.8.

### Liên hệ với khoảng tin cậy
Bác bỏ $\mu=\mu_0$ ở mức 5% đúng khi $\mu_0$ nằm **ngoài** khoảng tin cậy 95%.
# Công thức
- **Sai loại I**: $\alpha=P(\text{bác bỏ }H_0\mid H_0\text{ đúng})$; **loại II**: $\beta=P(\text{không bác bỏ}\mid H_0\text{ sai})$.
  ~ Phiên tòa. Kết tội người vô tội là sai loại I. Thả người có tội là sai loại II. Khắt khe với lỗi này thì dễ mắc lỗi kia.
  > H_0\text{ đúng} | bị cáo thật sự vô tội
  > \text{bác bỏ }H_0 | tòa kết tội
  > \text{không bác bỏ} | tòa thả
  + c=1.645[0.5..3/0.05]
  = \alpha=[[1-Phi(c)]],\quad\beta=[[Phi(c-2.5)]] | dời vạch xử sang phải thì $\alpha$ giảm, $\beta$ tăng
  # -4..6.5 0..0.45 [z|]: area exp(-x*x/2)/sqrt(2*pi), c, 4 @1; area exp(-((x-2.5)**2)/2)/sqrt(2*pi), -1.5, c @2; curve exp(-x*x/2)/sqrt(2*pi) @1; curve exp(-((x-2.5)**2)/2)/sqrt(2*pi) @2; line c,0,c,0.43
- **Lực**: $1-\beta$.
  ~ Khả năng bắt đúng kẻ có tội. Kính lúp càng tốt, tức là mẫu càng lớn, thì càng dễ bắt.
  > \beta | bỏ sót
  > 1 | trừ khỏi chắc chắn
  + d=0.5[0..1.5/0.1] n=25[4..100]
  = 1-\beta=[[1-Phi(1.645-d*sqrt(n))]] | lệch thật $[[d]]\sigma$, đo $[[n]]$ lần, $\alpha=0.05$ một phía
  # 0..1.5 0..1.1 [độ lệch|lực]: curve 1-Phi(1.645-x*sqrt(n)); dot d,1-Phi(1.645-d*sqrt(n)) @1
- **p hai phía với $z_0$**: $2[1-\Phi(|z_0|)]$; một phía: $1-\Phi(z_0)$ hoặc $\Phi(z_0)$.
  ~ Nếu người ta thật sự vô tội thì có bao nhiêu khả năng bằng chứng vẫn xấu cỡ này? Rất nhỏ thì khó mà tin là vô tội.
  > |z_0| | bằng chứng cách mức bình thường bao xa
  > \Phi | phần bình thường hơn thế
  > 2 | lệch bên nào cũng tính
  + z=2.1[0..4/0.05]
  = 2(1-[[Phi(z)]])=[[2*(1-Phi(z))]] | giá trị $p$; dưới 0.05 thì thường bác bỏ
  # -4..4 0..0.45 [z|]: area exp(-x*x/2)/sqrt(2*pi), z, 4 @3; area exp(-x*x/2)/sqrt(2*pi), -4, -z @3; curve exp(-x*x/2)/sqrt(2*pi)
# Ví dụ
**Đề.** Nhà sản xuất nói tốc độ cháy trung bình là 50 cm/s, $\sigma=2.5$. Mẫu 10 cho $\bar x=51.6$. Kiểm định hai phía ở mức 5%.

**Bước 1.** $H_0:\mu=50$, $H_1:\mu\ne50$.

**Bước 2.** $z_0=\dfrac{51.6-50}{2.5/\sqrt{10}}=2.02$.

**Bước 3.** $p=2(1-0.9783)=0.043<0.05$. Bác bỏ $H_0$, nhưng chỉ vừa đủ. Nên đo thêm.
# Ngoài đời
Máy dò khói đặt nhạy quá: kêu mỗi khi nướng cá (sai loại I). Đặt lì quá: cháy thật mà im (sai loại II). Nhà sản xuất chọn nhạy, vì kêu nhầm chỉ phiền, còn im lặng thì chết người. Chọn $\alpha$ là cân nhắc **cái giá** của hai kiểu sai, không phải luật trời bắt buộc 0.05.
# Lỗi hay gặp
- Nói "chấp nhận $H_0$" hay "đã chứng minh $H_0$". Chỉ được nói "chưa đủ bằng chứng để bác bỏ".
- Hiểu $p=0.03$ là "3% khả năng $H_0$ đúng".
- Xem số liệu rồi mới chọn một phía.
- Thử 20 giả thuyết rồi chỉ báo cáo cái có $p<0.05$. Trung bình có một cái như vậy do may rủi.
# Câu hỏi
? 1 z=1.2|1.65|1.96|2.1|2.5|2.8
Kiểm định hai phía cho $z_0=[[z]]$. Tính giá trị p.
= 2*(1-Phi(z))
v: 1-I(phi,-z,z)
k: $p=2[1-\Phi(|z_0|)]$.
s: $2(1-[[Phi(z)]])\approx[[2*(1-Phi(z))]]$. [[2*(1-Phi(z))<0.05?"Nhỏ hơn 0.05: bác bỏ.":"Lớn hơn 0.05: chưa bác bỏ."]]
? 1
$p=0.03$ nghĩa là gì?
* Nếu $H_0$ đúng, chỉ 3% số mẫu cho kết quả lệch ít nhất như vậy
- Có 3% khả năng $H_0$ đúng
- Có 97% khả năng $H_1$ đúng
- Hiệu ứng lớn 3%
k: p là xác suất của số liệu khi giả sử $H_0$, không phải xác suất của $H_0$.
s: Muốn có xác suất của $H_0$ phải dùng Bayes và biết niềm tin trước đó.
? 2 m=50|100 s=5|10 n=16|25 k=1.5|2
$\mu_0=[[m]]$, $\sigma=[[s]]$, $n=[[n]]$. Bác bỏ $H_0$ khi $\bar x>[[m+k*s/sqrt(n)]]$. Tính $\alpha$.
= 1-Phi(k)
v: Phi((m-(m+k*s/sqrt(n)))/(s/sqrt(n)))
k: $\alpha=P(\text{bác bỏ}|\mu=\mu_0)$.
s: $z=\dfrac{[[k*s/sqrt(n)]]}{[[s/sqrt(n)]]}=[[k]]$. $\alpha=1-\Phi([[k]])\approx[[1-Phi(k)]]$.
? 2 n=16|25|36 d=0.4|0.5|0.6
Kiểm định một phía $\alpha=0.05$ với $z_{0.05}=1.645$. Trung bình thật lệch $[[d]]\sigma$, $n=[[n]]$. Tính lực kiểm định.
= 1-Phi(PhiInv(0.95)-d*sqrt(n))
v: I(x=>phi(x-d*sqrt(n)),PhiInv(0.95),inf)
k: Khi $H_1$ đúng, $Z$ có trung bình $\delta\sqrt n$ với $\delta$ là độ lệch theo $\sigma$.
s: $1-\Phi(1.645-[[d*sqrt(n)]])\approx[[1-Phi(PhiInv(0.95)-d*sqrt(n))]]$.
? 2 k=5|10|20
Thử $[[k]]$ giả thuyết độc lập, mọi $H_0$ đều đúng, mỗi cái ở mức $0.05$. Xác suất có **ít nhất một** kết luận oan là bao nhiêu?
= 1-0.95**k
v: 1-binom(0,k,0.05)
k: Phần bù của "không oan lần nào".
s: $1-0.95^{[[k]]}\approx[[1-0.95**k]]$.
? 2
Giữ nguyên $n$, giảm $\alpha$ từ 0.05 xuống 0.01 thì
* $\beta$ tăng
- $\beta$ giảm
- $\beta$ không đổi
- lực kiểm định tăng
v: Phi(PhiInv(0.99)-2)>Phi(PhiInv(0.95)-2)
k: Đòi bằng chứng mạnh hơn thì dễ bỏ lọt hơn.
s: Ngưỡng bác bỏ dời ra xa, vùng không bác bỏ rộng thêm.
? 3 n=10|15|20 c=8|9|10|11
Đồng xu cân? Tung $[[n]]$ lần, bác bỏ "cân" nếu có ít nhất $[[c]]$ mặt ngửa. Tính $\alpha$.
if: c<=n&&c>n/2
= S(k=>binom(k,n,0.5),c,n)
v: S(k=>C(n,k),c,n)/2**n
k: Cộng xác suất nhị thức với $p=0.5$.
s: $\displaystyle\sum_{k=[[c]]}^{[[n]]}\binom{[[n]]}k0.5^{[[n]]}\approx[[S(k=>binom(k,n,0.5),c,n)]]$.
