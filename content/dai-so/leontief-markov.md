time: 30
# Hình dung
Trong lớp, mỗi ngày 20% bạn ngồi dãy A chuyển sang dãy B, và 30% bạn ngồi dãy B chuyển sang dãy A. Ai cũng đi lại, nhưng sau vài ngày, **số bạn** ở mỗi dãy gần như không đổi.
Người vẫn chạy mà con số đứng yên. Đó là trạng thái dừng của xích Markov.
@sim markov {"P":[[0.8,0.3],[0.2,0.7]],"names":["Dãy A","Dãy B"]}
# Bài giảng
### Xích Markov
Một hệ nhảy giữa vài trạng thái. Ngày mai chỉ phụ thuộc **hôm nay**, không phụ thuộc quá khứ xa hơn.
**Ma trận chuyển** $P$: ô $p_{ij}$ là xác suất đi từ trạng thái $j$ **đến** trạng thái $i$. Mỗi cột cộng lại bằng 1, vì từ $j$ phải đi đâu đó.
Gọi $\mathbf s_m$ là vectơ phân bố sau $m$ bước. Khi đó
$$\mathbf s_{m+1}=P\mathbf s_m,\qquad\mathbf s_m=P^m\mathbf s_0$$

### Trạng thái dừng
Vectơ $\mathbf s$ **dừng** khi $P\mathbf s=\mathbf s$, tức $(I-P)\mathbf s=\mathbf0$: một hệ thuần nhất. Chọn nghiệm có tổng bằng 1.
Nếu $P$ **chính quy** (một lũy thừa nào đó của $P$ có mọi ô dương), thì xuất phát từ đâu cũng tiến về cùng một trạng thái dừng. Hệ quên điểm xuất phát.

### Mô hình Leontief
Nền kinh tế có vài ngành. Để làm ra 1 đồng hàng, ngành $j$ phải mua $e_{ij}$ đồng hàng của ngành $i$. Gom lại được **ma trận tiêu hao** $E$. Nếu tổng sản lượng là $\mathbf x$ thì các ngành tự dùng hết $E\mathbf x$. Phần còn lại phải đủ nhu cầu $\mathbf d$ của người dân:
$$\mathbf x-E\mathbf x=\mathbf d\quad\Longrightarrow\quad\mathbf x=(I-E)^{-1}\mathbf d$$
Điều thú vị: muốn có thêm 1 đồng điện cho dân, phải làm **hơn** 1 đồng điện, vì chính nhà máy điện cũng cần thép, và lò thép cũng cần điện.
Khai triển $(I-E)^{-1}=I+E+E^2+\cdots$ cho thấy từng vòng: nhu cầu, rồi nguyên liệu cho nhu cầu, rồi nguyên liệu cho nguyên liệu.
# Công thức
- **Chuyển bước**: $\mathbf s_{m+1}=P\mathbf s_m$. Cột của $P$ có tổng 1.
  ~ Khách của hai hãng mạng. Mỗi tháng một số người đổi hãng. Bảng $P$ ghi tỉ lệ đổi, nhân một lần là qua một tháng.
  > P | bảng tỉ lệ đổi hãng, mỗi cột cộng lại bằng 1
  > \mathbf s_m | khách tháng này
  > \mathbf s_{m+1} | khách tháng sau
  + s=0.8[0..1/0.1]
  = 0.9\cdot[[s]]+0.2\cdot[[1-s]]=[[0.9*s+0.2*(1-s)]] | phần của hãng 1 tháng sau: giữ 90%, hút 20% từ hãng 2
- **Trạng thái dừng**: $(I-P)\mathbf s=\mathbf0$, tổng các phần tử bằng 1.
  ~ Người vẫn đổi hãng mỗi tháng, nhưng số đi bằng số đến nên thị phần đứng yên.
  > (I-P)\mathbf s | phần đi trừ phần đến
  > \mathbf0 | cân bằng, không đổi nữa
  + n=10[0..30] s=1[0..1/0.1]
  = s_{[[n]]}=[[2/3+(s-2/3)*0.7**n]] | sau $[[n]]$ tháng; bắt đầu từ đâu cũng về $\frac23$
  # 0..30.5 0..1.1 [tháng|thị phần]: dots 2/3+(s-2/3)*0.7**k, 0, 30 @1; dash 0,2/3,30.5,2/3 @2
- **Hai trạng thái**: rời 1 với xác suất $a$, rời 2 với xác suất $b$ thì $\mathbf s=\left(\dfrac b{a+b};\ \dfrac a{a+b}\right)$.
  ~ Nơi nào khách ít bỏ đi thì lâu dài đông hơn. Phần của 1 tỉ lệ với tốc độ rời bỏ 2.
  > a | mỗi tháng bao nhiêu phần rời 1
  > b | mỗi tháng bao nhiêu phần rời 2
  > a+b | chia để tổng bằng 1
  + a=0.1[0.05..1/0.05] b=0.2[0.05..1/0.05]
  = \left([[b/(a+b)]];\ [[a/(a+b)]]\right) | thị phần lâu dài
  = [[b/(a+b)]]\cdot[[a]]=[[a/(a+b)]]\cdot[[b]]=[[a*b/(a+b)]] | số đi bằng số đến
- **Leontief mở**: $\mathbf x=(I-E)^{-1}\mathbf d$.
  ~ Muốn bán 100 kg thép thì phải làm hơn 100, vì chính nhà máy cũng dùng thép để làm thép.
  > \mathbf d | khách cần mua
  > E | mỗi ngành ngốn hàng của ngành khác bao nhiêu
  > \mathbf x | phải làm ra bao nhiêu
  + e=0.2[0..0.9/0.1] d=100[10..200/10]
  = x=\frac{[[d]]}{1-[[e]]}=[[d/(1-e)]] | một ngành, tự dùng $[[e*100]]\%$ hàng của mình
- **Leontief đóng**: $E\mathbf p=\mathbf p$, mọi thứ làm ra được dùng hết trong hệ.
  ~ Làng tự cung tự cấp: người trồng lúa, người dệt vải, người dựng nhà đổi cho nhau. Giá phải làm sao để ai cũng thu bằng chi.
  > E\mathbf p | tiền mỗi người chi ra
  > \mathbf p | tiền mỗi người thu vào
  + a=0.4[0.1..0.9/0.1] b=0.3[0.1..0.9/0.1]
  = p_1:p_2=[[b]]:[[a]] | người 1 mua của người 2 $[[a]]$ phần thu nhập, người 2 mua của người 1 $[[b]]$ phần
# Ví dụ
**Đề.** Trời nắng hôm nay thì mai nắng với xác suất 0.7. Trời mưa hôm nay thì mai nắng với xác suất 0.4. Về lâu dài, bao nhiêu phần ngày là nắng?

**Bước 1.** $P=\begin{bmatrix}0.7&0.4\\0.3&0.6\end{bmatrix}$ với trạng thái 1 là nắng.

**Bước 2.** $(I-P)\mathbf s=\mathbf0$ cho $0.3s_1=0.4s_2$.

**Bước 3.** Cùng $s_1+s_2=1$: $s_1=\frac47\approx0.571$.

**Nhìn lại.** Dòng "nắng sang mưa" bằng dòng "mưa sang nắng". Cân bằng là vậy.
# Ngoài đời
Google bắt đầu bằng ý tưởng này. Một người lướt web bấm liên kết ngẫu nhiên. Trạng thái dừng cho biết người đó ở mỗi trang bao nhiêu phần thời gian. Trang nào nhiều thì xếp trên: đó là PageRank.
Wassily Leontief nhận giải Nobel Kinh tế năm 1973 cho phân tích đầu vào, đầu ra. Các cơ quan thống kê, kể cả Việt Nam, vẫn lập bảng này.
# Lỗi hay gặp
- Viết $P$ theo dòng rồi dùng công thức theo cột. Ở đây cột cộng bằng 1.
- Quên chuẩn hóa tổng bằng 1.
- Tính $(I-E)\mathbf d$ thay vì $(I-E)^{-1}\mathbf d$.
- Nghĩ ở trạng thái dừng không ai di chuyển nữa.
# Câu hỏi
? 1 a=0.1|0.2|0.3 b=0.4|0.5|0.6 s=0.2|0.5|0.7
$P=\begin{bmatrix}[[1-a]]&[[b]]\\[[a]]&[[1-b]]\end{bmatrix}$, $\mathbf s_0=\begin{bmatrix}[[s]]\\[[1-s]]\end{bmatrix}$. Tính $\mathbf s_1$.
= (1-a)*s+b*(1-s) ; a*s+(1-b)*(1-s)
l: Trạng thái 1 ; Trạng thái 2
v: mv([[1-a,b],[a,1-b]],[s,1-s])
k: $\mathbf s_1=P\mathbf s_0$.
s: Trên: $[[1-a]]\cdot[[s]]+[[b]]\cdot[[1-s]]=[[(1-a)*s+b*(1-s)]]$. Dưới: 1 trừ số trên $=[[a*s+(1-b)*(1-s)]]$.
? 2 a=0.1|0.2|0.3 b=0.4|0.5|0.6
Tìm trạng thái dừng của $P=\begin{bmatrix}[[1-a]]&[[b]]\\[[a]]&[[1-b]]\end{bmatrix}$.
= b/(a+b) ; a/(a+b)
l: $s_1$ ; $s_2$
v: mv(mpow([[1-a,b],[a,1-b]],200),[1,0])
k: Giải $(I-P)\mathbf s=\mathbf0$ cùng $s_1+s_2=1$.
s: $[[a]]s_1=[[b]]s_2$. Vậy $s_1=\dfrac{[[b]]}{[[a+b]]}\approx[[b/(a+b)]]$, $s_2\approx[[a/(a+b)]]$.
? 1
Cột 1 của một ma trận chuyển là $(0.5;\ 0.2;\ ?)$. Số còn thiếu là bao nhiêu?
= 0.3
v: root(x=>0.5+0.2+x-1,0,1)
k: Từ một trạng thái, tổng xác suất đi đến mọi nơi bằng 1.
s: $1-0.5-0.2=0.3$.
? 2 e=0.2|0.4|0.5 d=60|120|300
Một ngành điện tự dùng $[[e]]$ đồng điện để làm ra 1 đồng điện. Người dân cần $[[d]]$ tỉ đồng. Ngành phải làm ra bao nhiêu tỉ?
= d/(1-e)
u: tỉ
v: S(k=>d*e**k,0,200)
k: $x-ex=d$. Sản lượng trừ phần tự dùng bằng nhu cầu.
s: $x=\dfrac{[[d]]}{1-[[e]]}\approx[[d/(1-e)]]$.
? 2 a=0.1|0.2 b=0.2|0.3 c=0.3|0.4 d=0.1|0.2 p=50|100 q=60|80
Ma trận tiêu hao $E=\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}$, nhu cầu $\mathbf d=([[p]];\ [[q]])$. Tìm sản lượng $\mathbf x$.
= ((1-d)*p+b*q)/((1-a)*(1-d)-b*c) ; (c*p+(1-a)*q)/((1-a)*(1-d)-b*c)
l: $x_1$ ; $x_2$
v: solve([[1-a,-b],[-c,1-d]],[p,q])
k: Giải $(I-E)\mathbf x=\mathbf d$.
s: $\det(I-E)=[[1-a]]\cdot[[1-d]]-[[b]]\cdot[[c]]=[[(1-a)*(1-d)-b*c]]$.

$x_1=\dfrac{[[1-d]]\cdot[[p]]+[[b]]\cdot[[q]]}{[[(1-a)*(1-d)-b*c]]}\approx[[((1-d)*p+b*q)/((1-a)*(1-d)-b*c)]]$, $x_2\approx[[(c*p+(1-a)*q)/((1-a)*(1-d)-b*c)]]$.
? 3
Xích nào **không** tiến về một phân bố cố định khi xuất phát từ trạng thái 1?
* $P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$
- $P=\begin{bmatrix}0.5&0.5\\0.5&0.5\end{bmatrix}$
- $P=\begin{bmatrix}0.9&0.2\\0.1&0.8\end{bmatrix}$
- $P=\begin{bmatrix}0&0.5\\1&0.5\end{bmatrix}$
v: abs(mpow([[0,1],[1,0]],100)[0][0]-mpow([[0,1],[1,0]],101)[0][0])===1
k: Cần $P$ chính quy: có lũy thừa với mọi ô dương.
s: Ma trận đó đổi chỗ hai trạng thái mỗi bước, nên hệ nhảy qua lại mãi. Ma trận cuối có một ô 0, nhưng bình phương lên thì mọi ô đều dương.
? 3 a=0.2|0.3|0.4 b=0.1|0.2 n=3..5
Khách hàng của hãng X bỏ đi với xác suất $[[a]]$ mỗi tháng. Khách của hãng Y chuyển sang X với xác suất $[[b]]$. Ban đầu mọi khách dùng X. Sau $[[n]]$ tháng, tỉ lệ dùng X là bao nhiêu?
= b/(a+b)+a/(a+b)*(1-a-b)**n
v: mv(mpow([[1-a,b],[a,1-b]],n),[1,0])[0]
k: $\mathbf s_n=P^n\mathbf s_0$. Khoảng cách đến trạng thái dừng co lại $1-a-b$ lần mỗi bước.
s: Mức dừng $\dfrac{[[b]]}{[[a+b]]}\approx[[b/(a+b)]]$. Ban đầu lệch $[[a/(a+b)]]$, mỗi tháng nhân $[[1-a-b]]$. Sau $[[n]]$ tháng: $\approx[[b/(a+b)+a/(a+b)*(1-a-b)**n]]$.
