time: 25
# Hình dung
Bốn quán bán cùng món, bạn chấm điểm mỗi quán vài lần. Các quán khác nhau thật, hay do hôm vui hôm buồn? So hai độ dao động: **giữa** các quán và **trong** mỗi quán. Nếu giữa các quán chênh nhiều hơn hẳn trong một quán thì khác thật.
@sim anova
# Bài giảng
### Sao không so từng đôi bằng t
5 nhóm có 10 cặp. Mỗi cặp 5% kết luận oan, cộng lại gần 40% có ít nhất một lần oan. ANOVA hỏi **một** câu duy nhất: có nhóm nào khác không?

### Tách dao động
$$SS_T=SS_{nhóm}+SS_E$$
$SS_{nhóm}=n\sum(\bar y_i-\bar y)^2$: các trung bình nhóm lệch khỏi trung bình chung. $SS_E$: các số lệch khỏi trung bình nhóm mình.

### Tỉ số F
$$F_0=\frac{SS_{nhóm}/(a-1)}{SS_E/[a(n-1)]}$$
$a$ nhóm, mỗi nhóm $n$. $H_0$ đúng thì tử và mẫu cùng ước lượng $\sigma^2$, tỉ số gần 1. Lớn hơn hẳn 1 thì bác bỏ. Luôn là đuôi **phải**.

### Khác ở đâu
Bác bỏ xong mới so từng cặp. **LSD của Fisher**: hai trung bình cách nhau quá $LSD$ thì khác. Tukey và Bonferroni chặt chẽ hơn khi có nhiều cặp.

### Ngẫu nhiên hóa
Chạy các lần thử theo thứ tự **ngẫu nhiên**. Đừng làm hết nhóm 1 buổi sáng rồi nhóm 2 buổi chiều.
# Công thức
- **Tổng bình phương**: $SS_{nhóm}=n\sum(\bar y_{i.}-\bar y_{..})^2$, $SS_E=(n-1)\sum s_i^2$.
  ~ Ba loại phân bón, mỗi loại vài chậu. Có hai kiểu chênh lệch: giữa các loại phân, và giữa các chậu cùng loại.
  > \bar y_{i.}-\bar y_{..} | loại phân này lệch khỏi trung bình chung
  > s_i^2 | các chậu cùng loại lệch nhau
  > n | số chậu mỗi loại
  + a=5[0..10] b=6[0..10] c=8[0..10] n=5[2..10]
  = SS_{nhóm}=[[n]]\cdot[[2*variance([a,b,c])]]=[[2*n*variance([a,b,c])]] | trung bình ba loại là $[[a]],[[b]],[[c]]$
  # 0.3..3.7 0..11 [loại|cao]: bars [a,b,c][k-1], 1, 3 @1; line 0.4,(a+b+c)/3,3.6,(a+b+c)/3 @2
- **Bậc**: $a-1$, $a(n-1)$, $an-1$.
  ~ Đếm số thông tin độc lập. 3 loại phân mà biết trung bình chung thì loại thứ ba bị khóa, còn 2.
  > a-1 | số loại, bớt một
  > a(n-1) | mỗi loại bớt một chậu
  > an-1 | tổng cộng, bớt một
  + a=3[2..6] n=5[2..10]
  = [[a-1]]+[[a*(n-1)]]=[[a*n-1]] | hai phần cộng lại đúng bằng tổng
- **F**: $F_0=\dfrac{MS_{nhóm}}{MS_E}$.
  ~ Chênh giữa các loại phân có lớn hơn hẳn chênh giữa các chậu cùng loại không? Gấp nhiều lần thì phân bón có tác dụng.
  > MS_{nhóm} | chênh giữa các loại
  > MS_E | chênh giữa các chậu cùng loại
  + g=12[0..30] e=3[1..15]
  = F_0=\frac{[[g]]}{[[e]]}=[[g/e]] | vạch 5% là $[[Finv(0.95,2,12)]]$ khi có 3 loại, 5 chậu
  # 0..10 0..1.05 [F|]: area exp(lgamma(7)-lgamma(1)-lgamma(6))*(2/12)*(1+x/6)**(-7), Finv(0.95,2,12), 10 @3; curve exp(lgamma(7)-lgamma(1)-lgamma(6))*(2/12)*(1+x/6)**(-7); line g/e,0,g/e,0.7 @1
- **LSD**: $t_{\alpha/2,a(n-1)}\sqrt{\dfrac{2MS_E}n}$.
  ~ Đã biết là có khác, giờ hỏi loại nào khác loại nào. Hai loại cách nhau xa hơn mức này thì coi là khác.
  > \dfrac{2MS_E}n | thất thường của hiệu hai trung bình
  > t_{\alpha/2,a(n-1)} | muốn chắc cỡ nào
  + e=3[1..15] n=5[2..15]
  = [[tinv(0.975,3*(n-1))]]\cdot\sqrt{\frac{2\cdot[[e]]}{[[n]]}}=[[tinv(0.975,3*(n-1))*sqrt(2*e/n)]] | cách nhau ít nhất chừng này, 3 loại
# Ví dụ
**Đề.** 4 mức gỗ cứng, mỗi mức 6 mẫu giấy. $SS_{nhóm}=382.79$, $SS_E=130.17$. Mức gỗ có ảnh hưởng độ bền không?

**Bước 1.** Bậc 3 và 20. $MS=127.6$ và $6.51$.

**Bước 2.** $F_0=19.6$.

**Bước 3.** $f_{0.01,3,20}=4.94$. Bác bỏ: có ảnh hưởng. $LSD=2.086\sqrt{\dfrac{2\cdot6.51}6}=3.07$, dùng để so từng cặp.
# Ngoài đời
Ronald Fisher nghĩ ra ANOVA ở một trạm nông nghiệp, để biết phân bón nào làm lúa tốt hơn. Đất chỗ tốt chỗ xấu, nên ông gieo ngẫu nhiên các loại phân trên nhiều ô. Ngày nay công ty app thử năm giao diện cùng lúc, phòng thí nghiệm thử sáu liều thuốc, vẫn đúng bài toán đó.
# Lỗi hay gặp
- So mọi cặp bằng $t$ mà không điều chỉnh.
- Lẫn bậc tự do: $a(n-1)$ cho sai số, không phải $an-1$.
- Bác bỏ $H_0$ rồi nói "mọi nhóm đều khác nhau". Chỉ biết có **ít nhất một** nhóm khác.
- Bỏ qua giả thiết phương sai các nhóm gần bằng nhau.
# Câu hỏi
? 1 a=3..6 n=4..8
ANOVA $[[a]]$ nhóm, mỗi nhóm $[[n]]$ số. Tìm bậc tự do giữa nhóm và bậc của sai số.
= a-1 ; a*(n-1)
l: giữa nhóm ; sai số
v: [a-1,a*n-1-(a-1)]
k: $a-1$ và $a(n-1)$.
s: $[[a-1]]$ và $[[a]]\cdot[[n-1]]=[[a*(n-1)]]$.
? 1 a=3|4|5 n=5|6 r=60..150 e=80..160
$a=[[a]]$, $n=[[n]]$, $SS_{nhóm}=[[r]]$, $SS_E=[[e]]$. Tính $F_0$.
= (r/(a-1))/(e/(a*(n-1)))
v: r*a*(n-1)/(e*(a-1))
k: $F_0=\dfrac{SS_{nhóm}/(a-1)}{SS_E/[a(n-1)]}$.
s: $\dfrac{[[r/(a-1)]]}{[[e/(a*(n-1))]]}\approx[[(r/(a-1))/(e/(a*(n-1)))]]$.
? 2 a=4..8 b=4..8 c=4..8 n=4..6
Ba nhóm cùng cỡ $[[n]]$ có trung bình $[[a]],[[b]],[[c]]$. Tính $SS_{nhóm}$.
= n*((a*a+b*b+c*c)-(a+b+c)**2/3)
v: 2*n*variance([a,b,c])
k: $n\sum(\bar y_i-\bar y)^2$.
s: Trung bình chung $[[(a+b+c)/3]]$. Kết quả $\approx[[n*((a*a+b*b+c*c)-(a+b+c)**2/3)]]$.
? 2 k=3..7
So mọi cặp trong $[[k]]$ nhóm, mỗi phép thử ở mức 5% (coi như độc lập). Xác suất có ít nhất một kết luận oan là bao nhiêu?
= 1-0.95**(k*(k-1)/2)
v: 1-binom(0,C(k,2),0.05)
k: Số cặp là $\binom k2$.
s: $\binom{[[k]]}2=[[k*(k-1)/2]]$ cặp. $1-0.95^{[[k*(k-1)/2]]}\approx[[1-0.95**(k*(k-1)/2)]]$.
? 2 a=3|4|5 n=5|6|8 m=2|4|6
$a=[[a]]$, $n=[[n]]$, $MS_E=[[m]]$. Tính LSD ở mức 5%.
= tinv(0.975,a*(n-1))*sqrt(2*m/n)
v: root(d=>tcdf(d/sqrt(m/n+m/n),a*(n-1))-0.975,0,20)
k: $LSD=t_{\alpha/2,a(n-1)}\sqrt{\frac{2MS_E}n}$.
s: $t_{0.025,[[a*(n-1)]]}=[[tinv(0.975,a*(n-1))]]$, nhân $[[sqrt(2*m/n)]]$: $\approx[[tinv(0.975,a*(n-1))*sqrt(2*m/n)]]$.
? 2
ANOVA bác bỏ $H_0$. Kết luận nào đúng?
* Có ít nhất một trung bình nhóm khác các nhóm còn lại
- Mọi trung bình nhóm khác nhau
- Nhóm có trung bình lớn nhất là tốt nhất, chắc chắn
- Các phương sai khác nhau
k: $H_1$ của ANOVA chỉ nói "không phải tất cả bằng nhau".
s: Muốn biết nhóm nào khác, phải so sánh bội tiếp theo.
? 3 t=1.5|2|2.5|3 n=6|10
Hai nhóm, mỗi nhóm $[[n]]$ số, kiểm định $t$ gộp cho $t_0=[[t]]$. ANOVA trên cùng số liệu cho $F_0$ bằng bao nhiêu, và p bằng bao nhiêu?
= t*t ; 2*(1-tcdf(t,2*n-2))
l: $F_0$ ; p
v: [t**2,1-Fcdf(t*t,1,2*n-2)]
k: Với hai nhóm, $F_0=t_0^2$.
s: $F_0=[[t*t]]$, bậc 1 và $[[2*n-2]]$. Hai kiểm định cho cùng giá trị p.
