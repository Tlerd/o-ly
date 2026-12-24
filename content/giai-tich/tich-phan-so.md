time: 20
# Hình dung
Bạn chỉ có vài số đo độ sâu của ao, không có công thức. Hoặc có công thức mà không ai tìm được nguyên hàm. Vẫn phải trả lời. Khi đó nối các điểm bằng **đoạn thẳng** (hình thang), hoặc nối mượt hơn bằng những **parabol** nhỏ (Simpson).
@sim riemann {"f":"4 sin(x/1.3)+1","m":"simpson","n":4,"view":[-0.5,5,-0.8,6],"title":"Đổi cách lấy chiều cao và xem sai số"}
# Bài giảng
### Ba quy tắc
- **Điểm giữa** $M_n$: cột cao bằng giá trị ở giữa.
- **Hình thang** $T_n$: nối hai đầu mỗi khoảng.
- **Simpson** $S_n$: cứ hai khoảng vẽ một parabol qua ba điểm. Trọng số $1,4,2,4,\dots,4,1$. Cần $n$ **chẵn**.

### Ai thừa ai thiếu
Đồ thị ngửa ($f''>0$): hình thang nằm trên đường cong nên thừa, điểm giữa thì thiếu. Sai số điểm giữa chỉ khoảng **nửa** hình thang và ngược dấu. Trộn hai cái theo tỉ lệ $\dfrac{2M+T}3$ thì sai số gần như triệt tiêu. Đó chính là Simpson!

### Sai số giảm nhanh cỡ nào
Tăng $n$ gấp đôi: hình thang và điểm giữa sai ít đi 4 lần, Simpson sai ít đi **16 lần**. Vì vậy máy tính cầm tay thích Simpson.

### Chọn $n$
Dùng công thức chặn sai số, giải ra $n$, làm tròn lên (Simpson thì làm tròn lên số chẵn).

### Hai cách nói về sai số
**Sai số tuyệt đối** là $|\text{gần đúng}-\text{đúng}|$. **Sai số tương đối** chia nó cho $|\text{đúng}|$, thường ghi bằng phần trăm. Lệch 1 cm khi đo cây bút là nhiều, khi đo con đường thì không đáng kể.
# Công thức
- **Hình thang**: $T_n=\dfrac{\Delta x}2[f_0+2f_1+\dots+2f_{n-1}+f_n]$.
  ~ Đo diện tích ao bằng cách cứ cách một đoạn thì đo bề rộng, rồi nối các đỉnh bằng dây thẳng. Mỗi khúc là một hình thang.
  > \dfrac{\Delta x}2 | nửa bề ngang một khúc
  > f_0 | mép đầu, chỉ thuộc một khúc
  > 2f_1 | mép giữa thuộc hai khúc nên tính hai lần
  + n=4[1..20]
  = T_{[[n]]}=[[2/(2*n)*range(1,n).reduce((s,i)=>s+(2*(i-1)/n)**2+(2*i/n)**2,0)]] | với $\int_0^2x^2dx\approx2.6667$
  # -0.3..2.4 -0.4..4.5 [x|]: param (floor(t*n)+(t*n)%1)/n*2, (floor(t*n)/n*2)**2*(1-(t*n)%1)+((floor(t*n)+1)/n*2)**2*((t*n)%1), 0, 0.9999 @1; curve x*x @2
- **Simpson**: $S_n=\dfrac{\Delta x}3[f_0+4f_1+2f_2+\dots+4f_{n-1}+f_n]$.
  ~ Thay dây thẳng bằng thước cong mềm. Thước cong qua ba điểm ôm bờ ao sát hơn hẳn.
  > 4f_1 | điểm giữa của mỗi thước nặng nhất
  > 2f_2 | chỗ hai thước nối nhau
  > \dfrac{\Delta x}3 | bề ngang chia 3
  + n=4[2..12/2]
  = S_{[[n]]}=[[1/(3*n)*(1+exp(1)+range(1,n-1).reduce((s,i)=>s+(i%2?4:2)*exp(i/n),0))]] | $\int_0^1e^xdx$
  = e-1=[[exp(1)-1]] | số thật
- **Sai số**: $|E_T|\le\dfrac{M(b-a)^3}{12n^2}$, $|E_M|\le\dfrac{M(b-a)^3}{24n^2}$ với $M\ge|f''|$.
  ~ Khúc càng ngắn sai càng ít: chia gấp đôi thì sai giảm 4 lần. Đường càng cong thì dây thẳng càng hở.
  > M | đường cong nhất cỡ nào
  > n^2 | gấp đôi số khúc, sai còn $\frac14$
  > 24 | điểm giữa chỉ sai một nửa so với hình thang
  + n=10[1..50]
  = \frac{1\cdot1^3}{12\cdot[[n]]^2}=[[1/(12*n*n)]] | với $M=1$, đoạn dài 1
- **Simpson**: $|E_S|\le\dfrac{M(b-a)^5}{180n^4}$ với $M\ge|f^{(4)}|$.
  ~ Thước cong khớp tốt nên chia gấp đôi thì sai giảm tới 16 lần.
  > n^4 | gấp đôi số khúc, sai còn $\frac1{16}$
  > M | đo độ cong thay đổi thất thường cỡ nào
  + n=10[2..50/2]
  = \frac1{180\cdot[[n]]^4}=[[1/(180*n**4)]] | với $M=1$, đoạn dài 1
# Ví dụ
**Đề.** Tính gần đúng $\displaystyle\int_0^2x^4dx$ (đúng là 6.4) với $n=2$.

**Bước 1.** $f_0=0$, $f_1=1$, $f_2=16$, $\Delta x=1$.

**Bước 2.** $T_2=\dfrac12(0+2+16)=9$.

**Bước 3.** $S_2=\dfrac13(0+4+16)=6.67$. Cùng ba số đo mà Simpson tốt hơn hẳn.
# Ngoài đời
Người ta đo dòng chảy của sông bằng cách đo độ sâu ở vài chỗ cách đều từ bờ này sang bờ kia, rồi dùng Simpson để ra tiết diện. Nhân với tốc độ nước là được lưu lượng, con số dùng để báo lũ. Không ai có công thức cho đáy sông.
# Lỗi hay gặp
- Dùng Simpson với $n$ lẻ.
- Nhầm trọng số: hai đầu là 1, không phải 2 hay 4.
- Dùng $\dfrac{\Delta x}3$ cho hình thang.
- Lấy $f''$ tại một điểm thay vì giá trị lớn nhất trên cả đoạn.
# Câu hỏi
? 1 a=1..9 b=1..9 c=1..9
Số đo tại $x=0,1,2$ là $[[a]],[[b]],[[c]]$. Tính $\displaystyle\int_0^2f$ bằng hình thang và Simpson.
= a/2+b+c/2 ; (a+4*b+c)/3
l: hình thang ; Simpson
v: [I(x=>a+(b-a)*x,0,1)+I(x=>b+(c-b)*(x-1),1,2),(w=>I(x=>w[0]+w[1]*x+w[2]*x*x,0,2))(solve([[1,0,0],[1,1,1],[1,2,4]],[a,b,c]))]
k: Trọng số $1,2,1$ nhân $\frac{\Delta x}2$ và $1,4,1$ nhân $\frac{\Delta x}3$.
s: $\dfrac12([[a]]+[[2*b]]+[[c]])=[[a/2+b+c/2]]$; $\dfrac13([[a]]+[[4*b]]+[[c]])\approx[[(a+4*b+c)/3]]$.
? 1
Quy tắc Simpson yêu cầu $n$ thế nào?
* Chẵn
- Lẻ
- Chia hết cho 3
- Bất kỳ
k: Mỗi parabol phủ hai khoảng.
s: Các khoảng phải ghép được thành từng cặp.
? 2 b=2..5
Dùng hình thang với $n=4$ để tính $\displaystyle\int_1^{[[b]]}\frac{dx}x$ (ghi ít nhất 4 chữ số lẻ).
= (b-1)/8*(1+1/b+2*S(i=>1/(1+i*(b-1)/4),1,3))
v: S(i=>(b-1)/8*(1/(1+i*(b-1)/4)+1/(1+(i+1)*(b-1)/4)),0,3)
k: $T_n=\frac{\Delta x}2[f_0+2f_1+\dots+f_n]$.
s: $\Delta x=[[(b-1)/4]]$. $T_4\approx[[(b-1)/8*(1+1/b+2*S(i=>1/(1+i*(b-1)/4),1,3))]]$. Giá trị đúng $\ln[[b]]=[[ln(b)]]$, hơi nhỏ hơn vì đồ thị ngửa.
? 2 t=2..9 m=2..9
Biết $T_n=[[t+10]]$ và $M_n=[[m+10]]$. Tính $S_{2n}$.
= (2*(m+10)+t+10)/3
v: dot([1/3,2/3],[t+10,m+10])
k: $S_{2n}=\dfrac{2M_n+T_n}3$.
s: $\dfrac{[[2*(m+10)]]+[[t+10]]}3\approx[[(2*(m+10)+t+10)/3]]$.
? 2 e=16|32|48|80 k=2..3
Simpson với $n=10$ sai $[[e]]\times10^{-5}$. Với $n=[[10*k]]$, sai số khoảng bao nhiêu lần $10^{-5}$?
= e/k**4
v: e*(10/(10*k))**4
k: Sai số Simpson tỉ lệ với $\dfrac1{n^4}$.
s: $\dfrac{[[e]]}{[[k]]^4}\approx[[e/k**4]]$.
? 3 M=2|6|12 b=2..3 p=2..4
$|f''|\le[[M]]$ trên $[0,[[b]]]$. Cần $n$ nhỏ nhất bao nhiêu để hình thang chắc chắn sai không quá $10^{-[[p]]}$?
= ceil(sqrt(M*b**3/12*10**p)-1e-9)
v: range(1,2000).find(n=>M*b**3/(12*n*n)<=10**-p*(1+1e-12))
k: $\dfrac{M(b-a)^3}{12n^2}\le E$.
s: $n\ge\sqrt{\dfrac{[[M]]\cdot[[b**3]]\cdot10^{[[p]]}}{12}}\approx[[sqrt(M*b**3/12*10**p)]]$, làm tròn lên $[[ceil(sqrt(M*b**3/12*10**p)-1e-9)]]$.
? 3
Hàm $f$ dương, giảm và ngửa ($f''>0$). Sắp xếp $M_n$, $T_n$ và $I$ đúng.
* $M_n<I<T_n$
- $T_n<I<M_n$
- $I<M_n<T_n$
- $M_n<T_n<I$
v: 2/3<ln(2)&&ln(2)<0.75
k: Đồ thị ngửa: dây cung nằm trên, tiếp tuyến ở giữa nằm dưới.
s: Thử $\int_1^2\frac{dx}x$ với $n=1$: $M=0.667$, $I=0.693$, $T=0.75$.
