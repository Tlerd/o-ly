time: 20
# Hình dung
Uống thuốc mỗi ngày một viên. Mỗi đêm cơ thể thải đi một nửa. Ngày 1 còn 1 viên, ngày 2 còn 1.5, ngày 3 còn 1.75... Lượng thuốc tăng mãi, nhưng không bao giờ vượt 2. Dãy số này **hội tụ** về 2.
@sim series {"a":"2 - 2/2^n","mode":"sequence","y":[-0.3,2.4],"title":"Lượng thuốc trong người sau ngày thứ n"}
# Bài giảng
### Dãy số là gì
Một danh sách có thứ tự: $a_1,a_2,a_3,\dots$ Cho bằng **công thức** ($a_n=\frac1n$) hoặc bằng **truy hồi** ($a_{n+1}=\frac12a_n+1$).

### Hội tụ
$\lim a_n=L$ khi các số hạng dồn về $L$, gần tùy ý, từ một lúc nào đó trở đi. Không thì phân kỳ: chạy ra vô cùng, hoặc nhảy qua nhảy lại như $(-1)^n$.

### Tính giới hạn
Thay $n$ bằng $x$ thực rồi dùng mọi công cụ cũ, kể cả L'Hôpital. Kẹp cũng dùng được: $\dfrac{\sin n}n$ bị kẹp giữa $\pm\dfrac1n$.

### Ai chạy nhanh hơn
$\ln n\ll n^p\ll b^n\ll n!\ll n^n$. Tỉ số của kẻ chậm trên kẻ nhanh tiến về 0.

### Đơn điệu và bị chặn
Dãy tăng mà có trần thì **phải** hội tụ. Bạn biết nó hội tụ trước cả khi biết về đâu. Sau đó cho $n\to\infty$ hai vế công thức truy hồi để tìm $L$.
# Công thức
- **Hình học**: $r^n\to0$ khi $|r|<1$; $1$ khi $r=1$; phân kỳ khi $r\le-1$ hoặc $r>1$.
  ~ Bóng nảy lại 80% độ cao mỗi lần thì cuối cùng nằm yên. Nếu nảy 110% thì bay lên trời.
  > |r|<1 | mỗi lần nhỏ đi
  > r=1 | giữ nguyên
  > r>1 | mỗi lần to lên
  + r=0.8[-1.1..1.1/0.1]
  = [[r]]^{10}=[[r**10]],\ [[r]]^{20}=[[r**20]] | sau 10 và 20 lần
  # -0.5..20.5 -3..3 [n|]: dots r**k, 0, 20 @1
- $\left(1+\dfrac xn\right)^n\to e^x$; $\sqrt[n]n\to1$; $\dfrac{x^n}{n!}\to0$.
  ~ Ba giới hạn hay gặp. Lãi kép chia nhỏ thì ra $e^x$. Căn bậc $n$ của $n$ thì về 1. Giai thừa luôn thắng lũy thừa.
  > e^x | lãi kép chia nhỏ mãi
  > \sqrt[n]n | $n$ lớn, nhưng căn còn mạnh hơn
  > n! | mỗi bước nhân số to hơn
  + n=10[1..60]
  = (1+\tfrac1{[[n]]})^{[[n]]}=[[(1+1/n)**n]] | về $e\approx2.7183$
  = \sqrt[[[n]]]{[[n]]}=[[n**(1/n)]] | về 1
- **Đơn điệu và bị chặn** thì hội tụ.
  ~ Leo thang có mái nhà. Cứ đi lên, không bao giờ vượt mái, thì phải tiến sát một độ cao nào đó.
  > Đơn điệu | chỉ đi một chiều
  > bị chặn | có mái nhà không vượt qua được
  > hội tụ | tiến sát một độ cao
  + n=5[1..20]
  = 2-\frac1{[[n]]}=[[2-1/n]] | tăng mãi nhưng không quá 2
  # 0..20.5 0..2.4 [n|]: dots 2-1/k, 1, 20 @1; dash 0,2,20.5,2 @2; dots 2-1/k, n, n @3
- **Cấp số cộng** $a_n=a_1+(n-1)d$; **cấp số nhân** $a_n=a_1r^{n-1}$.
  ~ Lương tăng mỗi năm 1 triệu là cấp số cộng. Lương tăng mỗi năm 10% là cấp số nhân, lâu dài thì vượt xa.
  > (n-1)d | cộng $d$ thêm $n-1$ lần
  > r^{n-1} | nhân $r$ thêm $n-1$ lần
  + n=10[1..30]
  = 10+[[n-1]]\cdot1=[[10+n-1]] | triệu, tăng 1 triệu mỗi năm
  = 10\cdot1.1^{[[n-1]]}=[[10*1.1**(n-1)]] | triệu, tăng 10% mỗi năm
  # 0..30.5 0..170 [năm|triệu]: dots 9+k, 1, 30 @1; dots 10*1.1**(k-1), 1, 30 @2
# Ví dụ
**Đề.** $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$. Biết dãy hội tụ, tìm giới hạn.

**Bước 1.** Dãy tăng: $1,\ 1.73,\ 1.93,\dots$ và luôn dưới 2.

**Bước 2.** Cho $n\to\infty$: $L=\sqrt{2+L}$, nên $L^2-L-2=0$.

**Bước 3.** $L=2$ (loại $-1$ vì các số hạng dương).
# Ngoài đời
Bác sĩ kê "mỗi 8 giờ một viên" dựa vào giới hạn này. Nếu mỗi khoảng cơ thể giữ lại phần $r$, lượng thuốc ngay sau khi uống tiến về $\dfrac{D}{1-r}$. Con số đó phải nằm giữa mức có tác dụng và mức gây độc. Uống bù gấp đôi khi quên là đẩy dãy vọt lên khỏi vùng an toàn.
# Lỗi hay gặp
- Nghĩ bị chặn là hội tụ. $(-1)^n$ bị chặn mà không hội tụ.
- Tìm $L$ từ truy hồi mà chưa biết dãy có hội tụ không.
- Lẫn dãy ($a_n$ về đâu) với chuỗi (tổng về đâu).
- Lẫn $n^2$ với $2^n$.
# Câu hỏi
? 1 a=2..9 b=1..9 c=2..9 d=1..9
Tính $\lim\limits_{n\to\infty}\dfrac{[[a]]n^2-[[b]]n}{[[c]]n^2+[[d]]}$.
= a/c
v: lim(n=>(a*n*n-b*n)/(c*n*n+d),inf)
k: Chia cho lũy thừa cao nhất.
s: $\dfrac{[[a]]-[[b]]/n}{[[c]]+[[d]]/n^2}\to\dfrac{[[a]]}{[[c]]}\approx[[a/c]]$.
? 1 a=1..5 d=2..6 n=10..30
Cấp số cộng có $a_1=[[a]]$, công sai $[[d]]$. Tính $a_{[[n]]}$.
= a+(n-1)*d
v: a+S(()=>d,2,n)
k: $a_n=a_1+(n-1)d$.
s: $[[a]]+[[n-1]]\cdot[[d]]=[[a+(n-1)*d]]$.
? 2 r=0.2|0.5|0.6|0.8 D=10|50|100
Mỗi ngày uống $[[D]]$ mg, qua một ngày còn lại phần $[[r]]$. Lượng thuốc ngay sau khi uống tiến về bao nhiêu?
= D/(1-r)
u: mg
v: S(k=>D*r**k,0,300)
k: Cho $n\to\infty$ trong $a_{n+1}=ra_n+D$.
s: $L=[[r]]L+[[D]]$, nên $L=\dfrac{[[D]]}{[[round((1-r)*10)/10]]}=[[D/(1-r)]]$ mg.
? 2 x=2..4
Tính $\lim\limits_{n\to\infty}\left(1+\dfrac{[[x]]}n\right)^n$.
= exp(x)
v: S(k=>x**k/fact(k),0,60)
k: $\left(1+\frac xn\right)^n\to e^x$.
s: $e^{[[x]]}\approx[[exp(x)]]$.
? 2
Dãy nào hội tụ?
* $\dfrac{n!}{n^n}$
- $\dfrac{2^n}{n^{10}}$
- $(-1)^n$
- $\dfrac{n}{\ln n}$
v: fact(20)/20**20<1e-6&&2**200/200**10>1
k: $\ln n\ll n^p\ll b^n\ll n!\ll n^n$.
s: $n!$ chậm hơn $n^n$ nên tỉ số về 0. Hai tỉ số kia có tử nhanh hơn.
? 2 k=2..9
$a_1=1$, $a_{n+1}=\sqrt{[[k*(k-1)]]+a_n}$. Biết dãy hội tụ, tìm giới hạn.
= k
v: euler((x,y)=>sqrt(k*(k-1)+y)-y,0,1,1,80)
k: Cho $n\to\infty$ hai vế.
s: $L^2-L-[[k*(k-1)]]=0$, $(L-[[k]])(L+[[k-1]])=0$. Lấy nghiệm dương $[[k]]$.
? 3 A=2..30
Dãy $a_{n+1}=\dfrac12\left(a_n+\dfrac{[[A]]}{a_n}\right)$, $a_1=[[A]]$ dùng để tính gì? Tìm giới hạn.
= sqrt(A)
v: euler((x,y)=>(A/y-y)/2,0,A,1,40)
k: Cho $n\to\infty$: $L=\frac12\left(L+\frac AL\right)$.
s: $2L^2=L^2+[[A]]$, $L=\sqrt{[[A]]}\approx[[sqrt(A)]]$. Người Babylon đã tính căn theo cách này.
