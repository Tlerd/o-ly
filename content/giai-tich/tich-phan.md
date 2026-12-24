time: 30
# Hình dung
Đo diện tích một cái ao cong queo thế nào? Trải lên nó những tấm ván hẹp hình chữ nhật, rồi cộng diện tích các tấm ván. Ván càng hẹp thì chỗ hở càng ít. Khi ván hẹp tới mức như sợi chỉ, tổng chính là diện tích thật.
@sim riemann
# Bài giảng
### Tổng Riemann
Chia $[a,b]$ thành $n$ phần, mỗi phần rộng $\Delta x=\dfrac{b-a}n$. Trên mỗi phần chọn một điểm, dựng cột cao $f$ tại đó:
$$\sum_{i=1}^nf(x_i^*)\,\Delta x$$
Chọn mép trái, mép phải hay ở giữa đều được. Khi $n\to\infty$, ba cách cùng về một số.

### Tích phân xác định
Số đó là $\displaystyle\int_a^bf(x)\,dx$. Ký hiệu $\int$ là chữ S kéo dài, viết tắt của "tổng". $dx$ là bề rộng tấm ván đã thành cực nhỏ.

### Diện tích có dấu
Phần dưới trục hoành tính **âm**. Đi tới 5 km rồi lùi 5 km: tổng độ dời là 0, dù bạn đã đi 10 km. Muốn quãng đường thì lấy $\int|v|\,dt$.

### Tính bằng hình
Nhiều tích phân tính được mà không cần kỹ thuật gì: hình chữ nhật, tam giác, nửa hình tròn. $\displaystyle\int_{-2}^2\sqrt{4-x^2}\,dx=2\pi$.

### Giá trị trung bình của hàm
San phẳng đống đất có mặt cong thành mặt ngang. Độ cao của mặt ngang là $\dfrac1{b-a}\displaystyle\int_a^bf$.

### Tổng trên, tổng dưới, khả tích
Lấy chiều cao cột ở chỗ **cao nhất** của mỗi khoảng: được **tổng trên**, luôn thừa. Lấy ở chỗ **thấp nhất**: được **tổng dưới**, luôn thiếu. Diện tích thật bị kẹp ở giữa.

Hàm **khả tích** khi hai tổng này tiến về cùng một số. Hàm liên tục trên $[a,b]$ luôn khả tích. Hàm bị chặn, chỉ gãy ở vài điểm, vẫn khả tích.
# Công thức
- **Định nghĩa**: $\displaystyle\int_a^bf\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i^*)\Delta x$.
  ~ Tính diện tích cái hồ cong: lợp bằng nhiều ván hẹp rồi cộng lại. Ván càng hẹp, chỗ hở càng ít.
  > f(x_i^*) | chiều cao một tấm ván
  > \Delta x | bề ngang một tấm ván
  > \sum_{i=1}^n | cộng tất cả ván
  > \lim_{n\to\infty} | ván hẹp dần, hết chỗ hở
  + n=6[1..60]
  = \sum=[[8/3-2/(3*n*n)]] | $[[n]]$ tấm ván dưới $y=x^2$, từ 0 tới 2
  = \int_0^2x^2dx=\frac83\approx2.667 | con số nó tiến tới
  # -0.3..2.4 -0.4..4.5 [x|y]: sum x*x, 0, 2, n @2; curve x*x
- **Tổng quen thuộc**: $\sum i=\dfrac{n(n+1)}2$, $\sum i^2=\dfrac{n(n+1)(2n+1)}6$.
  ~ Xếp ghế thành bậc thang 1, 2, 3 tới $n$. Lấy hai bậc thang giống nhau ghép lại thì ra hình chữ nhật $n\times(n+1)$. Lấy một nửa.
  > n(n+1) | hình chữ nhật từ hai bậc thang
  > 2 | mỗi bậc thang là một nửa
  > 6 | với bình phương thì cần sáu khối ghép
  + n=5[1..10]
  = \frac{[[n]]\cdot[[n+1]]}2=[[n*(n+1)/2]] | $1+2+\dots+[[n]]$
  = \frac{[[n]]\cdot[[n+1]]\cdot[[2*n+1]]}6=[[n*(n+1)*(2*n+1)/6]] | $1^2+\dots+[[n]]^2$
  # 0..11 0..12 bare: bars k, 1, n, 1 @1; poly 0.5,0,0.5,n+1,n+0.5,n+1,n+0.5,0 @2
- **Tách khoảng**: $\displaystyle\int_a^cf=\int_a^bf+\int_b^cf$; đảo cận thì đổi dấu.
  ~ Quãng đường từ sáng tới tối bằng sáng tới trưa cộng trưa tới tối. Đi ngược lại thì tính âm.
  > \int_a^bf | đoạn đầu
  > \int_b^cf | đoạn sau
  > \int_a^cf | cả quãng
  + b=2[0.2..3.8/0.2]
  = [[b*b/2]]+[[8-b*b/2]]=8 | với $f=x$ từ 0 tới 4, cắt ở đâu cũng được 8
  # -0.3..4.3 -0.3..4.3 [x|y]: area x, 0, b @1; area x, b, 4 @2; curve x
- **Trung bình**: $f_{tb}=\dfrac1{b-a}\displaystyle\int_a^bf\,dx$.
  ~ San phẳng một đống cát thành mặt bằng, cùng bề ngang. Độ cao mặt bằng đó là giá trị trung bình.
  > \int_a^bf\,dx | tổng lượng cát
  > b-a | bề ngang
  > f_{tb} | độ cao sau khi san phẳng
  + b=3[1..3/0.5]
  = \frac1{[[b]]}\cdot[[b**3/3]]=[[b*b/3]] | với $f=x^2$ từ 0 tới $[[b]]$
  # -0.3..3.4 -0.5..9.5 [x|y]: area x*x, 0, b @2; line 0,b*b/3,b,b*b/3 @1; curve x*x, 0, b
# Ví dụ
**Đề.** Ước lượng $\displaystyle\int_0^4x^2dx$ bằng 4 cột lấy mép phải, rồi tính đúng bằng giới hạn.

**Bước 1.** $\Delta x=1$: $1+4+9+16=30$.

**Bước 2.** Với $n$ cột: $\Delta x=\dfrac4n$, tổng $=\dfrac{64}{n^3}\cdot\dfrac{n(n+1)(2n+1)}6$.

**Bước 3.** Cho $n\to\infty$: $\dfrac{64\cdot2}6=\dfrac{64}3\approx21.33$. Bốn cột cho 30 vì hàm tăng nên mép phải luôn thừa.
# Ngoài đời
Đồng hồ điện nhà bạn làm tổng Riemann suốt ngày. Công suất đổi liên tục: tủ lạnh chạy, tắt, máy lạnh bật. Đồng hồ đo công suất nhiều lần mỗi giây, nhân với khoảng thời gian ngắn, rồi cộng lại. Kết quả là số kWh trên hóa đơn.
# Lỗi hay gặp
- Quên phần dưới trục hoành mang dấu âm.
- Lẫn độ dời với quãng đường.
- Với mép trái, điểm cuối cùng là $x_{n-1}$, không phải $x_n$.
- Tính trung bình mà quên chia cho $b-a$.
# Câu hỏi
? 1 b=2..4 n=2|4
Ước lượng $\displaystyle\int_0^{[[b]]}x^2dx$ bằng $[[n]]$ cột đều nhau lấy **mép phải**.
= S(i=>(b*i/n)**2,1,n)*b/n
v: (b/n)**3*n*(n+1)*(2*n+1)/6
k: $\sum f(x_i)\Delta x$ với $x_i=i\Delta x$.
s: $\Delta x=[[b/n]]$. Tổng bình phương các mép phải là $[[S(i=>(b*i/n)**2,1,n)]]$. Nhân $\Delta x$ được $[[S(i=>(b*i/n)**2,1,n)*b/n]]$. Giá trị đúng: $[[b**3/3]]$.
? 1 r=2..6
Dùng hình học, tính $\displaystyle\int_{-[[r]]}^{[[r]]}\sqrt{[[r*r]]-x^2}\,dx$.
= pi*r*r/2
v: I(x=>sqrt(abs(r*r-x*x)),-r,r)
k: Đồ thị là nửa trên hình tròn bán kính $r$.
s: $\dfrac{\pi\cdot[[r*r]]}2\approx[[pi*r*r/2]]$.
? 2 p=3..9 q=-5..-1 r=1..6
$\displaystyle\int_0^3f=[[p]]$, $\displaystyle\int_3^5f=[[q]]$. Tính $\displaystyle\int_0^5(2f(x)+[[r]])\,dx$.
= 2*(p+q)+5*r
v: I(x=>2*p/3+r,0,3)+I(x=>2*q/2+r,3,5)
k: Tách khoảng và tính tuyến tính.
s: $\int_0^5f=[[p+q]]$. $2\cdot([[p+q]])+[[r]]\cdot5=[[2*(p+q)+5*r]]$.
? 2 a=1..4 b=5..8
Xe có vận tốc $v(t)=t-[[a]]$ (m/s) từ $t=0$ đến $t=[[b]]$ giây. Tính độ dời và quãng đường.
= b*b/2-a*b ; a*a/2+(b-a)**2/2
l: độ dời ; quãng đường
u: m
v: [I(t=>t-a,0,b),I(t=>a-t,0,a)+I(t=>t-a,a,b)]
k: Độ dời: diện tích có dấu. Quãng đường: diện tích của $|v|$.
s: Hai tam giác diện tích $[[a*a/2]]$ (dưới trục) và $[[(b-a)**2/2]]$ (trên trục). Trừ nhau và cộng nhau.
? 2 b=2..6 c=1..5
Tính giá trị trung bình của $f(x)=[[c]]x$ trên đoạn từ $0$ đến $[[b]]$.
= c*b/2
v: I(x=>c*x,0,b)/b
k: $\dfrac1{b-a}\int_a^bf$.
s: Diện tích tam giác $\dfrac{[[b]]\cdot[[c*b]]}2=[[c*b*b/2]]$, chia $[[b]]$ được $[[c*b/2]]$.
? 2
$f$ tăng trên $[a,b]$. So với tích phân đúng, tổng lấy mép **trái** sẽ
* nhỏ hơn
- lớn hơn
- bằng nhau
- không thể biết
v: S(i=>(i/10)**2/10,0,9)<1/3
k: Hàm tăng thì mép trái là chỗ thấp nhất của mỗi cột.
s: Mỗi cột nằm lọt dưới đường cong, nên tổng thiếu.
? 3 a=1..4 b=1..3
Tính $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\left([[a]]+\frac{[[b]]i}n\right)^2\frac{[[b]]}n$.
= ((a+b)**3-a**3)/3
v: I(x=>x*x,a,a+b)
k: Nhận ra tổng Riemann: $\Delta x=\dfrac{[[b]]}n$, $x_i=[[a]]+i\Delta x$.
s: Đây là $\displaystyle\int_{[[a]]}^{[[a+b]]}x^2dx=\dfrac{[[(a+b)**3]]-[[a**3]]}3\approx[[((a+b)**3-a**3)/3]]$.
