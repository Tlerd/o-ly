time: 25
# Hình dung
"Đi 3 bước về đông, 4 bước về bắc." Lời chỉ đường đó là một vectơ: nó nói **đi bao xa và về hướng nào**, không nói bắt đầu từ đâu. Hai lời chỉ đường làm nối tiếp nhau là phép cộng vectơ.
Còn một con đường thẳng thì chỉ cần: một điểm để đứng, và một hướng để đi.
@sim space {"mode":"proj","title":"Mũi tên trong không gian: xoay để nhìn mọi phía"}
# Bài giảng
### Điểm và vectơ
Điểm $P(1;2;3)$ là một nơi. Vectơ $\vec{PQ}$ là cách đi từ $P$ tới $Q$: lấy tọa độ **đích trừ gốc**.

### Độ dài
Pythagore hai lần: $\|v\|=\sqrt{x^2+y^2+z^2}$. Chia vectơ cho độ dài được vectơ đơn vị, tức chỉ giữ lại hướng.

### Đường thẳng
Đứng ở $p_0$, đi theo hướng $d$ trong thời gian $t$:
$$p=p_0+t\,d$$
Đọc như lịch trình: tại $t=0$ bạn ở $p_0$, mỗi giây đi thêm một đoạn $d$. Một đường thẳng có vô số cách viết, vì bạn có thể xuất phát chỗ khác và đi nhanh chậm khác.

### Hai đường trong không gian
Trong mặt phẳng, hai đường không song song thì cắt nhau. Trong không gian còn khả năng thứ ba: **chéo nhau**, như cầu vượt và đường bên dưới. Muốn tìm giao điểm, dùng hai tham số khác nhau $t$ và $s$.

### Trung điểm
Đi nửa đường từ $P$ tới $Q$: $\dfrac{p+q}2$.
# Công thức
- **Vectơ nối hai điểm**: $\vec{PQ}=q-p$.
  ~ Từ nhà tới trường: lấy vị trí trường trừ vị trí nhà.
  > q | nơi đến
  > p | nơi đi
  + x=5[-1..7] y=4[-1..5]
  = \vec{PQ}=([[x]];[[y]])-(1;1)=([[x-1]];[[y-1]]) | sang phải và lên bao nhiêu
  # -2..8 -2..5.5 [x|y]: vec 0,0,1,1 @2; vec 0,0,x,y @1; vec 1,1,x,y @3
- **Độ dài**: $\|v\|=\sqrt{v\cdot v}$, $\|kv\|=|k|\,\|v\|$.
  ~ Đi 3 ô ngang 4 ô dọc thì đường chim bay là 5 ô. Kéo mũi tên dài gấp đôi, hoặc quay ngược, thì chiều dài vẫn dương.
  > \sqrt{v\cdot v} | Pythagoras viết gọn
  > |k| | dài gấp mấy lần, bỏ dấu
  + x=3[-5..5] y=4[-5..5] k=2[-3..3]
  = \sqrt{[[x*x]]+[[y*y]]}=[[Math.hypot(x,y)]] | chiều dài
  = [[abs(k)]]\cdot[[Math.hypot(x,y)]]=[[abs(k)*Math.hypot(x,y)]] | sau khi nhân $[[k]]$
- **Vectơ đơn vị**: $\dfrac{v}{\|v\|}$.
  ~ Chỉ hỏi "đi hướng nào", không hỏi "đi bao xa". Chia cho chiều dài thì còn đúng hướng, dài 1.
  > v | mũi tên ban đầu
  > \|v\| | chiều dài của nó
  + x=3[1..5] y=4[-4..5]
  = \left([[x/Math.hypot(x,y)]];[[y/Math.hypot(x,y)]]\right) | dài đúng 1
  # -1..7 -4.5..5.5 bare: circle 0,0,1; vec 0,0,x,y @1; vec 0,0,x/Math.hypot(x,y),y/Math.hypot(x,y) @2
- **Đường thẳng**: $x=x_0+at,\ y=y_0+bt,\ z=z_0+ct$.
  ~ Máy bay cất cánh ở $(x_0;y_0;z_0)$, mỗi phút đi thêm $(a;b;c)$. Biết phút thứ mấy là biết ở đâu.
  > x_0 | điểm xuất phát
  > at | phần đi thêm sau $t$ phút
  + t=2[-1..4/0.5]
  = (1;2)+[[t]](2;-1)=([[1+2*t]];[[2-t]]) | vị trí sau $[[t]]$ phút
  # -3..10 -4..5 [x|y]: line -5,5,11,-3; dot 1,2 @2; vec 1,2,1+2*t+0.001,2-t @1
- **Song song**: $d_1=k\,d_2$.
  ~ Hai đường ray cùng hướng. Mũi tên này chỉ là mũi tên kia kéo dài ra hoặc quay ngược.
  > d_1 | hướng đường thứ nhất
  > k | kéo dài bao nhiêu, âm là ngược chiều
  + k=2[-3..3/0.5]
  = [[k]]\cdot(2;1)=([[2*k]];[[k]]) | cùng một phương
  # -7..8 -4..6.5 bare: vec 0,2,2,3 @1; vec 0,0,2*k+0.001,k @2
# Ví dụ
**Đề.** Hai đường $p=(1;0;2)+t(1;1;0)$ và $p=(0;3;1)+s(1;-1;\frac12)$ có cắt nhau không?

**Bước 1.** Cho bằng nhau từng tọa độ: $1+t=s$, $t=3-s$, $2=1+\dfrac s2$.

**Bước 2.** Phương trình cuối cho $s=2$. Phương trình đầu cho $t=1$. Phương trình giữa: $1=3-2$, đúng.

**Bước 3.** Cắt nhau tại $(2;1;2)$.
# Ngoài đời
Đài kiểm soát không lưu theo dõi mỗi máy bay bằng một đường $p_0+t\,d$. Hai đường bay có thể cắt nhau mà vẫn an toàn, nếu hai máy bay tới giao điểm ở hai **thời điểm khác nhau**. Vì vậy phần mềm tính khoảng cách nhỏ nhất theo cùng một $t$, không chỉ tìm giao điểm.
Đường bay quốc tế cũng tính bằng vectơ:
@story duong-bay
# Lỗi hay gặp
- Lấy gốc trừ đích.
- Dùng cùng một chữ $t$ cho cả hai đường khi tìm giao điểm.
- Kết luận hai đường không song song thì phải cắt nhau, dù đang ở trong không gian.
- Cộng độ dài: $\|u+v\|$ thường nhỏ hơn $\|u\|+\|v\|$.
# Câu hỏi
? 1 a=-3..3 b=-3..3 c=-2..4 x=1..5 y=-4..4 z=0..5
Cho $P([[a]];[[b]];[[c]])$ và $Q([[x]];[[y]];[[z]])$. Tính $\vec{PQ}$.
= x-a ; y-b ; z-c
l: $x$ ; $y$ ; $z$
v: ols(eye(3),[x-a,y-b,z-c])
k: Đích trừ gốc.
s: $([[x]]-([[a]]);\ [[y]]-([[b]]);\ [[z]]-([[c]]))=([[x-a]];[[y-b]];[[z-c]])$.
? 1 a=1..6 b=-6..6 c=1..6
Tính độ dài của $([[a]];[[b]];[[c]])$.
= sqrt(a*a+b*b+c*c)
v: norm([a,b,c])
k: $\|v\|=\sqrt{x^2+y^2+z^2}$.
s: $\sqrt{[[a*a]]+[[b*b]]+[[c*c]]}\approx[[sqrt(a*a+b*b+c*c)]]$.
? 2 k=2..5 s=1|-1
Tìm vectơ có độ dài $[[3*k]]$ và **ngược** hướng với $(1;[[2*s]];-2)$.
= -k ; -2*s*k ; 2*k
l: $x$ ; $y$ ; $z$
v: [1,2*s,-2].map(t=>-3*k*t/norm([1,2*s,-2]))
k: Lấy vectơ đơn vị rồi nhân với độ dài cần có. Ngược hướng thì nhân số âm.
s: Độ dài gốc là 3. Nhân với $-[[k]]$: $([[-k]];[[-2*s*k]];[[2*k]])$.
? 2 a=-2..3 b=-2..3 d=1..3 e=-3..3!0 t=2..5
Đường thẳng qua $([[a]];[[b]];1)$ có hướng $([[d]];[[e]];2)$. Điểm trên đường có $z=[[1+2*t]]$ có $x$, $y$ bằng bao nhiêu?
= a+d*t ; b+e*t
l: $x$ ; $y$
v: (u=>[a+d*u,b+e*u])(root(u=>1+2*u-(1+2*t),-50,50))
k: Tìm $t$ từ $z$, rồi thay vào $x$ và $y$.
s: $1+2t=[[1+2*t]]$ cho $t=[[t]]$. $x=[[a+d*t]]$, $y=[[b+e*t]]$.
? 2
Hai đường trong không gian có hướng $(1;2;3)$ và $(2;4;7)$, không có điểm chung. Chúng
* chéo nhau
- song song
- cắt nhau
- trùng nhau
v: rank([[1,2,3],[2,4,7]])==2
k: Song song khi hướng này là bội của hướng kia.
s: $2(1;2;3)=(2;4;6)\ne(2;4;7)$, nên không song song. Không chung điểm, nên chéo nhau.
? 3 a=0..2 b=-1..2 c=0..3 t=1..3 s=1..3 u=1..2
Hai đường $p=([[a-t]];[[b-t*u]];[[c]])+t(1;[[u]];0)$ và $p=([[a]];[[b+s]];[[c-s]])+s(0;-1;1)$ cắt nhau. Tìm giao điểm.
= a ; b ; c
l: $x$ ; $y$ ; $z$
v: (r=>[a-t+r[0],b-t*u+u*r[0],c])(solve([[1,0],[0,1]],[t,s]))
k: Cho hai điểm bằng nhau, với hai tham số khác nhau.
s: Từ $x$: $t=[[t]]$. Từ $z$: $s=[[s]]$. Kiểm tra $y$: $[[b-t*u]]+[[u]]\cdot[[t]]=[[b]]$ và $[[b+s]]-[[s]]=[[b]]$. Giao điểm $([[a]];[[b]];[[c]])$.
? 3 v=2..6 w=1..5 d=10|20|30
Tại $t=0$, máy bay thứ nhất ở $(0;0)$ và bay $([[v]];0)$ km/phút. Máy bay thứ hai ở $([[d]];[[d]])$ và bay $(0;-[[w]])$ km/phút, cùng độ cao. Khoảng cách nhỏ nhất giữa hai máy bay là bao nhiêu km?
= d*abs(v-w)/sqrt(v*v+w*w)
u: km
v: min(t=>hypot(v*t-d,d-w*t),0,100)
k: Khoảng cách theo cùng một $t$, rồi tìm nhỏ nhất.
s: $D^2=([[v]]t-[[d]])^2+([[w]]t-[[d]])^2$, nhỏ nhất tại $t=\dfrac{[[d*(v+w)]]}{[[v*v+w*w]]}$. $D=\dfrac{[[d]]\cdot[[abs(v-w)]]}{\sqrt{[[v*v+w*w]]}}\approx[[d*abs(v-w)/sqrt(v*v+w*w)]]$ km.
