time: 30
# Hình dung
Ba bạn đi chợ. Bạn thứ nhất mua 1 cam, 1 táo. Bạn thứ hai mua 1 cam, 2 táo. Hóa đơn thứ hai đắt hơn 5 nghìn.
Bạn biết ngay một quả táo giá 5 nghìn. Bạn vừa lấy hóa đơn này trừ hóa đơn kia để một loại quả biến mất.
Khử Gauss chỉ là trò trừ hóa đơn đó, làm có thứ tự để không bị rối.
@story hoa-don

Giờ tự tay thử:
@sim lines {"a":1,"b":1,"c":4,"d":1,"e":-1,"f":2}
# Bài giảng
Một **phương trình tuyến tính** chỉ có các ẩn nhân với số rồi cộng lại, như $2x+3y=7$. Không có $x^2$, không có $xy$. Trên mặt phẳng nó là một đường thẳng. Trong không gian, phương trình ba ẩn là một mặt phẳng.

**Hệ phương trình** hỏi: điểm nào nằm trên tất cả các đường cùng lúc? Chỉ có ba khả năng:
- Các đường cắt nhau ở một điểm: **một nghiệm**.
- Các đường song song: **vô nghiệm**.
- Các đường trùng nhau: **vô số nghiệm**.

### Viết gọn thành bảng
Ẩn nào cũng đứng yên một cột, nên ta chỉ cần chép các con số. Bảng đó là **ma trận bổ sung**:
$$\begin{cases}x+y=4\\x-y=2\end{cases}\quad\longrightarrow\quad\left[\begin{array}{cc|c}1&1&4\\1&-1&2\end{array}\right]$$

### Ba phép biến đổi dòng
1. Đổi chỗ hai dòng.
2. Nhân một dòng với một số khác 0.
3. Cộng vào một dòng một bội của dòng khác.

Ba phép này không làm đổi nghiệm, vì phép nào cũng hoàn tác được.

### Thuật toán
Đi từ trái sang phải. Ở mỗi cột, tìm một số khác 0, đưa nó lên, chia dòng để nó thành 1. Đó là **số 1 dẫn đầu**. Dùng nó xóa mọi số khác trong cột. Rồi sang cột tiếp theo và dòng tiếp theo.
@sim gauss {"A":[[1,1,1,6],[2,3,1,11],[1,-1,2,5]]}
Khi xong, ta có **dạng bậc thang rút gọn**. Đáp số hiện ra ở cột cuối.

### Đọc kết quả
- Có dòng $[0\ 0\ \cdots\ 0\ |\ 1]$: nó nói $0=1$. Hệ vô nghiệm.
- Cột ẩn nào không có số 1 dẫn đầu thì ẩn đó **tự do**. Gán cho nó một tham số $t$; hệ có vô số nghiệm.
- Mỗi cột ẩn đều có số 1 dẫn đầu và không có mâu thuẫn: đúng một nghiệm.

Số lượng số 1 dẫn đầu gọi là **hạng** của ma trận. Hệ $n$ ẩn có nghiệm và có hạng $r$ thì có $n-r$ tham số.

Với ba ẩn, hãy nhìn ba mặt phẳng. Đẩy mặt hồng để thấy nghiệm trượt đi.
@sim planes {}
# Công thức
- **Ba phép biến đổi**: $R_i\leftrightarrow R_j$; $kR_i$ với $k\ne0$; $R_i+kR_j$.
  ~ Hai hóa đơn quán trà. Đổi chỗ hai tờ, nhân đôi một tờ, hay trừ tờ này cho tờ kia thì giá món vẫn không đổi.
  > R_i\leftrightarrow R_j | đổi chỗ hai hóa đơn
  > kR_i | nhân cả hóa đơn lên $k$ lần
  > R_i+kR_j | cộng thêm $k$ lần hóa đơn khác
  + k=-3[-3..3]
  = (3;1\,|\,9)[[+k]](1;2\,|\,8)=([[3+k]];[[1+2*k]]\,|\,[[9+8*k]]) | giao điểm vẫn ở $(2;3)$
  # -1..7 -1..7 [trà|bánh]: line -1,4.5,7,0.5 @1; param 2+t*(1+2*k), 3-t*(3+k), -9, 9 @2; dot 2,3 @4
- **Số tham số**: $n-r$. Số ẩn trừ hạng.
  ~ Mỗi điều kiện khóa một lựa chọn. Còn bao nhiêu lựa chọn tự do thì có bấy nhiêu tham số.
  > n | số thứ được chọn
  > r | số điều kiện thật sự, không trùng
  + n=5[1..8] r=3[0..5]
  = [[n]]-[[r]]=[[Math.max(0,n-r)]] | tham số tự do
- **Vô nghiệm**: khi xuất hiện dòng $0=c$ với $c\ne0$.
  ~ Một hóa đơn nói 1 trà 1 bánh là 5 nghìn, tờ khác nói đúng như vậy là 7 nghìn. Hai tờ cãi nhau, không giá nào đúng cả hai.
  > 0=c | "không mua gì mà tốn tiền"
  > c\ne0 | dấu hiệu hai tờ cãi nhau
  + c=2[0..4]
  = (1;1\,|\,[[5+c]])-(1;1\,|\,5)=(0;0\,|\,[[c]]) | khác 0 là vô nghiệm; bằng 0 là hai đường trùng nhau
  # -1..8 -1..10 [x|y]: line -1,6,6,-1 @1; line -1,6+c,6+c,-1 @2
- **Hệ hai ẩn** $ax+by=c,\ dx+ey=f$ có một nghiệm khi $ae-bd\ne0$.
  ~ Hai con đường không song song thì cắt nhau đúng một chỗ. Số này đo xem chúng có song song không.
  > ae-bd | bằng 0 là hai đường song song
  > \ne0 | cắt nhau đúng một điểm
  + d=1[-2..3] e=1[-2..3]
  = 1\cdot[[e]]-2\cdot([[d]])=[[e-2*d]] | với $x+2y=4$ và $[[d]]x[[+e]]y=3$
  # -5..7 -3..6 [x|y]: line -5,4.5,7,-1.5 @1; param 3*d/(d*d+e*e+1e-9)+t*e, 3*e/(d*d+e*e+1e-9)-t*d, -12, 12 @2
# Ví dụ
**Đề.** Giải $\ x+2y=5,\ \ 3x+4y=11$.

**Bước 1.** Lập bảng: $\left[\begin{array}{cc|c}1&2&5\\3&4&11\end{array}\right]$.

**Bước 2.** Dòng 2 trừ 3 lần dòng 1: $\left[\begin{array}{cc|c}1&2&5\\0&-2&-4\end{array}\right]$.

**Bước 3.** Chia dòng 2 cho $-2$: $[0\ \ 1\ |\ 2]$. Vậy $y=2$.

**Bước 4.** Dòng 1 trừ 2 lần dòng 2: $[1\ \ 0\ |\ 1]$. Vậy $x=1$.

**Thử lại.** $1+4=5$ và $3+8=11$. Đúng cả hai.
# Ngoài đời
Pha dung dịch: cần 10 lít nước muối 12% từ hai bình 8% và 18%. Gọi $x,y$ là số lít mỗi bình. Ta có $x+y=10$ và $0.08x+0.18y=1.2$. Giải ra $x=6$, $y=4$.
Dự báo thời tiết, mô phỏng va chạm ô tô, dựng ảnh CT đều kết thúc bằng một hệ tuyến tính. Số ẩn có thể lên hàng triệu, và máy tính vẫn khử theo cùng ý tưởng này.
# Lỗi hay gặp
- Trừ dòng nhưng quên trừ cột cuối.
- Làm hai phép cùng lúc với hai dòng đang đổi. Mỗi bước hãy dùng dòng đã chép xong.
- Thấy dòng toàn số 0 thì kết luận vô nghiệm. Dòng $0=0$ chỉ là dòng thừa; dòng $0=5$ mới là mâu thuẫn.
- Không thử lại nghiệm, dù việc đó chỉ mất mười giây.
# Câu hỏi
? 1 x=-4..5 y=-4..5 a=2..4
Giải hệ $x+y=[[x+y]]$ và $[[a]]x-y=[[a*x-y]]$.
= x ; y
l: $x$ ; $y$
v: solve([[1,1],[a,-1]],[x+y,a*x-y])
k: Cộng hai phương trình để một ẩn biến mất, rồi thay ngược lại.
s: Cộng hai vế: $[[a+1]]x=[[(a+1)*x]]$, nên $x=[[x]]$. Thay vào phương trình đầu: $y=[[x+y]]-([[x]])=[[y]]$.
? 1 a=2..5 b=1..4 c=1..9
Trong ma trận $\left[\begin{array}{cc|c}1&[[b]]&[[c]]\\[[a]]&3&7\end{array}\right]$, lấy dòng 2 trừ $[[a]]$ lần dòng 1. Dòng 2 mới có số ở cột 2 và cột 3 là bao nhiêu?
= 3-a*b ; 7-a*c
l: Cột 2 ; Cột 3
v: [mul([[1,0],[-a,1]],[[1,b,c],[a,3,7]])[1][1], mul([[1,0],[-a,1]],[[1,b,c],[a,3,7]])[1][2]]
k: Phép $R_2-kR_1$ áp dụng cho mọi cột, kể cả cột cuối.
s: Cột 2: $3-[[a]]\cdot[[b]]=[[3-a*b]]$. Cột 3: $7-[[a]]\cdot[[c]]=[[7-a*c]]$. Cột 1 thành 0, đúng mục đích.
? 2 x=-3..3 y=-3..3 z=-3..3
Giải hệ $x+y+z=[[x+y+z]]$, $\ x+2y+3z=[[x+2*y+3*z]]$, $\ 2x-y+z=[[2*x-y+z]]$.
= x ; y ; z
l: $x$ ; $y$ ; $z$
v: solve([[1,1,1],[1,2,3],[2,-1,1]],[x+y+z,x+2*y+3*z,2*x-y+z])
k: Khử Gauss: dùng số 1 dẫn đầu của dòng 1 để xóa cột 1, rồi làm tiếp với cột 2 và cột 3.
s: $R_2-R_1$: $y+2z=[[y+2*z]]$. $R_3-2R_1$: $-3y-z=[[-3*y-z]]$.

Cộng 3 lần dòng trên vào dòng dưới: $5z=[[5*z]]$, nên $z=[[z]]$. Suy ra $y=[[y]]$ và $x=[[x]]$.
? 2 a=2..6 b=1..5 k=2..4
Với giá trị nào của $m$ thì hệ $x+[[a]]y=[[b]]$ và $[[k]]x+my=[[k*b+1]]$ vô nghiệm?
= k*a
v: root(m=>det([[1,a],[k,m]]),-100,100)
k: Hai đường song song khi vế trái tỉ lệ. Nếu vế phải không theo cùng tỉ lệ thì hệ vô nghiệm.
s: $R_2-[[k]]R_1$ cho $(m-[[k*a]])y=1$. Khi $m=[[k*a]]$, dòng này thành $0=1$: vô nghiệm.
? 2 n=4..8 r=2..3
Một hệ có [[n]] ẩn, có nghiệm, và ma trận có hạng [[r]]. Nghiệm tổng quát có bao nhiêu tham số?
= n-r
v: n-rank(Array.from({length:r},(_,i)=>Array.from({length:n},(_,j)=>(i+1)**j)))
k: Mỗi số 1 dẫn đầu cố định một ẩn. Các ẩn còn lại tự do.
s: Có [[r]] ẩn bị cố định, nên còn $[[n]]-[[r]]=[[n-r]]$ ẩn tự do, mỗi ẩn là một tham số.
? 3 x=2..7 y=2..7 z=1..5
Rạp bán vé người lớn 90, học sinh 60, trẻ em 40 (nghìn đồng). Một nhóm mua [[x+y+z]] vé hết [[90*x+60*y+40*z]] nghìn. Số vé học sinh nhiều hơn số vé trẻ em là [[y-z]]. Tìm số vé mỗi loại.
= x ; y ; z
l: Người lớn ; Học sinh ; Trẻ em
v: solve([[1,1,1],[90,60,40],[0,1,-1]],[x+y+z,90*x+60*y+40*z,y-z])
k: Dịch mỗi câu thành một phương trình tuyến tính. Ba ẩn cần ba phương trình độc lập.
s: Đặt $a,h,t$ là số vé. $a+h+t=[[x+y+z]]$; $90a+60h+40t=[[90*x+60*y+40*z]]$; $h-t=[[y-z]]$.

Lấy phương trình hai trừ 90 lần phương trình một: $-30h-50t=[[-30*y-50*z]]$. Thay $h=t [[+(y-z)]]$: $-80t=[[-80*z]]$, nên $t=[[z]]$. Suy ra $h=[[y]]$, $a=[[x]]$.
? 3
Sau khi khử, một hệ ba ẩn có ma trận $\left[\begin{array}{ccc|c}1&2&0&3\\0&0&1&4\\0&0&0&0\end{array}\right]$. Câu nào đúng?
* Vô số nghiệm, $y$ là ẩn tự do
- Vô nghiệm vì có dòng toàn số 0
- Đúng một nghiệm $(3;4;0)$
- Vô số nghiệm, $z$ là ẩn tự do
v: rank([[1,2,0],[0,0,1],[0,0,0]])===2
k: Cột không có số 1 dẫn đầu ứng với ẩn tự do. Dòng $0=0$ không mâu thuẫn.
s: Số 1 dẫn đầu nằm ở cột $x$ và cột $z$. Vậy $y=t$ tự do, $x=3-2t$, $z=4$.
