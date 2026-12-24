time: 30
# Hình dung
Bạn có hai bút màu: đỏ và xanh. Pha hai màu theo mọi tỉ lệ, bạn được cả một dải màu. Thêm bút tím có ích không? Không, vì tím đã pha được từ đỏ và xanh. Thêm bút vàng thì mở ra màu mới.
Các vectơ cũng vậy. Mọi thứ pha được từ chúng là **không gian sinh**. Bút thừa là **phụ thuộc**. Số bút tối thiểu là **số chiều**.
@sim space {"mode":"span","a":1,"b":0,"c":1,"w":[0,2,1],"t":[1,2,3],"title":"Mũi tên hồng có nằm trên tấm phẳng của hai mũi tên kia không?"}
# Bài giảng
### Không gian con
Một tập $U$ trong $\mathbb R^n$ là không gian con khi: có vectơ 0, cộng hai vectơ vẫn ở trong $U$, nhân với số vẫn ở trong $U$. Trong $\mathbb R^3$ chỉ có bốn loại: gốc tọa độ, đường thẳng qua gốc, mặt phẳng qua gốc, và cả không gian. **Qua gốc** là bắt buộc.

### Sinh
$\operatorname{span}\{x_1,\dots,x_k\}$ là mọi tổ hợp $t_1x_1+\dots+t_kx_k$. Hỏi "$b$ có nằm trong span không?" chính là hỏi hệ $[x_1\cdots x_k]\,t=b$ có nghiệm không.

### Độc lập
Các vectơ độc lập khi cách duy nhất để tổ hợp ra 0 là mọi hệ số bằng 0. Nói đời thường: không vectơ nào là thừa. Cách kiểm tra: xếp làm cột, khử Gauss, mỗi cột phải có một số 1 dẫn đầu.

### Cơ sở và số chiều
Cơ sở là bộ vừa sinh ra $U$ vừa độc lập: đủ mà không thừa. Mọi cơ sở của $U$ có **cùng số vectơ**, và con số đó là $\dim U$.
Hệ quả tiện dùng: trong không gian $n$ chiều, $n$ vectơ độc lập thì tự động là cơ sở. Nhiều hơn $n$ vectơ thì chắc chắn phụ thuộc.
# Công thức
- **Không gian con**: $0\in U$; $x+y\in U$; $ax\in U$.
  ~ Một căn phòng khép kín: đi kiểu gì, cộng bước nào, kéo dài bao nhiêu cũng không ra khỏi phòng. Đường thẳng hay mặt phẳng qua gốc là như vậy.
  > 0\in U | phòng phải có gốc
  > x+y\in U | cộng hai bước vẫn ở trong
  > ax\in U | kéo dài hay quay ngược vẫn ở trong
  + a=2[-3..3/0.5] c=0[0..2]
  = [[a]]\cdot(1;[[1+c]])=([[a]];[[a*(1+c)]]) | trên đường $y=x[[+c]]$ thì phải là $[[a+c]]$; chỉ khớp khi qua gốc
  # -5..5 -4..6 [x|y]: line -5,c-5,5,c+5; dot 0,0; dot 1,1+c @2; dot a,a*(1+c) @1
- **Không gian nghiệm**: $\operatorname{null}A=\{x:Ax=0\}$; **ảnh**: $\operatorname{im}A=\{Ax\}$ sinh bởi các cột.
  ~ Máy ép: $\operatorname{null}$ là những thứ bỏ vào mà ra bằng 0. $\operatorname{im}$ là mọi thứ máy có thể làm ra.
  > \{x:Ax=0\} | bỏ vào mà ra số 0
  > \{Ax\} | mọi thứ làm ra được
  + t=2[-3..3/0.5]
  = [[2*t]]\cdot1+[[0-t]]\cdot2=0 | $x=[[t]](2;-1)$ bị $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$ dồn về 0; ảnh là đường theo $(1;2)$
  # -7..7 -5..5 bare: line -10,5,10,-5 @1; line -2.5,-5,2.5,5 @2; dot 2*t,0-t @1
- **Độc lập**: $t_1x_1+\dots+t_kx_k=0\Rightarrow t_i=0$.
  ~ Không ai trong nhóm là "đồ thừa". Muốn cộng lại thành 0 thì chỉ có cách không ai làm gì.
  > t_1x_1 | mỗi người góp bao nhiêu
  > t_i=0 | cách duy nhất là không góp
  + a=2[0..5]
  = \det\begin{bmatrix}1&[[a]]\\2&4\end{bmatrix}=[[4-2*a]] | $(1;2)$ và $([[a]];4)$; bằng 0 là có một mũi tên thừa
  # -1..6 -0.7..4.6 bare: vec 0,0,1,2 @1; vec 0,0,a,4 @2
- **$n$ vectơ trong $\mathbb R^n$**: là cơ sở khi và chỉ khi $\det[x_1\cdots x_n]\ne0$.
  ~ Hai mũi tên khác phương thì đi được khắp mặt giấy. Diện tích khác 0 nghĩa là chúng không nằm chồng lên nhau.
  > [x_1\cdots x_n] | xếp các mũi tên thành cột
  > \ne0 | không bị dẹp, nên đi được mọi nơi
  + a=3[-3..5] b=1[-2..4]
  = \det\begin{bmatrix}2&[[a]]\\1&[[b]]\end{bmatrix}=[[2*b-a]] | khác 0 là cơ sở
  # -3.5..7.5 -2.5..5.5 bare: poly 0,0,2,1,2+a,1+b,a,b @3; vec 0,0,2,1 @1; vec 0,0,a,b @2
# Ví dụ
**Đề.** $u=(1;2;1)$, $v=(2;1;0)$. Vectơ $b=(4;5;2)$ có nằm trong $\operatorname{span}\{u,v\}$ không?

**Bước 1.** Cần $s+2t=4$, $2s+t=5$, $s=2$.

**Bước 2.** $s=2$ cho $t=1$. Kiểm tra: $2\cdot2+1=5$, đúng.

**Bước 3.** Có, $b=2u+v$. Bộ $\{u,v,b\}$ phụ thuộc, số chiều vẫn là 2.
# Ngoài đời
Màn hình tạo mọi màu từ ba đèn đỏ, lục, lam: một không gian ba chiều. Màu nào ngoài vùng pha được thì màn hình không hiện nổi, như màu lục lam rất đậm ngoài đời. Máy in thì ngược lại: ba mực màu và thêm mực đen. Về lý thuyết mực đen là thừa, nhưng nó rẻ hơn và đen hơn.
# Lỗi hay gặp
- Gọi mặt phẳng không qua gốc là không gian con.
- Kiểm tra từng đôi không song song rồi kết luận ba vectơ độc lập.
- Lẫn "số vectơ trong bộ" với "số chiều". Bộ có thể thừa.
- Lẫn "số tọa độ" với "số chiều": mặt phẳng trong $\mathbb R^3$ có chiều 2.
# Câu hỏi
? 1
Tập nào là không gian con của $\mathbb R^3$?
* Mặt phẳng $2x-y+z=0$
- Mặt phẳng $2x-y+z=1$
- Mặt cầu $x^2+y^2+z^2=1$
- Tập các điểm có $x\ge0$
k: Phải chứa gốc, đóng với phép cộng và nhân vô hướng.
s: Hai tập giữa không chứa gốc. Tập cuối hỏng khi nhân với $-1$.
? 1 a=1..3 b=1..3 s=-2..4 t=-2..4
$u=(1;[[a]];0)$, $v=(0;1;[[b]])$. Viết $([[s]];[[a*s+t]];[[b*t]])=s\,u+t\,v$. Tìm $s$, $t$.
= s ; t
l: $s$ ; $t$
v: solve([[1,0],[a,1]],[s,a*s+t])
k: Lập hệ từ từng tọa độ.
s: Tọa độ đầu cho $s=[[s]]$. Tọa độ hai: $[[a]]\cdot([[s]])+t=[[a*s+t]]$, nên $t=[[t]]$. Tọa độ ba: $[[b]]\cdot([[t]])=[[b*t]]$, khớp.
? 2 a=-2..4 b=1..4 c=-3..3
Tìm $k$ để $(1;0;[[a]])$, $(0;1;[[b]])$, $(2;[[c]];k)$ phụ thuộc tuyến tính.
= 2*a+b*c
v: root(k=>det([[1,0,a],[0,1,b],[2,c,k]]),-100,100)
k: Ba vectơ trong $\mathbb R^3$ phụ thuộc khi định thức bằng 0.
s: Muốn khớp hai tọa độ đầu phải lấy $2u+([[c]])v$. Tọa độ ba: $2\cdot([[a]])+([[c]])\cdot[[b]]=[[2*a+b*c]]$.
? 2 a=1..4 b=-3..3 c=1..3
Tính số chiều của không gian nghiệm của $x [[+a]]y [[+b]]z [[+c]]w=0$ trong $\mathbb R^4$.
= 3
v: 4-rank([[1,a,b,c]])
k: Số chiều không gian nghiệm bằng số ẩn trừ hạng.
s: Một phương trình khác 0, hạng 1. Còn $4-1=3$ ẩn tự do.
? 2 a=1..3 b=1..3
Tính số chiều của không gian sinh bởi $(1;[[a]];2)$, $(2;[[2*a]];4)$, $(0;1;[[b]])$, $(1;[[a+1]];[[2+b]])$.
= 2
v: rank([[1,a,2],[2,2*a,4],[0,1,b],[1,a+1,2+b]])
k: Số chiều bằng số vectơ còn lại sau khi bỏ vectơ thừa.
s: Vectơ hai gấp đôi vectơ một. Vectơ bốn bằng vectơ một cộng vectơ ba. Còn hai vectơ độc lập.
? 2
Năm vectơ bất kỳ trong $\mathbb R^4$ thì
* luôn phụ thuộc
- luôn độc lập
- luôn sinh ra $\mathbb R^4$
- là một cơ sở của $\mathbb R^4$
k: Nhiều hơn $n$ vectơ trong không gian $n$ chiều thì phụ thuộc.
s: Hệ thuần nhất 4 phương trình 5 ẩn luôn có nghiệm khác 0. Chúng chưa chắc sinh ra cả $\mathbb R^4$, ví dụ năm vectơ cùng phương.
? 3 a=1..4 b=1..4
Mặt phẳng $x=[[a]]y+[[b]]z$ có cơ sở $\{([[a]];1;0),(p;0;1)\}$. Tìm $p$, rồi tìm số chiều.
= b ; 2
l: $p$ ; chiều
v: [solve([[1]],[a*0+b*1])[0],3-rank([[1,-a,-b]])]
k: Cho từng ẩn tự do bằng 1, các ẩn tự do khác bằng 0.
s: Đặt $y=0$, $z=1$: $x=[[b]]$. Hai ẩn tự do nên chiều 2.
