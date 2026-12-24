time: 25
# Hình dung
Lớp A học buổi sáng, lớp B học buổi chiều. Điểm trung bình 7.4 và 6.9. Khác thật hay may rủi? Lấy hiệu 0.5 chia cho độ dao động bình thường của một hiệu như vậy. Vẫn câu hỏi cũ, chỉ là giờ **cả hai** trung bình đều lung lay.
@sim anova {"c":6,"title":"Ba nhóm số đo: khoảng cách giữa các trung bình so với độ nhiễu"}
# Bài giảng
### Phương sai của hiệu
Hai mẫu độc lập: $V(\bar X_1-\bar X_2)=\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}$. Cộng, không trừ.

### Biết hai phương sai
Dùng $z$. Hiếm gặp.

### Không biết, coi như bằng nhau
Gộp hai mẫu để ước lượng chung một phương sai, mẫu lớn góp nhiều hơn:
$$s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$$
Rồi dùng $t$ với $n_1+n_2-2$ bậc.

### Không biết, không bằng nhau (Welch)
Dùng thẳng $\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}$, bậc tự do tính bằng công thức riêng. An toàn hơn. Nhiều phần mềm mặc định cách này.

### Hạng tổng Wilcoxon
Số liệu không chuẩn: trộn hai mẫu, xếp hạng chung, cộng hạng của mẫu nhỏ. Tổng quá to hoặc quá nhỏ là khác nhau.

### Thí nghiệm so với quan sát
Muốn nói "do phương pháp dạy", phải **chia ngẫu nhiên** học sinh vào hai lớp. Nếu học sinh tự chọn, có thể người chăm thích học sáng.
# Công thức
- **Gộp**: $t_0=\dfrac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}}$, $n_1+n_2-2$ bậc.
  ~ Hai lớp học hai cách. Nếu độ tản hai lớp như nhau thì gộp lại để đoán độ tản cho chắc.
  > \bar x_1-\bar x_2 | hơn nhau bao nhiêu
  > s_p | độ tản chung, gộp từ hai lớp
  > 1/n_1+1/n_2 | lớp nhỏ thì thất thường hơn
  + d=3[0..10/0.5] s=4[1..8/0.5] n=15[5..40]
  = t_0=\frac{[[d]]}{[[s]]\sqrt{2/[[n]]}}=[[d/(s*sqrt(2/n))]] | $[[2*n-2]]$ bậc, mỗi lớp $[[n]]$ em
- **Welch**: $t_0=\dfrac{\bar x_1-\bar x_2}{\sqrt{s_1^2/n_1+s_2^2/n_2}}$, $\nu=\dfrac{(s_1^2/n_1+s_2^2/n_2)^2}{\frac{(s_1^2/n_1)^2}{n_1-1}+\frac{(s_2^2/n_2)^2}{n_2-1}}$.
  ~ Lớp này điểm đều, lớp kia lung tung. Đừng gộp, để mỗi lớp giữ độ tản của mình.
  > s_1^2/n_1 | phần thất thường của lớp 1
  > s_2^2/n_2 | phần thất thường của lớp 2
  > \nu | số bậc, nghiêng về lớp thất thường hơn
  + a=2[1..8] b=6[1..8] n=12[5..40]
  = \sqrt{\frac{[[a*a]]}{[[n]]}+\frac{[[b*b]]}{[[n]]}}=[[sqrt((a*a+b*b)/n)]] | mức lệch thường gặp của hiệu
  = \nu=[[(a*a+b*b)**2*(n-1)/(a**4+b**4)]] | giữa $[[n-1]]$ và $[[2*n-2]]$
- **Khoảng tin cậy**: hiệu $\pm\ t\cdot$ sai số chuẩn. Chứa 0 thì chưa kết luận khác nhau.
  ~ "Cách A hơn từ 1 tới 5 điểm" thì yên tâm chọn A. "Hơn từ âm 2 tới 6 điểm" thì chưa biết ai hơn.
  > \pm\ t\cdot | nới ra hai bên, muốn chắc hơn thì nới nhiều hơn
  + d=2[-5..8/0.5] e=3[0.5..5/0.5]
  = ([[d-e]];\ [[d+e]]) | $[[(d-e)*(d+e)>0?'không chứa 0: có khác nhau':'chứa 0: chưa kết luận được']]$
  # -11..14 -1..1.4 bare: line -10,0,13,0; line d-e,0.3,d+e,0.3 @1; dot d,0.3 @1; dash 0,-0.7,0,0.9 @3
# Ví dụ
**Đề.** Hai chất xúc tác, mỗi loại 8 lần thử: $\bar x_1=92.26$, $s_1=2.39$; $\bar x_2=92.73$, $s_2=2.98$. Khác nhau không?

**Bước 1.** $s_p^2=\dfrac{7\cdot5.71+7\cdot8.88}{14}=7.30$, $s_p=2.70$.

**Bước 2.** $t_0=\dfrac{-0.47}{2.70\sqrt{2/8}}=-0.35$.

**Bước 3.** $t_{0.025,14}=2.145$. Không bác bỏ. Chất rẻ hơn dùng được, nhưng mẫu nhỏ nên chưa thể nói "giống hệt".
# Ngoài đời
Trang web thử hai màu nút mua: nửa khách thấy nút xanh, nửa thấy nút cam, chia ngẫu nhiên. Đó là thử nghiệm A/B, chính là kiểm định hai mẫu. Các công ty lớn chạy hàng nghìn thử nghiệm mỗi năm. Vì chia ngẫu nhiên, chênh lệch có ý nghĩa được quy cho màu nút, không phải cho loại khách.
# Lỗi hay gặp
- Cộng độ lệch chuẩn thay vì phương sai.
- Lấy trung bình cộng của $s_1$ và $s_2$ làm $s_p$.
- Hai khoảng tin cậy riêng chồng lên nhau rồi kết luận không khác. Phải xét khoảng của **hiệu**.
- Dùng kiểm định hai mẫu độc lập cho số liệu theo cặp.
# Câu hỏi
? 1 a=2..5 b=2..5 n=6..12 m=6..12
$s_1=[[a]]$, $n_1=[[n]]$, $s_2=[[b]]$, $n_2=[[m]]$. Tính phương sai gộp $s_p^2$.
= ((n-1)*a*a+(m-1)*b*b)/(n+m-2)
v: a*a+(b*b-a*a)*(m-1)/(n+m-2)
k: Trung bình có trọng số là bậc tự do.
s: $\dfrac{[[n-1]]\cdot[[a*a]]+[[m-1]]\cdot[[b*b]]}{[[n+m-2]]}\approx[[((n-1)*a*a+(m-1)*b*b)/(n+m-2)]]$.
? 1
Khoảng tin cậy 95% cho $\mu_1-\mu_2$ là $(-0.4;\ 2.1)$. Kết luận nào đúng ở mức 5%?
* Chưa đủ bằng chứng hai trung bình khác nhau
- $\mu_1>\mu_2$ chắc chắn
- $\mu_1=\mu_2$ đã được chứng minh
- Phải bác bỏ $H_0$
k: Khoảng chứa 0 thì không bác bỏ.
s: 0 là giá trị còn hợp lý, nhưng 2 cũng vậy. Cần thêm số liệu.
? 2 d=2..6 s=3..5 n=8|10|12
Hai mẫu cùng cỡ $[[n]]$, cùng $s=[[s]]$, $\bar x_1-\bar x_2=[[d]]$. Tính $t_0$ (gộp) và giá trị p hai phía.
= d/(s*sqrt(2/n)) ; 2*(1-tcdf(d/(s*sqrt(2/n)),2*n-2))
l: $t_0$ ; p
v: (t=>[t,1-I(u=>(1+u*u/(2*n-2))**(-(2*n-1)/2),0,t)/I(u=>(1+u*u/(2*n-2))**(-(2*n-1)/2),0,inf)])(d*sqrt(n/2)/s)
k: $t_0=\dfrac{d}{s_p\sqrt{1/n_1+1/n_2}}$, $2n-2$ bậc.
s: $s_p=[[s]]$. $t_0=\dfrac{[[d]]}{[[s]]\sqrt{2/[[n]]}}\approx[[d/(s*sqrt(2/n))]]$, $[[2*n-2]]$ bậc, $p\approx[[2*(1-tcdf(d/(s*sqrt(2/n)),2*n-2))]]$.
? 2 a=1..3 b=4..8 n=10|15 m=8|12
Welch: $s_1=[[a]]$, $n_1=[[n]]$, $s_2=[[b]]$, $n_2=[[m]]$. Tính bậc tự do $\nu$ (chưa làm tròn).
= (a*a/n+b*b/m)**2/((a*a/n)**2/(n-1)+(b*b/m)**2/(m-1))
v: ((u,w)=>1/((u/(u+w))**2/(n-1)+(w/(u+w))**2/(m-1)))(a*a/n,b*b/m)
k: Công thức Welch.
s: $\dfrac{s_1^2}{n_1}=[[a*a/n]]$, $\dfrac{s_2^2}{n_2}=[[b*b/m]]$. $\nu\approx[[(a*a/n+b*b/m)**2/((a*a/n)**2/(n-1)+(b*b/m)**2/(m-1))]]$, làm tròn xuống khi tra bảng.
? 2 s=5|10 t=8|12 n=40|50 m=40|60 d=2|4
$\sigma_1=[[s]]$, $\sigma_2=[[t]]$ đã biết, $n_1=[[n]]$, $n_2=[[m]]$, hiệu trung bình mẫu $[[d]]$. Tìm khoảng tin cậy 95% cho $\mu_1-\mu_2$.
= d-PhiInv(0.975)*sqrt(s*s/n+t*t/m) ; d+PhiInv(0.975)*sqrt(s*s/n+t*t/m)
l: cận dưới ; cận trên
v: [0.975,0.025].map(q=>root(x=>Phi((d-x)/hypot(s/sqrt(n),t/sqrt(m)))-q,-60,60.1))
k: Hiệu $\pm z\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}$.
s: Sai số $1.96\cdot[[sqrt(s*s/n+t*t/m)]]=[[1.96*sqrt(s*s/n+t*t/m)]]$.
? 2 a=1..4 b=5..8 c=9..12 d=13..16 e=17..20
Mẫu 1: $[[a]],[[c]]$. Mẫu 2: $[[b]],[[d]],[[e]]$. Tính tổng hạng của mẫu 1 (Wilcoxon).
= 4
v: S(i=>[a,b,c,d,e].filter(t=>t<=[a,c][i]).length,0,1)
k: Trộn hai mẫu rồi xếp hạng chung.
s: Thứ tự: $[[a]],[[b]],[[c]],[[d]],[[e]]$. Mẫu 1 có hạng 1 và 3, tổng 4.
? 3 s=4|6|8 d=2|3|4
Hai nhóm cùng $\sigma=[[s]]$, cùng cỡ. Kiểm định hai phía $\alpha=0.05$, lực 0.8 khi hiệu bằng $[[d]]$. Mỗi nhóm cần bao nhiêu?
= ceil(2*(PhiInv(0.975)+PhiInv(0.8))**2*s*s/d/d)
v: range(1,3000).find(n=>Phi(d/(s*sqrt(2/n))-PhiInv(0.975))>=0.8)
k: $n=\dfrac{(z_{\alpha/2}+z_\beta)^2(\sigma_1^2+\sigma_2^2)}{\delta^2}$ cho mỗi nhóm.
s: $\dfrac{(1.96+0.842)^2\cdot[[2*s*s]]}{[[d*d]]}$, làm tròn lên $[[ceil(2*(PhiInv(0.975)+PhiInv(0.8))**2*s*s/d/d)]]$.
