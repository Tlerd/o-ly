time: 25
# Hình dung
Đa thức là hàm dễ chịu nhất: chỉ cần cộng và nhân. Nếu cho phép đa thức **dài vô hạn**, ta viết được gần như mọi hàm quen thuộc. Chỉ có một điều kiện: đừng đi quá xa tâm. Trong **bán kính hội tụ** thì khớp hoàn hảo, ra ngoài thì vỡ tung.
@sim taylor {"k":"geo","n":6,"x":0.5,"view":[-2,2,-2,6],"title":"1/(1−x): khớp trong (−1; 1), vỡ ở ngoài"}
# Bài giảng
### Dạng
$\sum c_n(x-a)^n$, tâm $a$. Tại $x=a$ luôn hội tụ.

### Bán kính hội tụ
Có một số $R$: trong khoảng $|x-a|<R$ hội tụ, ngoài thì phân kỳ. **Hai đầu mút** phải thử riêng từng cái. Tìm $R$ bằng kiểm tra tỉ số.

### Viên gạch gốc
$$\frac1{1-x}=1+x+x^2+\dots,\quad|x|<1$$
Từ nó suy ra rất nhiều chuỗi khác:
- Thay $x\to-x^2$: $\dfrac1{1+x^2}=1-x^2+x^4-\dots$
- Tích phân: $\arctan x=x-\dfrac{x^3}3+\dfrac{x^5}5-\dots$
- Đạo hàm: $\dfrac1{(1-x)^2}=1+2x+3x^2+\dots$

### Đạo hàm và tích phân từng số hạng
Được phép, bán kính $R$ không đổi. Đầu mút có thể đổi số phận.

### Duy nhất
Một hàm chỉ có **một** chuỗi lũy thừa tại mỗi tâm. Tìm bằng cách nào cũng ra cùng kết quả, nên hãy chọn cách nhanh nhất.

### Cộng và nhân hai chuỗi
Trên khoảng cả hai cùng hội tụ, hãy coi chúng như đa thức dài. Cộng thì cộng hệ số cùng bậc. Nhân thì gom mọi cặp có tổng bậc bằng $n$:
$$\Big(\sum c_nx^n\Big)\Big(\sum d_nx^n\Big)=\sum e_nx^n,\qquad e_n=c_0d_n+c_1d_{n-1}+\dots+c_nd_0$$
Ví dụ $\dfrac1{1-x}\cdot\dfrac1{1-x}$: mọi hệ số đều là 1, nên $e_n=n+1$. Đúng bằng chuỗi của $\dfrac1{(1-x)^2}$ ở trên.
# Công thức
- **Bán kính**: $R=\lim\left|\dfrac{c_n}{c_{n+1}}\right|$.
  ~ Sóng điện thoại chỉ phủ trong một bán kính quanh trạm. Chuỗi cũng vậy: đứng gần tâm thì dùng được, ra ngoài thì mất sóng.
  > R | phủ xa bao nhiêu
  > \dfrac{c_n}{c_{n+1}} | hệ số trước chia hệ số sau
  + a=2[1..5]
  = R=\frac{[[a]]^n}{[[a]]^{n+1}}=[[1/a]] | với $\sum[[a]]^nx^n$
  # -1.3..1.3 -0.6..0.6 bare: line -1.3,0,1.3,0; line -1/a,0,1/a,0 @1; dot 0,0 @2; dash 1/a,-0.4,1/a,0.4 @1; dash -1/a,-0.4,-1/a,0.4 @1
- $\dfrac1{1-x}=\sum x^n$; $\dfrac1{(1-x)^2}=\sum_{n\ge1}nx^{n-1}$.
  ~ Đây chính là chuỗi ăn bánh, viết ngược lại. Lấy đạo hàm từng số hạng thì được dòng thứ hai.
  > \dfrac1{1-x} | công thức gọn
  > \sum x^n | cộng mãi $1+x+x^2+\dots$
  > nx^{n-1} | đạo hàm từng số hạng
  + x=0.5[-0.9..0.9/0.1] N=4[1..20]
  = 1+x+\dots+x^{[[N]]}=[[(1-x**(N+1))/(1-x)]] | cộng tới bậc $[[N]]$
  = \frac1{1-([[x]])}=[[1/(1-x)]] | số đúng
  # -1..1 -0.5..6 [x|]: curve 1/(1-x) @2; curve (1-x**(N+1))/(1-x) @1; dot x,1/(1-x) @3
- $\ln(1+x)=\sum_{n\ge1}\dfrac{(-1)^{n+1}x^n}n$, $-1<x\le1$.
  ~ Máy tính bấm $\ln$ thế nào khi nó chỉ biết cộng và nhân? Nó dùng tổng kiểu này.
  > \dfrac{(-1)^{n+1}x^n}n | số hạng thứ $n$
  + x=0.5[-0.9..1/0.1] N=4[1..20]
  = \text{tổng}=[[range(1,N).reduce((s,k)=>s+(k%2?1:-1)*x**k/k,0)]] | $[[N]]$ số hạng
  = \ln([[1+x]])=[[ln(1+x)]] | số đúng
  # -0.95..2 -3..2 [x|]: curve ln(1+x) @2; curve range(1,N).reduce((s,k)=>s+(k%2?1:-1)*x**k/k,0) @1; dot x,ln(1+x) @3
- $\arctan x=\sum_{n\ge0}\dfrac{(-1)^nx^{2n+1}}{2n+1}$, $|x|\le1$.
  ~ Thay $x=1$ thì ra $\frac\pi4=1-\frac13+\frac15-\dots$. Số $\pi$ của hình tròn hiện ra từ các số lẻ.
  > (-1)^n | xen kẽ cộng và trừ
  > 2n+1 | chỉ dùng số lẻ
  + N=10[1..200]
  = 4\left(1-\tfrac13+\tfrac15-\dots\right)=[[4*range(0,N-1).reduce((s,k)=>s+(k%2?-1:1)/(2*k+1),0)]] | $[[N]]$ số hạng, tiến tới $\pi$
# Ví dụ
**Đề.** Tìm khoảng hội tụ của $\displaystyle\sum\frac{(x-2)^n}{n\,3^n}$.

**Bước 1.** Tỉ số: $\dfrac{|x-2|}3\cdot\dfrac n{n+1}\to\dfrac{|x-2|}3<1$, nên $R=3$.

**Bước 2.** $x=5$: $\sum\frac1n$ phân kỳ. $x=-1$: $\sum\frac{(-1)^n}n$ hội tụ.

**Bước 3.** Khoảng hội tụ $[-1;5)$.
# Ngoài đời
Trước khi có máy tính, người ta tính $\pi$ bằng chuỗi arctan. Dùng $x=1$ thì cực chậm: cần hàng nghìn số hạng cho 3 chữ số. Năm 1706 John Machin dùng $\dfrac\pi4=4\arctan\dfrac15-\arctan\dfrac1{239}$. Vì $\frac15$ nằm sâu trong bán kính hội tụ, ông tính được 100 chữ số bằng tay.
# Lỗi hay gặp
- Quên thử hai đầu mút.
- Lấy nghịch đảo: $R=\dfrac1\rho$, không phải $\rho$.
- Dùng $\dfrac1{1-x}=\sum x^n$ tại $x=2$.
- Quên hằng số khi tích phân từng số hạng.
# Câu hỏi
? 1 k=2..9 a=-4..4!0
Tìm bán kính hội tụ của $\displaystyle\sum\frac{(x [[+(-a)]])^n}{[[k]]^n}$.
= k
v: lim(n=>k**(n+1-n),inf)
k: Tỉ số phải nhỏ hơn 1.
s: $\dfrac{|x-([[a]])|}{[[k]]}<1$, nên $R=[[k]]$.
? 1 x=0.2|0.5|-0.5|0.25|-0.2
Tính $1+x+x^2+x^3+\dots$ tại $x=[[x]]$.
= 1/(1-x)
v: S(n=>x**n,0,200)
k: $\frac1{1-x}$ khi $|x|<1$.
s: $\dfrac1{1-([[x]])}\approx[[1/(1-x)]]$.
? 2 x=0.2|0.5|0.25|0.8
Tính $\displaystyle\sum_{n=1}^\infty n\cdot[[x]]^{n-1}$.
= 1/(1-x)**2
v: S(n=>n*x**(n-1),1,600)
k: Đạo hàm từng số hạng của chuỗi hình học.
s: $\dfrac1{(1-[[x]])^2}\approx[[1/(1-x)**2]]$.
? 2 a=2..5
Trong khai triển $\dfrac1{1+[[a]]x}=\sum c_nx^n$, tìm $c_3$ và bán kính hội tụ.
= -(a**3) ; 1/a
l: $c_3$ ; $R$
v: [(-a)**3,root(x=>a*x-1,0,1)]
k: Thay $x\to-[[a]]x$ vào chuỗi hình học.
s: $\sum(-[[a]])^nx^n$: $c_3=[[-(a**3)]]$. Cần $|[[a]]x|<1$, $R=\dfrac1{[[a]]}$.
? 2
Khoảng hội tụ của $\displaystyle\sum\frac{x^n}{n}$ là
* $[-1;1)$
- $(-1;1)$
- $[-1;1]$
- $(-1;1]$
k: $R=1$, rồi thử từng đầu mút.
s: $x=1$: điều hòa, phân kỳ. $x=-1$: đan dấu, hội tụ.
? 3 k=2..5
Tính $\displaystyle\sum_{n=1}^\infty\frac{1}{n\,[[k]]^n}$.
= ln(k/(k-1))
v: S(n=>1/(n*k**n),1,200)
k: Tích phân chuỗi hình học: $-\ln(1-x)=\sum\frac{x^n}n$.
s: Với $x=\frac1{[[k]]}$: $-\ln\left(1-\dfrac1{[[k]]}\right)=\ln\dfrac{[[k]]}{[[k-1]]}\approx[[ln(k/(k-1))]]$.
? 3 b=0.1|0.2|0.3|0.4
Dùng chuỗi, tính $\displaystyle\int_0^{[[b]]}\frac{dx}{1+x^4}$ (ít nhất 5 chữ số lẻ).
= I(x=>1/(1+x**4),0,b)
v: S(n=>(-1)**n*b**(4*n+1)/(4*n+1),0,20)
k: $\dfrac1{1+x^4}=1-x^4+x^8-\dots$, tích phân từng số hạng.
s: $[[b]]-\dfrac{[[b]]^5}5+\dfrac{[[b]]^9}9-\dots\approx[[I(x=>1/(1+x**4),0,b)]]$.
? 3 a=2..5 b=2..5
Tìm hệ số của $x^3$ trong tích $\dfrac1{1-[[a]]x}\cdot\dfrac1{1-[[b]]x}$.
= a**3+a*a*b+a*b*b+b**3
v: S(i=>a**i*b**(3-i),0,3)
k: $\frac1{1-ax}=\sum a^nx^n$. Hệ số tích: $e_3=c_0d_3+c_1d_2+c_2d_1+c_3d_0$.
s: $[[b**3]]+[[a*b*b]]+[[a*a*b]]+[[a**3]]=[[a**3+a*a*b+a*b*b+b**3]]$.
