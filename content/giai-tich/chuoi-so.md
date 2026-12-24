time: 25
# Hình dung
Quả bóng rơi từ 1 m, mỗi lần nảy lên 60% độ cao trước. Nó nảy **vô số lần**. Vậy nó đi quãng đường vô hạn? Không: khoảng 4 m. Các lần nảy nhỏ đi đủ nhanh.
@sim series {"a":"2*0.6^n","y":[-0.3,3.4],"title":"Quãng đường của các lần nảy cộng dồn về 3 m"}
# Bài giảng
### Tổng vô hạn nghĩa là gì
Không ai cộng được vô số số. Ta cộng $N$ số đầu, gọi là $S_N$, rồi hỏi **dãy** $S_N$ đi về đâu. Có giới hạn thì chuỗi hội tụ.

### Chuỗi hình học
Mỗi số hạng bằng số trước nhân $r$. Mẹo: $S-rS=a$, nên $S=\dfrac a{1-r}$, chỉ khi $|r|<1$. Đây là chuỗi quan trọng nhất bạn sẽ gặp.

### Chuỗi lồng nhau
$\sum\left(\dfrac1n-\dfrac1{n+1}\right)$: số hạng giữa triệt tiêu hết như ống nhòm thu lại, chỉ còn đầu và cuối.

### Chuỗi điều hòa: cú lừa
$1+\dfrac12+\dfrac13+\dots$ có số hạng về 0 nhưng tổng **vô hạn**. Gộp lại: $\dfrac13+\dfrac14>\dfrac12$, bốn số tiếp theo cũng hơn $\dfrac12$, cứ thế mãi. Nó tăng rất chậm: cần hơn 12 nghìn số mới vượt 10.

### Điều kiện cần
Số hạng không về 0 thì chuỗi chắc chắn phân kỳ. Số hạng về 0 thì **chưa kết luận được gì**.
# Công thức
- **Hình học**: $\displaystyle\sum_{n=0}^\infty ar^n=\frac a{1-r}$ khi $|r|<1$.
  ~ Ăn nửa cái bánh, rồi nửa phần còn lại, rồi nửa nữa. Ăn mãi mà tổng chỉ đúng một cái.
  > a | miếng đầu tiên
  > r | miếng sau bằng mấy phần miếng trước
  > 1-r | phần hụt đi mỗi lần
  + r=0.5[-0.9..0.9/0.1] N=5[1..30]
  = S_{[[N]]}=[[(1-r**N)/(1-r)]] | cộng $[[N]]$ số đầu, $a=1$
  = \frac1{1-[[r]]}=[[1/(1-r)]] | cộng mãi mãi
  # 0..30.5 0..11 [N|tổng]: dots (1-r**k)/(1-r), 1, 30 @1; dash 0,1/(1-r),30.5,1/(1-r) @2
- **Tổng hữu hạn**: $S_N=a\dfrac{1-r^N}{1-r}$.
  ~ Gửi tiết kiệm đều mỗi tháng: khoản gửi sớm sinh lãi nhiều hơn. Nhân cả tổng với $r$ rồi trừ thì chỉ còn hai số ở hai đầu.
  > 1-r^N | hai số còn sót lại sau khi trừ
  > 1-r | từ $S-rS$
  + N=12[1..36]
  = \frac{1-1.005^{[[N]]}}{1-1.005}=[[(1-1.005**N)/(1-1.005)]] | triệu, gửi 1 triệu mỗi tháng, lãi 0.5% một tháng
- **Kiểm tra phân kỳ**: $a_n\not\to0\Rightarrow\sum a_n$ phân kỳ.
  ~ Đổ nước vào ly, mỗi lần một thìa đầy như nhau, mãi mãi thì tràn. Mỗi lần phải ít dần về 0 mới có cơ hội không tràn.
  > a_n\not\to0 | mỗi lần vẫn đổ một lượng đáng kể
  > \sum a_n | tổng nước đã đổ
  + N=20[1..100]
  = \sum_{n=1}^{[[N]]}\frac n{n+1}=[[range(1,N).reduce((s,k)=>s+k/(k+1),0)]] | mỗi số gần 1 nên tổng lớn mãi
- **Điều hòa**: $\sum\dfrac1n=\infty$.
  ~ Xếp gạch nhô ra mép bàn: mỗi viên nhô thêm một chút, và nhô xa tùy ý. Số thêm về 0 nhưng chậm quá nên tổng vẫn vô hạn.
  > \dfrac1n | nhỏ dần nhưng không đủ nhanh
  > \infty | tổng vượt mọi con số
  + N=10[1..1000]
  = 1+\frac12+\dots+\frac1{[[N]]}=[[range(1,N).reduce((s,k)=>s+1/k,0)]] | tăng rất chậm, nhưng không dừng
  # 0..40.5 0..5 [N|tổng]: dots range(1,k).reduce((s,i)=>s+1/i,0), 1, 40 @1; curve ln(x), 1, 40 @2
# Ví dụ
**Đề.** Viết $0.272727\dots$ thành phân số.

**Bước 1.** $\dfrac{27}{100}+\dfrac{27}{100^2}+\dots$: hình học với $a=0.27$, $r=0.01$.

**Bước 2.** $S=\dfrac{0.27}{0.99}$.

**Bước 3.** $\dfrac{27}{99}=\dfrac3{11}$.
# Ngoài đời
Chính phủ phát 1 triệu đồng cho mỗi người. Mỗi người tiêu 80%, người bán nhận tiền lại tiêu 80%, cứ thế. Tổng chi tiêu là $\dfrac1{1-0.8}=5$ triệu. Kinh tế học gọi đó là số nhân chi tiêu. Trên thực tế nhỏ hơn, vì có thuế và hàng nhập khẩu.
# Lỗi hay gặp
- Số hạng về 0 thì kết luận hội tụ.
- Dùng $\dfrac a{1-r}$ khi $|r|\ge1$.
- Lấy $a$ sai khi chuỗi không bắt đầu từ $n=0$. $a$ luôn là số hạng **đầu tiên**.
- Lẫn giới hạn của $a_n$ với tổng của chuỗi.
# Câu hỏi
? 1 a=1..9 r=0.2|0.25|0.5|0.6|0.75|0.8
Tính $\displaystyle\sum_{n=0}^\infty[[a]]\cdot[[r]]^n$.
= a/(1-r)
v: S(n=>a*r**n,0,400)
k: $\dfrac a{1-r}$ khi $|r|<1$.
s: $\dfrac{[[a]]}{1-[[r]]}=[[a/(1-r)]]$.
? 1
$\displaystyle\sum\frac{n}{n+1}$ hội tụ hay phân kỳ?
* Phân kỳ vì số hạng tiến về 1
- Hội tụ vì số hạng tiến về 1
- Hội tụ vì số hạng bị chặn
- Phân kỳ vì số hạng tăng
k: Số hạng không về 0 thì phân kỳ.
s: Về sau cứ mỗi bước cộng thêm gần 1, tổng chạy ra vô cùng.
? 2 a=1..8 b=0..9
Viết $0.[[a]][[b]][[a]][[b]][[a]][[b]]\dots$ (lặp lại) dưới dạng số thập phân đúng tới 4 chữ số, hoặc phân số.
= (10*a+b)/99
v: S(k=>(10*a+b)/100**k,1,9)
k: Chuỗi hình học với $r=0.01$.
s: $\dfrac{[[10*a+b]]/100}{1-1/100}=\dfrac{[[10*a+b]]}{99}\approx[[(10*a+b)/99]]$.
? 2 h=1..5 r=0.5|0.6|0.75|0.8
Bóng rơi từ $[[h]]$ m, mỗi lần nảy lên $[[100*r]]\%$ độ cao trước. Tính tổng quãng đường bóng đi.
= h*(1+r)/(1-r)
u: m
v: h+S(n=>2*h*r**n,1,300)
k: Rơi một lần, mỗi lần nảy đi lên rồi xuống.
s: $[[h]]+2\cdot\dfrac{[[h]]\cdot[[r]]}{1-[[r]]}=[[h*(1+r)/(1-r)]]$ m.
? 2 k=1..5
Tính $\displaystyle\sum_{n=1}^\infty\frac{[[k]]}{n(n+1)}$.
= k
v: k*(S(n=>1/(n*(n+1)),1,2000)+1/2001)
k: Chuỗi lồng nhau: $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.
s: $S_N=[[k]]\left(1-\dfrac1{N+1}\right)\to[[k]]$.
? 2 a=2..5 r=3..5
Tính $\displaystyle\sum_{n=2}^\infty\frac{[[a]]}{[[r]]^n}$.
= a/(r*(r-1))
v: S(n=>a/r**n,2,80)
k: $a$ trong công thức là số hạng đầu tiên thực sự có mặt.
s: Số hạng đầu $\dfrac{[[a]]}{[[r*r]]}$. $S=\dfrac{[[a]]/[[r*r]]}{1-1/[[r]]}=\dfrac{[[a]]}{[[r*(r-1)]]}\approx[[a/(r*(r-1))]]$.
? 3 s=2..8 a=1..5
Chuỗi hình học có số hạng đầu $[[a]]$ và tổng $[[a+s]]$. Tìm $r$.
= s/(a+s)
v: root(r=>a/(1-r)-a-s,-0.9,0.99)
k: Giải $\dfrac a{1-r}=S$.
s: $1-r=\dfrac{[[a]]}{[[a+s]]}$, $r=\dfrac{[[s]]}{[[a+s]]}\approx[[s/(a+s)]]$.
