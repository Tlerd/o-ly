time: 25
# Hình dung
Lấy số liệu khác thì được đường khác. Vẽ hàng trăm đường từ hàng trăm mẫu, bạn thấy một **bó dây hình nơ**: ở giữa thắt lại, hai đầu xòe ra. Vì vậy dự đoán gần $\bar x$ thì chắc, càng xa càng run.
@sim fit {"title":"Kéo một điểm ở đầu: đường thẳng quay quanh giữa"}
# Bài giảng
### x có tác dụng không?
$H_0:\beta_1=0$ nghĩa là $x$ không giúp gì (theo đường thẳng).
$$t_0=\frac{\hat\beta_1}{se(\hat\beta_1)},\quad n-2\text{ bậc}$$

### Phân tích phương sai
Dao động của $y$ tách làm hai: phần đường thẳng giải thích và phần còn lại.
$$SS_T=SS_R+SS_E$$
$F_0=\dfrac{SS_R/1}{SS_E/(n-2)}$, và $F_0=t_0^2$. Cùng một kiểm định.

### R bình phương
$R^2=\dfrac{SS_R}{SS_T}$: phần trăm dao động được giải thích. **Cao không có nghĩa mô hình đúng**: một đường cong rõ ràng vẫn có thể cho $R^2=0.95$.

### Trung bình hay cá thể?
Tại $x_0$: khoảng tin cậy cho **trung bình** hẹp, khoảng dự đoán cho **một** giá trị mới rộng. Khác nhau đúng số 1 dưới căn.

### Xem phần dư
Vẽ phần dư theo $\hat y$. Đẹp là một dải ngang lộn xộn. Hình phễu: phương sai thay đổi. Hình chữ U: thiếu số hạng cong. Một điểm bay xa: kiểm tra lại số liệu.

### Kiểm định thiếu phù hợp
Đường thẳng có đúng dạng không? Nếu có vài $x$ được đo **lặp lại**, ta tách sai số làm hai:
$$SS_E=SS_{PE}+SS_{LOF}$$
$SS_{PE}$ là sai số **thuần**: các lần đo ở cùng $x$ lệch nhau. Không đường nào xóa được phần này. $SS_{LOF}$ là phần do đường đặt sai chỗ. Với $m$ mức $x$ khác nhau và $n$ quan sát:
$$F_0=\frac{SS_{LOF}/(m-2)}{SS_{PE}/(n-m)}$$
$F_0$ lớn thì đường thẳng chưa đủ, hãy thử thêm số hạng cong.
# Công thức
- **Kiểm định độ dốc**: $t_0=\dfrac{\hat\beta_1-\beta_{1,0}}{\sqrt{\hat\sigma^2/S_{xx}}}$, $n-2$ bậc.
  ~ Các chấm trông như đi lên. Đi lên thật hay chỉ là hên xui? So độ dốc với mức lệch thường gặp của nó.
  > \hat\beta_1-\beta_{1,0} | dốc hơn mức giả định bao nhiêu
  > \sqrt{\hat\sigma^2/S_{xx}} | độ dốc thường lệch cỡ này
  + b=2[0..5/0.1] s=3[1..10/0.5] S=20[5..100/5]
  = t_0=\frac{[[b]]-0}{\sqrt{[[s*s]]/[[S]]}}=[[b/sqrt(s*s/S)]] | giả định không dốc; quá khoảng 2 là dốc thật
- **ANOVA**: $SS_R=\hat\beta_1S_{xy}$, $F_0=\dfrac{MS_R}{MS_E}=t_0^2$.
  ~ Chia độ tản của $y$ làm hai phần: đường thẳng lo được, và nhiễu. Phần lo được gấp nhiều lần nhiễu thì đường thẳng có ích.
  > MS_R | phần đường thẳng lo được
  > MS_E | phần nhiễu
  > t_0^2 | với một biến, hai cách kiểm định là một
  + R=80[0..200/5] E=5[1..20]
  = F_0=\frac{[[R]]}{[[E]]}=[[R/E]]=([[sqrt(R/E)]])^2 | gấp bao nhiêu lần nhiễu
- **Trung bình tại $x_0$**: $\hat\mu\pm t\sqrt{\hat\sigma^2\left[\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}\right]}$.
  ~ Đoán giá trung bình của các cuốc 5 km. Đoán giữa vùng dữ liệu thì chắc, đoán ra rìa thì run như đầu cây sào.
  > \frac1n | độ cao của đường cũng chưa chắc
  > \frac{(x_0-\bar x)^2}{S_{xx}} | càng xa giữa, càng run
  + x=5[0..10/0.5]
  = \sqrt{\frac1{10}+\frac{([[x]]-5)^2}{40}}=[[sqrt(0.1+(x-5)**2/40)]] | nhân với $t\hat\sigma$; $n=10$, $\bar x=5$, $S_{xx}=40$
  # 0..10 -2..14 [x|y]: area 2+x+2.3*sqrt(0.1+(x-5)**2/40), 0, 10, 2+x-2.3*sqrt(0.1+(x-5)**2/40) @2; line 0,2,10,12 @1; line x,2+x-2.3*sqrt(0.1+(x-5)**2/40),x,2+x+2.3*sqrt(0.1+(x-5)**2/40) @3
- **Giá trị mới**: thêm 1: $\sqrt{\hat\sigma^2\left[1+\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}\right]}$.
  ~ Đoán giá đúng một cuốc xe sắp tới thì khó hơn đoán trung bình nhiều, vì cuốc đó có thất thường của riêng nó.
  > 1 | thất thường riêng của lần mới
  > \frac1n | đường chưa chắc về độ cao
  > \frac{(x_0-\bar x)^2}{S_{xx}} | và về độ nghiêng
  + x=5[0..10/0.5]
  = \sqrt{1+\frac1{10}+\frac{([[x]]-5)^2}{40}}=[[sqrt(1.1+(x-5)**2/40)]] | đoán một lần mới
  = \sqrt{\frac1{10}+\frac{([[x]]-5)^2}{40}}=[[sqrt(0.1+(x-5)**2/40)]] | đoán trung bình
  # 0..10 -2..14 [x|y]: area 2+x+2.3*sqrt(1.1+(x-5)**2/40), 0, 10, 2+x-2.3*sqrt(1.1+(x-5)**2/40) @3; area 2+x+2.3*sqrt(0.1+(x-5)**2/40), 0, 10, 2+x-2.3*sqrt(0.1+(x-5)**2/40) @2; line 0,2,10,12 @1
- **Thiếu phù hợp**: $F_0=\dfrac{SS_{LOF}/(m-2)}{SS_{PE}/(n-m)}$.
  ~ Thước cong thì đo lại bao nhiêu lần vẫn sai cùng một kiểu. So cái sai cùng kiểu đó với độ run tay giữa các lần đo.
  > SS_{LOF}/(m-2) | đường đi lệch khỏi trung bình của từng nhóm
  > SS_{PE}/(n-m) | độ run giữa các lần đo ở cùng một $x$
  + L=24[2..60/2] P=15[5..40/5]
  = F_0=\frac{[[L]]/3}{[[P]]/10}=[[(L/3)/(P/10)]] | với $m=5$, $n=15$
# Ví dụ
**Đề.** $n=20$, $\hat\beta_1=14.947$, $S_{xx}=0.68088$, $\hat\sigma^2=1.18$. Độ dốc có ý nghĩa không?

**Bước 1.** $se=\sqrt{\dfrac{1.18}{0.68088}}=1.316$.

**Bước 2.** $t_0=\dfrac{14.947}{1.316}=11.35$.

**Bước 3.** $t_{0.005,18}=2.88$. Bác bỏ rất mạnh $H_0:\beta_1=0$.
# Ngoài đời
Bác sĩ siêu âm đo xương đùi thai nhi rồi đọc tuổi thai từ đường hồi quy. Máy in kèm khoảng dự đoán, ví dụ 32 tuần cộng trừ 2 tuần. Khoảng đó rộng dần khi thai lớn, vì trẻ càng lớn càng khác nhau: phần dư hình phễu. Vì vậy siêu âm **sớm** đoán ngày sinh chính xác hơn siêu âm muộn.
# Lỗi hay gặp
- $R^2$ cao thì kết luận mô hình tuyến tính đúng.
- Không bác bỏ $\beta_1=0$ thì nói "không liên quan". Có thể là quan hệ cong.
- Dùng khoảng cho trung bình khi khách hỏi về một trường hợp cụ thể.
- Dùng $n-1$ bậc thay vì $n-2$.
# Câu hỏi
? 1 b=2..9 e=1|1.5|2|2.5
$\hat\beta_1=[[b]]$, $se(\hat\beta_1)=[[e]]$. Tính $t_0$ và $F_0$ cho $H_0:\beta_1=0$.
= b/e ; (b/e)**2
l: $t_0$ ; $F_0$
v: [root(t=>t*e-b,-1,20),b*b/(e*e)]
k: $F_0=t_0^2$ trong hồi quy đơn.
s: $t_0=\dfrac{[[b]]}{[[e]]}\approx[[b/e]]$, bình phương được $F_0\approx[[(b/e)**2]]$.
? 1 r=40..90 e=5..30
$SS_R=[[r]]$, $SS_E=[[e]]$. Tính $R^2$.
= r/(r+e)
v: 1-e/(r+e)
k: $R^2=\dfrac{SS_R}{SS_T}$, $SS_T=SS_R+SS_E$.
s: $\dfrac{[[r]]}{[[r+e]]}\approx[[r/(r+e)]]$.
? 2 n=12|20|27 r=50..90 e=20..60
$n=[[n]]$, $SS_R=[[r]]$, $SS_E=[[e]]$. Tính $F_0$ và giá trị p.
= r/(e/(n-2)) ; 1-Fcdf(r/(e/(n-2)),1,n-2)
l: $F_0$ ; p
v: (F=>[F,2*(1-tcdf(sqrt(F),n-2))])(r*(n-2)/e)
k: $F_0=\dfrac{SS_R/1}{SS_E/(n-2)}$.
s: $MS_E=[[e/(n-2)]]$, $F_0=[[r/(e/(n-2))]]$, bậc $1$ và $[[n-2]]$.
? 2 n=10|20|25 v=4|9 p=50|100 d=0|5|10
$n=[[n]]$, $\hat\sigma^2=[[v]]$, $S_{xx}=[[p]]$, $x_0-\bar x=[[d]]$. Tính sai số chuẩn của **trung bình** dự đoán và của **giá trị mới**.
= sqrt(v*(1/n+d*d/p)) ; sqrt(v*(1+1/n+d*d/p))
l: trung bình ; giá trị mới
v: (h=>[sqrt(v*h),sqrt(v+v*h)])(dot([1,d],mv(inv([[n,0],[0,p]]),[1,d])))
k: Giá trị mới có thêm dao động $\sigma^2$ của chính nó.
s: $h=\dfrac1{[[n]]}+\dfrac{[[d*d]]}{[[p]]}=[[1/n+d*d/p]]$. $\sqrt{[[v]]h}\approx[[sqrt(v*(1/n+d*d/p))]]$, $\sqrt{[[v]](1+h)}\approx[[sqrt(v*(1+1/n+d*d/p))]]$.
? 2 b=2..8 e=0.5|1|1.5 n=12|17|22
$\hat\beta_1=[[b]]$, $se=[[e]]$, $n=[[n]]$. Tìm khoảng tin cậy 95% cho $\beta_1$.
= b-tinv(0.975,n-2)*e ; b+tinv(0.975,n-2)*e
l: cận dưới ; cận trên
v: [0.975,0.025].map(q=>root(x=>tcdf((b-x)/e,n-2)-q,-9,19.1))
k: $\hat\beta_1\pm t_{\alpha/2,n-2}\,se$.
s: $t_{0.025,[[n-2]]}=[[tinv(0.975,n-2)]]$, sai số $[[tinv(0.975,n-2)*e]]$.
? 2
Phần dư vẽ theo $\hat y$ có dạng chữ U. Nên làm gì?
* Thêm số hạng cong như $x^2$ hoặc biến đổi biến
- Không làm gì, mô hình tốt
- Xóa các điểm ở hai đầu
- Tăng mức ý nghĩa $\alpha$
k: Phần dư còn quy luật nghĩa là mô hình bỏ sót quy luật đó.
s: Đường thẳng thấp hơn số liệu ở hai đầu và cao hơn ở giữa.
? 3 r=0.6|0.7|0.8|0.9 n=10|20|30
$R^2=[[r]]$ với $n=[[n]]$. Tính $F_0$.
= r/(1-r)*(n-2)
v: ((R,E)=>R/(E/(n-2)))(r*100,(1-r)*100)
k: $F_0=\dfrac{R^2}{(1-R^2)/(n-2)}$.
s: $\dfrac{[[r]]\cdot[[n-2]]}{[[1-r]]}\approx[[r/(1-r)*(n-2)]]$.
? 3 m=4..7 r=2..4 L=20..60 P=20..60
Hồi quy đơn có $[[m]]$ mức $x$, mỗi mức đo $[[r]]$ lần. $SS_{LOF}=[[L]]$, $SS_{PE}=[[P]]$. Tính $F_0$ của kiểm định thiếu phù hợp.
= (L/(m-2))/(P/(m*r-m))
v: L/P*(m*(r-1))/(m-2)
k: Bậc tự do: thiếu phù hợp $m-2$, sai số thuần $n-m$.
s: $n=[[m*r]]$. $F_0=\dfrac{[[L]]/[[m-2]]}{[[P]]/[[m*r-m]]}\approx[[(L/(m-2))/(P/(m*r-m))]]$.
