time: 20
# Hình dung
Số liệu có một con số khổng lồ, hoặc chỉ là thứ hạng "nhất, nhì, ba". Kiểm định $t$ lung lay. Giải pháp: quên con số đi, chỉ giữ **dấu** (trên hay dưới) hoặc **thứ hạng**. Một tỉ phú hay một triệu phú thì cũng chỉ là "người đứng đầu".
@sim histogram {"title":"Kéo số cuối ra xa: thứ hạng của nó không đổi"}
# Bài giảng
### Kiểm định dấu
$H_0$: trung vị là $\tilde\mu_0$. Nếu đúng, mỗi số có 50% nằm trên. Đếm số dấu cộng $R^+$: đó là nhị thức với $p=0.5$, như tung đồng xu. Số bằng đúng $\tilde\mu_0$ thì bỏ ra. Không giả thiết gì về dáng phân phối.

### Hạng có dấu Wilcoxon
Kiểm định dấu lãng phí: lệch 0.1 và lệch 100 như nhau. Wilcoxon thêm **độ lớn**:
1. Tính hiệu $x_i-\tilde\mu_0$.
2. Xếp hạng theo trị tuyệt đối, nhỏ nhất hạng 1.
3. Cộng hạng của các hiệu dương ($W^+$) và âm ($W^-$).

$H_0$ đúng thì hai tổng gần bằng nhau. Cần phân phối đối xứng.

### Chọn gì
Số liệu gần chuẩn: $t$ mạnh nhất. Đối xứng, đuôi dày: Wilcoxon, mất rất ít lực so với $t$ ngay cả khi số liệu chuẩn thật. Lệch mạnh hoặc chỉ có thứ bậc: kiểm định dấu.
# Công thức
- **Dấu**: $R^+\sim B(n,\frac12)$; $p=2P(R\le\min(R^+,R^-))$ (hai phía).
  ~ Không cần biết hơn bao nhiêu, chỉ đếm ai hơn. Nếu hai loại trà ngon như nhau thì giống tung đồng xu.
  > R^+ | số người thấy loại A ngon hơn
  > B(n,\frac12) | tung $n$ đồng xu
  > \min(R^+,R^-) | bên ít phiếu hơn
  + n=12[6..30] r=2[0..6]
  = p=2\cdot[[range(0,Math.min(r,floor(n/2))).reduce((s,k)=>s+binom(k,n,0.5),0)]]=[[Math.min(1,2*range(0,Math.min(r,floor(n/2))).reduce((s,k)=>s+binom(k,n,0.5),0))]] | bên ít phiếu có $[[r]]$ trong $[[n]]$ phiếu
- **Wilcoxon**: $W^++W^-=\dfrac{n(n+1)}2$.
  ~ Xếp hạng độ lệch từ nhỏ tới lớn: 1, 2, 3 tới $n$. Phe hơn và phe kém chia nhau các hạng, cộng lại không đổi.
  > W^+ | tổng hạng của phe hơn
  > W^- | tổng hạng của phe kém
  > \dfrac{n(n+1)}2 | tổng $1+2+\dots+n$
  + n=8[4..15] w=6[0..10]
  = [[w]]+[[n*(n+1)/2-w]]=[[n*(n+1)/2]] | một phe quá ít thì đáng nghi
- **Mẫu lớn** ($n>20$): $\mu_W=\dfrac{n(n+1)}4$, $\sigma_W^2=\dfrac{n(n+1)(2n+1)}{24}$.
  ~ Nếu không ai hơn ai thì mỗi phe được một nửa tổng hạng. Nhiều người thì hình chuông lo phần còn lại.
  > \dfrac{n(n+1)}4 | một nửa tổng hạng
  > \dfrac{n(n+1)(2n+1)}{24} | độ tản quanh mức đó
  + n=25[20..60] w=100[50..200/5]
  = \mu=[[n*(n+1)/4]],\ \sigma=[[sqrt(n*(n+1)*(2*n+1)/24)]] | khi không ai hơn ai
  = z=[[(w-n*(n+1)/4)/sqrt(n*(n+1)*(2*n+1)/24)]] | với $W=[[w]]$
- **Dấu, mẫu lớn**: $z_0=\dfrac{R^+-0.5n}{0.5\sqrt n}$.
  ~ Tung 100 đồng xu mong 50 ngửa, thường lệch 5. Số phiếu cũng vậy.
  > 0.5n | mong đợi một nửa
  > 0.5\sqrt n | mức lệch thường gặp
  + r=62[30..70] n=100[80..140/10]
  = z_0=\frac{[[r]]-[[n/2]]}{[[sqrt(n)/2]]}=[[(r-n/2)/(sqrt(n)/2)]] | quá 2 là khó do hên xui
# Ví dụ
**Đề.** 20 mẫu thép, 14 mẫu bền hơn 2000, 6 mẫu thấp hơn. Kiểm định trung vị bằng 2000, hai phía.

**Bước 1.** $R^+=14$, $R^-=6$.

**Bước 2.** $p=2P(R\le6)$ với $B(20,0.5)$: $2\cdot0.0577=0.115$.

**Bước 3.** Lớn hơn 0.05: chưa đủ bằng chứng trung vị khác 2000.
# Ngoài đời
Thi nếm trà: 12 khách, mỗi người thử hai loại và nói thích loại nào. Không ai cho được con số "ngon hơn 3.7 điểm" đáng tin. Nhưng đếm 10 trên 12 người thích trà mới là đủ: xác suất do may rủi (hai phía) là khoảng 0.039. Dấu cộng và trừ là toàn bộ số liệu cần có.
# Lỗi hay gặp
- Giữ lại các hiệu bằng 0. Phải bỏ và giảm $n$.
- Xếp hạng theo giá trị có dấu thay vì trị tuyệt đối.
- Hạng bằng nhau mà không lấy hạng trung bình.
- Dùng phi tham số cho mọi thứ "cho chắc". Khi số liệu chuẩn, kiểm định dấu bỏ phí hơn một phần ba thông tin.
# Câu hỏi
? 1 n=8|10|12 k=0..3
$[[n]]$ số khác trung vị giả định, có $[[k]]$ số nằm dưới. Tính giá trị p hai phía của kiểm định dấu.
= 2*S(i=>binom(i,n,0.5),0,k)
v: S(i=>C(n,i),0,k)/2**(n-1)
k: $p=2P(R\le\min)$ với $B(n,0.5)$.
s: $2\displaystyle\sum_{i=0}^{[[k]]}\binom{[[n]]}i0.5^{[[n]]}\approx[[2*S(i=>binom(i,n,0.5),0,k)]]$.
? 1 n=8..20 w=10..30
Wilcoxon với $n=[[n]]$, $W^-=[[w]]$. Tính $W^+$.
= n*(n+1)/2-w
v: S(i=>i,1,n)-w
k: Tổng mọi hạng là $\frac{n(n+1)}2$.
s: $[[n*(n+1)/2]]-[[w]]=[[n*(n+1)/2-w]]$.
? 2 a=1..3 b=4..6 c=7..9 d=10..14
Các hiệu là $-[[a]],\ [[b]],\ -[[c]],\ [[d]]$. Tính $W^+$ và $W^-$.
= 6 ; 4
l: $W^+$ ; $W^-$
v: (h=>[1,-1].map(q=>S(i=>h[i]*q>0?h.filter(t=>abs(t)<=abs(h[i])).length:0,0,3)))([-a,b,-c,d])
k: Xếp hạng theo trị tuyệt đối.
s: Hạng: $[[a]]\to1$, $[[b]]\to2$, $[[c]]\to3$, $[[d]]\to4$. Dương: $2+4=6$. Âm: $1+3=4$.
? 2 n=25|30|40 w=1.5|2|2.5 W:=round(n*(n+1)/4+w*sqrt(n*(n+1)*(2*n+1)/24))
$n=[[n]]$, $W^+=[[W]]$. Tính $z_0$ theo xấp xỉ chuẩn.
= (W-n*(n+1)/4)/sqrt(n*(n+1)*(2*n+1)/24)
v: (W-S(i=>i/2,1,n))/sqrt(S(i=>i*i/4,1,n))
k: $\mu_W=\frac{n(n+1)}4$, $\sigma_W^2=\frac{n(n+1)(2n+1)}{24}$.
s: $\mu_W=[[n*(n+1)/4]]$, $\sigma_W\approx[[sqrt(n*(n+1)*(2*n+1)/24)]]$. $z_0\approx[[(W-n*(n+1)/4)/sqrt(n*(n+1)*(2*n+1)/24)]]$.
? 2 n=36|64|100 k=3|5|8
Kiểm định dấu, $n=[[n]]$, $R^+=[[n/2+k]]$. Tính $z_0$.
= 2*k/sqrt(n)
v: (n/2+k-n*0.5)/sqrt(n*0.5*0.5)
k: $z_0=\dfrac{R^+-0.5n}{0.5\sqrt n}$.
s: $\dfrac{[[k]]}{[[0.5*sqrt(n)]]}=[[2*k/sqrt(n)]]$.
? 2
Số liệu lệch rất mạnh, có vài số cực lớn, $n=12$. Kiểm định nào về trung tâm là hợp lý nhất?
* Kiểm định dấu cho trung vị
- Kiểm định $t$
- Kiểm định $z$
- Kiểm định khi bình phương cho phương sai
k: Wilcoxon cần đối xứng, $t$ cần gần chuẩn.
s: Kiểm định dấu chỉ cần các quan sát độc lập.
? 3 n=5..9
Mọi hiệu đều dương. Giá trị p hai phía của kiểm định hạng có dấu Wilcoxon với $n=[[n]]$ là bao nhiêu?
= 2/2**n
v: 2*binom(n,n,0.5)
k: Dưới $H_0$, mỗi hạng mang dấu cộng hoặc trừ với xác suất bằng nhau.
s: Có $2^{[[n]]}=[[2**n]]$ cách gán dấu, hai cách cực đoan nhất. $p=\dfrac2{[[2**n]]}\approx[[2/2**n]]$.
