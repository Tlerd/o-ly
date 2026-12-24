time: 35
# Hình dung
Nhìn riêng chiều cao, rồi nhìn riêng cân nặng, bạn bỏ lỡ một điều: người cao **thường** nặng hơn. Muốn thấy điều đó phải nhìn cả hai cùng lúc. Bảng hoặc mặt cong ghi xác suất cho từng cặp $(x,y)$ là phân phối đồng thời.
@sim surface {"f":"e^(-(x^2 - 1.2 x y + y^2)/1.28)","r":2.5,"scale":2,"title":"Quả đồi xác suất của hai biến có liên quan"}
# Bài giảng
### Bảng đồng thời
Mỗi ô là $P(X=x,Y=y)$. Cộng cả bảng được 1. Cộng ngang hoặc dọc, ghi ra **lề** bảng, ta được phân phối riêng của từng biến. Vì vậy nó tên là phân phối biên. Với biến liên tục, thay cộng bằng tích phân.

### Có điều kiện
Biết $X=x$ rồi thì chỉ còn nhìn một cột. Chia cột đó cho tổng của nó:
$$f_{Y|x}(y)=\frac{f(x,y)}{f_X(x)}$$

### Độc lập
$X$, $Y$ độc lập khi $f(x,y)=f_X(x)f_Y(y)$ ở **mọi** ô. Biết $X$ không giúp gì cho việc đoán $Y$.

### Hiệp phương sai
$\sigma_{XY}=E[(X-\mu_X)(Y-\mu_Y)]$. Hai biến cùng cao cùng thấp thì tích dương. Đi ngược nhau thì âm. Nhưng con số này phụ thuộc đơn vị.

### Tương quan
Chia cho hai độ lệch chuẩn để bỏ đơn vị: $\rho$ nằm giữa $-1$ và $1$. $\rho$ chỉ đo quan hệ **đường thẳng**.
@sim scatter
**Cẩn thận**: độc lập suy ra $\rho=0$. Chiều ngược lại sai. Lấy $Y=X^2$ với $X$ đối xứng quanh 0: $\rho=0$ mà $Y$ hoàn toàn do $X$ quyết định.
# Công thức
- **Biên**: $f_X(x)=\sum_yf(x,y)$ hoặc $\displaystyle\int f(x,y)\,dy$.
  ~ Bảng điểm có hai chiều: giới tính và môn thích. Chỉ quan tâm giới tính thì cộng cả dòng, ghi ra lề.
  > \sum_y | cộng hết theo chiều không quan tâm
  > f(x,y) | từng ô của bảng
  + a=0.1[0..0.3/0.05] b=0.2[0..0.3/0.05] c=0.1[0..0.3/0.05]
  = f_X(1)=[[a]]+[[b]]+[[c]]=[[a+b+c]] | tổng dòng thứ nhất, ghi ở lề
- **Có điều kiện**: $f_{Y|x}(y)=\dfrac{f(x,y)}{f_X(x)}$.
  ~ Chỉ nhìn một dòng của bảng, rồi phóng to dòng đó cho tổng bằng 1.
  > f(x,y) | ô trong dòng đó
  > f_X(x) | tổng cả dòng
  + a=0.1[0.05..0.3/0.05] b=0.2[0.05..0.3/0.05]
  = \frac{[[a]]}{[[a+b]]}=[[a/(a+b)]],\ \frac{[[b]]}{[[a+b]]}=[[b/(a+b)]] | dòng có hai ô, phóng to thành tổng 1
- **Hiệp phương sai**: $\sigma_{XY}=E(XY)-\mu_X\mu_Y$.
  ~ Trời nóng thì bán nhiều kem: hai thứ cùng lên cùng xuống, số này dương. Bán áo mưa và trời nắng thì ngược nhau, số này âm.
  > E(XY) | trung bình của tích
  > \mu_X\mu_Y | tích của hai trung bình, nếu không liên quan thì bằng nhau
  + p=0.4[0..0.5/0.05]
  = [[p]]-0.5\cdot0.5=[[p-0.25]] | $X$, $Y$ là 0 hoặc 1, mỗi thứ 50%, cùng bằng 1 với khả năng $[[p]]$
- **Tương quan**: $\rho=\dfrac{\sigma_{XY}}{\sigma_X\sigma_Y}$, $-1\le\rho\le1$.
  ~ Hiệp phương sai đổi khi đổi mét sang cm. Chia cho độ tản của từng thứ thì còn con số sạch, từ $-1$ tới 1.
  > \sigma_{XY} | cùng lên cùng xuống cỡ nào
  > \sigma_X\sigma_Y | bỏ đơn vị đo
  > -1\le\rho\le1 | hai đầu là thẳng hàng tuyệt đối
  + r=0.7[-1..1/0.1]
  = \rho=[[r]] | vệt điểm hẹp dần khi gần $\pm1$
  # -3..3 -3..3 [x|y]: param cos(t)*2, 2*(r*cos(t)+sqrt(1-r*r)*sin(t)), 0, 6.283 @1; param cos(t), r*cos(t)+sqrt(1-r*r)*sin(t), 0, 6.283 @1; line -3,-3*r,3,3*r @2
- **Độc lập**: $f(x,y)=f_X(x)f_Y(y)$, khi đó $E(XY)=E(X)E(Y)$.
  ~ Biết $X$ mà không đoán được gì thêm về $Y$ thì hai thứ độc lập. Ô nào cũng đúng bằng lề nhân lề.
  > f_X(x) | số ở lề dòng
  > f_Y(y) | số ở lề cột
  + a=0.4[0..1/0.1] b=0.3[0..1/0.1]
  = [[a]]\cdot[[b]]=[[a*b]] | ô này phải bằng số đó; một ô sai là không độc lập
# Ví dụ
**Đề.** $P(0,0)=0.4$, $P(0,1)=0.1$, $P(1,0)=0.2$, $P(1,1)=0.3$, viết theo thứ tự $(x,y)$. Tính $P(Y=1\mid X=1)$ và $\rho$.

**Bước 1.** $P(X=1)=0.5$, $P(Y=1)=0.4$. $P(Y=1|X=1)=\dfrac{0.3}{0.5}=0.6$.

**Bước 2.** $E(XY)=0.3$. $\sigma_{XY}=0.3-0.5\cdot0.4=0.1$.

**Bước 3.** $\sigma_X=0.5$, $\sigma_Y=\sqrt{0.24}\approx0.49$. $\rho\approx\dfrac{0.1}{0.245}\approx0.41$.
# Ngoài đời
Nhà đầu tư không chỉ nhìn từng cổ phiếu, mà nhìn tương quan. Hai cổ phiếu cùng ngành có $\rho$ cao: cùng lên, cùng xuống, nên mua cả hai không giảm rủi ro nhiều. Kem và áo mưa có $\rho$ âm: hãng bán cả hai có doanh thu êm quanh năm.
# Lỗi hay gặp
- Coi tương quan là nguyên nhân. Số kem bán ra và số người chết đuối cùng tăng vì trời nóng.
- Suy ra độc lập từ $\rho=0$.
- Kiểm tra độc lập ở một ô rồi kết luận cho cả bảng.
- Quên chia cho xác suất biên khi tính xác suất có điều kiện.
# Câu hỏi
? 1 a=0.1|0.2 b=0.15|0.25 c=0.1|0.3 d:=round((1-a-b-c)*100)/100
Bảng: $P(X{=}0,Y{=}0)=[[a]]$, $P(0,1)=[[b]]$, $P(1,0)=[[c]]$, $P(1,1)=[[d]]$. Tính $P(X=1)$.
= c+d
v: 1-(a+b)
k: Phân phối biên: cộng theo biến kia.
s: $[[c]]+[[d]]=[[round((c+d)*1e6)/1e6]]$.
? 2 a=0.1|0.2 b=0.15|0.25 c=0.1|0.3 d:=round((1-a-b-c)*100)/100
Bảng: $P(X{=}0,Y{=}0)=[[a]]$, $P(0,1)=[[b]]$, $P(1,0)=[[c]]$, $P(1,1)=[[d]]$. Tính $P(Y=1\mid X=1)$.
= d/(c+d)
v: 1/(1+c/d)
k: Chia cho xác suất biên của điều kiện.
s: $\dfrac{[[d]]}{[[c]]+[[d]]}\approx[[d/(c+d)]]$.
? 2 a=0.1|0.2 b=0.15|0.25 c=0.1|0.3 d:=round((1-a-b-c)*100)/100
Bảng: $P(X{=}0,Y{=}0)=[[a]]$, $P(0,1)=[[b]]$, $P(1,0)=[[c]]$, $P(1,1)=[[d]]$. Tính hiệp phương sai của $X$ và $Y$.
= d-(c+d)*(b+d)
v: a*d-b*c
if: abs(a*d-b*c)>0.001
k: $\sigma_{XY}=E(XY)-\mu_X\mu_Y$.
s: $E(XY)=[[d]]$, $\mu_X=[[round((c+d)*1e6)/1e6]]$, $\mu_Y=[[round((b+d)*1e6)/1e6]]$. Hiệp phương sai $\approx[[d-(c+d)*(b+d)]]$.
? 1 c=-6..12!0 x=2..5 y=3..6
$\sigma_{XY}=[[c]]$, $\sigma_X=[[x]]$, $\sigma_Y=[[y]]$. Tính $\rho$.
if: abs(c)<x*y
= c/(x*y)
v: root(r=>r*x*y-c,-1,1)
k: $\rho=\dfrac{\sigma_{XY}}{\sigma_X\sigma_Y}$.
s: $\dfrac{[[c]]}{[[x]]\cdot[[y]]}\approx[[c/(x*y)]]$.
? 2
$X$ nhận $-1,0,1$ đều nhau và $Y=X^2$. Phát biểu nào đúng?
* $\rho=0$ nhưng $X$, $Y$ không độc lập
- $\rho=0$ nên $X$, $Y$ độc lập
- $\rho=1$ vì $Y$ do $X$ quyết định
- $\rho=-1$
v: near(cov([-1,0,1],[1,0,1]),0)
k: Tương quan chỉ đo quan hệ đường thẳng.
s: $E(XY)=E(X^3)=0$ và $E(X)=0$, nên $\rho=0$. Nhưng biết $X$ là biết ngay $Y$.
? 3 b=1..4
$f(x,y)=\dfrac{x+y}{[[b**3]]}$ với $0\le x\le[[b]]$, $0\le y\le[[b]]$. Tính $P(X\le\frac{[[b]]}2)$.
= 3/8
v: I(x=>I(y=>(x+y)/b**3,0,b),0,b/2)
k: Tìm mật độ biên của $X$ rồi tích phân.
s: $f_X(x)=\dfrac{[[b]]x+[[b*b]]/2}{[[b**3]]}$. Tích phân từ 0 đến $\frac{[[b]]}2$ được $\dfrac18+\dfrac14=\dfrac38$.
? 3 l=1..3 m=1..3
$X$, $Y$ độc lập, theo phân phối mũ với $\lambda=[[l]]$ và $\lambda=[[m]]$. Tính $P(X<Y)$.
= l/(l+m)
v: I(x=>l*exp(-l*x)*exp(-m*x),0,inf)
k: Độc lập nên mật độ đồng thời là tích. Tích phân trên miền $x<y$.
s: $\displaystyle\int_0^\infty[[l]]e^{-[[l]]x}e^{-[[m]]x}dx=\dfrac{[[l]]}{[[l+m]]}\approx[[l/(l+m)]]$.
