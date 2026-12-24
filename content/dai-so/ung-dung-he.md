time: 25
# Hình dung
Ở ngã tư, xe vào bao nhiêu thì phải ra bấy nhiêu, nếu không sẽ kẹt. Dòng điện ở chỗ nối dây cũng vậy. Nguyên tử trong phản ứng hóa học cũng vậy: không tự sinh ra, không tự mất đi.
Ba câu chuyện, một câu nói: **vào bằng ra**. Mỗi chỗ nối cho một phương trình tuyến tính.
@sim gauss {"A":[[1,-1,0,200],[0,1,-1,-100],[1,0,1,500]],"title":"Hệ của một mạng đường nhỏ"}
# Bài giảng
### Mạng giao thông
Vẽ các ngã rẽ thành điểm, các đoạn đường thành mũi tên. Đặt $f_1,f_2,\dots$ là số xe mỗi giờ trên từng đoạn. Ở mỗi ngã rẽ:
$$\text{tổng vào}=\text{tổng ra}$$
Hệ thường có tham số, vì xe có thể chạy vòng. Điều kiện $f_i\ge0$ (đường một chiều) giới hạn tham số đó.

### Mạch điện
Hai định luật Kirchhoff:
1. **Nút**: tổng dòng vào bằng tổng dòng ra.
2. **Vòng**: đi hết một vòng kín, tổng điện áp nguồn bằng tổng $RI$ trên các điện trở.

Chọn chiều dòng điện tùy ý. Nếu giải ra số âm, dòng thật chạy ngược chiều bạn vẽ. Không cần vẽ lại.

### Phản ứng hóa học
Đốt khí mê-tan: $x\,\mathrm{CH_4}+y\,\mathrm{O_2}\to z\,\mathrm{CO_2}+w\,\mathrm{H_2O}$.
- Carbon: $x=z$.
- Hydro: $4x=2w$.
- Oxy: $2y=2z+w$.

Bốn ẩn, ba phương trình, thuần nhất: một tham số. Chọn $x=1$: $z=1$, $w=2$, $y=2$. Vậy $\mathrm{CH_4}+2\mathrm{O_2}\to\mathrm{CO_2}+2\mathrm{H_2O}$.

### Công thức chung để lập hệ
1. Đặt tên cho thứ chưa biết.
2. Tìm chỗ có bảo toàn.
3. Mỗi chỗ viết một phương trình.
4. Khử, rồi hỏi nghiệm có nghĩa trong thực tế không.
# Công thức
- **Bảo toàn tại nút**: $\sum f_{\text{vào}}=\sum f_{\text{ra}}$.
  ~ Ngã tư: xe vào bao nhiêu thì ra bấy nhiêu, vì không ai đỗ giữa ngã tư.
  > f_{\text{vào}} | xe đi vào mỗi giờ
  > f_{\text{ra}} | xe đi ra mỗi giờ
  + a=300[100..500/50] b=200[100..500/50] c=250[50..200/50]
  = [[a]]+[[b]]-[[c]]=[[a+b-c]] | xe phải ra theo nhánh cuối cùng
- **Ohm**: $U=RI$.
  ~ Nước trong ống: áp lực càng mạnh thì chảy càng nhiều, ống càng hẹp thì càng khó chảy.
  > U | áp lực đẩy, vôn
  > R | ống hẹp cỡ nào, ôm
  > I | dòng chảy, ampe
  + U=12[1..24] R=4[1..12]
  = I=\frac{[[U]]}{[[R]]}=[[U/R]] | ampe
- **Kirchhoff cho vòng**: $\sum E=\sum RI$.
  ~ Đi một vòng leo núi rồi về chỗ cũ: tổng lên bằng tổng xuống. Pin đẩy điện lên, điện trở kéo xuống.
  > \sum E | tổng các lần được pin đẩy lên
  > \sum RI | tổng các lần tụt xuống qua điện trở
  + E=12[3..24] R=2[1..10] r=4[1..10]
  = [[E]]=[[R]]I+[[r]]I\Rightarrow I=[[E/(R+r)]] | một pin, hai điện trở nối tiếp
- **Cân bằng nguyên tố**: số nguyên tử bên trái bằng bên phải, cho từng nguyên tố.
  ~ Đốt gas: nguyên tử không tự sinh ra hay mất đi. Đếm bên trái bằng đếm bên phải, từng loại một.
  > bên trái | trước phản ứng
  > bên phải | sau phản ứng
  + n=1[1..5]
  = [[n]]CH_4+[[2*n]]O_2\to[[n]]CO_2+[[2*n]]H_2O | mỗi bên có $[[4*n]]$ nguyên tử O và $[[4*n]]$ nguyên tử H
# Ví dụ
**Đề.** Hai vòng mạch chung một điện trở giữa $2\,\Omega$. Vòng trái có nguồn 10 V và $R_1=1\,\Omega$. Vòng phải có nguồn 4 V và $R_2=3\,\Omega$. Dòng $I_1$ từ nguồn trái, $I_2$ từ nguồn phải, cùng chảy qua điện trở giữa.

**Bước 1.** Nút: dòng giữa $I_3=I_1+I_2$.

**Bước 2.** Vòng trái: $1I_1+2(I_1+I_2)=10$, tức $3I_1+2I_2=10$.

**Bước 3.** Vòng phải: $3I_2+2(I_1+I_2)=4$, tức $2I_1+5I_2=4$.

**Bước 4.** Giải: $11I_1=42$, $I_1\approx3.82$ A, $I_2\approx-0.73$ A.

**Nhìn lại.** $I_2$ âm: nguồn 4 V đang bị nạp ngược. Con số tự kể chuyện đó cho ta.
# Ngoài đời
Trung tâm điều khiển giao thông chỉ gắn máy đếm ở vài đoạn đường. Các đoạn còn lại suy ra từ hệ phương trình bảo toàn. Biết số tham số tự do là biết cần gắn thêm bao nhiêu máy đếm.
Phần mềm mô phỏng mạch như SPICE lập và giải hệ Kirchhoff với hàng nghìn nút.
# Lỗi hay gặp
- Quên các đoạn đường vào và ra khỏi mạng ở bên ngoài.
- Đổi chiều dòng điện giữa chừng khi đi vòng.
- Thấy dòng âm thì tưởng sai. Đó chỉ là chiều ngược.
- Cân bằng hóa học bằng cách sửa chỉ số dưới của công thức chất. Chỉ được đổi hệ số phía trước.
# Câu hỏi
? 1 a=200..400 b=100..300 c=50..150
Một ngã ba có $[[a]]$ xe/giờ và $[[b]]$ xe/giờ đi vào, $[[c]]$ xe/giờ đi ra một đường. Đường ra còn lại có bao nhiêu xe/giờ?
= a+b-c
u: xe/giờ
v: root(x=>x+c-a-b,-1000,2000)
k: Ở mỗi nút, tổng vào bằng tổng ra.
s: $[[a]]+[[b]]=[[c]]+x$, nên $x=[[a+b-c]]$.
? 1 E=6|9|12|24 r=1..4 s=2..8
Mạch một vòng có nguồn [[E]] V và hai điện trở nối tiếp $[[r]]\,\Omega$, $[[s]]\,\Omega$. Tính dòng điện.
= E/(r+s)
u: A
v: root(i=>r*i+s*i-E,0,100)
k: Đi hết vòng: tổng nguồn bằng tổng $RI$.
s: $[[r]]I+[[s]]I=[[E]]$, nên $I=\dfrac{[[E]]}{[[r+s]]}\approx[[E/(r+s)]]$ A.
? 2 x=2..6 y=1..5 a=1..4 b=1..4 c=1..4
Hai vòng mạch chung điện trở $[[c]]\,\Omega$ ở giữa. Vòng trái có $[[a]]\,\Omega$ và nguồn $[[a*x+c*(x+y)]]$ V. Vòng phải có $[[b]]\,\Omega$ và nguồn $[[b*y+c*(x+y)]]$ V. Hai dòng cùng chiều qua điện trở giữa. Tìm $I_1$, $I_2$.
= x ; y
l: $I_1$ ; $I_2$
u: A
v: solve([[a+c,c],[c,b+c]],[a*x+c*(x+y),b*y+c*(x+y)])
k: Mỗi vòng một phương trình. Điện trở chung chịu dòng $I_1+I_2$.
s: $[[a+c]]I_1+[[c]]I_2=[[a*x+c*(x+y)]]$ và $[[c]]I_1+[[b+c]]I_2=[[b*y+c*(x+y)]]$. Khử được $I_1=[[x]]$, $I_2=[[y]]$.
? 2
Cân bằng $x\,\mathrm{C_3H_8}+y\,\mathrm{O_2}\to z\,\mathrm{CO_2}+w\,\mathrm{H_2O}$ với các số nguyên dương nhỏ nhất.
= 1 ; 5 ; 3 ; 4
l: $x$ ; $y$ ; $z$ ; $w$
v: [1, ...solve([[0,1,0],[0,0,2],[2,-2,-1]],[3,8,0])]
k: Mỗi nguyên tố cho một phương trình thuần nhất.
s: Carbon: $3x=z$. Hydro: $8x=2w$. Oxy: $2y=2z+w$. Chọn $x=1$: $z=3$, $w=4$, $y=5$.
? 2 a=300..500 b=100..250 t=50..90
Đường vòng có ba nút: $f_1=f_2+[[b]]$, $f_2=f_3 [[+(a-b)]]$. Nếu $f_3=[[t]]$ thì $f_1$ bằng bao nhiêu?
= t+a
v: solve([[1,-1],[0,1]],[b,a-b+t])[0]
k: Có tham số thì thay giá trị của ẩn tự do rồi tính ngược lên.
s: $f_2=[[t]] [[+(a-b)]]=[[t+a-b]]$. Rồi $f_1=[[t+a-b]]+[[b]]=[[t+a]]$.
? 3 p=100..300 q=50..90
Đường một chiều cho $f_1=[[p]]-t$, $f_2=t-[[q]]$, $f_3=t$, tất cả phải không âm. Tìm giá trị nhỏ nhất và lớn nhất của $t$.
= q ; p
l: Nhỏ nhất ; Lớn nhất
v: [root(t=>t-q,0,1000), root(t=>p-t,0,1000)]
k: Đường một chiều đòi mọi lưu lượng không âm. Mỗi điều kiện chặn tham số ở một phía.
s: $[[p]]-t\ge0$ cho $t\le[[p]]$. $t-[[q]]\ge0$ cho $t\ge[[q]]$. Vậy $[[q]]\le t\le[[p]]$.
? 3
Một mạng có 5 nút và 8 đoạn đường nội bộ, dòng vào và ra ngoài đã biết. Bốn trong năm phương trình nút độc lập. Cần gắn ít nhất bao nhiêu máy đếm xe để biết mọi đoạn?
= 4
v: 8-(5-1)
k: Số tham số là số ẩn trừ hạng. Biết đủ các ẩn tự do là biết hết.
s: 8 ẩn, hạng 4, nên còn $8-4=4$ ẩn tự do. Cần 4 máy đếm đặt ở các đoạn ứng với ẩn tự do.
