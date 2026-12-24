time: 25
# Hình dung
Địa chỉ nhà: "số 5, ngõ 12, đường Láng". Ba thông tin, không thừa không thiếu. Cơ sở là hệ thống địa chỉ của một không gian: mỗi vectơ có **đúng một** địa chỉ. Số chiều là số ô phải điền.
@sim transform {"a":2,"b":-1,"c":1,"d":1,"title":"Hai mũi tên bất kỳ không thẳng hàng tạo thành một lưới địa chỉ mới"}
# Bài giảng
### Độc lập trong không gian bất kỳ
Vẫn định nghĩa cũ: tổ hợp ra 0 chỉ khi mọi hệ số bằng 0. Với đa thức: các đa thức có bậc **khác nhau** thì luôn độc lập, vì số hạng bậc cao nhất không ai khử được.

### Tọa độ duy nhất
Nếu $B$ là cơ sở, mỗi $v$ viết được đúng một cách. Các hệ số là **tọa độ** của $v$. Nhờ tọa độ, mọi không gian $n$ chiều đều hành xử y như $\mathbb R^n$.

### Số chiều quen thuộc
$\dim P_n=n+1$ (đừng quên hằng số). $\dim M_{mn}=mn$. Ma trận đối xứng cỡ 2 có chiều 3, vì hai góc phải bằng nhau.

### Thêm và bớt
- Bộ độc lập có thể **thêm** vectơ để thành cơ sở.
- Bộ sinh có thể **bớt** vectơ để thành cơ sở.
- Đã đúng số lượng $n$ thì chỉ cần kiểm tra một trong hai điều.

### Tổng và giao
Hai mặt phẳng qua gốc trong không gian ba chiều phải cắt nhau theo một đường: $\dim(U\cap W)=2+2-3=1$.

### Không gian vô hạn chiều
Không phải không gian nào cũng có cơ sở hữu hạn. Tập **mọi** đa thức chứa $1,x,x^2,x^3,\dots$ Dù chọn bao nhiêu đa thức, bậc của chúng cũng có mức cao nhất, nên không sinh được đa thức bậc cao hơn. Không gian đó **vô hạn chiều**. Không gian các hàm liên tục cũng vậy.

Môn này chủ yếu ở trong thế giới hữu hạn chiều. Chuỗi Fourier là một cửa sổ nhìn sang thế giới kia.
# Công thức
- **Số chiều**: $\dim P_n=n+1$; $\dim M_{mn}=mn$; ma trận đối xứng cỡ $n$: $\dfrac{n(n+1)}2$.
  ~ Đếm số núm vặn: đa thức bậc 2 có 3 núm (hệ số của $1,x,x^2$). Ma trận 2×3 có 6 ô. Ma trận đối xứng thì chỉ vặn nửa trên, nửa dưới chạy theo.
  > n+1 | tính cả hệ số tự do
  > mn | mỗi ô một núm
  > \dfrac{n(n+1)}2 | đường chéo và nửa trên
  + n=3[1..6] m=2[1..6]
  = \dim P_{[[n]]}=[[n+1]],\ \dim M_{[[m]],[[n]]}=[[m*n]],\ \text{đối xứng: }[[n*(n+1)/2]] | số núm
- **Bổ đề thế**: bộ độc lập không thể nhiều vectơ hơn bộ sinh.
  ~ Có 3 ghế thì không thể xếp 4 người mà mỗi người một ghế. Người thứ tư phải ngồi chung, tức là phụ thuộc.
  > bộ độc lập | những người đòi ghế riêng
  > bộ sinh | số ghế
  + a=4[1..6] b=3[1..6]
  = [[a]]\le[[b]]\ ? | $[[a]]$ vectơ trong không gian sinh bởi $[[b]]$ vectơ: $[[a>b?'chắc chắn có vectơ thừa':'có thể độc lập']]$
- **Tổng và giao**: $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.
  ~ Hai câu lạc bộ gộp lại: cộng số thành viên rồi trừ những người ở cả hai, vì đã đếm hai lần.
  > \dim U | số hướng của $U$
  > \dim W | số hướng của $W$
  > \dim(U\cap W) | hướng chung, bị đếm hai lần
  + u=2[2..3] w=2[2..3] c=1[1..2]
  = [[u]]+[[w]]-[[c]]=[[u+w-c]] | hai mặt phẳng cắt nhau theo một đường thì gộp lại đầy cả không gian 3 chiều
- **Không gian con**: $U\subseteq W$ và $\dim U=\dim W$ thì $U=W$.
  ~ Căn phòng nhỏ nằm trong căn phòng lớn mà rộng bằng nhau thì là cùng một phòng.
  > U\subseteq W | $U$ nằm trong $W$
  > \dim U=\dim W | rộng bằng nhau
  + u=2[0..3]
  = \dim U=[[u]],\ \dim W=3 | $U\subseteq W$: bằng nhau chỉ khi $[[u]]=3$
# Ví dụ
**Đề.** Tìm cơ sở và số chiều của $U=\{p\in P_2:p(1)=0\}$.

**Bước 1.** $p=a+bx+cx^2$ với $a+b+c=0$, nên $a=-b-c$.

**Bước 2.** $p=b(x-1)+c(x^2-1)$.

**Bước 3.** Hai đa thức khác bậc nên độc lập. Cơ sở $\{x-1,x^2-1\}$, chiều 2: ba ô trừ một ràng buộc.
# Ngoài đời
Cánh tay robot có 6 khớp vì vị trí và hướng của bàn tay trong không gian có đúng 6 chiều: 3 để tới nơi, 3 để xoay. Năm khớp thì có tư thế không làm được. Bảy khớp thì có một chiều thừa, và robot dùng chiều thừa đó để né vật cản mà bàn tay vẫn đứng yên.
# Lỗi hay gặp
- Viết $\dim P_n=n$.
- Đổi thứ tự cơ sở mà quên tọa độ cũng đổi thứ tự.
- Có đúng $n$ vectơ rồi kết luận là cơ sở mà không kiểm tra gì.
- Cho rằng $\dim(U+W)=\dim U+\dim W$ mà không trừ phần giao.
# Câu hỏi
? 1 n=2..6 m=2..4 k=2..5
Tính $\dim P_{[[n]]}$ và $\dim M_{[[m]],[[k]]}$.
= n+1 ; m*k
l: $\dim P$ ; $\dim M$
v: [rank(eye(n+1)),range(1,m).flatMap(()=>range(1,k)).length]
k: $P_n$ có cơ sở $1,x,\dots,x^n$. Mỗi ô ma trận là một chiều.
s: $[[n]]+1=[[n+1]]$ và $[[m]]\cdot[[k]]=[[m*k]]$.
? 1 n=2..6
Tính số chiều của không gian các ma trận đối xứng cỡ $[[n]]\times[[n]]$.
= n*(n+1)/2
v: S(i=>i,1,n)
k: Chọn tự do đường chéo và phần trên đường chéo.
s: $[[n]]$ ô chéo và $[[n*(n-1)/2]]$ ô phía trên: $[[n*(n+1)/2]]$.
? 2 a=-3..4 b=-3..4 c=1..4
Tìm tọa độ của $[[c]]x^2 [[+b]]x [[+a]]$ trong cơ sở $\{1,\ x-1,\ (x-1)^2\}$.
if: a!=0&&b!=0
= a+b+c ; b+2*c ; c
l: $c_0$ ; $c_1$ ; $c_2$
v: solve([[1,-1,1],[0,1,-2],[0,0,1]],[a,b,c])
k: Khai triển rồi so hệ số, hoặc dùng Taylor tại 1.
s: $c_2=[[c]]$; $c_1=[[b]]+2\cdot[[c]]=[[b+2*c]]$; $c_0=p(1)=[[a+b+c]]$.
? 2 n=3..6 a=1..5
Tính số chiều của $\{p\in P_{[[n]]}:p([[a]])=0\text{ và }p(0)=0\}$.
= n-1
v: n+1-rank([range(0,n).map(i=>a**i),range(0,n).map(i=>i?0:1)])
k: Mỗi ràng buộc độc lập bớt đi một chiều.
s: $\dim P_{[[n]]}=[[n+1]]$, trừ 2 ràng buộc còn $[[n-1]]$.
? 2 n=5..8 u=3..4 w=3..4
$U$, $W$ là hai không gian con của $\mathbb R^{[[n]]}$ với $\dim U=[[u]]$, $\dim W=[[w]]$. Số chiều **nhỏ nhất** có thể của $U\cap W$ là bao nhiêu?
= u+w>n?u+w-n:0
v: u+w-rank(range(1,u).map(i=>eye(n)[i-1]).concat(range(1,w).map(i=>eye(n)[n-i])))
k: $\dim(U\cap W)=\dim U+\dim W-\dim(U+W)$ và $\dim(U+W)\le n$.
s: $[[u]]+[[w]]-[[n]]=[[u+w-n]]$. Số chiều không âm, nên đáp án là $[[u+w>n?u+w-n:0]]$.
? 2
Trong không gian 4 chiều, một bộ có 4 vectơ và sinh ra cả không gian. Bộ đó
* là một cơ sở
- có thể phụ thuộc
- cần thêm một vectơ nữa
- phải trực giao
k: Đúng số lượng thì chỉ cần kiểm tra một trong hai điều.
s: Nếu phụ thuộc thì bỏ được một vectơ mà vẫn sinh, tức chỉ cần 3 vectơ cho không gian 4 chiều. Vô lý.
? 3 a=1..4 b=1..4
Tìm $k$ để $1+[[a]]x$, $x+[[b]]x^2$, $1+kx^2$ **không** là cơ sở của $P_2$.
= -a*b
v: root(k=>det([[1,a,0],[0,1,b],[1,0,k]]),-60,61)
k: Ba vectơ trong không gian ba chiều: xét định thức tọa độ.
s: $\det=k+[[a*b]]=0$, nên $k=[[-a*b]]$. Khi đó $(1+[[a]]x)-[[a]](x+[[b]]x^2)$ chính là đa thức thứ ba.
