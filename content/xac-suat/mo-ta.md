time: 25
# Hình dung
Lớp có 40 bài thi. Không ai muốn nghe đọc cả 40 điểm. Người ta hỏi hai câu: "**khoảng** bao nhiêu điểm?" và "**chênh** nhau nhiều không?". Câu một là trung tâm, câu hai là độ phân tán. Rồi vẽ một hình để thấy những gì hai con số đó giấu đi.
@sim histogram
# Bài giảng
### Trung tâm
Trung bình là điểm thăng bằng: mọi số đều kéo, số xa kéo mạnh. Trung vị là người đứng giữa hàng: chỉ quan tâm thứ tự. Một tỉ phú bước vào quán làm trung bình thu nhập nhảy vọt, còn trung vị hầu như không đổi. Kéo điểm cuối trong mô phỏng để thấy.

### Phân tán
Phương sai mẫu chia cho $n-1$. Lý do: ta dùng $\bar x$ thay cho $\mu$ thật, mà $\bar x$ nằm gần số liệu hơn, nên tổng bình phương hơi nhỏ. Chia cho $n-1$ để bù lại.

### Tứ phân vị và hộp
$Q_1$, $Q_2$, $Q_3$ cắt số liệu thành bốn phần bằng nhau. $IQR=Q_3-Q_1$ là bề rộng của nửa giữa. Điểm nằm ngoài $Q_1-1.5\,IQR$ hoặc $Q_3+1.5\,IQR$ bị đánh dấu là **bất thường**. Bất thường nghĩa là "hãy xem lại", không phải "hãy xóa".

### Bốn loại hình
- **Thân và lá**: giữ nguyên số liệu, hợp với vài chục số.
- **Histogram**: thấy dáng. Số cột khoảng $\sqrt n$. Ít quá thì mất chi tiết, nhiều quá thì lởm chởm.
- **Hộp**: so nhiều nhóm cạnh nhau.
- **Tần số tích lũy**: đọc phần trăm dễ dàng.
# Công thức
- **Trung bình**: $\bar x=\dfrac{\sum x_i}n$.
  ~ Đặt mỗi số đo thành một quả cân trên thước. Chỗ kê tay cho thước thăng bằng là trung bình.
  > \sum x_i | cộng tất cả
  > n | chia đều
  + a=9[3..20]
  = \frac{2+4+[[a]]}3=[[(6+a)/3]] | một số rất lớn kéo cả trung bình đi
  # 0..21 -1..1.4 bare: line 0,0,21,0; dot 2,0.2,4,0.2,a,0.2 @1; poly (6+a)/3,0,(6+a)/3-0.5,-0.6,(6+a)/3+0.5,-0.6 @2
- **Phương sai mẫu**: $s^2=\dfrac{\sum(x_i-\bar x)^2}{n-1}=\dfrac{\sum x_i^2-(\sum x_i)^2/n}{n-1}$.
  ~ Điểm của lớp tản ra cỡ nào quanh trung bình? Đo từng khoảng cách, bình phương cho hết dấu âm, rồi lấy trung bình.
  > \sum(x_i-\bar x)^2 | tổng bình phương khoảng cách
  > n-1 | biết trung bình thì số cuối bị khóa, nên bớt một
  + d=2[0..5/0.5]
  = s^2=\frac{[[d]]^2+0^2+[[d]]^2}{3-1}=[[d*d]],\ s=[[d]] | số đo $[[10-d]],10,[[10+d]]$
- **Tứ phân vị**: $Q_1$ ở vị trí $\dfrac{n+1}4$, $Q_3$ ở vị trí $\dfrac{3(n+1)}4$ của dãy đã xếp.
  ~ Xếp hàng từ thấp tới cao, chia hàng làm bốn khúc bằng nhau. $Q_1$ và $Q_3$ là hai người đứng ở vạch một phần tư và ba phần tư.
  > \dfrac{n+1}4 | người đứng ở vạch một phần tư
  > \dfrac{3(n+1)}4 | người đứng ở vạch ba phần tư
  + n=11[3..39/4]
  = Q_1:\ \frac{[[n+1]]}4=[[(n+1)/4]],\quad Q_3:\ [[3*(n+1)/4]] | số thứ tự trong hàng
- **Bất thường**: ngoài $[Q_1-1.5\,IQR;\ Q_3+1.5\,IQR]$.
  ~ Hộp là nửa giữa của lớp. Ai đứng xa hộp hơn một hộp rưỡi thì đáng hỏi lại: đo nhầm hay đặc biệt thật?
  > Q_1-1.5\,IQR | ranh dưới; $IQR=Q_3-Q_1$ là chiều dài hộp
  > Q_3+1.5\,IQR | ranh trên
  + a=20[10..25] b=30[26..45]
  = [\,[[a-1.5*(b-a)]];\ [[b+1.5*(b-a)]]\,] | ngoài khoảng này là bất thường
  # -20..75 -1..1.4 bare: poly a,-0.4,a,0.4,b,0.4,b,-0.4 @1; dash a-1.5*(b-a),-0.8,a-1.5*(b-a),0.8 @3; dash b+1.5*(b-a),-0.8,b+1.5*(b-a),0.8 @3; line a-1.5*(b-a),0,a,0; line b,0,b+1.5*(b-a),0
# Ví dụ
**Đề.** Số liệu: 12, 15, 11, 18, 14, 13, 40. Tìm trung bình, trung vị, và xét số 40.

**Bước 1.** Xếp: 11, 12, 13, 14, 15, 18, 40. Tổng 123, $\bar x\approx17.6$. Trung vị 14.

**Bước 2.** $n+1=8$: $Q_1$ là số thứ 2, bằng 12. $Q_3$ là số thứ 6, bằng 18. $IQR=6$.

**Bước 3.** Ngưỡng trên $18+9=27$. Số 40 là bất thường. Nó kéo trung bình lên cao hơn sáu trên bảy số liệu.
# Ngoài đời
Tin tuyển dụng ghi "thu nhập trung bình 30 triệu". Công ty có 9 người lương 12 triệu và một giám đốc lương 192 triệu: trung bình đúng là 30. Trung vị là 12. Khi nghe chữ "trung bình", hãy hỏi thêm trung vị.
# Lỗi hay gặp
- Quên xếp thứ tự trước khi tìm trung vị.
- Chia phương sai mẫu cho $n$.
- Xóa điểm bất thường chỉ vì nó phá hình đẹp.
- So hai histogram có thang trục khác nhau.
# Câu hỏi
? 1 a=2..9 b=2..9 c=2..9 d=2..9 e=10..25
Số liệu: $[[a]],\ [[b]],\ [[c]],\ [[d]],\ [[e]]$. Tính trung bình và trung vị.
= (a+b+c+d+e)/5 ; median([a,b,c,d,e])
l: trung bình ; trung vị
v: [argmin(m=>S(i=>([a,b,c,d,e][i]-m)**2,0,4),0,30),[a,b,c,d,e].find(m=>[a,b,c,d,e].filter(t=>t<m).length<=2&&[a,b,c,d,e].filter(t=>t>m).length<=2)]
k: Trung vị là số đứng giữa sau khi xếp thứ tự.
s: Trung bình $\dfrac{[[a+b+c+d+e]]}5=[[(a+b+c+d+e)/5]]$. Xếp lại rồi lấy số thứ ba: $[[median([a,b,c,d,e])]]$.
? 1 a=2..9 b=2..9 c=10..15 d=2..9
Tính phương sai mẫu của $[[a]],\ [[b]],\ [[c]],\ [[d]]$.
= variance([a,b,c,d])
v: ((a*a+b*b+c*c+d*d)-(a+b+c+d)**2/4)/3
k: $s^2=\dfrac{\sum(x_i-\bar x)^2}{n-1}$.
s: $\bar x=[[(a+b+c+d)/4]]$. Tổng bình phương lệch $[[3*variance([a,b,c,d])]]$, chia 3: $[[variance([a,b,c,d])]]$.
? 2 q=20..40 w=6..20
$Q_1=[[q]]$, $Q_3=[[q+w]]$. Số lớn hơn bao nhiêu thì bị coi là bất thường?
= q+2.5*w
v: q+w+1.5*w
k: Ngưỡng trên: $Q_3+1.5\,IQR$.
s: $IQR=[[w]]$. $[[q+w]]+1.5\cdot[[w]]=[[q+2.5*w]]$.
? 2 n=9..30 m=5..9 x=15..40
$[[n]]$ số có trung bình $[[m]]$. Thêm số $[[x]]$ vào. Trung bình mới là bao nhiêu?
= (n*m+x)/(n+1)
v: mean(range(1,n).map(()=>m).concat([x]))
k: Tổng bằng trung bình nhân số lượng.
s: $\dfrac{[[n]]\cdot[[m]]+[[x]]}{[[n+1]]}\approx[[(n*m+x)/(n+1)]]$.
? 2 c=2..5 d=-10..10 s=2..9
Số liệu có độ lệch chuẩn $[[s]]$. Nhân mỗi số với $-[[c]]$ rồi cộng $[[d]]$. Độ lệch chuẩn mới là bao nhiêu?
= c*s
v: sd([0,s*sqrt(2)].map(t=>-c*t+d))
k: Cộng hằng số chỉ dời chỗ. Nhân hằng số thì phóng độ phân tán theo trị tuyệt đối.
s: $|-[[c]]|\cdot[[s]]=[[c*s]]$.
? 2
Histogram lệch phải (đuôi dài về bên phải). Thường thì
* trung bình lớn hơn trung vị
- trung bình nhỏ hơn trung vị
- trung bình bằng trung vị
- phương sai bằng 0
v: mean([1,1,2,2,3,20])>median([1,1,2,2,3,20])
k: Trung bình bị số xa kéo đi, trung vị thì không.
s: Đuôi dài bên phải chứa vài số rất lớn, kéo trung bình về phía đó.
? 3 n=10|20|25 t=100..200 v=5..12
$[[n]]$ số có $\sum x_i=[[t]]$ và độ lệch chuẩn mẫu $s=[[v]]$. Tính $\sum x_i^2$.
= v*v*(n-1)+t*t/n
v: root(q=>(q-t*t/n)/(n-1)-v*v,0,1e6)
k: $s^2=\dfrac{\sum x_i^2-(\sum x_i)^2/n}{n-1}$.
s: $\sum x_i^2=[[v*v]]\cdot[[n-1]]+\dfrac{[[t]]^2}{[[n]]}=[[v*v*(n-1)+t*t/n]]$.
