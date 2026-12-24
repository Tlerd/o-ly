time: 25
# Hình dung
Ném bóng rổ 10 quả, quả nào cũng có 30% cơ hội vào. Bạn sẽ vào mấy quả?
Có thể 3, có thể 1, hiếm khi 9. Phân phối nhị thức cho biết chính xác mỗi con số dễ xảy ra đến đâu.
@sim dist {"kind":"binom","from":0,"to":3,"title":"Mười quả ném, mỗi quả 30%"}
# Bài giảng
### Đều rời rạc
Đơn giản nhất: $n$ giá trị, cái nào cũng có xác suất $\frac1n$. Với các số nguyên từ $a$ đến $b$, trung bình nằm chính giữa: $\frac{a+b}2$.

### Thử Bernoulli
Một phép thử chỉ có hai kết quả: thành công (xác suất $p$) hoặc thất bại ($1-p$). Phân phối **nhị thức** đếm số lần thành công $X$ trong $n$ phép thử, với ba điều kiện:
1. Số phép thử $n$ cố định.
2. Các phép thử độc lập.
3. Xác suất $p$ không đổi.

### Công thức đến từ đâu
Muốn đúng 2 lần vào trong 5 quả. Một thứ tự cụ thể, như V V T T T, có xác suất $p^2(1-p)^3$. Có $\binom52=10$ thứ tự như vậy, thứ tự nào cũng nặng bằng nhau. Nhân lại:
$$P(X=x)=\binom nxp^x(1-p)^{n-x}$$

### Trung bình và phương sai
Ném 10 quả với 30%: trung bình vào 3 quả, tức $np$. Phương sai là $np(1-p)$, lớn nhất khi $p=0.5$. Khi $p$ gần 0 hoặc 1, kết quả gần như chắc chắn, nên ít rải.

### Lấy mẫu không trả lại
Rút sản phẩm từ lô mà không trả lại thì $p$ đổi sau mỗi lần. Nếu lô rất lớn so với mẫu (mẫu dưới 5% lô), dùng nhị thức vẫn đủ chính xác. Nếu không, dùng phân phối siêu bội ở bài sau.
# Công thức
- **Đều từ $a$ đến $b$**: $\mu=\dfrac{a+b}2$; $\sigma^2=\dfrac{(b-a+1)^2-1}{12}$.
  ~ Con xúc xắc: mặt nào cũng như nhau. Trung bình nằm chính giữa mặt nhỏ nhất và lớn nhất.
  > \dfrac{a+b}2 | chính giữa
  > b-a+1 | có bao nhiêu giá trị
  + a=1[0..5] b=6[6..12]
  = \mu=[[(a+b)/2]],\ \sigma^2=\frac{[[b-a+1]]^2-1}{12}=[[((b-a+1)**2-1)/12]] | từ $[[a]]$ đến $[[b]]$
- **Nhị thức**: $P(X=x)=\dbinom nxp^x(1-p)^{n-x}$, $x=0,\dots,n$.
  ~ Ném 10 quả phạt, mỗi quả vào 70%. Đúng 7 quả vào? Tính một kịch bản cụ thể rồi nhân với số kịch bản.
  > \dbinom nx | có bao nhiêu kịch bản
  > p^x | các lần được
  > (1-p)^{n-x} | các lần trượt
  + n=10[1..20] x=7[0..20] p=0.7[0..1/0.05]
  = [[C(n,x)]]\cdot[[p]]^{[[x]]}\cdot[[1-p]]^{[[n-x]]}=[[x>n?0:binom(x,n,p)]] | đúng $[[x]]$ lần trong $[[n]]$
  # -0.7..20.7 0..0.45 [x|]: bars k>n?0:binom(k,n,p), 0, 20; bars x>n?0:binom(x,n,p), x, x @1
- **Trung bình**: $\mu=np$. **Phương sai**: $\sigma^2=np(1-p)$.
  ~ Ném 10 quả, mỗi quả vào 70% thì mong đợi 7 quả. Chắc ăn hoặc chắc thua thì không thất thường, 50-50 thì thất thường nhất.
  > np | số lần thử nhân khả năng mỗi lần
  > np(1-p) | lớn nhất khi $p=0.5$
  + n=10[1..50] p=0.7[0..1/0.05]
  = \mu=[[n*p]],\ \sigma^2=[[n*p*(1-p)]] | độ lệch thường gặp $[[sqrt(n*p*(1-p))]]$
- **Ít nhất một**: $P(X\ge1)=1-(1-p)^n$.
  ~ Mỗi ngày 1% rớt mạng thì cả tháng có rớt lần nào không? Dễ nhất là tính khả năng không rớt lần nào rồi lấy 1 trừ đi.
  > (1-p)^n | không lần nào xảy ra
  > 1 | trừ khỏi chắc chắn
  + p=0.01[0.01..0.5/0.01] n=30[1..100]
  = 1-[[1-p]]^{[[n]]}=[[1-(1-p)**n]] | xảy ra ít nhất một lần
  # 0..100 0..1.1 [n|]: curve 1-(1-p)**x; dot n,1-(1-p)**n @1
# Ví dụ
**Đề.** Mỗi bit truyền sai với xác suất 0.1, độc lập. Truyền 4 bit. Xác suất có nhiều nhất 1 bit sai?

**Bước 1.** $X$ nhị thức với $n=4$, $p=0.1$.

**Bước 2.** $P(X=0)=0.9^4=0.6561$.

**Bước 3.** $P(X=1)=4\cdot0.1\cdot0.9^3=0.2916$.

**Bước 4.** Cộng: $0.9477$.
# Ngoài đời
Hãng bay biết khoảng 5% khách đặt vé không đến. Máy bay 180 ghế, bán 185 vé. Số khách đến là nhị thức với $n=185$, $p=0.95$, trung bình 175.75. Hãng tính $P(X>180)$ để biết rủi ro thiếu ghế, rồi mới quyết định bán dư bao nhiêu.
Giả thiết độc lập hơi lạc quan: cả gia đình thường cùng đến hoặc cùng vắng.
# Lỗi hay gặp
- Quên hệ số $\binom nx$, chỉ tính một thứ tự.
- Lẫn "nhiều hơn 2" với "ít nhất 2".
- Dùng nhị thức khi $p$ thay đổi hoặc phép thử phụ thuộc nhau.
- Nghĩ $np$ là kết quả chắc chắn xảy ra.
# Câu hỏi
? 1 n=4..8 p=0.2|0.3|0.4|0.6 k=1..3
$X$ nhị thức với $n=[[n]]$, $p=[[p]]$. Tính $P(X=[[k]])$.
= C(n,k)*p**k*(1-p)**(n-k)
v: range(1,n).reduce(d=>d.concat(0).map((x,i)=>x*(1-p)+(d[i-1]??0)*p),[1])[k]
k: $P(X=x)=\binom nxp^x(1-p)^{n-x}$: số thứ tự nhân xác suất mỗi thứ tự.
s: $\binom{[[n]]}{[[k]]}[[p]]^{[[k]]}\cdot[[1-p]]^{[[n-k]]}=[[C(n,k)]]\cdot[[p**k]]\cdot[[(1-p)**(n-k)]]\approx[[binom(k,n,p)]]$.
? 1 n=20|50|100|200 p=0.1|0.2|0.5|0.9
$X$ nhị thức với $n=[[n]]$, $p=[[p]]$. Tính trung bình và độ lệch chuẩn.
= n*p ; sqrt(n*p*(1-p))
l: $\mu$ ; $\sigma$
v: (m=>[m,sqrt(S(k=>(k-m)**2*binom(k,n,p),0,n))])(S(k=>k*binom(k,n,p),0,n))
k: $\mu=np$, $\sigma^2=np(1-p)$.
s: $\mu=[[n]]\cdot[[p]]=[[n*p]]$. $\sigma=\sqrt{[[n*p*(1-p)]]}\approx[[sqrt(n*p*(1-p))]]$.
? 1 a=1..5 d=4..9
Một số nguyên được chọn đều từ $[[a]]$ đến $[[a+d]]$. Tính trung bình và phương sai.
= a+d/2 ; ((d+1)**2-1)/12
l: $\mu$ ; $\sigma^2$
v: (x=>[mean(x),variance(x)*d/(d+1)])(range(a,a+d))
k: $\mu=\dfrac{a+b}2$, $\sigma^2=\dfrac{(b-a+1)^2-1}{12}$.
s: Có $[[d+1]]$ giá trị. $\mu=[[a+d/2]]$. $\sigma^2=\dfrac{[[(d+1)**2]]-1}{12}\approx[[((d+1)**2-1)/12]]$.
? 2 n=10|15|20 p=0.05|0.1|0.15
Mỗi sản phẩm hỏng với xác suất $[[p]]$, độc lập. Lấy $[[n]]$ sản phẩm. Tính xác suất có **ít nhất 2** cái hỏng.
= 1-(1-p)**n-n*p*(1-p)**(n-1)
v: S(k=>binom(k,n,p),2,n)
k: Phần bù của "ít nhất 2" là "0 hoặc 1".
s: $P(0)=[[1-p]]^{[[n]]}\approx[[(1-p)**n]]$. $P(1)=[[n]]\cdot[[p]]\cdot[[1-p]]^{[[n-1]]}\approx[[n*p*(1-p)**(n-1)]]$. Lấy 1 trừ tổng: $\approx[[1-(1-p)**n-n*p*(1-p)**(n-1)]]$.
? 2
Tình huống nào hợp với phân phối nhị thức?
* Số câu đúng khi đoán bừa 20 câu trắc nghiệm, mỗi câu 4 lựa chọn
- Số lần tung đến khi ra mặt ngửa đầu tiên
- Số quân Át khi rút 5 lá từ bộ 52 lá, không trả lại
- Chiều cao của 20 sinh viên
k: Cần số phép thử cố định, độc lập, và $p$ không đổi.
s: Đoán bừa: $n=20$, $p=0.25$, độc lập. Tung đến khi ngửa thì $n$ không cố định. Rút bài thì $p$ thay đổi. Chiều cao là biến liên tục.
? 3 m=3..12 v=0.5|0.6|0.75|0.8
$X$ nhị thức có trung bình $[[m]]$ và phương sai $[[m*v]]$. Tìm $p$ và $n$.
if: near(m/(1-v),round(m/(1-v)))
= 1-v ; m/(1-v)
l: $p$ ; $n$
v: (p=>[p,m/p])(root(p=>m*(1-p)-m*v,0,1))
k: Chia phương sai cho trung bình được $1-p$.
s: $1-p=\dfrac{[[m*v]]}{[[m]]}=[[v]]$, nên $p=[[1-v]]$. $n=\dfrac{[[m]]}{[[1-v]]}=[[round(m/(1-v))]]$.
? 3 p=0.1|0.2|0.3 g=0.9|0.95
Mỗi lần gọi, khách mua hàng với xác suất $[[p]]$, độc lập. Cần gọi ít nhất bao nhiêu khách để có ít nhất một đơn với xác suất từ $[[g]]$ trở lên?
= ceil(ln(1-g)/ln(1-p)-1e-9)
v: range(1,200).find(n=>1-binom(0,n,p)>=g-1e-12)
k: $1-(1-p)^n\ge g$, lấy logarit rồi làm tròn lên.
s: $n\ge\dfrac{\ln[[1-g]]}{\ln[[1-p]]}\approx[[ln(1-g)/ln(1-p)]]$. Vậy cần $[[ceil(ln(1-g)/ln(1-p)-1e-9)]]$ khách.
