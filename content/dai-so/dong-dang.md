time: 25
# Hình dung
Cùng một ngôi nhà, người đứng cổng trước vẽ một bản, người đứng cổng sau vẽ bản khác. Hai bản vẽ khác nhau mà nhà chỉ có một. Hai ma trận **đồng dạng** là hai bản vẽ của cùng một phép biến đổi, nhìn từ hai góc.
Thứ không đổi khi đổi chỗ đứng (số tầng, số phòng) là vết, định thức, trị riêng, hạng.
@sim transform {"a":3,"b":1,"c":0,"d":2,"eigen":true,"title":"Đứng theo hai đường xanh lá, phép này chỉ là kéo giãn"}
# Bài giảng
### Định nghĩa
$B=P^{-1}AP$. Đọc từ phải sang trái: dịch sang ngôn ngữ của $A$ bằng $P$, làm phép $A$, rồi dịch trở lại.

### Bất biến
Đồng dạng thì có cùng định thức, vết, hạng, phương trình đặc trưng, trị riêng. Dùng để **loại trừ**: khác vết là chắc chắn không đồng dạng. Chiều ngược lại không đúng: cùng mọi trị riêng vẫn có thể không đồng dạng.

### Chéo hóa là chọn chỗ đứng tốt nhất
$A$ chéo hóa được khi có cơ sở gồm toàn vectơ riêng. Với mỗi trị riêng $\lambda$ có hai con số:
- **Bội đại số**: $\lambda$ lặp mấy lần trong phương trình đặc trưng.
- **Bội hình học**: số chiều của không gian riêng $\operatorname{null}(\lambda I-A)$.

Bội hình học luôn từ 1 tới bội đại số. Chéo hóa được khi và chỉ khi hai số bằng nhau với mọi $\lambda$, và mọi nghiệm đều là số thực.

### Ma trận đối xứng thì yên tâm
Ma trận đối xứng thực luôn có đủ trị riêng thực và luôn chéo hóa được. Các vectơ riêng còn vuông góc với nhau. Chương 8 sẽ dùng điều này rất nhiều.
# Công thức
- **Đồng dạng**: $B=P^{-1}AP$; khi đó $B^k=P^{-1}A^kP$.
  ~ Cùng một món ăn, viết bằng tiếng Việt hay tiếng Anh. $P$ là người phiên dịch. $A$ và $B$ là một phép, chỉ khác tiếng nói.
  > P | dịch sang tiếng kia
  > P^{-1} | dịch trở về
  > A^k | làm $k$ lần liền bên tiếng kia
  + k=3[1..6]
  = B^{[[k]]}=P^{-1}A(PP^{-1})A\cdots P=P^{-1}A^{[[k]]}P | các cặp $PP^{-1}$ ở giữa tự hủy
- **Bất biến**: $\det$, $\operatorname{tr}$, $\operatorname{rank}$, đa thức đặc trưng, trị riêng.
  ~ Đổi tiếng nói thì tên món đổi, nhưng lượng calo không đổi. Những số này là calo của ma trận.
  > \det | diện tích phóng to bao nhiêu
  > \operatorname{tr} | tổng các trị riêng
  > \operatorname{rank} | còn bao nhiêu chiều
  + p=2[-3..4]
  = B=\begin{bmatrix}1&[[p]]\\0&1\end{bmatrix}^{-1}\begin{bmatrix}2&0\\0&5\end{bmatrix}\begin{bmatrix}1&[[p]]\\0&1\end{bmatrix}=\begin{bmatrix}2&[[-3*p]]\\0&5\end{bmatrix} | vết vẫn 7, định thức vẫn 10
- **Vết của tích**: $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
  ~ Vòng tay hạt: cắt ở chỗ nào thì đọc ra dãy khác, nhưng vẫn là một vòng tay. Vết không để ý ta bắt đầu từ đâu.
  > AB | bắt đầu từ $A$
  > BA | bắt đầu từ $B$
  + a=2[-3..5] b=3[-3..5]
  = A=([[a]]\ 1),\ B=\begin{pmatrix}[[b]]\\4\end{pmatrix}:\ AB=[[a*b+4]] | một số
  = \operatorname{tr}(BA)=[[a*b]]+4=[[a*b+4]] | ma trận 2×2, vẫn cùng tổng đường chéo
- **Điều kiện chéo hóa**: $\dim E_\lambda=$ bội đại số của $\lambda$, với mọi $\lambda$.
  ~ Trị riêng lặp hai lần thì phải có đủ hai hướng riêng cho nó. Thiếu hướng thì không xoay về dạng chéo được.
  > \dim E_\lambda | có bao nhiêu hướng riêng
  > \lambda | trị riêng đang xét
  + b=1[0..3]
  = A=\begin{bmatrix}2&[[b]]\\0&2\end{bmatrix}:\ \dim E_2=[[b?1:2]] | cần 2 hướng; chỉ đủ khi số góc trên bằng 0
# Ví dụ
**Đề.** $A=\begin{bmatrix}2&1&1\\0&3&0\\0&0&3\end{bmatrix}$ có chéo hóa được không?

**Bước 1.** Trị riêng 2 (bội 1), 3 (bội 2).

**Bước 2.** $A-3I=\begin{bmatrix}-1&1&1\\0&0&0\\0&0&0\end{bmatrix}$ có hạng 1, nên $\dim E_3=3-1=2$.

**Bước 3.** Bằng bội đại số. Chéo hóa được.
# Ngoài đời
Phần mềm nén nhạc đổi tín hiệu từ "áp suất theo từng khoảnh khắc" sang "âm lượng của từng nốt". Cùng một bài hát, hai cách ghi. Phép lọc tiếng ồn vốn rối trong cách ghi thứ nhất, nhưng trong cách thứ hai chỉ là nhân mỗi nốt với một số. Đó là chéo hóa.
# Lỗi hay gặp
- Cùng vết và định thức thì kết luận đồng dạng.
- Tin rằng trị riêng lặp thì không chéo hóa được. Ma trận đơn vị là phản ví dụ.
- Nhầm khả nghịch với chéo hóa được. Hai chuyện không liên quan.
- Viết $PAP^{-1}$ khi cột của $P$ là vectơ riêng. Phải là $P^{-1}AP=D$.
# Câu hỏi
? 1 a=-2..5 d=1..6 p=-10..10
$A$ đồng dạng với $\begin{bmatrix}[[a]]&[[p]]\\0&[[d]]\end{bmatrix}$. Tính vết và định thức của $A$.
= a+d ; a*d
l: vết ; định thức
v: (B=>[tr(B),det(B)])(mul(mul([[1,-1],[-1,2]],[[a,p],[0,d]]),[[2,1],[1,1]]))
k: Vết và định thức không đổi qua đồng dạng.
s: $[[a]]+[[d]]=[[a+d]]$, $[[a]]\cdot[[d]]=[[a*d]]$.
? 1
Cặp nào chắc chắn **không** đồng dạng?
* $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ và $\begin{bmatrix}1&2\\3&5\end{bmatrix}$
- $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ và $\begin{bmatrix}2&0\\0&1\end{bmatrix}$
- $\begin{bmatrix}1&5\\0&2\end{bmatrix}$ và $\begin{bmatrix}1&0\\0&2\end{bmatrix}$
- $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ và $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$
v: tr([[1,2],[3,4]])!=tr([[1,2],[3,5]])
k: Đồng dạng thì cùng vết.
s: Vết 5 và 6 khác nhau. Ba cặp kia có cùng hai trị riêng phân biệt nên đồng dạng.
? 2 a=1..5 c=1..4
Tìm số chiều không gian riêng ứng với $\lambda=[[a]]$ của $\begin{bmatrix}[[a]]&[[c]]&0\\0&[[a]]&0\\0&0&[[a]]\end{bmatrix}$.
= 2
v: 3-rank([[0,c,0],[0,0,0],[0,0,0]])
k: $\dim E_\lambda=n-\operatorname{rank}(A-\lambda I)$.
s: $A-[[a]]I$ có hạng 1, nên $3-1=2$. Bội đại số là 3, nên không chéo hóa được.
? 2 a=1..4 b=5..8
Tìm $k$ để $\begin{bmatrix}[[a]]&1&k\\0&[[b]]&2\\0&0&[[a]]\end{bmatrix}$ chéo hóa được.
= 2/(b-a)
v: root(k=>det([[1,k],[b-a,2]]),-20,21)
k: Trị riêng $[[a]]$ lặp hai lần, cần $\operatorname{rank}(A-[[a]]I)=1$.
s: $A-[[a]]I$ có hai dòng khác 0: $(0;1;k)$ và $(0;[[b-a]];2)$. Tỉ lệ nhau khi $k=\dfrac2{[[b-a]]}\approx[[2/(b-a)]]$.
? 2 p=2..4 q=-3..-1 n=3..4
$A=P\begin{bmatrix}[[p]]&0\\0&[[q]]\end{bmatrix}P^{-1}$. Tính vết của $A^{[[n]]}$.
= p**n+q**n
v: tr(mpow(mul(mul([[2,1],[1,1]],[[p,0],[0,q]]),[[1,-1],[-1,2]]),n))
k: $A^n=PD^nP^{-1}$, và vết không đổi qua đồng dạng.
s: $[[p]]^{[[n]]}+([[q]])^{[[n]]}=[[p**n]]+([[q**n]])=[[p**n+q**n]]$.
? 2
$A$ cỡ 4 có bốn trị riêng thực khác nhau. Kết luận nào chắc chắn đúng?
* $A$ chéo hóa được
- $A$ khả nghịch
- $A$ đối xứng
- $\det A>0$
k: Trị riêng khác nhau cho vectơ riêng độc lập.
s: Có đủ 4 vectơ riêng độc lập. Một trị riêng có thể bằng 0, nên chưa chắc khả nghịch.
? 3 a=1..4 b=1..4 c=1..4
$A$ cỡ 2 có $\operatorname{tr}A=[[a+b]]$ và $\operatorname{tr}(A^2)=[[a*a+b*b]]$. Tính $\det A$.
= a*b
v: det([[a,c],[0,b]])
k: $\operatorname{tr}A=\lambda_1+\lambda_2$, $\operatorname{tr}A^2=\lambda_1^2+\lambda_2^2$, $\det A=\lambda_1\lambda_2$.
s: $\lambda_1\lambda_2=\dfrac{(\operatorname{tr}A)^2-\operatorname{tr}A^2}2=\dfrac{[[(a+b)**2]]-[[a*a+b*b]]}2=[[a*b]]$.
