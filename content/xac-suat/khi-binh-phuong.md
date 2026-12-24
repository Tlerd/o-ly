time: 25
# Hình dung
Gieo xúc xắc 60 lần, đáng lẽ mỗi mặt 10 lần. Bạn được 16, 7, 9, 6, 8, 14. Xúc xắc gian? Đo **tổng độ bất ngờ**: mỗi ô, lấy (thấy trừ mong đợi) bình phương, chia cho mong đợi. Cộng lại. Nhỏ là bình thường, lớn là đáng ngờ.
@sim dist {"kind":"chi2","from":0,"to":11,"title":"Độ bất ngờ tổng cộng thường nằm ở đâu"}
# Bài giảng
### Phù hợp phân phối
$$\chi_0^2=\sum\frac{(O_i-E_i)^2}{E_i}$$
$O$ là số đếm thấy được, $E=np_i$ là số mong đợi. Chia cho $E$ vì lệch 5 so với 10 thì lạ, lệch 5 so với 1000 thì bình thường.
Bậc tự do $k-1-m$: $k$ ô, trừ 1 vì tổng cố định, trừ $m$ tham số đã ước lượng từ số liệu. Luôn bác bỏ ở đuôi **phải**. Ô nào $E<5$ thì gộp với ô bên cạnh.

### Bảng ngẫu nhiên
Hỏi: giới tính và sở thích có **độc lập** không? Nếu độc lập thì
$$E_{ij}=\frac{(\text{tổng dòng }i)(\text{tổng cột }j)}{n}$$
Cùng công thức $\chi_0^2$, bậc tự do $(r-1)(c-1)$.

### Sau khi bác bỏ
Xem **ô nào** đóng góp nhiều nhất. Đó là chỗ có chuyện.

### Nhớ
Chỉ dùng cho **số đếm**. Không dùng cho phần trăm hay trung bình.

### Kiểm định tính đồng nhất
Lấy sẵn 100 khách ở mỗi thành phố rồi hỏi sở thích. Tổng mỗi dòng do **ta** định trước, không ngẫu nhiên. Câu hỏi giờ là: tỉ lệ sở thích ở các thành phố có **giống nhau** không? Đó là kiểm định **đồng nhất**. Cách tính, bậc tự do và kết luận bằng số y hệt kiểm định độc lập. Chỉ khác cách lấy mẫu và cách diễn đạt kết luận.
# Công thức
- **Phù hợp**: $\chi_0^2=\sum\dfrac{(O_i-E_i)^2}{E_i}$, bậc $k-1-m$.
  ~ Gieo xúc xắc 60 lần, mong mỗi mặt 10 lần. Mặt 6 ra 18 lần thì đáng nghi không? Cộng độ lệch của mọi mặt lại.
  > O_i | đếm được
  > E_i | mong đợi
  + a=18[5..30]
  = \frac{([[a]]-10)^2}{10}+5\cdot\frac{([[(60-a)/5]]-10)^2}{10}=[[(a-10)**2/10+5*((60-a)/5-10)**2/10]] | các mặt khác chia đều; vạch 5% là 11.07
  # 0.3..6.7 0..32 [mặt|số lần]: bars k===6?a:(60-a)/5, 1, 6 @1; line 0.4,10,6.6,10 @2
- **Độc lập**: $E_{ij}=\dfrac{R_iC_j}n$, bậc $(r-1)(c-1)$.
  ~ Nam và nữ có thích trà sữa như nhau không? Nếu như nhau thì mỗi ô phải theo đúng tỉ lệ chung ở lề.
  > R_i | tổng dòng, ví dụ số nữ
  > C_j | tổng cột, ví dụ số người thích
  > n | tổng cả bảng
  + R=60[10..90/10] C=40[10..90/10]
  = E=\frac{[[R]]\cdot[[C]]}{100}=[[R*C/100]] | số người mong đợi trong ô, khảo sát 100 người
- **Điều kiện**: mọi $E\ge5$ (gần đúng).
  ~ Ô chỉ mong 1 người mà có 3 người thì trông như lệch ghê gớm, thật ra chỉ là hên xui. Vì vậy ô nào cũng phải đủ đông.
  > E\ge5 | mỗi ô mong ít nhất 5
  + E=2[1..20]
  = \frac{([[E+2]]-[[E]])^2}{[[E]]}=[[4/E]] | cùng dư 2 người, ô nhỏ bị phóng đại
# Ví dụ
**Đề.** Xúc xắc trên: 16, 7, 9, 6, 8, 14. Kiểm định ở mức 5%.

**Bước 1.** $E=10$ cho mọi ô.

**Bước 2.** $\dfrac{36+9+1+16+4+16}{10}=8.2$.

**Bước 3.** Bậc 5, $\chi^2_{0.05,5}=11.07$. $8.2<11.07$: chưa đủ bằng chứng xúc xắc gian.
# Ngoài đời
Mendel lai đậu và mong tỉ lệ 3 : 1. Năm 1936 Fisher cộng $\chi^2$ của mọi thí nghiệm Mendel công bố, và thấy số liệu khớp **quá đẹp**: may rủi thật chỉ cho kết quả đẹp như vậy chừng vài lần trong một trăm nghìn. Có lẽ người phụ vườn biết trước đáp án mong muốn. Số liệu quá hoàn hảo cũng đáng ngờ.
# Lỗi hay gặp
- Chia cho $O$ thay vì $E$.
- Đưa phần trăm vào thay vì số đếm.
- Quên trừ số tham số đã ước lượng khỏi bậc tự do.
- Bác bỏ độc lập rồi kết luận nhân quả.
# Câu hỏi
? 1 a=5..15 b=5..15 c=5..15 e:=(a+b+c)/3
Ba ô mong đợi bằng nhau, thấy $[[a]],[[b]],[[c]]$. Tính $\chi_0^2$.
= ((a-e)**2+(b-e)**2+(c-e)**2)/e
v: 3*(a*a+b*b+c*c)/(a+b+c)-(a+b+c)
k: $\sum\dfrac{(O-E)^2}E$.
s: $E=[[e]]$. $\chi_0^2\approx[[((a-e)**2+(b-e)**2+(c-e)**2)/e]]$.
? 1 r=2..5 c=2..5
Bảng ngẫu nhiên $[[r]]$ dòng, $[[c]]$ cột. Bậc tự do là bao nhiêu?
= (r-1)*(c-1)
v: r*c-1-(r-1)-(c-1)
k: $(r-1)(c-1)$.
s: $[[r-1]]\cdot[[c-1]]=[[(r-1)*(c-1)]]$.
? 2 a=20..40 b=10..30 c=10..30 d=20..40 n:=a+b+c+d
Bảng $2\times2$: dòng một $[[a]],[[b]]$; dòng hai $[[c]],[[d]]$. Tính $E_{11}$ và $\chi_0^2$.
= (a+b)*(a+c)/n ; n*(a*d-b*c)**2/((a+b)*(c+d)*(a+c)*(b+d))
l: $E_{11}$ ; $\chi_0^2$
v: ((R,K,O)=>[R[0]*K[0]/n,S(i=>S(j=>(O[i][j]-R[i]*K[j]/n)**2/(R[i]*K[j]/n),0,1),0,1)])([a+b,c+d],[a+c,b+d],[[a,b],[c,d]])
k: $E_{ij}=\dfrac{R_iC_j}n$.
s: $E_{11}=\dfrac{[[a+b]]\cdot[[a+c]]}{[[n]]}\approx[[(a+b)*(a+c)/n]]$. Cộng bốn ô: $\chi_0^2\approx[[n*(a*d-b*c)**2/((a+b)*(c+d)*(a+c)*(b+d))]]$.
? 2 k=5..9 m=1..2
Kiểm định phù hợp với $[[k]]$ ô, trong đó $[[m]]$ tham số được ước lượng từ số liệu. Bậc tự do là bao nhiêu?
= k-1-m
v: range(1,k).length-m-1
k: $k-1-m$.
s: $[[k]]-1-[[m]]=[[k-1-m]]$.
? 2 x=3|5|8|10|12 v=2..5
$\chi_0^2=[[x]]$ với $[[v]]$ bậc tự do. Tính giá trị p.
= 1-chi2cdf(x,v)
v: I(u=>2*u**(v-1)*exp(-u*u/2),sqrt(x),inf)/(2**(v/2)*gamma(v/2))
k: Đuôi phải của khi bình phương.
s: $P(\chi^2_{[[v]]}>[[x]])\approx[[1-chi2cdf(x,v)]]$.
? 2
Một bảng cho $\chi_0^2=0.001$ với 5 bậc tự do. Nên nghĩ gì?
* Số liệu khớp quá đẹp, đáng xem lại nguồn gốc
- Bác bỏ $H_0$ vì thống kê khác 0
- Hai biến có liên hệ mạnh
- Mẫu quá lớn
v: chi2cdf(0.001,5)<1e-4
k: Kiểm định bác bỏ ở đuôi phải, nhưng đuôi trái quá xa cũng lạ.
s: May rủi thật luôn gây ra dao động. $P(\chi^2_5<0.001)$ gần bằng 0.
? 3 l=1|1.5|2 n=100|200
Số lỗi mỗi tấm theo Poisson trung bình $[[l]]$. Trong $[[n]]$ tấm, mong đợi bao nhiêu tấm không lỗi và bao nhiêu tấm có ít nhất 2 lỗi?
= n*exp(-l) ; n*(1-exp(-l)*(1+l))
l: không lỗi ; từ 2 lỗi
v: [n*pois(0,l),n*S(k=>pois(k,l),2,60)]
k: $E_i=np_i$ với $p_i$ từ phân phối giả định.
s: $[[n]]e^{-[[l]]}\approx[[n*exp(-l)]]$; $[[n]](1-e^{-[[l]]}\cdot[[1+l]])\approx[[n*(1-exp(-l)*(1+l))]]$.
