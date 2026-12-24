time: 20
# Hình dung
Cờ vua gỗ và cờ vua trên điện thoại: quân khác chất liệu, nhưng luật và mọi ván cờ y hệt. Có một cách dịch qua lại hoàn hảo. Hai không gian như vậy gọi là **đẳng cấu**: khác vẻ ngoài, cùng cấu trúc.
@sim transform {"a":1,"b":1,"c":-0.5,"d":1.5,"title":"Khả nghịch: lưới méo đi nhưng không điểm nào chập vào nhau"}
# Bài giảng
### Đẳng cấu
Ánh xạ tuyến tính vừa một-một vừa toàn ánh. Đi sang rồi quay về không mất gì.

### Số chiều quyết định tất cả
Hai không gian hữu hạn chiều đẳng cấu khi và chỉ khi **cùng số chiều**. $P_3$, $M_{22}$ và $\mathbb R^4$ là cùng một thứ mặc ba bộ quần áo. Phép dịch là lấy **tọa độ**.

### Nhận biết nhanh
$\dim V=\dim W$ thì chỉ cần kiểm tra một điều: nhân bằng 0.

### Hợp thành
$ST$ nghĩa là làm $T$ **trước**, rồi $S$. Thứ tự quan trọng. Trên đa thức, "nhân với $x$ rồi lấy đạo hàm" khác "lấy đạo hàm rồi nhân với $x$": hai kết quả lệch nhau đúng bằng $p$.

### Nghịch đảo
$T$ đẳng cấu thì có $T^{-1}$ tuyến tính, với $T^{-1}T=1_V$, $TT^{-1}=1_W$. Và $(ST)^{-1}=T^{-1}S^{-1}$: đi tất rồi đi giày, lúc cởi thì giày trước.
# Công thức
- **Đẳng cấu**: $V\cong W\iff\dim V=\dim W$.
  ~ Bàn cờ gỗ và bàn cờ trên điện thoại: nhìn khác nhưng chơi y hệt. Hai không gian cùng số núm vặn thì là một trò chơi.
  > V\cong W | chơi y hệt nhau
  > \dim V=\dim W | cùng số núm vặn
  + a=2[-3..3] b=1[-3..3] c=3[-3..3]
  = [[a]][[+b]]x[[+c]]x^2\ \leftrightarrow\ ([[a]];[[b]];[[c]]) | đa thức bậc 2 và bộ ba số là một
- **Cùng chiều hữu hạn**: một-một $\iff$ toàn ánh $\iff$ khả nghịch.
  ~ 30 học sinh, 30 ghế. Không ai ngồi chung thì chắc chắn kín ghế. Kín ghế thì chắc chắn không ai ngồi chung.
  > \iff | có một điều là có luôn điều kia
  + n=30[10..40] g=30[10..40]
  = [[n]]\text{ người},\ [[g]]\text{ ghế} | $[[n===g?'bằng nhau: một-một thì cũng toàn ánh':'khác nhau: hai điều không còn đi cùng']]$
- **Hợp thành**: $(ST)(v)=S(T(v))$; $(ST)^{-1}=T^{-1}S^{-1}$.
  ~ Mang tất rồi mang giày. Cởi thì giày trước, tất sau.
  > S(T(v)) | $T$ làm trước
  > T^{-1}S^{-1} | gỡ $S$ trước, gỡ $T$ sau
  + v=4[1..9]
  = [[v]]\xrightarrow{T:\times2}[[2*v]]\xrightarrow{S:\times5}[[10*v]] | làm
  = [[10*v]]\xrightarrow{:5}[[2*v]]\xrightarrow{:2}[[v]] | gỡ
# Ví dụ
**Đề.** $T:P_1\to\mathbb R^2$, $T(p)=(p(0);p(1))$ có phải đẳng cấu không? Tìm $T^{-1}(3;5)$.

**Bước 1.** Cùng chiều 2. Nhân: $p(0)=p(1)=0$ với $p$ bậc không quá 1 thì $p=0$. Vậy đẳng cấu.

**Bước 2.** Tìm $p=a+bx$: $a=3$, $a+b=5$.

**Bước 3.** $T^{-1}(3;5)=3+2x$. Đây là đường thẳng qua hai điểm.
# Ngoài đời
Tệp nhạc có thể lưu dưới dạng mẫu âm thanh theo thời gian, hoặc độ mạnh theo tần số. Hai dạng đẳng cấu: chuyển qua lại không mất gì. Chọn dạng nào là do tiện. Cắt nhạc thì dùng thời gian, chỉnh bass thì dùng tần số. MP3 làm nhỏ tệp bằng cách sang dạng tần số rồi **cố tình** bỏ phần tai không nghe thấy, và bước đó thì không đảo ngược được.
# Lỗi hay gặp
- Đọc $ST$ từ trái sang phải. Phải làm $T$ trước.
- $(ST)^{-1}=S^{-1}T^{-1}$: sai thứ tự.
- Kết luận đẳng cấu chỉ vì một-một khi hai không gian khác chiều.
- Quên rằng $\dim P_n=n+1$.
# Câu hỏi
? 1 n=2..8
$P_{[[n]]}$ đẳng cấu với $\mathbb R^k$. Tìm $k$.
= n+1
v: rank(eye(n+1))
k: Đẳng cấu khi và chỉ khi cùng số chiều.
s: $\dim P_{[[n]]}=[[n+1]]$.
? 1
Cặp nào đẳng cấu?
* $M_{23}$ và $P_5$
- $M_{22}$ và $\mathbb R^2$
- $P_3$ và $\mathbb R^3$
- $\mathbb R^6$ và $M_{33}$
k: So số chiều.
s: $2\cdot3=6=5+1$. Ba cặp kia: 4 và 2; 4 và 3; 6 và 9.
? 2 a=1..5 b=-4..5
$T:P_1\to\mathbb R^2$, $T(p)=(p(0);p(2))$. Tìm $T^{-1}([[a]];[[a+2*b]])=c+dx$.
= a ; b
l: $c$ ; $d$
v: solve([[1,0],[1,2]],[a,a+2*b])
k: Giải hệ $p(0)$, $p(2)$ đã cho.
s: $c=[[a]]$. $[[a]]+2d=[[a+2*b]]$ nên $d=[[b]]$.
? 2 a=2..4 n=2..4
$S(p)=x\cdot p$, $D(p)=p'$. Với $p=[[a]]x^{[[n]]}$, tính hệ số của $x^{[[n]]}$ trong $DS(p)$ và $SD(p)$.
= a*(n+1) ; a*n
l: $DS$ ; $SD$
v: [D(x=>a*x**(n+1),1),D(x=>a*x**n,1)]
k: $DS$ là làm $S$ trước.
s: $DS$: $([[a]]x^{[[n+1]]})'=[[a*(n+1)]]x^{[[n]]}$. $SD$: $x\cdot[[a*n]]x^{[[n-1]]}=[[a*n]]x^{[[n]]}$. Lệch nhau đúng $p$.
? 2 a=1..3 b=1..3 x=-3..4 y=-3..4
$T(x;y)=(x+[[a]]y;\ y)$, $S(x;y)=(x;\ [[b]]x+y)$. Tính $ST([[x]];[[y]])$.
= x+a*y ; b*(x+a*y)+y
l: thứ nhất ; thứ hai
v: mv(mul([[1,0],[b,1]],[[1,a],[0,1]]),[x,y])
k: Làm $T$ trước, rồi $S$.
s: $T([[x]];[[y]])=([[x+a*y]];[[y]])$. Rồi $S$: $([[x+a*y]];\ [[b]]\cdot([[x+a*y]])+([[y]]))$.
? 2
$S$, $T$ là hai đẳng cấu. $(ST)^{-1}$ bằng gì?
* $T^{-1}S^{-1}$
- $S^{-1}T^{-1}$
- $TS$
- $(TS)^{-1}$
k: Đi tất rồi đi giày, cởi thì ngược lại.
s: $(ST)(T^{-1}S^{-1})=S(TT^{-1})S^{-1}=1$.
? 3 a=1..5
$T:P_2\to\mathbb R^3$, $T(p)=(p(0);p'(0);p([[a]]))$. $T^{-1}(0;0;1)=k\,x^2$. Tìm $k$.
= 1/(a*a)
v: solve([[1,0,0],[0,1,0],[1,a,a*a]],[0,0,1])[2]
k: Viết điều kiện thành hệ phương trình cho hệ số.
s: $p(0)=0$, $p'(0)=0$ nên $p=kx^2$. $p([[a]])=[[a*a]]k=1$, $k=\dfrac1{[[a*a]]}\approx[[1/(a*a)]]$.
