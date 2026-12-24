time: 25
# Hình dung
Nếm một ly sinh tố và nói được "ba phần xoài, một phần chuối". Chuỗi Fourier làm vậy với tín hiệu: nghe một âm thanh phức tạp, tìm ra nó gồm bao nhiêu phần của từng **nốt thuần**. Mọi sóng lặp lại đều là sinh tố của sin và cos.
@sim fourier
Mỗi số hạng $\sin$ là một vòng tròn quay. Cộng các số hạng là gắn vòng này lên vòng kia.
@video epicycle

Kéo dài vòng quay theo thời gian thì thấy cả hai cùng lúc: vòng tròn và sóng. Tăng số vòng tròn rồi nhìn bóng trên tường.
@sim helix {"dist":9.5,"n":3,"t":10,"title":"Nhiều vòng tròn quay cộng lại thành sóng vuông"}
# Bài giảng
### Cơ sở gồm toàn sóng
Trên $[-\pi,\pi]$ với $\langle f,g\rangle=\displaystyle\int_{-\pi}^\pi fg\,dx$, các hàm
$$1,\ \cos x,\ \sin x,\ \cos2x,\ \sin2x,\dots$$
đôi một **trực giao**. Vậy hệ số chỉ là những cái bóng, tính riêng từng cái, như ở bài phép chiếu.

### Hệ số
$$a_0=\frac1{2\pi}\int_{-\pi}^\pi f,\quad a_k=\frac1\pi\int_{-\pi}^\pi f\cos kx,\quad b_k=\frac1\pi\int_{-\pi}^\pi f\sin kx$$
$a_0$ là trung bình. $\|\cos kx\|^2=\pi$ giải thích mẫu số.

### Tiết kiệm công sức
$f$ chẵn: mọi $b_k=0$. $f$ lẻ: mọi $a_k=0$.

### Tốt nhất có thể
Giữ $N$ sóng đầu là **phép chiếu** của $f$: không cách phối nào khác của các sóng đó gần $f$ hơn, theo bình phương sai số.

### Gai Gibbs
Ở chỗ nhảy, tổng riêng luôn vọt lố khoảng 9% độ cao bước nhảy, dù $N$ lớn đến đâu. Gai chỉ hẹp lại, không thấp xuống. Hãy tăng $N$ trong mô phỏng để thấy.
# Công thức
- **Chuỗi**: $f(x)\approx a_0+\displaystyle\sum_{k=1}^N(a_k\cos kx+b_k\sin kx)$.
  ~ Bản nhạc nào cũng là nhiều nốt đơn chồng lên nhau. $a_k$, $b_k$ là âm lượng của nốt thứ $k$.
  > a_0 | mức nền, trung bình
  > a_k\cos kx | nốt thứ $k$, kiểu cos
  > b_k\sin kx | nốt thứ $k$, kiểu sin
  + a=1[-1..1/0.1] b=0.5[-1..1/0.1]
  = [[a]]\sin x[[+b]]\sin3x | trộn hai nốt
  # -3.2..3.2 -2.2..2.2 [x|]: curve a*sin(x) @2; curve b*sin(3*x) @3; curve a*sin(x)+b*sin(3*x) @1
- **Sóng vuông** ($-1$ rồi $1$): $\dfrac4\pi\left(\sin x+\dfrac{\sin3x}3+\dfrac{\sin5x}5+\dots\right)$.
  ~ Bật tắt công tắc cho ra sóng vuông. Ghép dần các sóng tròn 1, 3, 5 nhịp thì góc vuông hiện ra.
  > \sin x | nốt chính
  > \dfrac{\sin3x}3 | nhanh gấp 3, nhỏ còn một phần ba
  > \dfrac4\pi | chỉnh cho cao đúng 1
  + N=3[1..15]
  = \text{dùng }[[N]]\text{ sóng, nhanh nhất }\sin[[2*N-1]]x | thêm sóng thì vuông hơn
  # -3.2..3.2 -1.6..1.6 [x|]: curve x<0?-1:1 @2; curve 4/pi*range(1,N).reduce((s,k)=>s+sin((2*k-1)*x)/(2*k-1),0) @1
- **$f(x)=x$**: $2\left(\sin x-\dfrac{\sin2x}2+\dfrac{\sin3x}3-\dots\right)$.
  ~ Răng cưa: đi lên đều rồi rơi thẳng xuống. Lần này cần mọi nhịp, dấu cộng trừ xen kẽ.
  > \sin x | nốt chính
  > \dfrac{\sin2x}2 | nhanh gấp đôi, trừ đi
  > \dfrac{\sin3x}3 | nhanh gấp ba, cộng vào
  + N=4[1..20]
  = \text{tại }x=1:\ [[2*range(1,N).reduce((s,k)=>s+(k%2?1:-1)*sin(k)/k,0)]] | $[[N]]$ sóng; số đúng là 1
  # -3.2..3.2 -4..4 [x|]: curve x @2; curve 2*range(1,N).reduce((s,k)=>s+(k%2?1:-1)*sin(k*x)/k,0) @1
- **Parseval**: $\dfrac1\pi\displaystyle\int_{-\pi}^\pi f^2=2a_0^2+\sum(a_k^2+b_k^2)$.
  ~ Hóa đơn điện của cả bản nhạc bằng tổng hóa đơn của từng nốt. Đó là Pythagoras cho âm thanh.
  > \int_{-\pi}^\pi f^2 | năng lượng cả bản nhạc
  > a_k^2+b_k^2 | năng lượng nốt thứ $k$
  + a=3[0..5] b=4[0..5]
  = [[a]]^2+[[b]]^2=[[a*a+b*b]] | $f=[[a]]\sin x+[[b]]\sin2x$
# Ví dụ
**Đề.** Tìm $b_k$ của $f(x)=x$ trên $[-\pi,\pi]$.

**Bước 1.** $f$ lẻ nên $a_k=0$. $b_k=\dfrac2\pi\displaystyle\int_0^\pi x\sin kx\,dx$.

**Bước 2.** Từng phần: $\left[-\dfrac{x\cos kx}k\right]_0^\pi=-\dfrac{\pi\cos k\pi}k$, phần còn lại bằng 0.

**Bước 3.** $b_k=\dfrac{2(-1)^{k+1}}k$.
# Ngoài đời
Cùng nốt La 440 Hz, tiếng sáo và tiếng đàn violin khác hẳn nhau. Sáo gần như chỉ có một sóng. Violin có thêm nhiều sóng 880, 1320, 1760 Hz. Bộ hệ số Fourier chính là **âm sắc**. Đàn điện tử chép tiếng nhạc cụ bằng cách trộn lại đúng bộ hệ số đó.
# Lỗi hay gặp
- Dùng $\dfrac1\pi$ cho $a_0$. Với cách viết này phải là $\dfrac1{2\pi}$.
- Quên xét chẵn lẻ rồi tính tích phân vô ích.
- $\cos k\pi=(-1)^k$, không phải 1.
- Tưởng thêm nhiều sóng thì hết gai Gibbs.
# Câu hỏi
? 1 a=1..5 b=1..5 c=1..5
$f(x)=[[a]]+[[b]]\cos2x+[[c]]\sin3x$. Tìm $a_0$, $a_2$, $b_3$.
= a ; b ; c
l: $a_0$ ; $a_2$ ; $b_3$
v: (f=>[I(f,-pi,pi)/(2*pi),I(x=>f(x)*cos(2*x),-pi,pi)/pi,I(x=>f(x)*sin(3*x),-pi,pi)/pi])(x=>a+b*cos(2*x)+c*sin(3*x))
k: Khai triển theo cơ sở là duy nhất.
s: $f$ đã viết sẵn theo cơ sở Fourier, chỉ việc đọc hệ số.
? 1
$f(x)=x^3$ trên $[-\pi,\pi]$. Hệ số nào chắc chắn bằng 0?
* Mọi $a_k$
- Mọi $b_k$
- Chỉ $a_0$
- Không hệ số nào
k: Hàm lẻ chỉ có sóng sin.
s: $x^3\cos kx$ là hàm lẻ, tích phân trên đoạn đối xứng bằng 0.
? 2 k=1..6 c=1..4
Tìm $b_{[[k]]}$ của $f(x)=[[c]]x$ trên $[-\pi,\pi]$.
= 2*c*(-1)**(k+1)/k
v: I(x=>c*x*sin(k*x),-pi,pi)/pi
k: $b_k=\dfrac{2(-1)^{k+1}}k$ cho $f=x$, rồi nhân $[[c]]$.
s: $[[c]]\cdot\dfrac{2\cdot([[(-1)**(k+1)]])}{[[k]]}\approx[[2*c*(-1)**(k+1)/k]]$.
? 2 h=1..5 k=1|3|5
Sóng vuông bằng $-[[h]]$ trên $(-\pi,0)$ và $[[h]]$ trên $(0,\pi)$. Tìm $b_{[[k]]}$.
= 4*h/(pi*k)
v: 2/pi*I(x=>h*sin(k*x),0,pi)
k: $b_k=\dfrac2\pi\displaystyle\int_0^\pi h\sin kx\,dx$.
s: $\dfrac{2\cdot[[h]]}\pi\cdot\dfrac{1-\cos[[k]]\pi}{[[k]]}=\dfrac{[[4*h]]}{[[k]]\pi}\approx[[4*h/(pi*k)]]$.
? 2 c=1..4
Tìm $a_0$ của $f(x)=[[c]]x^2$ trên $[-\pi,\pi]$.
= c*pi*pi/3
v: I(x=>c*x*x,-pi,pi)/(2*pi)
k: $a_0$ là giá trị trung bình của $f$.
s: $\dfrac{[[c]]}{2\pi}\cdot\dfrac{2\pi^3}3=\dfrac{[[c]]\pi^2}3\approx[[c*pi*pi/3]]$.
? 2
Vì sao các hệ số Fourier tính riêng từng cái được?
* Vì các hàm sin và cos đó đôi một trực giao
- Vì sin và cos là hàm tuần hoàn
- Vì sin và cos bị chặn
- Vì chuỗi luôn hội tụ
k: Cơ sở trực giao thì mỗi hệ số là một cái bóng.
s: Với cơ sở không trực giao, phải giải hệ phương trình cho mọi hệ số cùng lúc.
? 3 k=1..4
Tìm $a_{[[k]]}$ của $f(x)=x^2$ trên $[-\pi,\pi]$.
= 4*(-1)**k/(k*k)
v: I(x=>x*x*cos(k*x),-pi,pi)/pi
k: Từng phần hai lần.
s: $a_k=\dfrac{4(-1)^k}{k^2}\approx[[4*(-1)**k/(k*k)]]$. Hệ số giảm theo $\frac1{k^2}$, nhanh hơn sóng vuông vì hàm này không nhảy.
