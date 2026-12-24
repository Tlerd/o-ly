time: 25
# Hình dung
Bập bênh: người nặng ngồi gần, người nhẹ ngồi xa thì cân bằng. Quan trọng là **cân nặng nhân khoảng cách**. Cắt một hình bất kỳ bằng bìa cứng, đặt lên đầu ngón tay: chỉ có đúng một điểm làm nó nằm yên. Điểm đó là trọng tâm.
@sim centroid
# Bài giảng
### Vài vật nặng
Trọng tâm $\bar x=\dfrac{\sum m_ix_i}{\sum m_i}$: trung bình có trọng số. Tử số gọi là **mômen**.

### Tấm mỏng
Tấm đồng chất dưới $y=f(x)$. Lát đứng tại $x$ có khối lượng tỉ lệ $f(x)dx$. Tâm của lát nằm ở $\left(x;\dfrac{f(x)}2\right)$. Cộng mômen của mọi lát:
$$\bar x=\frac1A\int xf(x)dx,\qquad\bar y=\frac1A\int\frac{f(x)^2}2dx$$
Mật độ triệt tiêu, nên trọng tâm chỉ phụ thuộc **hình dạng**.

### Đối xứng trước, tính sau
Có trục đối xứng thì trọng tâm nằm trên trục đó. Tiết kiệm được một nửa công việc.

### Định lý Pappus
Quay một miền quanh trục ngoài nó: thể tích bằng diện tích nhân **quãng đường trọng tâm đi được**, $V=A\cdot2\pi d$. Bánh vòng (hình xuyến) xong trong một dòng: $V=\pi r^2\cdot2\pi R$.
# Công thức
- **Hệ chất điểm**: $\bar x=\dfrac{\sum m_ix_i}{\sum m_i}$.
  ~ Bập bênh: người nặng ngồi gần trục, người nhẹ ngồi xa thì cân. Điểm cân bằng là trung bình có tính cân nặng.
  > \sum m_ix_i | sức nghiêng của mỗi người
  > \sum m_i | tổng cân nặng
  > \bar x | đặt trục ở đây thì cân
  + m=60[20..90/10]
  = \bar x=\frac{30\cdot0+[[m]]\cdot4}{30+[[m]]}=[[4*m/(30+m)]] | trẻ 30 kg ở đầu 0, người $[[m]]$ kg ở đầu 4 m
  # -0.7..4.7 -1.2..1.6 bare: line 0,0,4,0; dot 0,0.2 @2; dot 4,0.2 @1; poly 4*m/(30+m),0,4*m/(30+m)-0.25,-0.7,4*m/(30+m)+0.25,-0.7 @3
- **Tấm dưới $f$**: $\bar x=\dfrac{\int xf\,dx}{\int f\,dx}$, $\bar y=\dfrac{\int\frac12f^2\,dx}{\int f\,dx}$.
  ~ Cắt tấm bìa theo hình rồi đỡ bằng một ngón tay. Chỗ đỡ được là trọng tâm. Mỗi dải dọc cân bằng ở giữa dải, nên $\bar y$ có $\frac12f$.
  > \int xf\,dx | sức nghiêng theo chiều ngang
  > \int\frac12f^2\,dx | mỗi dải cao $f$, tâm ở $\frac12f$
  > \int f\,dx | tổng diện tích
  + b=2[1..3/0.5]
  = \bar x=\frac34\cdot[[b]]=[[0.75*b]] | dưới $y=x^2$ từ 0 tới $[[b]]$
  = \bar y=\frac3{10}\cdot[[b]]^2=[[0.3*b*b]] | theo chiều cao
  # -0.3..3.4 -0.6..9.5 [x|y]: area x*x, 0, b @2; curve x*x, 0, b; dot 0.75*b,0.3*b*b @1
- **Giữa hai đường**: $\bar x=\dfrac{\int x(f-g)dx}{A}$, $\bar y=\dfrac{\int\frac12(f^2-g^2)dx}{A}$.
  ~ Dải dọc giờ nằm lơ lửng giữa hai đường. Tâm dải ở chính giữa, tức là $\frac12(f+g)$.
  > f-g | chiều dài dải
  > \frac12(f^2-g^2) | chiều dài nhân tâm dải
  > A | tổng diện tích
  + x=1[0.1..1.9/0.1]
  = \frac{[[2*x]]+[[x*x]]}2=[[(2*x+x*x)/2]] | tâm của dải tại $x=[[x]]$
  = (\bar x;\bar y)=(1;1.6) | tâm miếng giữa $2x$ và $x^2$
  # -0.4..2.4 -0.4..4.4 [x|y]: area 2*x, 0, 2, x*x @2; line x,x*x,x,2*x @1; dot x,(2*x+x*x)/2 @1; dot 1,1.6 @3
- **Pappus**: $V=2\pi d\,A$.
  ~ Cái bánh vòng: duỗi thẳng ra thành khúc giò. Dài bằng quãng trọng tâm đi được, tiết diện như cũ.
  > 2\pi d | quãng đường của trọng tâm
  > A | diện tích mặt cắt
  + d=3[2..5/0.5] r=1[0.5..1.5/0.5]
  = 2\pi\cdot[[d]]\cdot\pi\cdot[[r]]^2=[[2*pi*d*pi*r*r]] | bánh vòng, mặt cắt tròn bán kính $[[r]]$
  # -7..7 -5..5 bare: circle 0,0,d+r; circle 0,0,d-r; circle 0,0,d @1; circle d,0,r @2
# Ví dụ
**Đề.** Tìm trọng tâm nửa hình tròn trên bán kính $r$.

**Bước 1.** Đối xứng: $\bar x=0$. $A=\dfrac{\pi r^2}2$.

**Bước 2.** $\displaystyle\int_{-r}^r\frac12(r^2-x^2)dx=\frac{2r^3}3$.

**Bước 3.** $\bar y=\dfrac{2r^3/3}{\pi r^2/2}=\dfrac{4r}{3\pi}\approx0.424r$. Thấp hơn giữa chừng, vì phần dưới rộng hơn.
# Ngoài đời
Vận động viên nhảy cao lật ngửa người qua xà. Khi lưng cong vòng, **trọng tâm** nằm ngoài cơ thể và chui **dưới** xà trong khi người bay trên xà. Cùng một sức bật, họ qua được mức cao hơn. Kiểu nhảy đó xuất hiện năm 1968 và thay thế mọi kiểu cũ.
# Lỗi hay gặp
- Quên chia cho diện tích.
- Quên $\dfrac12$ trong $\bar y$.
- Viết $\frac12(f-g)^2$ thay vì $\frac12(f^2-g^2)$.
- Nghĩ trọng tâm phải nằm trong vật. Bánh vòng có trọng tâm ở lỗ.
# Câu hỏi
? 1 a=1..5 b=1..5 p=-3..0 q=2..6
Vật $[[a]]$ kg ở $x=[[p]]$, vật $[[b]]$ kg ở $x=[[q]]$. Tìm trọng tâm.
= (a*p+b*q)/(a+b)
v: argmin(x=>a*(x-p)**2+b*(x-q)**2,-10,10)
k: Trung bình có trọng số.
s: $\dfrac{[[a]]\cdot([[p]])+[[b]]\cdot[[q]]}{[[a+b]]}\approx[[(a*p+b*q)/(a+b)]]$.
? 1 b=1..6
Tìm $\bar x$ của miền dưới $y=x$, $0\le x\le[[b]]$.
= 2*b/3
v: I(x=>x*x,0,b)/I(x=>x,0,b)
k: $\bar x=\dfrac{\int xf}{\int f}$.
s: $\dfrac{[[b**3]]/3}{[[b*b]]/2}=\dfrac{2\cdot[[b]]}3\approx[[2*b/3]]$. Trọng tâm tam giác nằm ở hai phần ba.
? 2 b=1..3
Tìm trọng tâm miền dưới $y=x^2$, $0\le x\le[[b]]$.
= 3*b/4 ; 3*b*b/10
l: $\bar x$ ; $\bar y$
v: [I(x=>x**3,0,b)/I(x=>x*x,0,b),I(x=>x**4/2,0,b)/I(x=>x*x,0,b)]
k: Tính $A$, $\int xf$, $\int\frac12f^2$.
s: $A=\dfrac{[[b**3]]}3$. $\bar x=\dfrac{[[b**4]]/4}{A}=[[3*b/4]]$. $\bar y=\dfrac{[[b**5]]/10}{A}=[[3*b*b/10]]$.
? 2 r=1..6
Tìm $\bar y$ của nửa trên hình tròn bán kính $[[r]]$ tâm gốc tọa độ.
= 4*r/(3*pi)
v: I(x=>(r*r-x*x)/2,-r,r)/(pi*r*r/2)
k: $\bar y=\dfrac1A\int\frac12f^2dx$.
s: $\dfrac{4\cdot[[r]]}{3\pi}\approx[[4*r/(3*pi)]]$.
? 2 r=1..3 R=4..8
Quay hình tròn bán kính $[[r]]$ quanh trục cách tâm nó $[[R]]$. Tính thể tích hình xuyến.
= 2*pi*pi*R*r*r
v: I(x=>2*pi*(R+x)*2*sqrt(abs(r*r-x*x)),-r,r)
k: Pappus: $V=A\cdot2\pi d$.
s: $\pi\cdot[[r*r]]\cdot2\pi\cdot[[R]]\approx[[2*pi*pi*R*r*r]]$.
? 2
Đổi tấm bìa đồng chất từ nhôm sang chì, giữ nguyên hình. Trọng tâm
* không đổi
- dịch xuống dưới
- dịch về phía nặng hơn
- dịch ra ngoài
k: Mật độ không đổi thì triệt tiêu ở tử và mẫu.
s: $\bar x=\dfrac{\rho\int xf}{\rho\int f}$. Chỉ hình dạng quyết định.
? 3 k=1..4
Tìm trọng tâm miền giữa $y=[[k]]x$ và $y=x^2$.
= k/2 ; 2*k*k/5
l: $\bar x$ ; $\bar y$
v: (A=>[I(x=>x*(k*x-x*x),0,k)/A,I(x=>((k*x)**2-x**4)/2,0,k)/A])(I(x=>k*x-x*x,0,k))
k: Dùng công thức giữa hai đường.
s: $A=\dfrac{[[k**3]]}6$. $\bar x=\dfrac{[[k**4]]/12}{A}=[[k/2]]$. $\bar y=\dfrac{[[k**5]]/15}{A}=[[2*k*k/5]]$.
