time: 20
# Hình dung
So bốn loại lốp trên bốn chiếc xe. Cách dở: mỗi xe đi một loại lốp, vậy lốp mòn do lốp hay do tài xế phóng ẩu? Cách hay: **mỗi xe lắp đủ cả bốn loại**, một bánh một loại. Tài xế ẩu làm cả bốn lốp mòn như nhau, nên so trong từng xe là công bằng. Mỗi xe là một **khối**.
@sim anova {"s":2.2,"title":"Nhiễu lớn che mất khác biệt: khối giúp bỏ bớt nhiễu"}
# Bài giảng
### Khối hoàn toàn ngẫu nhiên
$a$ nghiệm thức, $b$ khối, mỗi khối thử đủ mọi nghiệm thức một lần, thứ tự trong khối ngẫu nhiên. Đây là kiểm định theo cặp mở rộng cho nhiều nhóm.
$$SS_T=SS_{nghiệm thức}+SS_{khối}+SS_E$$
Phần dao động do khối được **rút ra khỏi** sai số, nên $MS_E$ nhỏ và $F_0$ lớn.

### Bậc tự do
$a-1$, $b-1$, và sai số $(a-1)(b-1)$.

### Khi nào chia khối
Khi biết trước một nguồn nhiễu mình không quan tâm nhưng không tránh được: ngày, máy, lô nguyên liệu, người. Câu của dân thí nghiệm: "chia khối những gì chia được, ngẫu nhiên hóa phần còn lại".

### Hiệu ứng ngẫu nhiên
Nếu các nhóm (ví dụ 4 máy dệt) chỉ là mẫu bốc từ hàng trăm máy, ta không hỏi "máy 1 khác máy 2 không", mà hỏi "các máy nói chung **dao động** bao nhiêu". Ước lượng hai thành phần:
$$\hat\sigma^2=MS_E,\qquad\hat\sigma_\tau^2=\frac{MS_{nhóm}-MS_E}n$$
Cho biết nên sửa sự khác nhau giữa máy, hay dao động trong từng máy.
# Công thức
- **Khối**: $SS_{khối}=a\sum(\bar y_{.j}-\bar y_{..})^2$; $F_0=\dfrac{MS_{nghiệm thức}}{MS_E}$, bậc $a-1,\ (a-1)(b-1)$.
  ~ Thử 4 loại bột giặt, mỗi chiếc áo cắt làm 4 mảnh. Áo nào bẩn sẵn thì bẩn cho cả 4 loại, nên trừ được phần do áo ra.
  > \bar y_{.j}-\bar y_{..} | áo này bẩn hơn các áo khác bao nhiêu
  > MS_{nghiệm thức} | chênh giữa các loại bột
  > MS_E | nhiễu còn lại sau khi đã trừ phần do áo
  + T=30[5..60/5] B=60[0..80/5] a=4[3..5]
  = \text{không tách áo: nhiễu}=\frac{[[B]]+20}{[[a*4]]}=[[(B+20)/(a*4)]] | phần do áo lẫn vào nhiễu
  = \text{có tách: nhiễu}=\frac{20}{[[(a-1)*4]]}=[[20/((a-1)*4)]] | 5 chiếc áo, sạch hơn hẳn
- **Thành phần phương sai**: $\hat\sigma_\tau^2=\dfrac{MS_{nhóm}-MS_E}n$, tổng $V(Y)=\sigma_\tau^2+\sigma^2$.
  ~ Vải lấy từ nhiều máy dệt. Vải khác nhau vì máy khác nhau, hay vì ngay trong một máy cũng thất thường? Tách được hai phần đó.
  > MS_{nhóm}-MS_E | phần dư ra do khác máy
  > \sigma_\tau^2 | thất thường giữa các máy
  > n | số mẫu mỗi máy
  + g=30[5..60] e=5[1..5] n=4[2..10]
  = \hat\sigma_\tau^2=\frac{[[g]]-[[e]]}{[[n]]}=[[(g-e)/n]] | do khác máy
  = \frac{[[(g-e)/n]]}{[[(g-e)/n+e]]}=[[(g-e)/n/((g-e)/n+e)*100]]\% | phần của máy trong tổng thất thường
# Ví dụ
**Đề.** 4 hóa chất thử trên 5 mẫu vải (khối). $SS_{hóa chất}=18.04$, $SS_{khối}=6.69$, $SS_E=0.96$. Kiểm định.

**Bước 1.** Bậc 3, 4, 12. $MS_{hóa chất}=6.01$, $MS_E=0.08$.

**Bước 2.** $F_0=75.1$, bác bỏ mạnh.

**Bước 3.** Nếu quên khối: $SS_E=7.65$ với 16 bậc, $MS_E=0.48$, $F_0=12.6$. Vẫn bác bỏ, nhưng yếu hơn sáu lần.
# Ngoài đời
Cuộc thi nếm cà phê: mỗi giám khảo nếm **đủ** mọi loại, theo thứ tự ngẫu nhiên. Giám khảo khó tính cho mọi loại điểm thấp, giám khảo dễ cho cao. Mỗi giám khảo là một khối. Nếu chia mỗi người chỉ nếm một loại, loại cà phê gặp phải giám khảo khó tính sẽ thua oan.
# Lỗi hay gặp
- Có khối trong thí nghiệm nhưng phân tích như không có.
- Ngẫu nhiên hóa toàn bộ thay vì ngẫu nhiên hóa **trong từng khối**.
- Lấy bậc sai số $a(b-1)$. Có khối thì là $(a-1)(b-1)$.
- $\hat\sigma_\tau^2$ ra âm: coi bằng 0, tức các nhóm không khác nhau thấy được.
# Câu hỏi
? 1 a=3..6 b=3..6
$[[a]]$ nghiệm thức, $[[b]]$ khối. Bậc tự do của sai số là bao nhiêu?
= (a-1)*(b-1)
v: a*b-1-(a-1)-(b-1)
k: $(a-1)(b-1)$.
s: $[[a-1]]\cdot[[b-1]]=[[(a-1)*(b-1)]]$.
? 1 r=20..60 k=10..40 e=5..20
$SS_T=[[r+k+e]]$, $SS_{nghiệm thức}=[[r]]$, $SS_{khối}=[[k]]$. Tính $SS_E$.
= e
v: (r+k+e)-r-k
k: $SS_T=SS_{nghiệm thức}+SS_{khối}+SS_E$.
s: $[[r+k+e]]-[[r]]-[[k]]=[[e]]$.
? 2 a=3|4 b=5|6 r=20..60 e=8..20
$a=[[a]]$ nghiệm thức, $b=[[b]]$ khối, $SS_{nghiệm thức}=[[r]]$, $SS_E=[[e]]$. Tính $F_0$.
= (r/(a-1))/(e/((a-1)*(b-1)))
v: r*(b-1)/e
k: $F_0=\dfrac{MS_{nghiệm thức}}{MS_E}$.
s: $\dfrac{[[r/(a-1)]]}{[[e/((a-1)*(b-1))]]}\approx[[r*(b-1)/e]]$.
? 2 m=20..60 e=2..10 n=4|5|8
Hiệu ứng ngẫu nhiên: $MS_{nhóm}=[[m]]$, $MS_E=[[e]]$, mỗi nhóm $[[n]]$ số. Tính $\hat\sigma_\tau^2$ và phần trăm tổng phương sai do nhóm.
= (m-e)/n ; 100*(m-e)/(m-e+n*e)
l: $\hat\sigma_\tau^2$ ; phần trăm
v: (t=>[t,100*t/(t+e)])(root(t=>e+n*t-m,0,99))
k: $E(MS_{nhóm})=\sigma^2+n\sigma_\tau^2$.
s: $\dfrac{[[m]]-[[e]]}{[[n]]}=[[(m-e)/n]]$. Tổng $[[(m-e)/n+e]]$, phần do nhóm $\approx[[100*(m-e)/(m-e+n*e)]]\%$.
? 2 a=3|4 b=4|5 r=30..60 k=40..80 e=6..12
$a=[[a]]$, $b=[[b]]$, $SS_{nghiệm thức}=[[r]]$, $SS_{khối}=[[k]]$, $SS_E=[[e]]$. Nếu **quên** khối, $F_0$ sẽ là bao nhiêu?
= (r/(a-1))/((k+e)/(a*(b-1)))
v: r*a*(b-1)/((a-1)*(k+e))
k: Quên khối thì $SS_{khối}$ và bậc của nó nhập vào sai số.
s: $SS_E=[[k+e]]$ với $[[a*(b-1)]]$ bậc. $F_0\approx[[(r/(a-1))/((k+e)/(a*(b-1)))]]$, so với $[[r*(b-1)/e]]$ khi có khối.
? 2
So sánh 3 loại phân bón trên 5 thửa ruộng có độ màu mỡ khác nhau. Thiết kế nào tốt nhất?
* Mỗi thửa chia 3 phần, bón đủ 3 loại theo vị trí ngẫu nhiên
- Mỗi thửa bón một loại
- Thửa tốt nhất bón loại đắt nhất
- Bón cả 5 thửa cùng một loại rồi năm sau đổi loại
k: Khối là nguồn nhiễu đã biết: độ màu mỡ của thửa.
s: So trong cùng thửa thì độ màu mỡ triệt tiêu. Đổi theo năm thì lẫn thời tiết.
? 3 a=4..8 b=4..8 c=4..8 d=1..3
Hai nghiệm thức, ba khối. Khối 1: $[[a]],[[a+d]]$. Khối 2: $[[b]],[[b+d+1]]$. Khối 3: $[[c]],[[c+d+2]]$. Tính $F_0$ cho nghiệm thức.
= 3*(d+1)**2
v: (h=>(mean(h)/(sd(h)/sqrt(3)))**2)([d,d+1,d+2])
k: Hai nghiệm thức có khối chính là kiểm định $t$ theo cặp, $F_0=t_0^2$.
s: Hiệu: $[[d]],[[d+1]],[[d+2]]$, trung bình $[[d+1]]$, $s_D=1$. $t_0=[[d+1]]\sqrt3$, $F_0=[[3*(d+1)**2]]$.
