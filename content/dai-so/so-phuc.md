time: 30
# Hình dung
Trên trục số, nhân với $-1$ là quay đầu $180^\circ$. Vậy phép nhân nào làm **hai lần** thì thành quay đầu? Quay $90^\circ$. Gọi phép đó là $i$: $i\cdot i=-1$. Số phức không "ảo" chút nào. Nó là cách ghi **vừa xoay vừa phóng** bằng một con số.
@sim helix {"dist":9.5,"title":"Một điểm quay đều, hai cái bóng là cos và sin"}
Kéo thanh $t$. Điểm vàng quay trên vòng tròn trong khi thời gian trôi, nên nó vẽ một lò xo. Bóng trên sàn là $\cos t$, bóng trên tường là $\sin t$. Xoay hình để nhìn dọc trục: chỉ còn vòng tròn.
# Bài giảng
### Số có hai phần
$z=a+bi$ là điểm $(a;b)$ trên mặt phẳng. $a$ là phần thực, $b$ là phần ảo. Cộng thì cộng từng phần, y như cộng vectơ.

Nhân thì nhân phân phối, gặp $i^2$ thì thay bằng $-1$:
$$(2+3i)(1+4i)=2+8i+3i+12i^2=-10+11i$$

### Liên hợp, độ dài, phép chia
**Liên hợp** $\bar z=a-bi$ là ảnh soi gương qua trục thực. Độ dài $|z|=\sqrt{a^2+b^2}$. Tích $z\bar z=|z|^2$ là số thực, nên muốn chia thì nhân cả tử và mẫu với liên hợp của mẫu:
$$\frac{1+2i}{3-i}=\frac{(1+2i)(3+i)}{10}=\frac{1+7i}{10}$$
Liên hợp đi qua được phép cộng và phép nhân: $\overline{zw}=\bar z\,\bar w$. Và $|zw|=|z||w|$.

### Dạng cực
Thay vì nói "sang phải $a$, lên $b$", hãy nói "xa $r$, hướng $\theta$": $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$.

Nhân hai số phức: **nhân độ dài, cộng góc**. Đây là lý do số phức sinh ra để tả phép quay.

### Lũy thừa và căn
Nhân $n$ lần thì góc cộng $n$ lần: $(re^{i\theta})^n=r^ne^{in\theta}$. Đó là định lý De Moivre. $(1+i)^8$: độ dài $\sqrt2$, góc $45^\circ$. Tám lần: độ dài 16, góc $360^\circ$. Kết quả là 16.

Đi ngược lại: $z^n=1$ có đúng $n$ nghiệm, chia đều vòng tròn thành $n$ phần, như số giờ trên mặt đồng hồ.

### Định lý cơ bản của đại số
Mọi đa thức bậc $n\ge1$ có **đủ** $n$ nghiệm phức, tính cả nghiệm lặp. Không cần phát minh thêm loại số nào nữa. Nếu hệ số là số thực thì nghiệm không thực luôn đi theo cặp liên hợp $a\pm bi$. Vì vậy đa thức thực bậc lẻ phải có ít nhất một nghiệm thực.

Nhờ định lý này, mọi ma trận vuông đều có trị riêng phức.

### Chia đa thức, số dư, nhân tử
Đa thức chia có dư giống số nguyên: $f=qg+r$, bậc của $r$ nhỏ hơn bậc của $g$.
- Chia $f(x)$ cho $x-a$ thì số dư đúng bằng $f(a)$. Thay $x=a$ là thấy ngay.
- Vậy $x-a$ là nhân tử của $f$ khi và chỉ khi $f(a)=0$.

Tìm được một nghiệm thì chia ra để hạ một bậc, rồi tìm tiếp.
# Công thức
- **Nhân**: $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$.
  ~ Mở ngoặc như nhân đa thức bình thường. Chỉ có một luật mới: $i\cdot i$ thành $-1$, vì quay một phần tư vòng hai lần là quay đầu.
  > ac-bd | phần thực. Dấu trừ đến từ $i^2=-1$
  > ad+bc | phần ảo, gom hai số hạng có một chữ $i$
  + c=1[-3..3] d=1[-3..3]
  = (2+i)([[c]][[+d]]i)=([[2*c]][[+(-d)]])+([[2*d]][[+c]])i | với $a=2,b=1$
  = [[2*c-d]][[+(2*d+c)]]i | gom lại
  # -8..8 -8..8 [thực|ảo]: line 0,0,2,1 @1; line 0,0,c,d @2; line 0,0,2*c-d,2*d+c @3; dot 2*c-d,2*d+c @3
- **Độ dài**: $z\bar z=a^2+b^2=|z|^2$.
  ~ Từ nhà đi sang đông $a$, lên bắc $b$. Độ dài là đường chim bay, đúng Pythagore.
  > \bar z | ảnh của $z$ soi qua trục thực
  > a^2+b^2 | luôn là số thực không âm
  > |z|^2 | đường chim bay, bình phương
  + a=3[-4..4] b=2[-4..4]
  = ([[a]][[+b]]i)([[a]][[+(-b)]]i)=[[a*a]]+[[b*b]]=[[a*a+b*b]] | phần ảo triệt tiêu
  = |z|=[[sqrt(a*a+b*b)]] | đường chim bay
  # -5..5 -5..5 [thực|ảo]: line 0,0,a,b @3; dot a,b @2; dash a,b,a,-b; dot a,-b @1
- **Euler**: $e^{i\theta}=\cos\theta+i\sin\theta$.
  ~ Đi một quãng $\theta$ trên vành bánh xe bán kính 1. Bạn đang đứng ở đâu? Vế phải trả lời: ngang bao nhiêu, cao bao nhiêu.
  > e^{i\theta} | điểm trên vòng tròn sau khi đi quãng $\theta$
  > \cos\theta | bóng xuống trục ngang
  > \sin\theta | độ cao
  + d=60[0..360/15]
  = e^{i\cdot[[d]]^\circ}=[[cos(d*pi/180)]][[+sin(d*pi/180)]]i | ngang, rồi cao
  # -1.5..1.5 -1.5..1.5 [thực|ảo]: param cos(t), sin(t), 0, 6.283; line 0,0,cos(d*pi/180),0 @2; line cos(d*pi/180),0,cos(d*pi/180),sin(d*pi/180) @3; line 0,0,cos(d*pi/180),sin(d*pi/180) @1; dot cos(d*pi/180),sin(d*pi/180) @1
- **De Moivre**: $\left(re^{i\theta}\right)^n=r^ne^{in\theta}$.
  ~ Mỗi lần nhân là một lần "xoay thêm $\theta$, phóng thêm $r$ lần". Làm $n$ lần thì xoay $n\theta$, phóng $r^n$. Vỏ ốc lớn lên đúng như vậy.
  > r^n | độ dài nhân lên $n$ lần
  > e^{in\theta} | góc cộng $n$ lần
  + d=30[10..90/10] n=5[1..8]
  = (1.1\,e^{i\cdot[[d]]^\circ})^{[[n]]}=[[1.1**n]]\,e^{i\cdot[[d*n]]^\circ} | với $r=1.1$
  # -2.4..2.4 -2.4..2.4 [thực|ảo]: param 1.1**t*cos(t*d*pi/180), 1.1**t*sin(t*d*pi/180), 0, n @2; line 0,0,1.1**n*cos(n*d*pi/180),1.1**n*sin(n*d*pi/180) @1; dot 1.1**n*cos(n*d*pi/180),1.1**n*sin(n*d*pi/180) @1
- **Các căn của 1**: $z_k=e^{2\pi ik/n}$, $k=0,1,\dots,n-1$.
  ~ Cắt một chiếc bánh tròn thành $n$ miếng bằng nhau, nhát đầu ở hướng đông. Các điểm trên vành là đủ $n$ nghiệm của $z^n=1$.
  > k | số thứ tự nhát cắt
  > n | cắt bánh làm mấy miếng
  + n=5[2..12] k=1[0..11]
  = \text{góc}=[[k%n]]\cdot\frac{360^\circ}{[[n]]}=[[(k%n)*360/n]]^\circ | góc của nhát cắt thứ $k$
  = z=[[cos(2*pi*(k%n)/n)]][[+sin(2*pi*(k%n)/n)]]i | tọa độ của điểm đó
  # -1.5..1.5 -1.5..1.5 [thực|ảo]: param cos(t), sin(t), 0, 6.283; line 0,0,1,0; line 0,0,cos(2*pi*(k%n)/n),sin(2*pi*(k%n)/n) @1; dot cos(2*pi*(k%n)/n),sin(2*pi*(k%n)/n) @1
- **Số dư**: $f(x)=(x-a)\,q(x)+f(a)$.
  ~ Chia 17 cái kẹo cho 5 bạn thì dư 2. Đa thức cũng vậy, và số dư khi chia cho $x-a$ có sẵn: chỉ cần thay $a$ vào.
  > q(x) | thương, thấp hơn $f$ một bậc
  > f(a) | số dư. Bằng 0 thì $x-a$ là nhân tử
  + a=1[-3..3]
  = f([[a]])=[[a*a-a-2]] | với $f(x)=x^2-x-2$
  # -4..4 -4..12 [x|y]: curve x*x-x-2 @1; dash a,0,a,a*a-a-2; dot a,a*a-a-2 @2
# Ví dụ
**Đề.** Giải $z^3=8i$.

**Bước 1.** Viết dạng cực: $8i$ có độ dài 8, góc $90^\circ$.

**Bước 2.** Độ dài của $z$ là $\sqrt[3]8=2$. Góc đầu tiên là $90^\circ:3=30^\circ$.

**Bước 3.** Ba nghiệm cách nhau $360^\circ:3=120^\circ$: các góc $30^\circ,150^\circ,270^\circ$.

**Bước 4.** $z_1=\sqrt3+i$, $z_2=-\sqrt3+i$, $z_3=-2i$. Thử nghiệm cuối: $(-2i)^3=-8i^3=8i$. Đúng.
# Ngoài đời
Điện xoay chiều ở Việt Nam đổi chiều 50 chu kỳ mỗi giây. Kỹ sư ghi dòng điện bằng số phức $Ie^{i\omega t}$: độ dài là cường độ, góc là độ lệch pha. Cuộn dây có trở kháng $i\omega L$, tức vừa cản vừa làm trễ một phần tư chu kỳ. Một mạch rắc rối trở thành phép chia hai số phức.

Điện thoại cũng gửi dữ liệu như vậy. Với 64-QAM, mỗi nhịp sóng là một trong 64 điểm trên mặt phẳng phức, chở được 6 bit.
# Lỗi hay gặp
- Viết $\sqrt{-4}\cdot\sqrt{-9}=\sqrt{36}=6$. Đúng là $2i\cdot3i=-6$.
- Quên dấu trừ: $(bi)(di)=-bd$.
- Tính góc bằng $\arctan\frac ba$ mà không xem điểm nằm ở góc phần tư nào. $-1-i$ có góc $225^\circ$, không phải $45^\circ$.
- Lấy căn bậc $n$ mà chỉ ghi một nghiệm.
# Câu hỏi
? 1 a=-4..4!0 b=-4..4!0 c=-4..4!0 d=-4..4!0
Tính $([[a]][[+b]]i)([[c]][[+d]]i)$.
= a*c-b*d ; a*d+b*c
l: phần thực ; phần ảo
v: mv([[a,-b],[b,a]],[c,d])
k: Nhân phân phối, $i^2=-1$.
s: Thực: $[[a*c]]-([[b*d]])=[[a*c-b*d]]$. Ảo: $[[a*d]]+([[b*c]])=[[a*d+b*c]]$.
? 1 a=-6..6!0 b=-6..6!0
Tính $|z|$ với $z=[[a]][[+b]]i$.
= sqrt(a*a+b*b)
v: norm([a,b])
k: $|z|=\sqrt{a^2+b^2}$.
s: $\sqrt{[[a*a]]+[[b*b]]}=\sqrt{[[a*a+b*b]]}\approx[[sqrt(a*a+b*b)]]$.
? 2 a=-4..4!0 b=-4..4!0 c=1..4 d=-3..3!0
Viết $\dfrac{[[a]][[+b]]i}{[[c]][[+d]]i}$ dưới dạng $x+yi$.
= (a*c+b*d)/(c*c+d*d) ; (b*c-a*d)/(c*c+d*d)
l: $x$ ; $y$
v: solve([[c,-d],[d,c]],[a,b])
k: Nhân tử và mẫu với liên hợp của mẫu.
s: Mẫu: $[[c*c]]+[[d*d]]=[[c*c+d*d]]$. Tử: $[[a*c+b*d]][[+(b*c-a*d)]]i$.
? 2 n=2..12
$(1+i)^{[[n]]}$ có độ dài bao nhiêu?
= 2**(n/2)
v: norm(mv(mpow([[1,-1],[1,1]],n),[1,0]))
k: De Moivre: độ dài lũy thừa lên $n$. $|1+i|=\sqrt2$.
s: $(\sqrt2)^{[[n]]}\approx[[2**(n/2)]]$.
? 2 a=-3..3 p=-5..5 q=-6..6
Tìm số dư khi chia $x^3[[+p]]x[[+q]]$ cho $x[[+(-a)]]$.
if: p!=0 && q!=0 && a!=0
= a**3+p*a+q
v: [1,0,p,q].reduce((r,c)=>r*a+c,0)
k: Số dư khi chia cho $x-a$ là $f(a)$.
s: Thay $x=[[a]]$: $[[a**3]][[+p*a]][[+q]]=[[a**3+p*a+q]]$.
? 2
Đa thức hệ số thực bậc 4 có nghiệm $2+3i$ và $-i$. Hai nghiệm còn lại là gì?
* $2-3i$ và $i$
- $-2-3i$ và $i$
- $3+2i$ và $1$
- Không đủ dữ kiện
k: Hệ số thực thì nghiệm phức đi theo cặp liên hợp.
s: Liên hợp của $2+3i$ là $2-3i$. Liên hợp của $-i$ là $i$. Đủ 4 nghiệm.
? 3 n=3..6 r=2..3
Phương trình $z^{[[n]]}=[[r**n]]$ có $[[n]]$ nghiệm nằm trên một vòng tròn. Hai nghiệm cạnh nhau cách nhau bao xa?
= 2*r*sin(pi/n)
v: hypot(r*cos(2*pi/n)-r,r*sin(2*pi/n))
k: Các nghiệm chia đều vòng tròn bán kính $\sqrt[n]{\cdot}$. Dây cung của góc $\alpha$ dài $2r\sin\frac\alpha2$.
s: Bán kính $[[r]]$, góc giữa hai nghiệm $[[360/n]]^\circ$. Dây: $2\cdot[[r]]\sin[[180/n]]^\circ\approx[[2*r*sin(pi/n)]]$.
