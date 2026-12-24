time: 30
# Hình dung
Làm bánh: nhiệt độ, thời gian, lượng đường, lượng men, mỗi thứ chỉ thử hai mức "ít" và "nhiều". Bốn thứ cho $2^4=16$ mẻ bánh. Từ 16 mẻ đó đọc được tác dụng của từng thứ, và của mọi cặp. Hết tiền? Chọn khéo 8 mẻ vẫn trả lời được gần hết.
@sim interaction {"a":20,"b":-8,"i":12}
# Bài giảng
### Ký hiệu
Mỗi yếu tố hai mức, mã hóa $-1$ và $+1$. Mẻ thử gọi tên bằng chữ thường của các yếu tố ở mức cao: $(1),a,b,ab$.

### Hiệu ứng
Hiệu ứng của A là trung bình khi A cao trừ trung bình khi A thấp:
$$A=\frac{a+ab-(1)-b}{2n}$$
Tương tác: nhân hai cột dấu rồi làm y hệt, $AB=\dfrac{ab+(1)-a-b}{2n}$.
Mọi thứ nằm trong một bảng dấu. Cột $AB$ là cột $A$ nhân cột $B$. Các cột đôi một vuông góc, nên mỗi hiệu ứng tính riêng, không ảnh hưởng nhau.

### Hồi quy
Hệ số hồi quy bằng **nửa** hiệu ứng, vì từ $-1$ tới $+1$ là hai đơn vị.

### Không lặp lại
$k$ lớn thì thường chỉ chạy một lần. Không có sai số để so. Mẹo: vẽ các hiệu ứng trên đồ thị xác suất chuẩn; những cái rớt khỏi đường thẳng là có thật.

### Chia khối và phân số
Không đủ mẻ trong một ngày: chia hai khối, hy sinh tương tác bậc cao nhất. Không đủ tiền: chạy một nửa, $2^{k-1}$. Cái giá là **trùng tên**: với $I=ABC$, hiệu ứng $A$ và $BC$ dính vào nhau, không tách được.
**Độ phân giải** III: hiệu ứng chính dính tương tác đôi. IV: chính không dính đôi. V: an toàn cho cả tương tác đôi.

### Điểm giữa để dò đường cong
Hai mức chỉ vẽ được đường thẳng. Thêm vài mẻ ở **điểm giữa** (mọi yếu tố bằng 0): vừa có ước lượng sai số, vừa thử được độ cong:
$$SS_{cong}=\frac{n_Fn_C(\bar y_F-\bar y_C)^2}{n_F+n_C}$$
$\bar y_F$ là trung bình ở các góc, $\bar y_C$ là trung bình ở giữa. Không cong thì hai số gần bằng nhau.

### Tính chất chiếu
Thiết kế phân số độ phân giải $R$ trở thành giai thừa đầy đủ nếu chỉ nhìn $R-1$ yếu tố bất kỳ. Vì vậy bỏ bớt yếu tố vô dụng thì số liệu cũ vẫn dùng tiếp được.
# Công thức
- **Hiệu ứng** $=\dfrac{\text{tương phản}}{n2^{k-1}}$; $SS=\dfrac{(\text{tương phản})^2}{n2^k}$.
  ~ Bật tắt từng công tắc: lấy tổng điểm lúc bật trừ tổng điểm lúc tắt. Chia trung bình thì biết công tắc đó đáng giá bao nhiêu.
  > \text{tương phản} | tổng lúc bật trừ tổng lúc tắt
  > n2^{k-1} | số lần bật, để lấy trung bình
  > n2^k | tổng số lần thử
  + c=48[-60..60/4] n=2[1..4] k=3[2..5]
  = \text{hiệu ứng}=\frac{[[c]]}{[[n*2**(k-1)]]}=[[c/(n*2**(k-1))]] | bật lên thì thay đổi bấy nhiêu
  = SS=\frac{[[c]]^2}{[[n*2**k]]}=[[c*c/(n*2**k)]] | để đem so với nhiễu
- **Hệ số hồi quy** $=\dfrac{\text{hiệu ứng}}2$.
  ~ Từ tắt ($-1$) tới bật ($+1$) là hai bước. Hệ số tính cho một bước nên bằng một nửa.
  > \text{hiệu ứng} | thay đổi khi đi cả hai bước
  > 2 | từ $-1$ tới $+1$ là 2 đơn vị
  + e=12[-20..20]
  = \frac{[[e]]}2=[[e/2]] | độ dốc trong phương trình
  # -1.4..1.4 -12..12 [x|y]: line -1.4,-0.7*e,1.4,0.7*e @1; dot -1,-e/2,1,e/2 @2
- **Phân số**: $2^{k-p}$ mẻ; trùng tên: nhân với hệ thức xác định, $A\cdot A=I$.
  ~ 7 công tắc thì có 128 kiểu bật tắt, thử hết quá tốn. Thử một phần thôi, đổi lại vài hiệu ứng dính vào nhau, không tách được.
  > 2^{k-p} | số mẻ phải làm
  > A\cdot A=I | một công tắc nhân chính nó thì tự hủy
  + k=5[3..8] p=1[0..2]
  = 2^{[[k]]-[[p]]}=[[2**(k-p)]]\text{ mẻ thay cho }[[2**k]] | với $I=ABC$ thì $A=BC$: hai hiệu ứng này dính nhau
- **Độ phân giải**: độ dài từ ngắn nhất trong hệ thức xác định.
  ~ Hai hiệu ứng chính dính nhau thì rất tệ. Hiệu ứng chính dính với tương tác ba yếu tố thì gần như vô hại. Từ càng dài càng an toàn.
  > độ dài từ ngắn nhất | càng dài thì những thứ quan trọng càng khó dính nhau
  + r=4[3..6]
  = \text{hiệu ứng chính dính với tương tác }[[r-1]]\text{ yếu tố} | độ phân giải $[[r]]$
- **Độ cong**: $SS_{cong}=\dfrac{n_Fn_C(\bar y_F-\bar y_C)^2}{n_F+n_C}$.
  ~ Căng sợi dây giữa hai cột rồi nhìn điểm giữa. Dây thẳng thì điểm giữa ngang tầm hai đầu. Dây võng thì thấp hơn.
  > \bar y_F | trung bình ở các góc
  > \bar y_C | trung bình ở điểm giữa
  > n_F+n_C | tổng số mẻ
  + d=2[-5..5/0.5]
  = SS_{cong}=\frac{4\cdot5\cdot([[d]])^2}{4+5}=[[20*d*d/9]] | 4 góc, 5 mẻ giữa, lệch $[[d]]$
# Ví dụ
**Đề.** $2^2$, $n=1$: $(1)=20$, $a=40$, $b=30$, $ab=52$. Tìm các hiệu ứng.

**Bước 1.** $A=\dfrac{40+52-20-30}2=21$.

**Bước 2.** $B=\dfrac{30+52-20-40}2=11$.

**Bước 3.** $AB=\dfrac{52+20-40-30}2=1$. Gần như không tương tác. Mô hình: $\hat y=35.5+10.5x_1+5.5x_2$.
# Ngoài đời
Một trang web muốn thử 7 thay đổi: màu nút, ảnh, tiêu đề, giá, chữ, bố cục, phông. Thử đủ là $2^7=128$ phiên bản. Thiết kế $2^{7-4}$ chỉ cần **8** phiên bản mà vẫn thấy cả 7 hiệu ứng chính, nếu tương tác nhỏ. Tìm được vài thay đổi đáng kể thì chạy tiếp thí nghiệm nhỏ trên riêng chúng.
# Lỗi hay gặp
- Lấy hệ số hồi quy bằng hiệu ứng, quên chia 2.
- Quên $n$ ở mẫu khi số liệu cho là **tổng** các lần lặp.
- Dùng thiết kế phân số rồi quên rằng hiệu ứng bị trùng tên.
- Nghĩ hiệu ứng nhỏ thì yếu tố vô dụng, trong khi tương tác của nó lớn.
# Câu hỏi
? 1 p=10..30 q=20..45 r=15..35 t=30..60
$2^2$ không lặp: $(1)=[[p]]$, $a=[[q]]$, $b=[[r]]$, $ab=[[t]]$. Tính hiệu ứng $A$, $B$, $AB$.
= (q+t-p-r)/2 ; (r+t-p-q)/2 ; (t+p-q-r)/2
l: $A$ ; $B$ ; $AB$
v: ols([[1,-1,-1,1],[1,1,-1,-1],[1,-1,1,-1],[1,1,1,1]],[p,q,r,t]).slice(1).map(x=>2*x)
k: Trung bình mức cao trừ trung bình mức thấp.
s: $A=\dfrac{[[q+t]]-[[p+r]]}2$, $B=\dfrac{[[r+t]]-[[p+q]]}2$, $AB=\dfrac{[[t+p]]-[[q+r]]}2$.
? 1 k=3..8 p=1..2
Thiết kế $2^{[[k]]-[[p]]}$ có bao nhiêu mẻ thử?
= 2**(k-p)
v: 2**k/2**p
k: $2^{k-p}$.
s: $2^{[[k-p]]}=[[2**(k-p)]]$, thay cho $[[2**k]]$ mẻ nếu thử đủ.
? 2 c=20..80 n=2|3|4 k=2|3
Tương phản của $A$ trong thiết kế $2^{[[k]]}$ lặp $[[n]]$ lần là $[[c]]$. Tính hiệu ứng $A$ và $SS_A$.
= c/(n*2**(k-1)) ; c*c/(n*2**k)
l: hiệu ứng ; $SS_A$
v: (e=>[e,n*2**(k-2)*e*e])(c/(n*2**k/2))
k: Hiệu ứng chia $n2^{k-1}$, tổng bình phương chia $n2^k$.
s: $\dfrac{[[c]]}{[[n*2**(k-1)]]}\approx[[c/(n*2**(k-1))]]$; $\dfrac{[[c*c]]}{[[n*2**k]]}\approx[[c*c/(n*2**k)]]$.
? 2
Thiết kế $2^{3-1}$ với $I=ABC$. Hiệu ứng $B$ trùng tên với gì?
* $AC$
- $AB$
- $BC$
- $ABC$
k: Nhân hai vế với $B$, và $B\cdot B=I$.
s: $B=B\cdot ABC=AB^2C=AC$.
? 2 m=20..50 a=4..12 b=-10..-2 x=0.5|1|-1 y=0.5|-1
Trung bình chung $[[m]]$, hiệu ứng $A=[[a]]$, $B=[[b]]$, $AB=0$. Dự đoán tại $x_1=[[x]]$, $x_2=[[y]]$.
= m+a/2*x+b/2*y
v: dot([1,x,y],[m,a/2,b/2])
k: Hệ số hồi quy bằng nửa hiệu ứng.
s: $[[m]]+[[a/2]]\cdot([[x]])+([[b/2]])\cdot([[y]])=[[m+a/2*x+b/2*y]]$.
? 2
Thiết kế $2^{4-1}$ với $I=ABCD$ có độ phân giải mấy, và hiệu ứng chính trùng với gì?
* IV, trùng với tương tác ba yếu tố
- III, trùng với tương tác đôi
- V, trùng với tương tác bốn yếu tố
- IV, trùng với hiệu ứng chính khác
k: Độ dài từ ngắn nhất trong hệ thức xác định.
s: $A=A\cdot ABCD=BCD$. Tương tác đôi dính nhau: $AB=CD$.
? 3 p=5..15 a=2..8 b=1..6 t=1..4
$2^3$ không lặp, số liệu đúng theo $y=[[p]]+[[a]]x_1+[[b]]x_2+[[t]]x_1x_2$ ($x_i=\pm1$, $C$ vô tác dụng). Tính hiệu ứng $A$ và $AB$.
= 2*a ; 2*t
l: $A$ ; $AB$
v: (Y=>[S(i=>(i%2?1:-1)*Y(i),0,7)/4,S(i=>(i%2?1:-1)*(floor(i/2)%2?1:-1)*Y(i),0,7)/4])(i=>(u=>(w=>p+a*u+b*w+t*u*w)(floor(i/2)%2?1:-1))(i%2?1:-1))
k: Hiệu ứng bằng hai lần hệ số hồi quy.
s: $A=2\cdot[[a]]=[[2*a]]$, $AB=2\cdot[[t]]=[[2*t]]$.
? 2 f=40..60 c=61..70 k=3..6
Thiết kế $2^2$ một lần lặp có trung bình các góc $[[f]]$. Thêm $[[k]]$ mẻ ở giữa, trung bình $[[c]]$. Tính $SS_{cong}$.
= 4*k*(f-c)**2/(4+k)
v: (g=>4*(f-g)**2+k*(c-g)**2)((4*f+k*c)/(4+k))
k: $SS_{cong}=\dfrac{n_Fn_C(\bar y_F-\bar y_C)^2}{n_F+n_C}$, ở đây $n_F=4$.
s: $\dfrac{4\cdot[[k]]\cdot[[(f-c)**2]]}{[[4+k]]}\approx[[4*k*(f-c)**2/(4+k)]]$.
