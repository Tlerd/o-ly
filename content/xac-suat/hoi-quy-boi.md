time: 30
# Hình dung
Giá nhà không chỉ do diện tích. Còn số phòng, khoảng cách tới trung tâm, tuổi nhà. Hồi quy bội cho mọi yếu tố cùng lên bàn cân, và trả lời câu hỏi công bằng: "**nếu giữ mọi thứ khác như nhau**, thêm một phòng đáng giá bao nhiêu?"
@sim surface {"f":"0.5x + 0.8y","r":2,"title":"Hai biến giải thích: đường thẳng thành mặt phẳng"}
# Bài giảng
### Mô hình ma trận
$$y=X\beta+\epsilon,\qquad\hat\beta=(X^TX)^{-1}X^Ty$$
Mỗi dòng của $X$ là một quan sát, cột đầu toàn số 1. Công thức này đúng cho 1 biến hay 100 biến.

### Đọc hệ số
$\beta_j$: $x_j$ tăng 1, **các biến khác giữ nguyên**, thì trung bình $Y$ đổi $\beta_j$. Thêm hay bớt một biến khác thì $\beta_j$ có thể đổi hẳn, thậm chí đổi dấu.

### Hai loại kiểm định
- **F tổng thể**: có ít nhất một biến hữu ích không? $F_0=\dfrac{SS_R/k}{SS_E/(n-p)}$, $p=k+1$.
- **t từng hệ số**: biến này có thêm được gì khi các biến khác **đã có mặt** không? $t_0=\dfrac{\hat\beta_j}{\sqrt{\hat\sigma^2C_{jj}}}$, $C=(X^TX)^{-1}$.

### Kiểm định một nhóm
Bỏ thử $r$ biến, xem $SS_E$ tăng bao nhiêu: $F_0=\dfrac{(SS_E^{rút}-SS_E^{đủ})/r}{MS_E^{đủ}}$.

### R² hiệu chỉnh
Thêm biến rác thì $R^2$ vẫn tăng. $R^2_{adj}=1-\dfrac{SS_E/(n-p)}{SS_T/(n-1)}$ có phạt, nên giảm khi biến mới vô dụng.
# Công thức
- **Ước lượng**: $\hat\beta=(X^TX)^{-1}X^Ty$, $\hat\sigma^2=\dfrac{SS_E}{n-p}$.
  ~ Giá nhà theo diện tích, số phòng và khoảng cách cùng lúc. Vẫn là thả dây dọi xuống mặt phẳng gần nhất, chỉ nhiều chiều hơn.
  > X^TX | các yếu tố đo lẫn nhau
  > X^Ty | mỗi yếu tố đi theo giá cỡ nào
  > n-p | số căn nhà trừ số hệ số phải đoán
  + S=90[10..300/10] n=20[8..60] p=3[2..6]
  = \hat\sigma^2=\frac{[[S]]}{[[n]]-[[p]]}=[[S/(n-p)]] | phần còn chưa giải thích, chia đều
- **F**: $F_0=\dfrac{SS_R/k}{SS_E/(n-p)}$, bậc $k,\ n-p$.
  ~ Cả nhóm yếu tố có ích gì không? Lấy phần cả nhóm giải thích được, tính trên mỗi yếu tố, so với nhiễu.
  > SS_R/k | mỗi yếu tố giải thích được bao nhiêu
  > SS_E/(n-p) | nhiễu
  + R=200[0..400/10] k=2[1..5] E=90[10..300/10]
  = F_0=\frac{[[R]]/[[k]]}{[[E]]/[[20-k-1]]}=[[R/k/(E/(20-k-1))]] | $n=20$, $p=k+1$
- **t**: $t_0=\dfrac{\hat\beta_j}{\sqrt{\hat\sigma^2C_{jj}}}$, $n-p$ bậc.
  ~ Đã có diện tích rồi, thêm số phòng có ích thêm không? Hỏi riêng từng yếu tố, khi các yếu tố khác đã có mặt.
  > \hat\beta_j | hệ số của yếu tố $j$
  > C_{jj} | yếu tố $j$ có bị trùng với cái khác không
  + b=2[-5..5/0.5] c=0.05[0.01..0.5/0.01]
  = t_0=\frac{[[b]]}{\sqrt{4\cdot[[c]]}}=[[b/sqrt(4*c)]] | $\hat\sigma^2=4$
- **Hiệu chỉnh**: $R^2_{adj}=1-(1-R^2)\dfrac{n-1}{n-p}$.
  ~ Thêm yếu tố nào vào thì $R^2$ cũng tăng, kể cả số giày của chủ nhà. Công thức này phạt mỗi yếu tố thêm vào.
  > 1-R^2 | phần chưa giải thích
  > \dfrac{n-1}{n-p} | tiền phạt, $p$ lớn thì phạt nặng
  + r=0.8[0..1/0.02] p=4[2..15] n=20[16..60]
  = 1-[[1-r]]\cdot\frac{[[n-1]]}{[[n-p]]}=[[1-(1-r)*(n-1)/(n-p)]] | thấp hơn $[[r]]$; thêm yếu tố vô ích thì giảm
# Ví dụ
**Đề.** 25 mẫu dây hàn, 2 biến giải thích. $SS_R=5990.8$, $SS_E=115.2$. Kiểm định tổng thể.

**Bước 1.** $k=2$, $p=3$, $n-p=22$.

**Bước 2.** $MS_R=2995.4$, $MS_E=5.24$, $F_0=572$.

**Bước 3.** $f_{0.05,2,22}=3.44$. Bác bỏ rất mạnh: có ít nhất một biến hữu ích. $R^2=\dfrac{5990.8}{6106}=0.981$.
# Ngoài đời
Một trường đại học bị nghi trả lương nữ thấp hơn. So trung bình thì chênh 15%. Cho thêm thâm niên, chức danh, ngành vào hồi quy bội, chênh lệch còn 3%. Con số nào đúng? Cả hai, nhưng trả lời hai câu hỏi khác nhau. Và phải hỏi tiếp: chức danh có được phong công bằng không?
# Lỗi hay gặp
- Quên "các biến khác giữ nguyên" khi đọc hệ số.
- So độ lớn các $\hat\beta$ khác đơn vị để biết biến nào quan trọng.
- Chọn mô hình có $R^2$ lớn nhất: luôn là mô hình nhiều biến nhất.
- Bỏ cùng lúc mọi biến có $p>0.05$. Bỏ một biến thì p của biến khác thay đổi.
# Câu hỏi
? 1 b=10..40 c=2..9 d=-6..-1 x=1..5 y=1..5
$\hat y=[[b]]+[[c]]x_1 [[+d]]x_2$. Dự đoán tại $x_1=[[x]]$, $x_2=[[y]]$.
if: d!=-1
= b+c*x+d*y
v: dot([1,x,y],[b,c,d])
k: Thay vào mô hình.
s: $[[b]]+[[c*x]]-[[-d*y]]=[[b+c*x+d*y]]$.
? 1 n=20|25|30 k=2..5
Hồi quy với $[[k]]$ biến giải thích, $n=[[n]]$. Bậc tự do của sai số là bao nhiêu?
= n-k-1
v: n-rank(range(1,k+1).map(i=>range(1,k+1).map(j=>+(i==j))))
k: $n-p$ với $p=k+1$ (kể cả hằng số).
s: $[[n]]-[[k+1]]=[[n-k-1]]$.
? 2 n=20|25|33 k=2|3|4 r=60..95 e=20..50
$n=[[n]]$, $k=[[k]]$, $SS_R=[[r]]$, $SS_E=[[e]]$. Tính $F_0$ tổng thể.
= (r/k)/(e/(n-k-1))
v: (q=>q/(1-q)*(n-k-1)/k)(r/(r+e))
k: $F_0=\dfrac{SS_R/k}{SS_E/(n-p)}$.
s: $\dfrac{[[r/k]]}{[[e/(n-k-1)]]}\approx[[(r/k)/(e/(n-k-1))]]$.
? 2 n=16|21|31 k=2..5 r=0.7|0.8|0.9
$R^2=[[r]]$, $n=[[n]]$, $k=[[k]]$ biến. Tính $R^2$ hiệu chỉnh.
= 1-(1-r)*(n-1)/(n-k-1)
v: (r*(n-1)-k)/(n-k-1)
k: $R^2_{adj}=1-(1-R^2)\frac{n-1}{n-p}$.
s: $1-[[1-r]]\cdot\dfrac{[[n-1]]}{[[n-k-1]]}\approx[[1-(1-r)*(n-1)/(n-k-1)]]$.
? 2 a=0..5 b=0..5 c=0..5 d=0..5
Bốn lần đo tại $(x_1;x_2)=(-1;-1),(1;-1),(-1;1),(1;1)$ cho $y=[[a]],[[b]],[[c]],[[d]]$. Tìm $\hat\beta_0$, $\hat\beta_1$, $\hat\beta_2$.
= (a+b+c+d)/4 ; (-a+b-c+d)/4 ; (-a-b+c+d)/4
l: $\hat\beta_0$ ; $\hat\beta_1$ ; $\hat\beta_2$
v: ols([[1,-1,-1],[1,1,-1],[1,-1,1],[1,1,1]],[a,b,c,d])
k: Các cột trực giao nên $X^TX=4I$, mỗi hệ số tính riêng.
s: $\hat\beta_0=\dfrac{[[a+b+c+d]]}4$, $\hat\beta_1=\dfrac{[[-a+b-c+d]]}4$, $\hat\beta_2=\dfrac{[[-a-b+c+d]]}4$.
? 2
Thêm một biến hoàn toàn vô dụng vào mô hình thì
* $R^2$ không giảm, còn $R^2$ hiệu chỉnh có thể giảm
- cả hai đều giảm
- cả hai đều tăng
- $R^2$ giảm
k: Bình phương tối thiểu luôn có thể cho biến mới hệ số 0.
s: Vì vậy $SS_E$ không bao giờ tăng. Bản hiệu chỉnh phạt vì mất một bậc tự do.
? 3 e=50..80 d=20..60 r=2|3 v=15|20|24
Mô hình đủ có $SS_E=[[e]]$ với $[[v]]$ bậc. Bỏ $[[r]]$ biến thì $SS_E=[[e+d]]$. Tính $F_0$ cho giả thuyết $[[r]]$ biến đó vô dụng.
= (d/r)/(e/v)
v: ((e+d)/e-1)*v/r
k: $F_0=\dfrac{(SS_E^{rút}-SS_E^{đủ})/r}{MS_E^{đủ}}$.
s: $\dfrac{[[d]]/[[r]]}{[[e]]/[[v]]}\approx[[(d/r)/(e/v)]]$, bậc $[[r]]$ và $[[v]]$.
