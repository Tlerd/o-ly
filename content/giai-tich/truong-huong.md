time: 25
# Hình dung
Thả chiếc lá xuống suối. Ở mỗi chỗ, dòng nước cho biết phải trôi về hướng nào. Không ai cho bạn đường đi, chỉ cho **hướng tại từng điểm**. Thả lá ở đâu thì nó đi theo đường đó.
Phương trình vi phân là dòng suối. Nghiệm là đường đi của chiếc lá.
@sim slope-field
# Bài giảng
### Phương trình vi phân là gì
Một phương trình chứa hàm chưa biết và đạo hàm của nó. **Bậc** là bậc đạo hàm cao nhất. Nghiệm là một **hàm**, không phải một số. Kiểm tra nghiệm thì dễ: thay vào.

### Nghiệm tổng quát và giá trị đầu
Phương trình bậc một có cả họ nghiệm chứa $C$. Thêm $y(x_0)=y_0$ thì chọn được một đường.

### Trường hướng
$y'=f(x,y)$ cho độ dốc tại mỗi điểm. Vẽ một vạch ngắn ở mỗi điểm lưới, dòng chảy tự hiện ra, dù không giải được phương trình.

### Điểm cân bằng
Phương trình $y'=f(y)$ có nghiệm hằng ở chỗ $f(y)=0$. **Bền** nếu các đường xung quanh chảy vào, **không bền** nếu chảy ra.

### Phương pháp Euler
Đứng tại $(x_0,y_0)$, đi theo hướng ở đó một bước $h$, dừng, nhìn hướng mới, đi tiếp:
$$y_{n+1}=y_n+h\,f(x_n,y_n)$$
Bước nhỏ thì chính xác hơn và tốn công hơn. Giảm $h$ một nửa thì sai số giảm khoảng một nửa.
# Công thức
- **Euler**: $x_{n+1}=x_n+h$, $y_{n+1}=y_n+hf(x_n,y_n)$.
  ~ Đi trong sương mù với la bàn. Nhìn mũi tên ở chỗ đang đứng, bước một bước theo nó, rồi nhìn lại.
  > h | độ dài bước
  > f(x_n,y_n) | mũi tên chỉ dốc bao nhiêu ở đây
  > hf(x_n,y_n) | lên cao thêm bao nhiêu trong bước này
  + n=4[1..40]
  = y(2)\approx(1+[[2/n]])^{[[n]]}=[[(1+2/n)**n]] | $y'=y$, $y(0)=1$, đi $[[n]]$ bước; số đúng $e^2\approx7.389$
  # -0.2..2.3 -0.4..8 [x|y]: curve exp(x) @2; param t*2, (1+2/n)**floor(t*n)*(1+(t*n%1)*2/n), 0, 0.9999 @1
- **Cân bằng**: $f(y^*)=0$; bền nếu $f'(y^*)<0$, không bền nếu $f'(y^*)>0$.
  ~ Viên bi ở đáy bát: đẩy nhẹ thì nó lăn về. Viên bi trên đỉnh đồi: đẩy nhẹ là đi luôn.
  > f(y^*)=0 | chỗ viên bi đứng yên
  > f'(y^*)<0 | đáy bát, tự lăn về
  > f'(y^*)>0 | đỉnh đồi, lăn đi mất
  + y=0.5[-0.4..1.5/0.1]
  = y'=[[y]](1-[[y]])=[[y*(1-y)]] | dương thì $y$ tăng, âm thì giảm; 1 bền, 0 không bền
  # -0.5..1.6 -0.8..0.5 [y|y']: curve x*(1-x); dot 1,0 @2; dot 0,0 @3; vec y,y*(1-y),y+y*(1-y),y*(1-y) @1
- **Kiểm tra nghiệm**: thay $y$ và $y'$ vào, hai vế phải bằng nhau với mọi $x$.
  ~ Chìa khóa có đúng ổ không? Tra vào vặn thử. Nghiệm cũng vậy, thay vào là biết.
  > y | nghiệm đang thử
  > y' | tốc độ của nó
  + C=2[-3..3] x=1[0..2/0.5]
  = y'=2\cdot[[C]]e^{[[2*x]]}=[[2*C*exp(2*x)]] | vế trái, thử $y=[[C]]e^{2x}$ cho $y'=2y$
  = 2y=2\cdot[[C*exp(2*x)]]=[[2*C*exp(2*x)]] | vế phải
# Ví dụ
**Đề.** $y'=x+y$, $y(0)=1$. Dùng Euler với $h=0.5$ để tính $y(1)$.

**Bước 1.** $y_1=1+0.5(0+1)=1.5$.

**Bước 2.** $y_2=1.5+0.5(0.5+1.5)=2.5$.

**Bước 3.** Nghiệm đúng $2e^x-x-1$ cho $y(1)=3.44$. Euler hụt nhiều vì bước quá to và đường cong ngửa.
# Ngoài đời
Dự báo thời tiết là Euler ở quy mô khổng lồ (với công thức bước tốt hơn). Chia khí quyển thành hàng trăm triệu ô, mỗi ô có nhiệt độ, áp suất, gió. Từ trạng thái lúc này tính ra trạng thái vài phút sau, lặp lại cho tới tuần sau. Sai số nhỏ ở đầu lớn dần theo mỗi bước, nên dự báo quá hai tuần gần như vô dụng.
# Lỗi hay gặp
- Trong Euler, dùng $x_{n+1}$ để tính độ dốc thay vì $x_n$.
- Bước $h$ quá to: kết quả dao động hoặc nổ, dù nghiệm thật hiền lành.
- Cho rằng nghiệm là một con số.
- Quên kiểm tra điều kiện đầu.
# Câu hỏi
? 1 k=2..5 c=1..5
Hàm nào là nghiệm của $y'=[[k]]y$ với $y(0)=[[c]]$?
* $[[c]]e^{[[k]]x}$
- $e^{[[k]]x}+[[c]]$
- $[[k]]e^{[[c+7]]x}$
- $[[c]]e^{x}+[[k]]x$
v: near(D(x=>c*exp(k*x),0.3),k*c*exp(k*0.3))
k: Thay vào phương trình và điều kiện đầu.
s: $y'=[[k]]\cdot[[c]]e^{[[k]]x}=[[k]]y$ và $y(0)=[[c]]$.
? 1 a=1..4 b=1..4 h=0.1|0.2|0.5
$y'=[[a]]x+y$, $y(0)=[[b]]$. Dùng Euler với $h=[[h]]$, tính $y_2$.
= b*(1+h)**2+a*h*h
v: euler((x,y)=>a*x+y,0,b,h,2)
k: $y_{n+1}=y_n+hf(x_n,y_n)$.
s: $y_1=[[b]]+[[h]]\cdot[[b]]=[[b*(1+h)]]$. $y_2=y_1+[[h]]([[a]]\cdot[[h]]+y_1)=[[b*(1+h)**2+a*h*h]]$.
? 2 a=1..4 b=5..9
$y'=(y-[[a]])(y-[[b]])$. Điểm cân bằng **bền** là $y$ bằng bao nhiêu?
= a
v: ode((t,y)=>(y-a)*(y-b),0,(a+b)/2,30,6000)
k: Bền khi các đường xung quanh chảy vào: $f'(y^*)<0$.
s: Dưới $[[a]]$: $y'>0$, đi lên. Giữa $[[a]]$ và $[[b]]$: $y'<0$, đi xuống. Cả hai phía đều về $[[a]]$.
? 2 k=2..5 r=1..4
Tìm $m$ để $y=x^m$ là nghiệm của $xy'=[[k]]y$ với $x>0$.
= k
v: root(m=>2*D(x=>x**m,2)-k*2**m,0.5,9)
k: Thay $y=x^m$, $y'=mx^{m-1}$.
s: $x\cdot mx^{m-1}=mx^m=[[k]]x^m$, nên $m=[[k]]$.
? 2 n=2..5
$y'=-2y$, $y(0)=1$. Dùng Euler với $h=\frac1{[[n]]}$ để tính $y(1)$.
= (1-2/n)**n
v: round(1e12*euler((x,y)=>-2*y,0,1,1/n,n))/1e12
k: Mỗi bước nhân với $1-2h$.
s: $\left(1-\dfrac2{[[n]]}\right)^{[[n]]}=[[(1-2/n)**n]]$. Đúng: $e^{-2}=0.1353$.
? 2
Trường hướng của $y'=x$ có đặc điểm gì?
* Các vạch trên cùng một đường thẳng đứng song song với nhau
- Các vạch trên cùng một đường nằm ngang song song với nhau
- Mọi vạch đều nằm ngang
- Các vạch xoay quanh gốc
k: Độ dốc chỉ phụ thuộc $x$.
s: Cùng $x$ thì cùng độ dốc. Nghiệm là các parabol dịch lên xuống.
? 3 a=2..6 b=1..5
Tìm $A$, $B$ để $y=Ax+B$ là nghiệm của $y'=[[a]]x-y+[[b]]$.
= a ; b-a
l: $A$ ; $B$
v: solve([[1,0],[1,1]],[a,b])
k: Thay vào, so hệ số của $x$ và hằng số.
s: $A=[[a]]x-Ax-B+[[b]]$. Hệ số $x$: $A=[[a]]$. Hằng số: $A+B=[[b]]$, nên $B=[[b-a]]$. Mọi nghiệm khác đều tiến về đường thẳng này.
