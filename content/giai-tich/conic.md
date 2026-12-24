time: 25
# Hình dung
Cầm đèn pin chiếu xuống sàn. Chiếu thẳng: vệt sáng **tròn**. Nghiêng một chút: **elip**. Nghiêng tới khi mép chùm sáng song song sàn: **parabol**. Nghiêng nữa: **hyperbol**. Bốn đường, cùng một cái nón.
@sim conic
# Bài giảng
### Định nghĩa bằng khoảng cách
- **Parabol**: cách đều một điểm (tiêu điểm) và một đường thẳng (đường chuẩn).
- **Elip**: **tổng** khoảng cách tới hai tiêu điểm không đổi. Đóng hai cây đinh, vòng dây, căng bút mà vẽ.
- **Hyperbol**: **hiệu** khoảng cách tới hai tiêu điểm không đổi.

### Đọc phương trình
Elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: $c^2=a^2-b^2$ với $a$ là bán trục lớn. Hyperbol $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$: $c^2=a^2+b^2$, hai tiệm cận $y=\pm\dfrac bax$. Chưa đúng dạng thì **bổ sung bình phương**.

### Tâm sai
$e=\dfrac ca$ đo độ dẹt. $e=0$ tròn, $0<e<1$ elip, $e=1$ parabol, $e>1$ hyperbol. Trong tọa độ cực, một công thức cho cả ba: $r=\dfrac{ep}{1+e\cos\theta}$.

### Tính chất phản xạ
Tia từ tiêu điểm này của elip dội tới tiêu điểm kia. Tia song song trục parabol dội về tiêu điểm.

### Có số hạng xy
$Ax^2+Bxy+Cy^2+\dots=0$: hình bị xoay. Dấu của $B^2-4AC$ quyết định loại: âm là elip, 0 là parabol, dương là hyperbol.
# Công thức
- **Parabol**: $x^2=4py$, tiêu điểm $(0;p)$, đường chuẩn $y=-p$.
  ~ Chảo ăng-ten: sóng từ trời rơi vào chỗ nào trên chảo cũng dội về một điểm. Điểm đó là tiêu điểm.
  > p | tiêu điểm cách đáy chảo bao xa
  > (0;p) | đặt đầu thu ở đây
  > y=-p | mọi điểm cách đường này bằng cách tiêu điểm
  + p=1[0.5..2/0.5] x=2[-4..4/0.5]
  = y=\frac{[[x]]^2}{4\cdot[[p]]}=[[x*x/(4*p)]] | điểm trên chảo
  = [[sqrt(x*x+(x*x/(4*p)-p)**2)]]=[[x*x/(4*p)+p]] | tới tiêu điểm bằng tới đường chuẩn
  # -5..5 -2.4..5 [x|y]: curve x*x/(4*p); dash -5,0-p,5,0-p @3; dot 0,p @1; line x,5,x,x*x/(4*p) @2; line x,x*x/(4*p),0,p @1
- **Elip**: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, $c^2=a^2-b^2$, tổng khoảng cách $2a$.
  ~ Đóng hai cây đinh, buộc sợi dây, kéo căng bút rồi vẽ. Dây dài không đổi nên tổng hai khoảng cách không đổi.
  > a^2 | nửa trục dài, bình phương
  > b^2 | nửa trục ngắn, bình phương
  > 2a | chiều dài sợi dây
  + b=3[1..4/0.5] d=50[0..360/10]
  = c=\sqrt{25-[[b*b]]}=[[sqrt(25-b*b)]] | mỗi cây đinh cách tâm, $a=5$
  = [[Math.hypot(5*cos(d*pi/180)+sqrt(25-b*b),b*sin(d*pi/180))]]+[[Math.hypot(5*cos(d*pi/180)-sqrt(25-b*b),b*sin(d*pi/180))]]=10 | hai đoạn dây
  # -6.4..6.4 -4.6..4.6 bare: param 5*cos(t), b*sin(t), 0, 6.283; line 0-sqrt(25-b*b),0,5*cos(d*pi/180),b*sin(d*pi/180) @1; line sqrt(25-b*b),0,5*cos(d*pi/180),b*sin(d*pi/180) @2; dot sqrt(25-b*b),0,0-sqrt(25-b*b),0 @3
- **Hyperbol**: $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$, $c^2=a^2+b^2$, tiệm cận $y=\pm\dfrac bax$.
  ~ Hai trạm phát cùng lúc, bạn nghe lệch nhau một chút. Mọi chỗ nghe lệch y như vậy nằm trên một hyperbol. Tàu biển từng định vị bằng cách này.
  > c^2=a^2+b^2 | tiêu điểm nằm ngoài, nên cộng
  > \pm\dfrac bax | hai đường mà nhánh áp sát khi ra xa
  + a=2[1..4/0.5] b=1.5[0.5..3/0.5]
  = c=\sqrt{[[a*a]]+[[b*b]]}=[[sqrt(a*a+b*b)]] | hai trạm cách tâm
  # -8..8 -5.7..5.7 [x|y]: param a*cosh(t), b*sinh(t), -3, 3 @1; param 0-a*cosh(t), b*sinh(t), -3, 3 @1; dash -8,-8*b/a,8,8*b/a; dash -8,8*b/a,8,-8*b/a; dot sqrt(a*a+b*b),0,0-sqrt(a*a+b*b),0 @2
- **Cực**: $r=\dfrac{ep}{1+e\cos\theta}$.
  ~ Mặt Trời ở tiêu điểm. Hành tinh, sao chổi, tàu thăm dò đều đi theo đúng công thức này, chỉ khác số $e$.
  > e | dưới 1 là elip, bằng 1 là parabol, trên 1 là hyperbol
  > ep | quỹ đạo to cỡ nào
  > 1+e\cos\theta | gần nhất khi $\theta=0$
  + e=0.6[0..0.9/0.1]
  = r_{\min}=\frac{2}{1+[[e]]}=[[2/(1+e)]],\ r_{\max}=\frac2{1-[[e]]}=[[2/(1-e)]] | với $ep=2$
  # -10..6 -5.7..5.7 bare: param 2/(1+e*cos(t))*cos(t), 2/(1+e*cos(t))*sin(t), 0, 6.283 @1; dot 0,0 @1
- **Phân loại**: $B^2-4AC$ âm, 0, dương.
  ~ Cắt cái nón bằng dao: cắt xiên ít ra elip, cắt song song sườn ra parabol, cắt dốc hơn ra hyperbol. Dấu của số này cho biết bạn cắt kiểu nào.
  > B^2-4AC | âm là elip, 0 là parabol, dương là hyperbol
  + B=1[-4..4]
  = [[B]]^2-4\cdot1\cdot1=[[B*B-4]] | với $x^2[[+B]]xy+y^2=1$
# Ví dụ
**Đề.** Tìm tâm, bán trục và tiêu điểm của $4x^2+9y^2-16x+18y-11=0$.

**Bước 1.** $4(x^2-4x)+9(y^2+2y)=11$.

**Bước 2.** Bổ sung: $4(x-2)^2+9(y+1)^2=11+16+9=36$.

**Bước 3.** $\dfrac{(x-2)^2}9+\dfrac{(y+1)^2}4=1$. Tâm $(2;-1)$, $a=3$, $b=2$, $c=\sqrt5$. Tiêu điểm $(2\pm\sqrt5;-1)$.
# Ngoài đời
Chảo ăng ten là parabol quay: sóng từ vệ tinh tới song song, dội cả về một điểm, nơi đặt đầu thu. Đèn pha làm ngược lại: bóng ở tiêu điểm, ánh sáng ra thành chùm song song. Máy tán sỏi thận dùng elip: nguồn xung ở một tiêu điểm, viên sỏi ở tiêu điểm kia, mọi sóng dồn vào viên sỏi mà không cần mổ.
# Lỗi hay gặp
- Dùng $c^2=a^2+b^2$ cho elip.
- Với elip, lấy $a$ là số dưới $x^2$ dù nó nhỏ hơn. $a$ luôn là số **lớn** hơn.
- Với hyperbol, $a$ là số dưới số hạng **dương**, không cần lớn hơn.
- Quên cộng cùng lượng vào vế phải khi bổ sung bình phương.
# Câu hỏi
? 1 p=1..6
Parabol $x^2=[[4*p]]y$ có tiêu điểm $(0;f)$. Tìm $f$.
= p
v: root(f=>hypot(4*p,4*p-f)-(4*p+f),0.1,10)
k: $x^2=4py$ có tiêu điểm $(0;p)$.
s: $4p=[[4*p]]$, $p=[[p]]$.
? 1 b=1..5 d=1..5 a:=b+d
Elip $\dfrac{x^2}{[[a*a]]}+\dfrac{y^2}{[[b*b]]}=1$. Tìm $c$ và tâm sai $e$.
= sqrt(a*a-b*b) ; sqrt(a*a-b*b)/a
l: $c$ ; $e$
v: (c=>[c,c/a])(root(c=>2*hypot(c,b)-2*a,0,a))
k: Elip: $c^2=a^2-b^2$, $e=\frac ca$.
s: $c=\sqrt{[[a*a-b*b]]}\approx[[sqrt(a*a-b*b)]]$, $e\approx[[sqrt(a*a-b*b)/a]]$.
? 2 a=2..6 b=2..6
Hyperbol $\dfrac{x^2}{[[a*a]]}-\dfrac{y^2}{[[b*b]]}=1$. Tìm $c$ và hệ số góc dương của tiệm cận.
= sqrt(a*a+b*b) ; b/a
l: $c$ ; hệ số góc
v: [root(c=>abs(hypot(2*a-c,b*sqrt(3))-hypot(2*a+c,b*sqrt(3)))-2*a,0.1,20),lim(x=>b*sqrt(x*x/a/a-1)/x,inf)]
k: Hyperbol: $c^2=a^2+b^2$, tiệm cận $y=\pm\frac bax$.
s: $c=\sqrt{[[a*a+b*b]]}\approx[[sqrt(a*a+b*b)]]$, hệ số góc $\dfrac{[[b]]}{[[a]]}\approx[[b/a]]$.
? 2 h=1..5 k=1..5 r=2..5
Tìm tâm của $x^2+4y^2-[[2*h]]x+[[8*k]]y+[[h*h+4*k*k-4*r*r]]=0$.
if: h*h+4*k*k-4*r*r>0
= h ; -k
l: $x$ ; $y$
v: [argmin(x=>x*x-2*h*x,-20,20),argmin(y=>4*y*y+8*k*y,-20,20)]
k: Bổ sung bình phương từng biến.
s: $(x-[[h]])^2+4(y+[[k]])^2=[[4*r*r]]$. Tâm $([[h]];[[-k]])$.
? 2 A=1..4 B=1..9 C=1..4
$[[A]]x^2+[[B]]xy+[[C]]y^2=1$. Tính $B^2-4AC$ rồi cho biết loại đường (tự kiểm tra ở lời giải). Nhập $B^2-4AC$.
= B*B-4*A*C
v: -4*det([[A,B/2],[B/2,C]])
k: Âm: elip. 0: parabol suy biến. Dương: hyperbol.
s: $[[B*B]]-[[4*A*C]]=[[B*B-4*A*C]]$. [[B*B<4*A*C?"Âm: elip.":B*B>4*A*C?"Dương: hyperbol.":"Bằng 0: thuộc họ parabol, ở đây là hai đường thẳng song song."]]
? 2 e=1|2|3|4 p=2..6
$r=\dfrac{[[p]]}{2+[[e]]\cos\theta}$. Tìm tâm sai.
= e/2
v: (q=>(q[1]-q[0])/(q[1]+q[0]))([1/((2+e)/p),1/((2-e+1e-9)/p)])
k: Đưa mẫu về dạng $1+e\cos\theta$.
s: Chia tử mẫu cho 2: $e=\dfrac{[[e]]}2=[[e/2]]$. [[e<2?"Elip.":e==2?"Parabol.":"Hyperbol."]]
? 3 a=2..8 w=1..4
Chảo ăng ten parabol rộng $[[2*w]]$ m, sâu $0.[[a]]$ m. Đầu thu phải đặt cách đáy bao xa?
= w*w/(4*a/10)
u: m
v: root(p=>w*w-4*p*a/10,0.01,60)
k: Đặt đỉnh ở gốc: $x^2=4py$, thay điểm trên mép chảo.
s: $[[w]]^2=4p\cdot0.[[a]]$, $p=\dfrac{[[w*w]]}{[[4*a/10]]}\approx[[w*w/(4*a/10)]]$ m.
