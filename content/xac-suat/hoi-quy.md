time: 30
# Hình dung
Nhà càng to giá càng cao, nhưng không khít: hai nhà cùng 80 m² vẫn khác giá. Hồi quy vẽ đường thẳng "giá trung bình của nhà cỡ này", rồi thừa nhận mỗi nhà lệch đi một chút.
$$Y=\underbrace{\beta_0+\beta_1x}_{\text{phần đoán được}}+\underbrace{\epsilon}_{\text{phần không đoán được}}$$
@story o-vuong

Giờ tự tay thử:
@sim fit
# Bài giảng
### Mô hình
$\beta_1$: $x$ tăng 1 đơn vị thì **trung bình** của $Y$ tăng $\beta_1$. $\beta_0$: giá trị trung bình tại $x=0$, đôi khi vô nghĩa (nhà 0 m²). $\epsilon$ có trung bình 0, phương sai $\sigma^2$ không đổi.

### Ước lượng
Bình phương tối thiểu chọn đường làm tổng bình phương khoảng lệch **đứng** nhỏ nhất:
$$\hat\beta_1=\frac{S_{xy}}{S_{xx}},\qquad\hat\beta_0=\bar y-\hat\beta_1\bar x$$
Đường luôn đi qua $(\bar x;\bar y)$.

### Phần dư
$e_i=y_i-\hat y_i$. Tổng bằng 0. $\hat\sigma^2=\dfrac{SS_E}{n-2}$: trừ 2 vì đã dùng số liệu để tìm hai hệ số.

### Độ chính xác của độ dốc
$V(\hat\beta_1)=\dfrac{\sigma^2}{S_{xx}}$. Muốn độ dốc chính xác thì chọn các $x$ **trải rộng**. Đo mười nhà đều cỡ 80 m² chẳng nói được gì về độ dốc.

### Đừng ngoại suy
Đường thẳng chỉ đáng tin trong vùng $x$ có số liệu.
# Công thức
- $S_{xx}=\sum(x_i-\bar x)^2$, $S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$.
  ~ Các cuốc xe có quãng dài ngắn khác nhau thì mới biết giá tăng theo km thế nào. $S_{xx}$ đo quãng đường trải rộng cỡ nào, $S_{xy}$ đo giá đi theo quãng đường cỡ nào.
  > (x_i-\bar x)^2 | quãng đường lệch khỏi trung bình
  > (x_i-\bar x)(y_i-\bar y) | cùng lên thì dương, ngược nhau thì âm
  + p=6[-2..10]
  = S_{xx}=1+0+1=2 | với $(1;2),(2;4),(3;[[p]])$
  = S_{xy}=(-1)(2-[[(6+p)/3]])+1\cdot([[p]]-[[(6+p)/3]])=[[p-2]] | dương thì đường đi lên
- **Hệ số**: $\hat\beta_1=\dfrac{S_{xy}}{S_{xx}}$, $\hat\beta_0=\bar y-\hat\beta_1\bar x$.
  ~ Đường thẳng tốt nhất luôn đi qua điểm trung bình, rồi nghiêng cho vừa các chấm.
  > S_{xy} | $y$ đi theo $x$ cỡ nào
  > S_{xx} | $x$ trải rộng cỡ nào
  > \bar y | đường luôn qua điểm trung bình
  + p=6[-2..10]
  = \hat\beta_1=\frac{[[p-2]]}{2}=[[(p-2)/2]] | mỗi km thêm bao nhiêu tiền
  = \hat\beta_0=[[(6+p)/3]]-[[(p-2)/2]]\cdot2=[[(6+p)/3-(p-2)]] | giá mở cửa
  # 0..4 -3..11 [x|y]: dot 1,2,2,4,3,p @1; line 0,(6+p)/3-(p-2),4,(6+p)/3+(p-2) @2; dot 2,(6+p)/3 @3
- **Phương sai sai số**: $SS_E=S_{yy}-\hat\beta_1S_{xy}$, $\hat\sigma^2=\dfrac{SS_E}{n-2}$.
  ~ Kẻ xong đường rồi, các chấm còn cách đường bao xa? Đó là phần đường thẳng không giải thích được.
  > \hat\beta_1S_{xy} | phần đường thẳng giải thích được
  > S_{yy} | tổng độ tản của $y$
  > n-2 | đã dùng 2 số để kẻ đường
  + p=6[-2..10]
  = SS_E=[[2*((2+p)/2-4)**2/3]] | với $(1;2),(2;4),(3;[[p]])$; bằng 0 khi thẳng hàng
  # 0..4 -3..11 [x|y]: line 0,(6+p)/3-(p-2),4,(6+p)/3+(p-2) @2; line 1,2,1,(6+p)/3-(p-2)/2 @3; line 2,4,2,(6+p)/3 @3; line 3,p,3,(6+p)/3+(p-2)/2 @3; dot 1,2,2,4,3,p @1
- **Sai số chuẩn**: $se(\hat\beta_1)=\sqrt{\dfrac{\hat\sigma^2}{S_{xx}}}$, $se(\hat\beta_0)=\sqrt{\hat\sigma^2\left(\dfrac1n+\dfrac{\bar x^2}{S_{xx}}\right)}$.
  ~ Kẻ thước qua hai chấm sát nhau thì thước rất dễ lệch. Hai chấm xa nhau thì thước vững. Vậy nên đo $x$ trải rộng.
  > S_{xx} | $x$ trải rộng thì độ dốc chắc
  > \hat\sigma^2 | các chấm nhiễu cỡ nào
  > \dfrac{\bar x^2}{S_{xx}} | số 0 cách vùng đo càng xa, càng khó đoán
  + w=2[0.5..5/0.5]
  = se(\hat\beta_1)=\sqrt{\frac{1}{[[2*w*w]]}}=[[1/sqrt(2*w*w)]] | ba điểm $x$ cách nhau $[[w]]$, $\hat\sigma=1$
# Ví dụ
**Đề.** $x$: 1, 2, 3, 4, 5. $y$: 2, 4, 5, 4, 5. Tìm đường hồi quy và $\hat\sigma^2$.

**Bước 1.** $\bar x=3$, $\bar y=4$. $S_{xx}=10$, $S_{xy}=6$, $S_{yy}=6$.

**Bước 2.** $\hat\beta_1=0.6$, $\hat\beta_0=4-1.8=2.2$.

**Bước 3.** $SS_E=6-0.6\cdot6=2.4$, $\hat\sigma^2=\dfrac{2.4}3=0.8$.
# Ngoài đời
Chữ "hồi quy" đến từ Francis Galton, người đo chiều cao cha và con. Cha rất cao thì con cũng cao, nhưng thường **thấp hơn cha** một chút: "lùi về trung bình". Vận động viên vừa lên bìa báo vì mùa giải xuất thần, mùa sau thường kém đi. Không phải bị xui, chỉ là lùi về mức bình thường của mình.
# Lỗi hay gặp
- Đảo $x$ và $y$. Đường của $y$ theo $x$ khác đường của $x$ theo $y$.
- Chia $SS_E$ cho $n$ hoặc $n-1$.
- Ngoại suy ra ngoài vùng số liệu.
- Đọc độ dốc như quan hệ nhân quả trong số liệu quan sát.
# Câu hỏi
? 1 a=1..6 b=1..6 c=1..6 d=1..6
Số liệu $(1;[[a]]),(2;[[b]]),(3;[[c]]),(4;[[d]])$. Tìm $\hat\beta_1$ và $\hat\beta_0$.
= (-3*a-b+c+3*d)/10 ; (a+b+c+d)/4-2.5*(-3*a-b+c+3*d)/10
l: $\hat\beta_1$ ; $\hat\beta_0$
v: (w=>[w[1],w[0]])(ols([[1,1],[1,2],[1,3],[1,4]],[a,b,c,d]))
k: $\hat\beta_1=\frac{S_{xy}}{S_{xx}}$, $\hat\beta_0=\bar y-\hat\beta_1\bar x$.
s: $S_{xx}=5$, $S_{xy}=[[(-3*a-b+c+3*d)/2]]$. $\hat\beta_1=[[(-3*a-b+c+3*d)/10]]$. $\hat\beta_0=[[(a+b+c+d)/4]]-2.5\hat\beta_1=[[(a+b+c+d)/4-2.5*(-3*a-b+c+3*d)/10]]$.
? 1 b=2..9 a=10..50 x=5..20 y=1..9
Đường hồi quy $\hat y=[[a]]+[[b]]x$. Tại $x=[[x]]$ quan sát được $y=[[a+b*x+y-5]]$. Tính phần dư.
= y-5
v: (a+b*x+y-5)-mv([[1,x]],[a,b])[0]
k: $e=y-\hat y$.
s: $\hat y=[[a+b*x]]$. $e=[[a+b*x+y-5]]-[[a+b*x]]=[[y-5]]$.
? 2 p=10..40 q=5..30 r=20..60 n=10|12|20
$S_{xx}=[[p]]$, $S_{xy}=[[q]]$, $S_{yy}=[[r+30]]$, $n=[[n]]$. Tính $\hat\sigma^2$.
if: q*q/p<r+20
= (r+30-q*q/p)/(n-2)
v: (r+30)*(1-(q/sqrt(p*(r+30)))**2)/(n-2)
k: $SS_E=S_{yy}-\hat\beta_1S_{xy}$, chia $n-2$.
s: $\hat\beta_1=[[q/p]]$. $SS_E=[[r+30]]-[[q*q/p]]=[[r+30-q*q/p]]$. Chia $[[n-2]]$: $[[(r+30-q*q/p)/(n-2)]]$.
? 2 v=4|9|16 p=25|64|100
$\hat\sigma^2=[[v]]$, $S_{xx}=[[p]]$. Tính sai số chuẩn của $\hat\beta_1$.
= sqrt(v/p)
v: sqrt(v*inv([[2,0],[0,p]])[1][1])
k: $se(\hat\beta_1)=\sqrt{\frac{\hat\sigma^2}{S_{xx}}}$.
s: $\sqrt{\dfrac{[[v]]}{[[p]]}}=[[sqrt(v/p)]]$.
? 2
Muốn ước lượng độ dốc chính xác nhất với 10 lần đo, nên chọn $x$ thế nào (biết chắc quan hệ là đường thẳng)?
* Một nửa ở đầu thấp nhất, một nửa ở đầu cao nhất
- Tất cả ở giữa
- Mười điểm sát nhau
- Không quan trọng
v: variance([0,0,0,10,10,10])>variance([0,2,4,6,8,10])
k: $V(\hat\beta_1)=\sigma^2/S_{xx}$.
s: Dồn về hai đầu làm $S_{xx}$ lớn nhất. Nhưng như vậy không phát hiện được đường cong.
? 2 b=2..8 c=2..5
Hồi quy giá (triệu) theo diện tích (m²) có độ dốc $[[b]]$. Đổi giá sang **nghìn đồng**. Độ dốc mới là bao nhiêu?
= 1000*b
v: ols([[1,0],[1,1],[1,2]],[0,1,2].map(x=>1000*(c+b*x)))[1]
k: Đổi đơn vị của $y$ thì độ dốc nhân theo.
s: $[[b]]$ triệu bằng $[[1000*b]]$ nghìn, cho mỗi m².
? 3 x=20|30|50 b=1..4 d=5|10 y=60|100
$\bar x=[[x]]$, $\bar y=[[y]]$, $\hat\beta_1=[[b]]$. Dự đoán trung bình của $Y$ tại $x=[[x+d]]$.
= y+b*d
v: (y-b*x)+b*(x+d)
k: Đường hồi quy đi qua $(\bar x;\bar y)$.
s: Đi từ $\bar x$ sang phải $[[d]]$ thì tăng $[[b]]\cdot[[d]]$: $[[y]]+[[b*d]]=[[y+b*d]]$.
