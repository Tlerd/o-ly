time: 25
# Hình dung
Chiếc thang dựa tường, chân thang bị kéo ra đều đều. Đỉnh thang tụt xuống. Lúc đầu nó tụt chậm, gần sát đất thì rơi vèo.
Chân và đỉnh bị ràng buộc vì thang dài không đổi. Biết một tốc độ thì suy ra tốc độ kia. Đó là bài toán các tốc độ liên quan.
@sim ladder
# Bài giảng
Trước đây ta lấy đạo hàm theo $x$. Bây giờ mọi thứ đổi theo **thời gian** $t$, nên lấy đạo hàm theo $t$. Mỗi chữ là một hàm của $t$, và mỗi khi lấy đạo hàm ta nhân thêm tốc độ của chính nó.

### Quy trình năm bước
1. Vẽ hình, đặt tên cho mọi thứ **thay đổi**.
2. Ghi tốc độ đã biết và tốc độ cần tìm.
3. Viết phương trình nối các đại lượng. Phương trình phải đúng ở **mọi** lúc.
4. Lấy đạo hàm hai vế theo $t$.
5. **Sau đó** mới thay số tại thời điểm đang hỏi.

### Vì sao không thay số trước
Thay $x=3$ ngay từ đầu nghĩa là bảo $x$ đứng yên ở 3. Đạo hàm của hằng số bằng 0, và bài toán biến mất.

### Ba phương trình hay gặp
- Pythagore: thang, hai xe đi vuông góc.
- Tam giác đồng dạng: bóng người dưới đèn, nước trong phễu.
- Thể tích: bong bóng, bể nước.
# Công thức
- **Pythagore**: $x^2+y^2=L^2\Rightarrow x\dfrac{dx}{dt}+y\dfrac{dy}{dt}=L\dfrac{dL}{dt}$.
  ~ Thang trượt khỏi tường. Chân thang chạy ra bao nhanh thì đầu thang tụt xuống bấy nhiêu? Pythagoras buộc hai tốc độ vào nhau.
  > x\dfrac{dx}{dt} | chân thang chạy ra
  > y\dfrac{dy}{dt} | đầu thang tụt xuống
  > L\dfrac{dL}{dt} | thang không dài thêm thì bằng 0
  + x=3[1..4.8/0.1]
  = y=\sqrt{25-[[x]]^2}=[[sqrt(25-x*x)]] | thang dài 5 m
  = \frac{dy}{dt}=-\frac{[[x]]}{[[sqrt(25-x*x)]]}=[[-x/sqrt(25-x*x)]] | m/s khi chân chạy ra 1 m/s; gần đất thì tụt rất nhanh
  # -1..8 0..5.6 bare: line 0,0,0,5.6; line 0,0,7,0; line x,0,0,sqrt(25-x*x) @1; vec x,0.15,x+1,0.15 @2; vec -0.2,sqrt(25-x*x),-0.2,sqrt(25-x*x)-Math.min(2,x/sqrt(25-x*x)) @3
- **Cầu**: $V=\frac43\pi r^3\Rightarrow\dfrac{dV}{dt}=4\pi r^2\dfrac{dr}{dt}$.
  ~ Bóng bay to rồi thì thổi mãi mới to thêm chút xíu. Hơi mới phải trải đều lên cả mặt bóng.
  > 4\pi r^2 | diện tích mặt bóng
  > \dfrac{dr}{dt} | mỗi giây dày thêm bao nhiêu
  > \dfrac{dV}{dt} | mỗi giây thổi vào bao nhiêu
  + r=5[1..12]
  = \frac{dr}{dt}=\frac{100}{4\pi\cdot[[r*r]]}=[[100/(4*pi*r*r)]] | cm/s khi thổi 100 cm³ mỗi giây
  # 0..12 0..9 [r|dr/dt]: curve 100/(4*pi*x*x), 0.8, 12; dot r,100/(4*pi*r*r) @1
- **Nón**: $V=\frac13\pi r^2h$. Dùng tam giác đồng dạng để bỏ bớt $r$ trước khi lấy đạo hàm.
  ~ Rót nước vào ly hình nón. Mực nước cao bao nhiêu thì mặt nước rộng theo đúng tỉ lệ. Biết tỉ lệ đó thì chỉ còn một ẩn.
  > \frac13 | nón bằng một phần ba hình trụ
  > \pi r^2 | diện tích mặt nước
  > h | mực nước
  + h=4[1..8]
  = r=\frac{[[h]]}2=[[h/2]] | ly cao 8, miệng bán kính 4
  = V=\frac13\pi\cdot[[h*h/4]]\cdot[[h]]=[[pi*h**3/12]] | chỉ còn theo $h$
  # -7..7 -0.5..9 bare: line 0,0,4,8; line 0,0,-4,8; line -4,8,4,8; poly 0,0,h/2,h,-h/2,h @2
- **Diện tích tròn**: $\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}$.
  ~ Ném đá xuống hồ, vòng sóng lan ra. Diện tích thêm là một vành mỏng, dài bằng chu vi.
  > 2\pi r | chu vi, chiều dài của vành
  > \dfrac{dr}{dt} | vành dày thêm mỗi giây
  + r=3[1..5/0.5]
  = 2\pi\cdot[[r]]\cdot0.5=[[pi*r]] | m²/s khi sóng lan 0.5 m/s
  # -8..8 -5.7..5.7 bare: circle 0,0,r; circle 0,0,r+0.5 @1; line 0,0,r,0 @2
# Ví dụ
**Đề.** Phễu nón cao 12 cm, miệng rộng bán kính 6 cm. Nước chảy vào 8 cm³/s. Khi nước sâu 4 cm, mực nước dâng nhanh cỡ nào?

**Bước 1.** Đồng dạng: $\dfrac rh=\dfrac6{12}$, nên $r=\dfrac h2$.

**Bước 2.** $V=\dfrac13\pi\left(\dfrac h2\right)^2h=\dfrac{\pi h^3}{12}$.

**Bước 3.** $\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\dfrac{dh}{dt}$.

**Bước 4.** Thay $h=4$: $8=4\pi\dfrac{dh}{dt}$, nên $\dfrac{dh}{dt}=\dfrac2\pi\approx0.64$ cm/s.
# Ngoài đời
Súng bắn tốc độ của cảnh sát đo tốc độ **lại gần** của xe, không phải tốc độ chạy trên đường. Nếu súng đặt cách mép đường 15 m và xe còn cách 20 m theo đường, khoảng cách thẳng là 25 m. Xe chạy 60 km/h thì máy chỉ đọc $60\cdot\frac{20}{25}=48$ km/h. Vì vậy phải đứng sát hướng xe chạy.
# Lỗi hay gặp
- Thay số trước khi lấy đạo hàm.
- Sai dấu: đại lượng đang **giảm** có tốc độ âm.
- Để hai biến trong công thức thể tích nón mà không nối chúng bằng tam giác đồng dạng.
- Trộn đơn vị giây với phút, cm với m.
# Câu hỏi
? 1 k=1..3 u=1..4
Thang dài $[[5*k]]$ m dựa tường. Chân thang trượt ra với tốc độ $[[u]]$ m/s. Khi chân cách tường $[[3*k]]$ m, độ cao của đỉnh thang thay đổi với tốc độ bao nhiêu m/s (ghi cả dấu)?
= -3*u/4
u: m/s
v: D(t=>sqrt(25*k*k-(3*k+u*t)**2),0)
k: $x^2+y^2=L^2$, nên $xx'+yy'=0$.
s: $y=[[4*k]]$. $y'=-\dfrac{xx'}{y}=-\dfrac{[[3*k]]\cdot[[u]]}{[[4*k]]}=[[-3*u/4]]$ m/s. Dấu âm vì đỉnh thang đang tụt.
? 1 r=2..8 u=1..3
Vết dầu loang hình tròn, bán kính tăng $[[u]]$ m/s. Khi bán kính là $[[r]]$ m, diện tích tăng nhanh cỡ nào?
= 2*pi*r*u
u: m²/s
v: D(t=>pi*(r+u*t)**2,0)
k: $A=\pi r^2$, $A'=2\pi rr'$.
s: $2\pi\cdot[[r]]\cdot[[u]]\approx[[2*pi*r*u]]$ m²/s.
? 2 r=5..12 q=50|100|200
Bơm bong bóng cầu với $[[q]]$ cm³/s. Khi bán kính là $[[r]]$ cm, bán kính tăng nhanh cỡ nào?
= q/(4*pi*r*r)
u: cm/s
v: D(t=>cbrt(3*(4/3*pi*r**3+q*t)/(4*pi)),0)
k: $V'=4\pi r^2r'$.
s: $r'=\dfrac{[[q]]}{4\pi\cdot[[r*r]]}\approx[[q/(4*pi*r*r)]]$ cm/s. Bóng càng to càng nở chậm.
? 2 a=30..60 b=30..60 t=1..3
Hai xe cùng rời một ngã tư. Xe thứ nhất đi về bắc $[[a]]$ km/h, xe thứ hai đi về đông $[[b]]$ km/h. Sau $[[t]]$ giờ, khoảng cách giữa hai xe tăng nhanh cỡ nào?
= sqrt(a*a+b*b)
u: km/h
v: D(s=>hypot(a*s,b*s),t)
k: $z^2=x^2+y^2$, nên $zz'=xx'+yy'$.
s: $x=[[a*t]]$, $y=[[b*t]]$. $z'=\dfrac{[[a*t]]\cdot[[a]]+[[b*t]]\cdot[[b]]}{\sqrt{[[a*t]]^2+[[b*t]]^2}}\approx[[sqrt(a*a+b*b)]]$ km/h.
? 2
Vì sao phải lấy đạo hàm trước rồi mới thay số?
* Thay số trước sẽ biến đại lượng đang thay đổi thành hằng số, và đạo hàm bằng 0
- Vì thay số trước làm phép tính dài hơn
- Vì đạo hàm theo thời gian không dùng được với số
- Không bắt buộc, thứ tự nào cũng cho cùng kết quả
k: Phương trình ràng buộc phải đúng ở mọi thời điểm.
s: Số liệu chỉ đúng tại một khoảnh khắc. Đạo hàm cần biết chuyện xảy ra quanh khoảnh khắc đó.
? 3 h=2..8 q=5|10|20
Phễu nón cao 12 cm, bán kính miệng 6 cm. Nước chảy vào $[[q]]$ cm³/s. Khi nước sâu $[[h]]$ cm, mực nước dâng nhanh cỡ nào?
= 4*q/(pi*h*h)
u: cm/s
v: D(t=>cbrt(12*(pi*h**3/12+q*t)/pi),0)
k: Đồng dạng: $r=\dfrac h2$, nên $V=\dfrac{\pi h^3}{12}$.
s: $V'=\dfrac{\pi h^2}4h'$, nên $h'=\dfrac{4\cdot[[q]]}{\pi\cdot[[h*h]]}\approx[[4*q/(pi*h*h)]]$ cm/s.
? 3 H=5|6|8 m=1.5|1.6|1.8 u=1|1.5|2
Đèn đường cao $[[H]]$ m. Một người cao $[[m]]$ m đi ra xa đèn với tốc độ $[[u]]$ m/s. **Ngọn bóng** của người đó chạy trên mặt đất nhanh cỡ nào?
= u*H/(H-m)
u: m/s
v: D(t=>root(s=>(s-(3+u*t))*H-m*s,0,1000),0)
k: Tam giác đồng dạng: $\dfrac{H}{s}=\dfrac{m}{s-x}$, với $s$ là khoảng cách từ chân đèn đến ngọn bóng.
s: $s=\dfrac{H}{H-m}x$, nên $s'=\dfrac{[[H]]}{[[H-m]]}\cdot[[u]]\approx[[u*H/(H-m)]]$ m/s. Kết quả không phụ thuộc chỗ người đứng.
