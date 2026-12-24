time: 20
# Hình dung
Ném quả bóng lên trời. Lúc rời tay nó bay nhanh, chậm dần, đứng lại một thoáng ở đỉnh, rồi rơi nhanh dần.
Vị trí, vận tốc, gia tốc kể cùng một câu chuyện ở ba mức. Vận tốc kể vị trí đổi ra sao. Gia tốc kể vận tốc đổi ra sao.
@sim derivative {"f":"0.4+2x-0.5x^2","view":[-0.5,5,-3,3],"title":"Trắng: độ cao. Hồng: vận tốc."}
# Bài giảng
### Trung bình và tức thời
**Tốc độ thay đổi trung bình** trên $[a;b]$ là $\dfrac{f(b)-f(a)}{b-a}$. **Tức thời** tại $a$ là $f'(a)$.

### Chuyển động thẳng
- Vị trí $s(t)$.
- Vận tốc $v(t)=s'(t)$. Dương là đi về phía trước, âm là đi lùi.
- Tốc độ $|v(t)|$: con số trên đồng hồ, không có dấu.
- Gia tốc $a(t)=v'(t)=s''(t)$.

Vật **đổi chiều** khi $v$ đổi dấu. Vật **nhanh lên** khi $v$ và $a$ **cùng dấu**. Xe đang lùi mà gia tốc âm thì lùi nhanh hơn.

### Dự đoán ngắn hạn
Nếu biết $f(a)$ và $f'(a)$ thì
$$f(a+h)\approx f(a)+f'(a)\,h$$
Dân số 100 nghìn, đang tăng 2 nghìn mỗi năm: nửa năm nữa khoảng 101 nghìn. Đi càng xa thì đoán càng kém.

### Chi phí biên và doanh thu biên
$C(x)$ là chi phí làm $x$ sản phẩm. $C'(x)$ xấp xỉ chi phí làm thêm **một** sản phẩm nữa. Doanh thu biên $R'(x)$ và lợi nhuận biên $P'(x)=R'(x)-C'(x)$ hiểu tương tự. Lợi nhuận biên dương thì làm thêm có lời.
# Công thức
- **Trung bình**: $\dfrac{f(b)-f(a)}{b-a}$.
  ~ Hà Nội đi Hải Phòng 120 km hết 2 giờ thì trung bình 60 km/h, dù có lúc dừng ăn phở.
  > f(b)-f(a) | đi được bao xa
  > b-a | mất bao lâu
  + d=120[40..200/10] t=2[1..5/0.5]
  = \frac{[[d]]}{[[t]]}=[[d/t]] | km/h
- **Vận tốc, gia tốc**: $v=s'$, $a=v'=s''$.
  ~ Vị trí đổi nhanh hay chậm là vận tốc. Vận tốc đổi nhanh hay chậm là gia tốc, thứ ép lưng bạn vào ghế khi xe vọt đi.
  > s' | vị trí đổi nhanh cỡ nào
  > v' | vận tốc đổi nhanh cỡ nào
  + t=2[0..5/0.5]
  = s=3t^2=[[3*t*t]] | mét
  = v=6t=[[6*t]] | mét mỗi giây
  = a=6 | mỗi giây nhanh thêm 6 m/s
- **Xấp xỉ**: $f(a+h)\approx f(a)+f'(a)h$.
  ~ Xe đang chạy 60 km/h, 6 phút nữa sẽ thêm khoảng 6 km. Đoán được ngay mà không cần biết xe sẽ làm gì tiếp.
  > f(a) | đang ở đâu
  > f'(a) | đang đi nhanh cỡ nào
  > h | đi thêm bao lâu
  + h=0.5[0..2/0.1]
  = 1+2\cdot[[h]]=[[1+2*h]] | đoán cho $f=x^2$ từ $a=1$
  = (1+[[h]])^2=[[(1+h)**2]] | số thật
  # 0..3.2 -1..9.5 [x|y]: curve x*x; curve 2*x-1 @2; dot 1+h,1+2*h @2; dot 1+h,(1+h)**2 @1
- **Biên**: $C'(x)\approx C(x+1)-C(x)$.
  ~ Xưởng đã làm 100 cái bánh. Cái thứ 101 tốn thêm bao nhiêu? Đạo hàm của chi phí trả lời gần đúng.
  > C'(x) | độ dốc của chi phí
  > C(x+1)-C(x) | tiền cho đúng một cái nữa
  + x=100[10..200/10]
  = C'=5+0.02\cdot[[x]]=[[5+0.02*x]] | với $C=200+5x+0.01x^2$
  = C([[x+1]])-C([[x]])=[[5+0.01*(2*x+1)]] | gần như nhau
- **Rơi tự do**: $s(t)=s_0+v_0t-\frac12gt^2$ với $g\approx9.8$ m/s².
  ~ Thả chìa khóa từ tầng cao. Giây đầu rơi 4.9 m, giây sau rơi nhanh hơn vì trọng lực cứ kéo thêm.
  > s_0 | độ cao lúc thả
  > v_0t | phần do ném
  > \frac12gt^2 | phần do trọng lực kéo xuống
  + v=15[0..25] t=1[0..4/0.1]
  = 20[[+v]]\cdot[[t]]-4.9\cdot[[t]]^2=[[20+v*t-4.9*t*t]] | mét, ném từ độ cao 20 m
  # 0..6 0..55 [giây|mét]: curve 20+v*x-4.9*x*x; dot t,20+v*t-4.9*t*t @1
# Ví dụ
**Đề.** Bóng ném lên từ độ cao 2 m với vận tốc 15 m/s, lấy $g=10$. Tìm độ cao lớn nhất và vận tốc lúc $t=2$.

**Bước 1.** $s(t)=2+15t-5t^2$, $v(t)=15-10t$.

**Bước 2.** Ở đỉnh, $v=0$: $t=1.5$ s. Độ cao $s(1.5)=2+22.5-11.25=13.25$ m.

**Bước 3.** $v(2)=15-20=-5$ m/s. Dấu âm: bóng đang rơi, tốc độ 5 m/s.
# Ngoài đời
Thông báo "lạm phát đang giảm" không có nghĩa là giá giảm. Lạm phát là đạo hàm của mức giá. Nó giảm từ 8% xuống 3% thì giá vẫn tăng, chỉ tăng chậm hơn. Nhầm hàm với đạo hàm của nó là lỗi rất phổ biến khi đọc tin.
# Lỗi hay gặp
- Nghĩ $v=0$ thì $a=0$. Ở đỉnh, bóng đứng lại nhưng trọng lực vẫn kéo.
- Nghĩ gia tốc âm luôn là chậm lại.
- Lẫn quãng đường với độ dời. Đi tới 5 m rồi lùi 5 m: độ dời 0, quãng đường 10 m.
- Dùng xấp xỉ tuyến tính cho bước quá dài.
# Câu hỏi
? 1 a=1..4 b=1..6 p=1..3 q=4..6
Cho $f(x)=[[a]]x^2+[[b]]x$. Tính tốc độ thay đổi trung bình từ $x=[[p]]$ đến $x=[[q]]$.
= a*(p+q)+b
v: I(x=>2*a*x+b,p,q)/(q-p)
k: Tốc độ trung bình là $\dfrac{f(b)-f(a)}{b-a}$.
s: $f([[q]])=[[a*q*q+b*q]]$, $f([[p]])=[[a*p*p+b*p]]$. Hiệu $[[a*q*q+b*q-a*p*p-b*p]]$ chia cho $[[q-p]]$ được $[[a*(p+q)+b]]$.
? 1 a=1..3 b=2..9 t=1..4
Vật có vị trí $s(t)=[[a]]t^3-[[b]]t$ (mét). Tính vận tốc và gia tốc lúc $t=[[t]]$ giây.
= 3*a*t*t-b ; 6*a*t
l: $v$ ; $a$
v: [D(x=>a*x**3-b*x,t), D2(x=>a*x**3-b*x,t)]
k: Vận tốc là đạo hàm của vị trí. Gia tốc là đạo hàm của vận tốc.
s: $v=[[3*a]]t^2-[[b]]$, $a=[[6*a]]t$. Thay $t=[[t]]$: $v=[[3*a*t*t-b]]$ m/s, $a=[[6*a*t]]$ m/s².
? 2 v0=10|15|20|25|30 h=0..5
Ném bóng lên từ độ cao $[[h]]$ m với vận tốc $[[v0]]$ m/s, lấy $g=10$ m/s². Độ cao lớn nhất là bao nhiêu?
= h+v0*v0/20
u: m
v: max(t=>h+v0*t-5*t*t,0,10)
k: Ở đỉnh, vận tốc bằng 0.
s: $v=[[v0]]-10t=0$ cho $t=[[v0/10]]$ s. $s=[[h]]+[[v0]]\cdot[[v0/10]]-5\cdot[[v0/10]]^2=[[h+v0*v0/20]]$ m.
? 2 f=50..90 d=-6..6!0 h=0.2|0.5|0.1
$f(10)=[[f]]$, $f'(10)=[[d]]$. Ước lượng $f([[10+h]])$.
= f+d*h
v: ode(()=>d,10,f,10+h)
k: Trong khoảng ngắn, hàm gần như đi theo tiếp tuyến: $f(a+h)\approx f(a)+f'(a)h$.
s: $[[f]]+([[d]])\cdot[[h]]=[[f+d*h]]$.
? 2 x=50|100|150 a=20..40 p=60..90
Chi phí $C(x)=500+[[a]]x+0.1x^2$, giá bán $[[p]]$ mỗi cái (nghìn đồng). Tính lợi nhuận biên khi $x=[[x]]$.
= p-a-0.2*x
v: D(q=>p*q-(500+a*q+0.1*q*q),x)
k: Lợi nhuận $P=R-C$, nên $P'=R'-C'$.
s: $R'=[[p]]$. $C'=[[a]]+0.2\cdot[[x]]=[[a+0.2*x]]$. $P'=[[p-a-0.2*x]]$ nghìn đồng cho cái tiếp theo.
? 2
Một xe có $v=-3$ m/s và $a=-2$ m/s². Xe đang làm gì?
* Đi lùi và nhanh lên
- Đi lùi và chậm lại
- Đi tới và chậm lại
- Đứng yên
v: abs(-3+(-2)*0.1)>3
k: So dấu của $v$ và $a$. Cùng dấu thì tốc độ tăng.
s: $v<0$: đi lùi. $v$ và $a$ cùng âm: tốc độ $|v|$ tăng.
? 3 b=2..5
Vật chuyển động với $s(t)=t^2-[[2*b]]t$ (mét) từ $t=0$ đến $t=[[2*b+1]]$. Tính độ dời và tổng quãng đường.
= 2*b+1 ; b*b+(b+1)**2
l: Độ dời ; Quãng đường
v: [I(t=>2*t-2*b,0,2*b+1), I(t=>2*b-2*t,0,b)+I(t=>2*t-2*b,b,2*b+1)]
k: Tìm lúc đổi chiều ($v=0$), rồi cộng độ lớn của từng chặng.
s: $v=2t-[[2*b]]=0$ khi $t=[[b]]$. Chặng lùi: $[[b*b]]$ m. Chặng tới: $[[(b+1)**2]]$ m. Độ dời $[[2*b+1]]$ m, quãng đường $[[b*b+(b+1)**2]]$ m.
