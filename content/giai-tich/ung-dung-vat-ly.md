time: 25
# Hình dung
Kéo xô nước từ giếng lên mà xô bị thủng. Lúc đầu nặng, càng lên càng nhẹ. Công không phải "lực nhân quãng đường" nữa vì lực đổi liên tục. Chia quãng đường thành từng đoạn nhỏ, trên mỗi đoạn coi lực không đổi, rồi cộng.
@sim ftc {"f":"12 - 1.5t","view":[-0.5,8,-3,50],"title":"Lực kéo giảm dần (trắng), công tích lũy (hồng)"}
# Bài giảng
### Một ý tưởng duy nhất
Công thức cấp ba đúng khi mọi thứ **không đổi**. Khi thứ gì đó thay đổi, cắt nhỏ, áp công thức cũ lên từng miếng, rồi tích phân.

### Khối lượng từ mật độ
Thanh có mật độ $\rho(x)$ kg/m: $m=\displaystyle\int\rho(x)dx$. Đĩa tròn có mật độ theo bán kính: miếng là vành tròn, $m=\displaystyle\int2\pi r\rho(r)dr$.

### Công
$W=\displaystyle\int_a^bF(x)dx$. Lò xo: $F=kx$ (Hooke), $W=\dfrac12kx^2$.

### Bơm nước
Mỗi lớp nước đi quãng đường **khác nhau**. Cho một lớp ở độ sâu $x$: trọng lượng (9800 N/m³ nhân diện tích nhân $dx$) nhân quãng đường phải nâng. Rồi cộng các lớp.

### Áp lực lên đập
Càng sâu áp suất càng lớn: $p=9800\,x$ (N/m²). Cắt mặt đập thành dải **nằm ngang**, vì trên một dải ngang thì độ sâu như nhau: $F=\displaystyle\int9800\,x\,w(x)\,dx$, với $w(x)$ là bề rộng tại độ sâu $x$.
# Công thức
- **Khối lượng**: thanh $\displaystyle\int\rho\,dx$; đĩa $\displaystyle\int_0^R2\pi r\rho(r)\,dr$.
  ~ Cây gậy đầu nặng đầu nhẹ. Cắt thành khúc ngắn, cân từng khúc rồi cộng.
  > \rho\,dx | cân nặng một khúc ngắn
  > 2\pi r | với đĩa thì mỗi khúc là một vành, dài bằng chu vi
  + L=2[1..4/0.5]
  = \int_0^{[[L]]}(1+x)dx=[[L+L*L/2]] | kg, gậy dài $[[L]]$ m, mỗi mét nặng $1+x$
  # -0.3..4.4 -0.3..5.4 [m|kg/m]: area 1+x, 0, L @1; curve 1+x, 0, 4
- **Công**: $W=\displaystyle\int_a^bF(x)\,dx$; lò xo $W=\dfrac12k(b^2-a^2)$.
  ~ Kéo lò xo: càng kéo càng nặng tay. Công là diện tích dưới đường lực.
  > F(x) | lực ở từng chỗ
  > \dfrac12k | tam giác nên có một nửa
  > b^2-a^2 | từ chỗ kéo sẵn tới chỗ mới
  + k=2[1..4] b=3[1..4/0.5]
  = \frac12\cdot[[k]]\cdot[[b]]^2=[[k*b*b/2]] | công kéo từ 0 tới $[[b]]$
  # -0.3..4.4 -0.5..17 [x|F]: area k*x, 0, b @1; curve k*x
- **Bơm**: $W=\displaystyle\int9800\,A(x)\cdot(\text{quãng nâng})\,dx$.
  ~ Bơm nước khỏi bể: lớp nước ở đáy phải nâng cao hơn lớp trên mặt. Tính công từng lớp rồi cộng.
  > 9800 | một mét khối nước nặng bao nhiêu niutơn
  > A(x) | diện tích lớp nước
  > \text{quãng nâng} | lớp đó phải lên cao bao nhiêu
  + x=1[0..3/0.5]
  = 9800\cdot2\cdot(3-[[x]])=[[19600*(3-x)]] | cho mỗi mét bề dày, bể đáy 2 m², sâu 3 m
  # -1.6..4 -0.3..3.6 bare: line 0,3,0,0; line 0,0,2,0; line 2,0,2,3; poly 0,x,0,x+0.15,2,x+0.15,2,x @2; vec 2.4,x,2.4,3 @1
- **Áp lực nước**: $F=\displaystyle\int9800\,s(x)\,w(x)\,dx$, $s$ là độ sâu.
  ~ Lặn xuống hồ bơi thì tai bị ép. Càng sâu càng ép mạnh, nên chia tấm vách thành dải ngang theo độ sâu.
  > 9800 | trọng lượng một mét khối nước
  > s(x) | độ sâu của dải
  > w(x) | bề ngang của dải
  + h=2[1..5/0.5] w=3[1..5]
  = 9800\cdot\frac{[[h]]^2}2\cdot[[w]]=[[4900*h*h*w]] | niutơn lên vách rộng $[[w]]$ m, sâu $[[h]]$ m
  # -0.5..5.5 -5.3..0.5 [ép|sâu]: poly 0,0,h,-h,0,-h @1; line 0,0,0,-5; line 0,-h,h,-h @2
# Ví dụ
**Đề.** Bể trụ bán kính 2 m, cao 5 m, đầy nước. Tính công bơm hết nước qua miệng bể.

**Bước 1.** Lớp ở độ sâu $x$: thể tích $4\pi\,dx$, nặng $9800\cdot4\pi\,dx$.

**Bước 2.** Phải nâng quãng $x$.

**Bước 3.** $W=39200\pi\displaystyle\int_0^5x\,dx=39200\pi\cdot12.5\approx1.54\times10^6$ J, khoảng 0.43 kWh.
# Ngoài đời
Đập nước luôn **dày ở chân, mỏng ở đỉnh**. Lý do nằm ngay trong tích phân: áp suất tăng theo độ sâu. Và áp lực không phụ thuộc hồ dài bao nhiêu. Một cái đập chặn hồ dài 100 km chịu cùng lực như khi chặn hồ dài 100 m, nếu mực nước như nhau.
# Lỗi hay gặp
- Cho mọi lớp nước đi cùng một quãng đường.
- Cắt mặt đập theo dải đứng.
- Lẫn $x$ là độ giãn của lò xo với chiều dài lò xo.
- Lẫn khối lượng (kg) với trọng lượng (N), thiếu hoặc thừa 9.8.
# Câu hỏi
? 1 k=20|50|100|200 a=0.1|0.2|0.3
Lò xo có $k=[[k]]$ N/m. Tính công để kéo giãn $[[a]]$ m từ vị trí tự nhiên.
= k*a*a/2
u: J
v: I(x=>k*x,0,a)
k: $W=\int kx\,dx=\frac12kx^2$.
s: $\dfrac12\cdot[[k]]\cdot[[a]]^2=[[k*a*a/2]]$ J.
? 1 a=1..5 b=1..4 L=2..5
Thanh dài $[[L]]$ m có mật độ $\rho(x)=[[a]]+[[b]]x$ kg/m. Tính khối lượng.
= a*L+b*L*L/2
u: kg
v: I(x=>a+b*x,0,L)
k: $m=\int\rho\,dx$.
s: $[[a]]\cdot[[L]]+\dfrac{[[b]]\cdot[[L*L]]}2=[[a*L+b*L*L/2]]$ kg.
? 2 F=10|20|40 d=0.1|0.2|0.25 e=0.3|0.4|0.5
Cần lực $[[F]]$ N để giữ lò xo giãn $[[d]]$ m. Tính công kéo từ vị trí tự nhiên tới độ giãn $[[e]]$ m.
= F/d*e*e/2
u: J
v: I(x=>F*x/d,0,e)
k: Tìm $k=\dfrac Fx$ trước.
s: $k=\dfrac{[[F]]}{[[d]]}=[[F/d]]$. $W=\dfrac12\cdot[[F/d]]\cdot[[e]]^2=[[F/d*e*e/2]]$ J.
? 2 L=10|20|30 w=2..5 m=20|50|80
Kéo vật nặng $[[m]]$ N lên cao $[[L]]$ m bằng dây nặng $[[w]]$ N mỗi mét. Tính công (cả dây).
= m*L+w*L*L/2
u: J
v: I(x=>m+w*(L-x),0,L)
k: Khi đã kéo $x$ mét, dây còn dài $L-x$.
s: Vật: $[[m*L]]$. Dây: $\displaystyle\int_0^{[[L]]}[[w]]([[L]]-x)dx=[[w*L*L/2]]$. Tổng $[[m*L+w*L*L/2]]$ J.
? 2 w=2..10 h=2..6
Tường đập chữ nhật rộng $[[w]]$ m, nước ngập sâu $[[h]]$ m. Tính áp lực nước theo **kN** (nước 9.8 kN/m³).
= 9.8*w*h*h/2
u: kN
v: I(x=>9.8*x*w,0,h)
k: $F=\int9.8\,x\,w\,dx$.
s: $9.8\cdot[[w]]\cdot\dfrac{[[h*h]]}2=[[9.8*w*h*h/2]]$ kN.
? 2
Nước ngập sâu gấp đôi thì áp lực lên tường chữ nhật tăng mấy lần?
* 4 lần
- 2 lần
- 8 lần
- Không đổi
v: near(I(x=>x,0,2)/I(x=>x,0,1),4)
k: $F=\frac12\gamma wh^2$.
s: Diện tích gấp đôi, áp suất trung bình cũng gấp đôi.
? 3 r=1..3 h=2..5 t=1..3
Bể trụ bán kính $[[r]]$ m, cao $[[h]]$ m, đầy nước. Tính công (kJ) bơm hết nước lên vòi cao hơn miệng bể $[[t]]$ m (nước 9.8 kN/m³).
= 9.8*pi*r*r*(h*h/2+t*h)
u: kJ
v: I(x=>9.8*pi*r*r*(x+t),0,h)
k: Lớp ở độ sâu $x$ phải nâng quãng $x+t$.
s: $9.8\cdot[[r*r]]\pi\displaystyle\int_0^{[[h]]}(x+[[t]])dx=9.8\cdot[[r*r]]\pi\cdot[[h*h/2+t*h]]\approx[[9.8*pi*r*r*(h*h/2+t*h)]]$ kJ.
