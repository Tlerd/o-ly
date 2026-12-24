time: 25
# Hình dung
Không phải ma trận nào cũng chéo hóa được. Khi thiếu vectơ riêng, dạng đẹp nhất có thể đạt là **gần chéo**: trị riêng trên đường chéo, thêm vài số 1 ngay phía trên. Mỗi số 1 như một mắt xích, nối vectơ này kéo theo vectơ kia. Đó là dạng Jordan.
@sim transform {"a":1,"b":1,"c":0,"d":1,"eigen":true,"title":"Khối Jordan: chỉ còn một hướng riêng, phần còn lại bị trượt"}
# Bài giảng
### Tách theo trị riêng
Mọi ma trận (trên số phức) đồng dạng với ma trận chéo khối, mỗi khối tam giác trên ứng với **một** trị riêng. Không gian tách thành các **không gian riêng suy rộng** $\operatorname{null}(A-\lambda I)^m$, với $m$ là bội đại số.

### Khối Jordan
$$J_3(\lambda)=\begin{bmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{bmatrix}$$
Mỗi khối có đúng **một** hướng riêng. Vậy số khối của $\lambda$ bằng bội hình học. Tổng cỡ các khối bằng bội đại số. Chéo hóa được nghĩa là mọi khối cỡ 1.

### Đọc cỡ khối từ hạng
Gọi $N=A-\lambda I$. Số khối là $\dim\operatorname{null}N$. Số khối cỡ ít nhất 2 là $\dim\operatorname{null}N^2-\dim\operatorname{null}N$. Cứ thế.

### Vì sao cần
Tính $A^n$ và $e^{At}$: $J=\lambda I+N$ với $N$ lũy linh ($N^k=0$), nên nhị thức chỉ còn vài số hạng. Đây là lý do xuất hiện $te^{\lambda t}$ khi nghiệm kép.

### Cayley-Hamilton
Mọi ma trận thỏa mãn chính phương trình đặc trưng của nó: $c_A(A)=0$.
# Công thức
- **Jordan**: $P^{-1}AP=\operatorname{diag}(J_{n_1}(\lambda_1),\dots,J_{n_k}(\lambda_k))$, duy nhất tới thứ tự khối.
  ~ Có những phép không xoay về dạng chéo được, vì thiếu hướng riêng. Jordan là dạng gọn nhất có thể: gần như chéo, thêm vài số 1 ở trên.
  > P | xoay sang góc nhìn tốt nhất
  > J_{n_1}(\lambda_1) | một khối: $\lambda_1$ trên đường chéo, số 1 ngay phía trên
  + L=2[-3..4]
  = J_3([[L]])=\begin{bmatrix}[[L]]&1&0\\0&[[L]]&1\\0&0&[[L]]\end{bmatrix} | một khối cỡ 3
- **Số khối của $\lambda$** $=\dim\operatorname{null}(A-\lambda I)$.
  ~ Mỗi khối là một toa tàu, mỗi toa chỉ có một đầu kéo là vectơ riêng. Đếm đầu kéo là đếm được toa.
  > \operatorname{null}(A-\lambda I) | tập các vectơ riêng của $\lambda$
  > \dim | số vectơ riêng độc lập
  + n=3[1..5] r=1[0..4]
  = [[n]]-[[Math.min(r,n-1)]]=[[n-Math.min(r,n-1)]] | số khối khi cỡ $[[n]]$, chỉ có một trị riêng, $\operatorname{rank}(A-\lambda I)=[[Math.min(r,n-1)]]$
- **Lũy thừa**: $J_2(\lambda)^n=\begin{bmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{bmatrix}$.
  ~ Đi $n$ bước, bước nào cũng nhân $\lambda$. Riêng ô góc trên có $n$ cơ hội dùng số 1, nên có $n$ cách.
  > n | chọn bước nào dùng số 1
  > \lambda^{n-1} | các bước còn lại nhân $\lambda$
  > \lambda^n | trên đường chéo như thường
  + L=2[-2..3] n=3[1..8]
  = J^{[[n]]}=\begin{bmatrix}[[L**n]]&[[n*L**(n-1)]]\\0&[[L**n]]\end{bmatrix} | với $\lambda=[[L]]$
- **Cỡ 2, Cayley-Hamilton**: $A^2-(\operatorname{tr}A)A+(\det A)I=0$.
  ~ Ma trận tự thỏa mãn phương trình đặc trưng của chính nó. Nhờ vậy $A^2$ viết được bằng $A$ và $I$, khỏi nhân.
  > (\operatorname{tr}A)A | vết nhân $A$
  > (\det A)I | định thức nhân $I$
  > A^2 | tính được từ hai cái kia
  + a=1[-3..4] b=2[-3..4] c=3[-3..4] d=4[-3..4]
  = [[a+d]]\begin{bmatrix}[[a]]&[[b]]\\[[c]]&[[d]]\end{bmatrix}-([[a*d-b*c]])I=\begin{bmatrix}[[(a+d)*a-a*d+b*c]]&[[(a+d)*b]]\\[[(a+d)*c]]&[[(a+d)*d-a*d+b*c]]\end{bmatrix} | đúng bằng $A^2$
# Ví dụ
**Đề.** Tìm dạng Jordan của $A=\begin{bmatrix}3&1\\-1&1\end{bmatrix}$ và tính $A^{10}$.

**Bước 1.** $\lambda^2-4\lambda+4=0$: $\lambda=2$ kép. $A-2I=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$ hạng 1: chỉ một khối. $J=J_2(2)$.

**Bước 2.** $N=A-2I$ có $N^2=0$. $A^{10}=2^{10}I+10\cdot2^9N$.

**Bước 3.** $1024I+5120N=\begin{bmatrix}6144&5120\\-5120&-4096\end{bmatrix}$.
# Ngoài đời
Cửa tự đóng có pít tông dầu. Chỉnh dầu ít thì cửa đập qua đập lại, nhiều thì cửa bò mãi không khép. Chỉnh vừa khéo thì cửa khép nhanh nhất mà không đập: hệ có nghiệm kép $(c_1+c_2t)e^{\lambda t}$. Ma trận của hệ khi đó đúng là một khối Jordan cỡ 2.
# Lỗi hay gặp
- Số khối là bội **hình học**, không phải bội đại số.
- Nghĩ dạng Jordan do bội đại số và hình học quyết định hoàn toàn. Cỡ 4 với hai khối có thể là 3+1 hoặc 2+2.
- Quên hệ số $n\lambda^{n-1}$ ở góc.
- Dùng Cayley-Hamilton bằng cách thay $\lambda=A$ vào $\det(\lambda I-A)$ trước khi khai triển.
# Câu hỏi
? 1 l=2..5 n=3..5
Tính phần tử góc trên phải của $\begin{bmatrix}[[l]]&1\\0&[[l]]\end{bmatrix}^{[[n]]}$.
= n*l**(n-1)
v: mpow([[l,1],[0,l]],n)[0][1]
k: $n\lambda^{n-1}$.
s: $[[n]]\cdot[[l]]^{[[n-1]]}=[[n*l**(n-1)]]$.
? 1 l=1..5 a=1..4
$A=\begin{bmatrix}[[l]]&[[a]]&0\\0&[[l]]&0\\0&0&[[l]]\end{bmatrix}$. Dạng Jordan có bao nhiêu khối?
= 2
v: 3-rank([[0,a,0],[0,0,0],[0,0,0]])
k: Số khối bằng $\dim\operatorname{null}(A-\lambda I)$.
s: $A-[[l]]I$ hạng 1, $3-1=2$: một khối cỡ 2 và một khối cỡ 1.
? 2 t=1..6 d=1..6
$A$ cỡ 2 có vết $[[t]]$, định thức $[[d]]$. Viết $A^2=pA+qI$. Tìm $p$, $q$.
= t ; -d
l: $p$ ; $q$
v: (M=>[M[1][0],M[0][0]])(mpow([[0,-d],[1,t]],2))
k: Cayley-Hamilton: $A^2-(\operatorname{tr}A)A+(\det A)I=0$.
s: $A^2=[[t]]A-[[d]]I$.
? 2 a=2..5 n=4..8
$A=\begin{bmatrix}[[a+1]]&1\\-1&[[a-1]]\end{bmatrix}$ có trị riêng kép $[[a]]$. Tính phần tử $a_{12}$ của $A^{[[n]]}$.
= n*a**(n-1)
v: mpow([[a+1,1],[-1,a-1]],n)[0][1]
k: $A=[[a]]I+N$, $N^2=0$: $A^n=\lambda^nI+n\lambda^{n-1}N$.
s: $N_{12}=1$, nên $[[n]]\cdot[[a]]^{[[n-1]]}=[[n*a**(n-1)]]$.
? 2
$A$ cỡ 4 chỉ có trị riêng 5, $\dim\operatorname{null}(A-5I)=2$, $(A-5I)^2=0$. Dạng Jordan gồm
* hai khối cỡ 2
- một khối cỡ 3 và một khối cỡ 1
- một khối cỡ 4
- bốn khối cỡ 1
k: Hai khối, và $N^2=0$ nghĩa là không khối nào lớn hơn 2.
s: Tổng cỡ là 4, hai khối, mỗi khối tối đa 2: chỉ có $2+2$.
? 2 l=1..3 t=0.5|1|2
Tính phần tử góc trên phải của $e^{Jt}$ với $J=\begin{bmatrix}-[[l]]&1\\0&-[[l]]\end{bmatrix}$, $t=[[t]]$.
= t*exp(-l*t)
v: ode((s,y)=>[-l*y[0]+y[1],-l*y[1]],0,[0,1],t)[0]
k: $e^{Jt}=e^{\lambda t}(I+Nt)$ vì $N^2=0$.
s: $[[t]]e^{-[[l*t]]}\approx[[t*exp(-l*t)]]$.
? 3 n=5..8 a=2..3 b=1..2
$A$ cỡ $[[n]]$, $N=A-\lambda I$, chỉ có một trị riêng. $\dim\operatorname{null}N=[[a+b]]$, $\dim\operatorname{null}N^2=[[a+2*b]]$. Có bao nhiêu khối cỡ **đúng bằng** 1?
if: n>=a+2*b
= a
v: (a+b)-((a+2*b)-(a+b))
k: Số khối cỡ $\ge2$ bằng $\dim\operatorname{null}N^2-\dim\operatorname{null}N$.
s: Tổng số khối $[[a+b]]$. Khối cỡ ít nhất 2: $[[b]]$. Còn lại $[[a]]$ khối cỡ 1.
