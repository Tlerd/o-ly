time: 30
# Hình dung
Xếp một hàng domino dài vô tận. Làm sao tin chắc **mọi** quân đều đổ mà không ngồi xem mãi mãi? Chỉ cần hai điều: quân đầu đổ, và quân nào đổ cũng kéo quân kế tiếp. Đó là phép quy nạp. Toán học chứng minh vô hạn điều bằng hữu hạn dòng nhờ những mẹo như vậy.
@sim gnomon
Mỗi lớp chữ L thêm vào có số ô lẻ: 1, 3, 5, 7... Hình luôn là một ô vuông trọn vẹn.
# Bài giảng
### Mệnh đề "nếu p thì q"
$p\Rightarrow q$ chỉ **sai** khi $p$ đúng mà $q$ sai. "Nếu trời mưa thì đường ướt" không nói gì về ngày nắng.
- **Đảo**: $q\Rightarrow p$. Đường ướt chưa chắc vì mưa, có thể do xe tưới cây. Câu đảo phải chứng minh riêng.
- **Phản đảo**: không $q$ thì không $p$. Đường khô thì trời không mưa. Câu này **tương đương** câu gốc.
- **Khi và chỉ khi** $p\Leftrightarrow q$: đúng cả hai chiều, phải làm hai chứng minh.

### Bốn cách chứng minh
1. **Trực tiếp**: giả sử $p$, suy từng bước tới $q$. Ví dụ $n$ lẻ thì $n^2$ lẻ: viết $n=2k+1$, được $n^2=2(2k^2+2k)+1$.
2. **Chia trường hợp**: các trường hợp phải phủ hết. $n^2-n$ luôn chẵn: xét $n$ chẵn, rồi xét $n$ lẻ.
3. **Phản chứng**: giả sử điều cần chứng minh là sai, suy ra chuyện vô lý.
4. **Phản đảo**: chứng minh không $q\Rightarrow$ không $p$ khi chiều xuôi khó đi. Nếu $n^2$ chẵn thì $n$ chẵn: chứng minh "n lẻ thì $n^2$ lẻ" là xong.

### Một phản chứng kinh điển
$\sqrt2$ không phải phân số. Giả sử $\sqrt2=\dfrac mn$ đã tối giản. Bình phương: $m^2=2n^2$, nên $m$ chẵn, $m=2k$. Thay vào: $n^2=2k^2$, nên $n$ cũng chẵn. Cả hai cùng chẵn thì phân số chưa tối giản. Vô lý.

### Nguyên lý chuồng bồ câu
Có $n+1$ con bồ câu và $n$ chuồng thì có chuồng chứa ít nhất hai con. Trong 13 người bất kỳ luôn có hai người cùng tháng sinh.

### Phản ví dụ
Muốn **bác bỏ** câu "mọi...", chỉ cần **một** ví dụ sai. Biểu thức $n^2-n+11$ cho số nguyên tố với $n=1,2,\dots,10$. Tới $n=11$ thì ra $121=11^2$. Đúng mười lần liền vẫn chưa phải chứng minh.

### Quy nạp
Muốn chứng minh $S_n$ đúng với mọi $n\ge1$:
1. **Bước đầu**: kiểm tra $S_1$.
2. **Bước truyền**: giả sử $S_k$ đúng, từ đó suy ra $S_{k+1}$.

Ở bước hai, ta không giả sử điều cần chứng minh. Ta chỉ nói: **nếu** quân thứ $k$ đổ thì quân sau cũng đổ. Có thể bắt đầu từ số khác 1, khi đó kết luận chỉ đúng từ số đó trở đi.
# Công thức
- **Phản đảo**: $(p\Rightarrow q)\iff(\text{không }q\Rightarrow\text{không }p)$.
  ~ "Có vé thì được vào rạp" cũng là "không được vào rạp thì không có vé". Hai câu cùng đúng hoặc cùng sai.
  > p\Rightarrow q | câu gốc
  > \text{không }q\Rightarrow\text{không }p | đọc ngược và phủ định cả hai
- **Quy nạp**: $S_1$ và $(S_k\Rightarrow S_{k+1})$ thì $S_n$ đúng với mọi $n\ge1$.
  ~ Hàng domino. Quân đầu đổ, quân nào cũng kéo quân sau. Vậy không quân nào còn đứng.
  > S_1 | quân đầu tiên đổ
  > S_k\Rightarrow S_{k+1} | khoảng cách đủ gần để quân này kéo quân kia
- **Tổng các số lẻ**: $1+3+5+\dots+(2n-1)=n^2$.
  ~ Lát sân hình vuông. Muốn sân rộng thêm một hàng, bạn lát một chữ L gồm $2n+1$ viên. Sân vẫn vuông.
  > (2n-1) | số viên của chữ L ngoài cùng
  > n^2 | sân vuông cạnh $n$
  + n=4[1..12]
  = [[(n-1)**2]]+[[2*n-1]]=[[n*n]]=[[n]]^2 | sân cũ cộng chữ L
  # 0..13 0..150 [n|tổng]: curve x*x @2; dot n,n*n @2; line n,(n-1)**2,n,n*n @1
- **Tổng các số liên tiếp**: $1+2+\dots+n=\dfrac{n(n+1)}2$.
  ~ Xếp cầu thang từ $n$ cột gạch. Úp ngược một cầu thang giống hệt lên trên thì thành hình chữ nhật $n\times(n+1)$. Cầu thang là một nửa.
  > n(n+1) | số gạch của cả hình chữ nhật
  > 1+2+\dots+n | số gạch của một cầu thang, bằng nửa hình chữ nhật
  + n=10[1..20]
  = \frac{[[n]]\cdot[[n+1]]}2=[[n*(n+1)/2]] | nửa hình chữ nhật
  # 0..21 0..22: bars k, 1, n, 1 @1; line 0.5,n+1,n+0.5,n+1 @2; line n+0.5,0,n+0.5,n+1 @2
- **Chuồng bồ câu**: $N$ vật vào $m$ ngăn thì có ngăn chứa ít nhất $\left\lceil\dfrac Nm\right\rceil$ vật.
  ~ Chia 10 đôi dép vào 3 kệ. Dù cố chia đều cỡ nào, vẫn có kệ phải chứa ít nhất 4 đôi.
  > \dfrac Nm | chia đều thì mỗi ngăn được chừng này, rồi làm tròn lên
  + N=10[2..40] m=3[1..12]
  = \left\lceil\frac{[[N]]}{[[m]]}\right\rceil=[[ceil(N/m)]] | làm tròn lên
# Ví dụ
**Đề.** Chứng minh $1+2+\dots+n=\dfrac{n(n+1)}2$ với mọi $n\ge1$.

**Bước đầu.** $n=1$: vế trái 1, vế phải $\dfrac{1\cdot2}2=1$. Đúng.

**Giả thiết quy nạp.** Giả sử $1+2+\dots+k=\dfrac{k(k+1)}2$.

**Bước truyền.** Cộng $k+1$ vào hai vế:
$$\frac{k(k+1)}2+(k+1)=(k+1)\left(\frac k2+1\right)=\frac{(k+1)(k+2)}2$$
Đây đúng là công thức với $n=k+1$. Vậy công thức đúng với mọi $n\ge1$.
# Ngoài đời
Lập trình viên dùng quy nạp để tin một vòng lặp. Tìm một điều đúng trước vòng lặp, và mỗi vòng giữ cho nó vẫn đúng. Khi vòng lặp dừng, điều đó vẫn đúng, dù chạy 10 hay 10 triệu lần.

Chuồng bồ câu cho biết không phần mềm nén nào nén được **mọi** tệp. Có $2^{100}$ tệp dài 100 bit, nhưng chỉ có $2^{100}-1$ tệp ngắn hơn. Hai tệp khác nhau sẽ phải nén thành một, và không giải nén được.
# Lỗi hay gặp
- Chứng minh câu đảo rồi tưởng đã chứng minh câu gốc.
- Thử vài số thấy đúng rồi kết luận đúng với mọi số.
- Quy nạp mà quên bước đầu. "$n=n+1$" qua được bước truyền, nhưng quân đầu tiên không đổ.
- Chia trường hợp mà bỏ sót, ví dụ quên số 0.
# Câu hỏi
? 1
Câu nào tương đương với "Nếu $A$ khả nghịch thì $\det A\ne0$"?
* Nếu $\det A=0$ thì $A$ không khả nghịch
- Nếu $\det A\ne0$ thì $A$ khả nghịch
- Nếu $A$ không khả nghịch thì $\det A=0$
- $A$ khả nghịch và $\det A=0$
k: Phản đảo của $p\Rightarrow q$ là không $q\Rightarrow$ không $p$.
s: Phủ định $q$ là $\det A=0$. Phủ định $p$ là $A$ không khả nghịch. Câu thứ hai là câu đảo: nó đúng, nhưng phải chứng minh riêng.
? 1 n=5..40
Tính $1+3+5+\dots+[[2*n-1]]$.
= n*n
v: S(i=>2*i-1,1,n)
k: Tổng $n$ số lẻ đầu tiên là $n^2$.
s: Số cuối $2n-1=[[2*n-1]]$ nên $n=[[n]]$. Tổng $[[n]]^2=[[n*n]]$.
? 1
Muốn bác bỏ câu "mọi ma trận vuông đều chéo hóa được", ta cần gì?
* Một ma trận vuông không chéo hóa được
- Chứng minh mọi ma trận vuông không chéo hóa được
- Thử thật nhiều ma trận
- Một ma trận chéo hóa được
k: Một phản ví dụ đủ bác bỏ câu "mọi".
s: Ví dụ $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ chỉ có một hướng riêng.
? 2 N=20..90 m=3..12
Chia $[[N]]$ học sinh vào $[[m]]$ tổ. Chắc chắn có một tổ có ít nhất bao nhiêu học sinh?
= ceil(N/m)
v: range(1,N).filter(q=>m*(q-1)<N).length
k: Chuồng bồ câu: $\left\lceil\frac Nm\right\rceil$.
s: $[[N]]:[[m]]\approx[[N/m]]$, làm tròn lên được $[[ceil(N/m)]]$.
? 2 n=4..15
Bạn biết $1^2+2^2+\dots+[[n]]^2=[[n*(n+1)*(2*n+1)/6]]$. Dùng bước truyền để tính tổng tới $[[n+1]]^2$.
= n*(n+1)*(2*n+1)/6+(n+1)**2
v: S(i=>i*i,1,n+1)
k: Tổng tới $k+1$ bằng tổng tới $k$ cộng số hạng mới.
s: $[[n*(n+1)*(2*n+1)/6]]+[[(n+1)**2]]=[[n*(n+1)*(2*n+1)/6+(n+1)**2]]$.
? 2
Trong chứng minh $\sqrt2$ không phải phân số, điều vô lý nằm ở đâu?
* $m$ và $n$ cùng chẵn, trong khi phân số đã tối giản
- $m^2$ là số chẵn
- $n$ bằng 0
- $\sqrt2$ lớn hơn 1
k: Phản chứng: giả sử ngược lại rồi tìm hai điều chọi nhau.
s: Từ $m^2=2n^2$ suy ra $m$ chẵn, rồi $n$ chẵn. Điều này chọi với giả sử tối giản.
? 3 a=2..5 b=3..7
Dãy có $x_1=[[b]]$ và $x_{k+1}=[[a]]x_k$. Quy nạp cho $x_n=[[b]]\cdot[[a]]^{n-1}$. Tính $x_6$.
= b*a**5
v: range(1,5).reduce(x=>a*x,b)
k: Bước truyền: $x_{k+1}=a\cdot x_k=a\cdot ba^{k-1}=ba^k$.
s: $[[b]]\cdot[[a]]^5=[[b*a**5]]$.
