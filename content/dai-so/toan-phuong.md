time: 25
# Hình dung
Mặt đất quanh một điểm phẳng có ba kiểu: **đáy bát**, **đỉnh đồi**, **yên ngựa**. Dạng toàn phương là công thức gọn nhất của ba kiểu đó. Trị riêng cho biết bạn đang đứng ở kiểu nào.
@sim surface {"f":"a x^2 + 2 b x y + c y^2","params":{"a":["a",-2,2,0.1,1],"b":["b",-2,2,0.1,0.5],"c":["c",-2,2,0.1,1]},"bend":true,"at":[0,0],"scale":0.35,"title":"Đổi hệ số: bát, đồi, yên ngựa"}
# Bài giảng
### Từ biểu thức sang ma trận
$q=ax_1^2+bx_1x_2+cx_2^2=x^TAx$ với $A=\begin{bmatrix}a&b/2\\b/2&c\end{bmatrix}$. Hệ số chéo chia **đôi** cho hai ô.

### Xoay cho sạch
Chéo hóa trực giao $A$, đặt $y=P^Tx$. Số hạng $x_1x_2$ biến mất:
$$q=\lambda_1y_1^2+\dots+\lambda_ny_n^2$$
Các $y$ là tọa độ theo **trục chính**. Đường $q=1$ là elip với bán trục $\dfrac1{\sqrt{\lambda_i}}$ nếu mọi $\lambda>0$, hyperbol nếu trái dấu.

### Hạng và chỉ số
Đếm số $\lambda$ dương (chỉ số) và số $\lambda$ khác 0 (hạng). Đổi biến kiểu gì hai con số này cũng không đổi. Đó là luật quán tính Sylvester.

### Tối ưu có ràng buộc
Tìm giá trị lớn nhất của $q(x)$ trên vòng tròn $\|x\|=1$: đúng bằng **trị riêng lớn nhất**, đạt tại vectơ riêng của nó. Nhỏ nhất là trị riêng nhỏ nhất.
Ràng buộc là elip? Đổi biến để nó thành vòng tròn rồi làm như trên.

### Tương đẳng
Đổi biến $x=Uy$ với $U$ khả nghịch bất kỳ thì ma trận của dạng toàn phương thành $B=U^TAU$. Khi đó $A$ và $B$ gọi là **tương đẳng**. Khác với đồng dạng $U^{-1}AU$, tương đẳng không giữ trị riêng. Nó chỉ giữ **số lượng** trị riêng dương, âm và bằng 0. Vậy chỉ cần bổ sung bình phương là biết hình bát, đồi hay yên ngựa, không cần giải trị riêng.
# Công thức
- **Dạng**: $q(x)=x^TAx$, $A$ đối xứng, $a_{ij}=\frac12\cdot$ hệ số của $x_ix_j$.
  ~ Giấu đa thức hai ẩn vào một bảng số đối xứng. Số hạng $xy$ chia đôi cho hai ô chéo nhau.
  > x^TAx | nhân ra thì đúng đa thức ban đầu
  > \frac12 | chia đều cho hai ô chéo nhau
  + a=1[-3..4] b=4[-6..6] c=3[-3..4]
  = [[a]]x^2[[+b]]xy[[+c]]y^2\ \to\ \begin{bmatrix}[[a]]&[[b/2]]\\[[b/2]]&[[c]]\end{bmatrix} | hệ số của $xy$ chia đôi
- **Trục chính**: $x=Py\Rightarrow q=\sum\lambda_iy_i^2$.
  ~ Xoay đầu nhìn hình bầu dục nằm nghiêng cho nó nằm thẳng. Lúc đó số hạng $xy$ biến mất.
  > x=Py | xoay góc nhìn
  > \lambda_iy_i^2 | mỗi trục một bình phương, không trộn
  + b=2[-3..3]
  = 2x^2[[+b]]xy+2y^2=[[2+b/2]]y_1^2[[+2-b/2]]y_2^2 | $\lambda=[[2+b/2]],[[2-b/2]]$
  # -2.6..2.6 -1.9..1.9 bare: param cos(t)/sqrt(2+b/2)*0.707-sin(t)/sqrt(2-b/2)*0.707, cos(t)/sqrt(2+b/2)*0.707+sin(t)/sqrt(2-b/2)*0.707, 0, 6.283 @3; line -1.3,-1.3,1.3,1.3 @1; line -1.3,1.3,1.3,-1.3 @2
- **Trên $\|x\|=1$**: $\max q=\lambda_{\max}$, $\min q=\lambda_{\min}$.
  ~ Đi một vòng tròn quanh yên ngựa. Chỗ cao nhất và thấp nhất trên vòng nằm đúng theo hai hướng riêng.
  > \|x\|=1 | chỉ đi trên vòng tròn bán kính 1
  > \lambda_{\max} | cao nhất
  > \lambda_{\min} | thấp nhất
  + d=20[0..180/5]
  = q=2+\sin[[2*d]]^\circ=[[2+sin(2*d*pi/180)]] | $q=2x^2+2xy+2y^2$ theo góc $[[d]]^\circ$; $\lambda=3$ và 1
  # 0..180 0..3.5 [góc|q]: curve 2+sin(2*x*pi/180); dot d,2+sin(2*d*pi/180) @1; dot 45,3,135,1 @3
- **Quán tính**: hạng và chỉ số không đổi qua $A\to U^TAU$.
  ~ Bóp méo cái bát thì nó vẫn là cái bát, không thành yên ngựa được. Số hướng lên và số hướng xuống không đổi.
  > A\to U^TAU | bóp méo, không ép dẹp
  + u=2[1..4/0.5] v=3[1..4/0.5]
  = x^2-y^2\to[[u*u]]x^2-[[v*v]]y^2 | các số đổi, nhưng vẫn một dương một âm
# Ví dụ
**Đề.** Nhận dạng $5x^2+4xy+2y^2=6$.

**Bước 1.** $A=\begin{bmatrix}5&2\\2&2\end{bmatrix}$: $\lambda^2-7\lambda+6=0$, $\lambda=6,\ 1$.

**Bước 2.** $6u^2+v^2=6$, tức $u^2+\dfrac{v^2}6=1$.

**Bước 3.** Elip có bán trục 1 và $\sqrt6$, trục dài theo vectơ riêng của $\lambda=1$, là $(1;-2)$.
# Ngoài đời
Nhà đầu tư chia tiền vào nhiều cổ phiếu theo tỉ lệ $x$. Độ rủi ro là $x^T\Sigma x$, với $\Sigma$ là ma trận hiệp phương sai. Đó là dạng toàn phương xác định dương: một cái bát có đáy. Tìm cách chia ít rủi ro nhất là tìm đáy bát. Harry Markowitz nhận giải Nobel kinh tế năm 1990 nhờ ý này.
# Lỗi hay gặp
- Quên chia đôi hệ số chéo.
- Lấy bán trục là $\sqrt\lambda$ thay cho $\dfrac1{\sqrt\lambda}$.
- Trị riêng lớn ứng với trục **ngắn**, không phải trục dài.
- Tìm cực đại trên cả mặt phẳng: $q$ xác định dương không có cực đại nếu không ràng buộc.
# Câu hỏi
? 1 a=1..6 b=-6..6!0 c=1..6
Ma trận đối xứng của $[[a]]x^2 [[+b]]xy [[+c]]y^2$ có phần tử $a_{12}$ bằng bao nhiêu?
= b/2
v: (a+b+c-a-c)/2
k: Hệ số chéo chia đôi cho hai ô.
s: $a_{12}+a_{21}=[[b]]$, bằng nhau nên mỗi ô $[[b/2]]$.
? 1 a=1..5 b=1..4 c=1..5
Tìm giá trị lớn nhất của $[[a]]x^2+[[2*b]]xy+[[c]]y^2$ trên $x^2+y^2=1$.
= (a+c+sqrt((a-c)**2+4*b*b))/2
v: max(t=>a*cos(t)**2+2*b*cos(t)*sin(t)+c*sin(t)**2,0,pi)
k: Bằng trị riêng lớn nhất.
s: $\lambda=\dfrac{[[a+c]]+\sqrt{[[(a-c)**2+4*b*b]]}}2\approx[[(a+c+sqrt((a-c)**2+4*b*b))/2]]$.
? 2 p=1..4 q=1..4
Tìm hai bán trục của elip $[[p*p]]u^2+[[q*q]]v^2=1$ (theo $u$ rồi $v$).
= 1/p ; 1/q
l: theo $u$ ; theo $v$
v: [root(u=>p*p*u*u-1,0,2.1),root(v=>q*q*v*v-1,0,2.1)]
k: Bán trục bằng $\dfrac1{\sqrt\lambda}$.
s: $\dfrac1{[[p]]}\approx[[1/p]]$, $\dfrac1{[[q]]}\approx[[1/q]]$.
? 2 a=1..3 c=1..3 b=4..7
Điểm $(0;0)$ của $q=[[a]]x^2+[[2*b]]xy+[[c]]y^2$ là kiểu gì?
* Yên ngựa
- Đáy bát (cực tiểu)
- Đỉnh đồi (cực đại)
- Không phải điểm dừng
v: det([[a,b],[b,c]])<0
k: $\det A<0$ nghĩa là hai trị riêng trái dấu.
s: $\det=[[a*c]]-[[b*b]]=[[a*c-b*b]]<0$. Thử: $q(1;1)>0$, còn $q(1;-1)=[[a+c-2*b]]<0$.
? 2 a=1..4 b=1..3
Đưa $x^2+[[2*a]]xy+[[a*a+b]]y^2$ về $u^2+m v^2$ với $u=x+[[a]]y$, $v=y$. Tìm $m$.
= b
v: det([[1,a],[a,a*a+b]])
k: Bổ sung bình phương.
s: $(x+[[a]]y)^2=x^2+[[2*a]]xy+[[a*a]]y^2$. Còn dư $[[b]]y^2$.
? 2
Dạng nào xác định dương?
* $2x^2+2xy+3y^2$
- $x^2+4xy+y^2$
- $x^2-y^2$
- $x^2+2xy+y^2$
v: det([[2,1],[1,3]])>0&&det([[1,2],[2,1]])<0&&det([[1,1],[1,1]])==0
k: $a>0$ và $\det A>0$.
s: $\det=6-1=5>0$. Dạng cuối bằng $(x+y)^2$, bằng 0 tại $(1;-1)$ nên chỉ nửa xác định dương.
? 3 a=1..4 b=1..4 c=1..3
Tìm giá trị lớn nhất của $[[2*c]]xy$ khi $[[a*a]]x^2+[[b*b]]y^2=1$.
= c/(a*b)
v: max(t=>2*c*cos(t)/a*sin(t)/b,0,pi)
k: Đổi biến $X=[[a]]x$, $Y=[[b]]y$ để ràng buộc thành vòng tròn.
s: $[[2*c]]xy=\dfrac{[[2*c]]}{[[a*b]]}XY$, ma trận có trị riêng $\pm\dfrac{[[c]]}{[[a*b]]}$. Lớn nhất $\approx[[c/(a*b)]]$.
