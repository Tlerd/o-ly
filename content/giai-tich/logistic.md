time: 20
# Hình dung
Thỏ thả vào đồng cỏ. Ít thỏ: cỏ mênh mông, sinh sôi như lãi kép. Đông thỏ: hết cỏ, tăng chậm lại. Cuối cùng số thỏ dừng ở mức cỏ nuôi nổi. Vẽ ra thành **chữ S**.
@sim slope-field {"f":"0.8y(1 - y/4)","y":0.2,"view":[-0.5,12,-0.3,6],"title":"Dù bắt đầu ở đâu, đàn thỏ cũng về mức 4"}
# Bài giảng
### Thêm cái phanh
Tăng trưởng mũ $P'=rP$ nổ mãi. Thêm thừa số phanh:
$$P'=rP\left(1-\frac PK\right)$$
$K$ là **sức chứa**. $P$ nhỏ: phanh gần 1, như không có. $P$ gần $K$: phanh gần 0, dừng. $P>K$: âm, giảm về $K$.

### Hai điểm cân bằng
$P=0$ không bền: thả một cặp thỏ là bùng lên. $P=K$ bền.

### Tăng nhanh nhất lúc nào
$P'$ là parabol theo $P$, đỉnh ở $P=\dfrac K2$. Đó là điểm uốn của chữ S. Tốc độ lớn nhất $\dfrac{rK}4$.

### Nghiệm
Tách biến, phân thức đơn giản, được
$$P(t)=\frac K{1+Ae^{-rt}},\qquad A=\frac{K-P_0}{P_0}$$

### Đánh bắt
Đánh bắt đều $H$ mỗi năm: $P'=rP(1-P/K)-H$. Nếu $H>\dfrac{rK}4$ thì không còn điểm cân bằng nào, đàn cá sụp đổ dù ban đầu đông bao nhiêu.
# Công thức
- **Phương trình**: $P'=rP\left(1-\dfrac PK\right)$.
  ~ Cá trong ao: ít cá thì sinh sôi nhanh, đông quá thì hết thức ăn. Ao chỉ nuôi được $K$ con.
  > rP | tăng tự nhiên, càng đông càng đẻ nhiều
  > \dfrac PK | ao đã đầy bao nhiêu phần
  > 1-\dfrac PK | chỗ trống còn lại
  + P=200[0..1200/50]
  = P'=0.5\cdot[[P]]\cdot(1-\frac{[[P]]}{1000})=[[0.5*P*(1-P/1000)]] | con mỗi tháng, ao nuôi 1000 con
  # 0..1250 -160..150 [P|P']: curve 0.5*x*(1-x/1000); dot P,0.5*P*(1-P/1000) @1
- **Nghiệm**: $P(t)=\dfrac K{1+Ae^{-rt}}$, $A=\dfrac{K-P_0}{P_0}$.
  ~ Tin đồn lan: lúc đầu ít người kể, sau bùng lên, cuối cùng ai cũng biết rồi thì dừng. Đường cong hình chữ S.
  > K | mức tối đa
  > A | lúc đầu còn trống gấp mấy lần đã có
  > e^{-rt} | phần cản trở tan dần
  + p=50[10..900/10] t=5[0..20]
  = A=\frac{1000-[[p]]}{[[p]]}=[[(1000-p)/p]] | bắt đầu với $[[p]]$ người
  = P([[t]])=[[1000/(1+(1000-p)/p*exp(-0.5*t))]] | người biết tin
  # 0..20 0..1100 [t|P]: curve 1000/(1+(1000-p)/p*exp(-0.5*x)); dash 0,1000,20,1000 @1; dot t,1000/(1+(1000-p)/p*exp(-0.5*t)) @2
- **Điểm uốn**: $P=\dfrac K2$, tại $t=\dfrac{\ln A}r$; tốc độ lớn nhất $\dfrac{rK}4$.
  ~ Tin đồn lan nhanh nhất khi đúng một nửa đã biết: đủ người kể và đủ người chưa nghe.
  > \dfrac K2 | đúng nửa đường
  > \dfrac{rK}4 | nhanh nhất cỡ này
  > \dfrac{\ln A}r | lúc xảy ra
  + p=50[10..400/10]
  = t=\frac{\ln[[(1000-p)/p]]}{0.5}=[[ln((1000-p)/p)/0.5]] | $K=1000$, $r=0.5$
  = \frac{0.5\cdot1000}4=125 | người mỗi ngày, lúc nhanh nhất
  # 0..20 0..1100 [t|P]: curve 1000/(1+(1000-p)/p*exp(-0.5*x)); dot ln((1000-p)/p)/0.5,500 @1; dash 0,500,20,500 @1
- **Có ngưỡng tuyệt chủng $T$**: $P'=-rP\left(1-\dfrac PK\right)\left(1-\dfrac PT\right)$.
  ~ Đàn chim quá ít thì không tìm được bạn, cứ thế mất dần. Phải đông hơn $T$ con mới tự sống được.
  > \dfrac PT | đã qua ngưỡng chưa
  > \dfrac PK | đã đầy chưa
  > -rP | dưới ngưỡng thì cả đàn teo đi
  + P=150[0..1100/50]
  = P'=[[0-0.2*P*(1-P/1000)*(1-P/200)]] | $T=200$, $K=1000$; âm là đang mất dần
  # 0..1150 -150..260 [P|P']: curve 0-0.2*x*(1-x/1000)*(1-x/200); dot 200,0 @3; dot P,0-0.2*P*(1-P/1000)*(1-P/200) @1
# Ví dụ
**Đề.** Hồ nuôi được 1000 con cá, thả 100 con, $r=0.5$ mỗi năm. Sau 4 năm có bao nhiêu, và khi nào tăng nhanh nhất?

**Bước 1.** $A=\dfrac{900}{100}=9$.

**Bước 2.** $P(4)=\dfrac{1000}{1+9e^{-2}}\approx451$.

**Bước 3.** Tăng nhanh nhất tại $t=\dfrac{\ln9}{0.5}\approx4.4$ năm, khi có 500 con.
# Ngoài đời
Ngành thủy sản nhắm giữ đàn cá quanh $\dfrac K2$, nơi nó sinh sôi nhanh nhất và cho đánh bắt nhiều nhất lâu dài. Cá tuyết ngoài khơi Newfoundland bị đánh bắt quá mức $\dfrac{rK}4$ trong nhiều năm. Năm 1992 đàn cá sụp đổ và nghề cá ở đó phải đóng cửa.
# Lỗi hay gặp
- Tính $A=\dfrac K{P_0}$ mà quên trừ 1.
- Nghĩ tăng nhanh nhất là lúc đầu, hoặc lúc gần $K$.
- Quên rằng $P$ có thể bắt đầu trên $K$ rồi giảm.
- Dùng mô hình mũ cho dự báo dài hạn.
# Câu hỏi
? 1 r=2|4|6|8 K=200|500|1000
$P'=0.[[r]]P\left(1-\dfrac P{[[K]]}\right)$. $P$ tăng nhanh nhất khi bằng bao nhiêu, và tốc độ khi đó là bao nhiêu?
= K/2 ; r/10*K/4
l: $P$ ; $P'$
v: (P=>[P,r/10*P*(1-P/K)])(argmax(P=>r/10*P*(1-P/K),0,K))
k: Parabol theo $P$ có đỉnh ở giữa 0 và $K$.
s: $P=\dfrac{[[K]]}2$, $P'=\dfrac{rK}4=[[r/10*K/4]]$.
? 1
$P_0=1500$ và $K=1000$. Theo mô hình logistic, $P$ sẽ
* giảm dần về 1000
- tăng mãi
- giảm về 0
- giữ nguyên 1500
v: 1500*(1-1500/1000)<0
k: Dấu của $1-\dfrac PK$.
s: $1-1.5<0$ nên $P'<0$. Càng gần 1000 càng chậm lại.
? 2 K=500|1000|2000 p=50|100 r=2|3|5 t=3..8
$K=[[K]]$, $P_0=[[p]]$, $r=0.[[r]]$. Tính $P([[t]])$.
= K/(1+(K-p)/p*exp(-r*t/10))
v: ode((x,P)=>r/10*P*(1-P/K),0,p,t)
k: $P=\dfrac K{1+Ae^{-rt}}$, $A=\dfrac{K-P_0}{P_0}$.
s: $A=[[(K-p)/p]]$. $P\approx[[K/(1+(K-p)/p*exp(-r*t/10))]]$.
? 2 K=600|1000 p=20|50|100 r=2|4|5
$K=[[K]]$, $P_0=[[p]]$, $r=0.[[r]]$ mỗi ngày. Sau bao nhiêu ngày đạt nửa sức chứa?
= ln((K-p)/p)/(r/10)
u: ngày
v: root(t=>K/(1+(K-p)/p*exp(-r*t/10))-K/2,0,100)
k: $P=\frac K2$ khi $Ae^{-rt}=1$.
s: $t=\dfrac{\ln A}r=\dfrac{\ln[[(K-p)/p]]}{[[r/10]]}\approx[[10*ln((K-p)/p)/r]]$ ngày.
? 2 a=2..8 b=100|200|400
$P'=0.[[a]]P-0.00[[a]]P^2$. Tìm sức chứa $K$.
= 100
v: root(P=>a/10*P-a/1000*P*P,1,500)
k: Đưa về dạng $rP\left(1-\frac PK\right)$.
s: $0.[[a]]P(1-0.01P)$, nên $K=\dfrac1{0.01}=100$.
? 3 r=2|4|5 K=1000|2000|5000
Đàn cá logistic $r=0.[[r]]$, $K=[[K]]$. Mức đánh bắt đều lớn nhất mỗi năm mà đàn cá không sụp đổ là bao nhiêu?
= r*K/40
v: max(P=>r/10*P*(1-P/K),0,K)
k: Đánh bắt không được vượt tốc độ sinh sôi lớn nhất.
s: $\dfrac{rK}4=\dfrac{[[r/10]]\cdot[[K]]}4=[[r*K/40]]$ con mỗi năm.
? 3 K=1000 p=100 q=200|250|300 t=2..5
Đàn logistic có $K=1000$, $P_0=100$, và $P([[t]])=[[q]]$. Tìm $r$.
= ln(9*q/(1000-q))/t
v: root(r=>1000/(1+9*exp(-r*t))-q,0.01,5)
k: Giải $\dfrac K{1+Ae^{-rt}}=q$ theo $r$.
s: $9e^{-[[t]]r}=\dfrac{1000}{[[q]]}-1=[[1000/q-1]]$, nên $r=\dfrac1{[[t]]}\ln\dfrac{9}{[[1000/q-1]]}\approx[[ln(9*q/(1000-q))/t]]$.
