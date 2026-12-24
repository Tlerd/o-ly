time: 25
# Hình dung
Mũi tên thì cộng được, kéo dài được. Đa thức cũng cộng được, nhân với số được. Ma trận cũng vậy. Bản nhạc cũng vậy: trộn hai bản, vặn to nhỏ.
Nếu mọi thứ đó đều **cộng được và nhân với số được** theo cùng một luật chơi, thì mọi định lý ta đã học cho mũi tên dùng được cho tất cả. Chứng minh một lần, xài mãi.
@sim graph {"f":["a + b x + c x^2"],"params":{"a":["Hệ số a",-3,3,0.1,1],"b":["Hệ số b",-3,3,0.1,1],"c":["Hệ số c",-2,2,0.1,0.5]},"view":[-3,3,-5,8],"title":"Mỗi đa thức bậc hai là một điểm (a; b; c) trong không gian ba chiều"}
# Bài giảng
### Luật chơi
Không gian vectơ là một tập có phép cộng và phép nhân với số, thỏa mười tiên đề: cộng giao hoán, có vectơ 0, có vectơ đối, phân phối, và nhân với 1 không đổi. Bạn không cần thuộc lòng. Chỉ cần nhớ: mọi thứ hành xử như mũi tên.

### Các ví dụ chính
- $\mathbb R^n$: mũi tên.
- $M_{mn}$: ma trận cỡ $m\times n$.
- $P_n$: đa thức bậc **không quá** $n$.
- $F[a,b]$: mọi hàm số trên một đoạn. Vectơ 0 ở đây là hàm luôn bằng 0.

### Không gian con
Tập con $U$ là không gian con khi chứa 0, đóng với cộng, đóng với nhân. Ví dụ: ma trận đối xứng; đa thức có $p(2)=0$; hàm có $f''=-f$. Phản ví dụ: đa thức có $p(2)=1$, vì cộng hai cái ra 2.

### Tập sinh
$P_2=\operatorname{span}\{1,x,x^2\}$. Hỏi một đa thức có nằm trong span của các đa thức khác không: so hệ số từng bậc, lại ra hệ phương trình.
# Công thức
- **Không gian con**: $0\in U$; $u+v\in U$; $au\in U$.
  ~ Câu lạc bộ khép kín: có ghế trống (số 0), cộng hai thành viên vẫn là thành viên, nhân lên cũng vậy.
  > 0\in U | phải có phần tử không
  > u+v\in U | cộng không ra ngoài
  > au\in U | nhân không ra ngoài
  + a=2[-3..3] c=0[0..3]
  = [[a]]\cdot p(0)=[[a]]\cdot[[c]]=[[a*c]] | đa thức có $p(0)=[[c]]$; chỉ khép kín khi số đó là 0
- **Hệ quả của tiên đề**: $0v=0$, $a0=0$, $(-1)v=-v$; $av=0$ thì $a=0$ hoặc $v=0$.
  ~ Những điều nghe hiển nhiên, nhưng phải đúng cho cả đa thức, hàm số, ma trận. Vì vậy phải suy ra từ luật, không từ hình vẽ.
  > 0v=0 | lấy không phần của gì cũng là không
  > (-1)v=-v | nhân $-1$ là quay ngược
  > av=0 | hoặc không lấy, hoặc chẳng có gì để lấy
  + a=3[-4..4]
  = [[a]]v+[[0-a]]v=0v=0 | đi rồi quay về
- **Chuẩn**: $P_n=\operatorname{span}\{1,x,\dots,x^n\}$.
  ~ Mọi đa thức bậc tới $n$ đều nấu từ các nguyên liệu $1,x,x^2$ và tiếp nữa, chỉ khác liều lượng.
  > 1 | nguyên liệu không đổi
  > x^n | nguyên liệu bậc cao nhất
  + a=1[-2..2/0.5] b=-1[-2..2/0.5] c=1[-1..1/0.5]
  = [[a]]\cdot1[[+b]]\cdot x[[+c]]\cdot x^2 | liều lượng $([[a]];[[b]];[[c]])$
  # -2.5..2.5 -4..6 [x|]: curve a+b*x+c*x*x @1
# Ví dụ
**Đề.** $x^2+4x+1$ có nằm trong $\operatorname{span}\{x^2+x,\ x-1,\ 2x+2\}$ không?

**Bước 1.** Viết $a(x^2+x)+b(x-1)+c(2x+2)$.

**Bước 2.** So hệ số: $a=1$; $a+b+2c=4$; $-b+2c=1$.

**Bước 3.** $b+2c=3$ và $-b+2c=1$ cho $c=1$, $b=1$. Có: $x^2+4x+1=(x^2+x)+(x-1)+(2x+2)$.
# Ngoài đời
Phần mềm chỉnh ảnh xem mỗi tấm ảnh như một vectơ có hàng triệu tọa độ. Làm mờ dần từ ảnh này sang ảnh kia là $(1-t)A+tB$: đi trên đoạn thẳng nối hai vectơ. Xóa phông là trừ hai ảnh. Không ai vẽ được mũi tên triệu chiều, nhưng công thức vẫn chạy.
# Lỗi hay gặp
- Cho rằng tập đa thức có bậc **đúng bằng** 2 là không gian con. Cộng $x^2$ với $-x^2+1$ thì mất bậc.
- Quên kiểm tra vectơ 0. Đây là phép thử nhanh nhất.
- Coi "vectơ" chỉ là mũi tên.
- Kiểm tra bằng một ví dụ rồi kết luận đóng. Ví dụ chỉ dùng để bác bỏ.
# Câu hỏi
? 1
Tập nào là không gian con của $P_2$?
* Các đa thức có $p(3)=0$
- Các đa thức có $p(0)=1$
- Các đa thức có bậc đúng bằng 2
- Các đa thức có hệ số không âm
k: Chứa 0, đóng với cộng và nhân với số.
s: $p(3)=0$ và $q(3)=0$ thì $(p+q)(3)=0$. Các tập kia thiếu 0, hoặc hỏng khi cộng hay nhân với $-1$.
? 1
Trong không gian các hàm số trên $[0,1]$, vectơ 0 là gì?
* Hàm luôn bằng 0
- Số 0
- Hàm $f(x)=x$
- Điểm $x=0$
k: Vectơ 0 là thứ cộng vào không làm gì thay đổi.
s: $f+0=f$ với mọi $x$, nên nó phải bằng 0 ở mọi nơi.
? 2 a=1..4 b=-3..4 c=-3..4
Viết $[[a]]x^2 [[+(a+b)]]x [[+(b+c)]]$ thành $a(x^2+x)+b(x+1)+c\cdot1$. Tìm $a$, $b$, $c$.
if: a+b!=0&&b+c!=0
= a ; b ; c
l: $a$ ; $b$ ; $c$
v: solve([[1,0,0],[1,1,0],[0,1,1]],[a,a+b,b+c])
k: So hệ số từng bậc.
s: Bậc 2: $a=[[a]]$. Bậc 1: $a+b=[[a+b]]$. Bậc 0: $b+c=[[b+c]]$.
? 2 p=1..5 q=-4..4 r=1..5
Viết $\begin{bmatrix}[[p]]&[[q]]\\[[q]]&[[r]]\end{bmatrix}$ theo $\begin{bmatrix}1&1\\1&0\end{bmatrix}$, $\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $\begin{bmatrix}0&0\\0&1\end{bmatrix}$. Tìm ba hệ số.
= q ; p-q ; r
l: thứ nhất ; thứ hai ; thứ ba
v: solve([[1,1,0],[1,0,0],[0,0,1]],[p,q,r])
k: So từng phần tử của ma trận.
s: Góc trên phải cho hệ số thứ nhất $[[q]]$. Góc trên trái: $[[q]]+t=[[p]]$, $t=[[p-q]]$. Góc dưới phải: $[[r]]$.
? 2 a=1..3 b=4..7 k=2..6
Tìm $m$ để $x^2+mx [[+a*b]]$ thuộc không gian con các đa thức có $p([[a]])=0$.
= -(a+b)
v: root(m=>a*a+m*a+a*b,-50,50)
k: Thay vào điều kiện của không gian con.
s: $[[a*a]]+[[a]]m+[[a*b]]=0$, nên $m=[[-(a+b)]]$.
? 2
Tập ma trận $2\times2$ nào **không** phải không gian con?
* Các ma trận có định thức 0
- Các ma trận có vết 0
- Các ma trận đối xứng
- Các ma trận tam giác trên
v: det([[1,0],[0,0]])==0&&det([[0,0],[0,1]])==0&&det([[1,0],[0,1]])!=0
k: Thử tính đóng với phép cộng.
s: $\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=I$ có định thức 1.
? 3 a=2..5 b=1..4
Tìm $k$ để $x^2+[[a]]x+k$ nằm trong $\operatorname{span}\{x^2+1,\ x [[+b]]\}$.
= 1+a*b
v: root(k=>det([[1,0,1],[0,1,b],[1,a,k]]),-100,100)
k: So hệ số từng bậc.
s: Phải lấy 1 lần $x^2+1$ và $[[a]]$ lần $x+[[b]]$. Hằng số: $1+[[a*b]]=[[1+a*b]]$.
