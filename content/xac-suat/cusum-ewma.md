time: 25
# Hình dung
Vòi nước rỉ từng giọt. Nhìn từng giọt thì chẳng đáng gì. Đặt cái xô bên dưới, sáng mai xô đầy. Biểu đồ Shewhart nhìn từng giọt. **CUSUM** đặt cái xô: cộng dồn mọi độ lệch nhỏ, nên bắt được những dịch chuyển nhỏ mà bền bỉ.
@sim control {"k":"cusum","d":1}
# Bài giảng
### CUSUM
Mỗi điểm, cộng phần lệch vượt quá một **mức cho qua** $K$, không cho xuống dưới 0:
$$s_H(i)=\max[0,\ \bar x_i-(\mu_0+K)+s_H(i-1)]$$
Tương tự $s_L$ cho phía dưới. Vượt $H$ thì báo động. Thường $K$ bằng **nửa** độ dịch muốn bắt, $H=4$ hoặc $5$ lần sai số chuẩn. Dịch $1\sigma$: Shewhart cần trung bình 44 điểm, CUSUM khoảng 10.
Đếm ngược từ lúc báo về lần cuối bằng 0 thì biết dịch chuyển bắt đầu từ khi nào.

### EWMA
Trung bình có trí nhớ phai dần: điểm mới trọng số $\lambda$, quá khứ giảm theo cấp số nhân.
$$z_t=\lambda\bar x_t+(1-\lambda)z_{t-1}$$
$\lambda$ nhỏ nhớ lâu, bắt dịch nhỏ. $\lambda=1$ quên sạch, thành Shewhart. Hay dùng 0.1 tới 0.3.

### Bảy công cụ khác
Biểu đồ Pareto: 80% rắc rối đến từ 20% nguyên nhân, sửa cái to trước. Biểu đồ xương cá: liệt kê nguyên nhân. Hai thứ này không cần toán, nhưng thường giải quyết được nhiều nhất.

### Lý thuyết quyết định
Chọn hành động khi không chắc tương lai. Mỗi hành động và mỗi trạng thái có một chi phí. Chọn theo:
- **Kỳ vọng**: chi phí trung bình nhỏ nhất, cần biết xác suất.
- **Minimax**: xấu nhất thì đỡ xấu nhất, cho người sợ rủi ro.
- **Minimin**: tốt nhất thì tốt nhất, cho người lạc quan.

### Biểu đồ tập trung khuyết tật
Vẽ hình sản phẩm, chấm mỗi lỗi vào đúng chỗ nó xuất hiện. Các chấm dồn vào một góc thì thường chỉ thẳng ra nguyên nhân, ví dụ chỗ kẹp của băng chuyền.

### Cây quyết định
Nhiều quyết định nối tiếp nhau thì vẽ cây. **Ô vuông** là chỗ ta chọn. **Vòng tròn** là chỗ may rủi quyết. Tính **ngược từ ngọn về gốc**: ở vòng tròn lấy trung bình có trọng số, ở ô vuông lấy nhánh tốt nhất.
# Công thức
- **CUSUM**: $s_H(i)=\max[0,\bar x_i-(\mu_0+K)+s_H(i-1)]$, $s_L(i)=\max[0,(\mu_0-K)-\bar x_i+s_L(i-1)]$.
  ~ Vòi rỉ từng giọt, nhìn một giọt thì không thấy gì. Đặt cái xô hứng, lâu dần xô đầy là biết. Lệch nhỏ nhưng lệch mãi thì bị lộ.
  > \mu_0+K | mức cho phép, dưới mức này thì xô vơi đi
  > s_H(i-1) | nước đang có trong xô
  > \max | xô không thể âm
  + d=1[-1..3/0.1] n=8[1..15]
  = s_H([[n]])=[[Math.max(0,(d-0.5)*n)]] | mỗi lần lệch $[[d]]\sigma$, $K=0.5\sigma$; quá 5 là báo động
  # 0..15.5 0..12 [lần|xô]: dots Math.max(0,(d-0.5)*k), 1, 15 @1; dash 0,5,15.5,5 @3
- **EWMA**: $z_t=\lambda\bar x_t+(1-\lambda)z_{t-1}$, $z_0=\mu_0$.
  ~ Ấn tượng về một quán: lần này quan trọng nhất, các lần trước nhạt dần. $\lambda$ lớn là mau quên.
  > \lambda\bar x_t | ấn tượng của lần này
  > (1-\lambda)z_{t-1} | ấn tượng cũ, nhạt đi một chút
  + L=0.2[0.05..1/0.05] x=9[0..10]
  = [[L]]\cdot[[x]]+[[1-L]]\cdot5=[[L*x+(1-L)*5]] | ấn tượng cũ 5 điểm, lần này $[[x]]$ điểm
- **Giới hạn EWMA**: $\mu_0\pm3\dfrac\sigma{\sqrt n}\sqrt{\dfrac\lambda{2-\lambda}[1-(1-\lambda)^{2t}]}$.
  ~ Lúc mới theo dõi thì vạch hẹp, vì chưa kịp tích lũy thất thường. Về sau vạch nới dần rồi đứng yên.
  > \dfrac\lambda{2-\lambda} | mức đứng yên về sau
  > (1-\lambda)^{2t} | phần còn thiếu, tan rất nhanh
  + L=0.2[0.05..1/0.05] t=3[1..20]
  = \pm3\sqrt{\frac{[[L]]}{[[2-L]]}(1-[[1-L]]^{[[2*t]]})}=\pm[[3*sqrt(L/(2-L)*(1-(1-L)**(2*t)))]] | tính theo $\sigma/\sqrt n$, ở lần thứ $[[t]]$
  # 0..20.5 -3.3..3.3 [lần|]: curve 3*sqrt(L/(2-L)*(1-(1-L)**(2*x))) @3; curve 0-3*sqrt(L/(2-L)*(1-(1-L)**(2*x))) @3; line 0,0,20.5,0; line t,0-3*sqrt(L/(2-L)*(1-(1-L)**(2*t))),t,3*sqrt(L/(2-L)*(1-(1-L)**(2*t))) @1
- **Kỳ vọng**: $E(C)=\sum p_jC_{ij}$.
  ~ Mang ô hay không? Mang thì hơi phiền, không mang mà mưa thì ướt hết. Nhân thiệt hại với khả năng rồi cộng, chọn cách nhỏ nhất.
  > p_j | khả năng xảy ra tình huống $j$
  > C_{ij} | thiệt hại nếu chọn $i$ mà gặp $j$
  + p=0.3[0..1/0.05]
  = \text{mang ô: }2,\quad\text{không mang: }[[p]]\cdot10=[[10*p]] | mưa với khả năng $[[p]]$; $[[10*p>2?'nên mang':'khỏi mang']]$
  # 0..1 0..11 [khả năng mưa|thiệt hại]: line 0,2,1,2 @1; line 0,0,1,10 @2; dot p,10*p @2; dot p,2 @1
# Ví dụ
**Đề.** $\mu_0=100$, $K=1$, $H=8$. Số liệu: 102, 104, 101, 105. Tính CUSUM trên.

**Bước 1.** $s=\max(0;102-101)=1$.

**Bước 2.** $1+3=4$; $4+0=4$; $4+4=8$.

**Bước 3.** Chạm 8 ở điểm thứ tư. Không điểm nào nhìn riêng là quá lạ, nhưng cộng lại thì rõ.
# Ngoài đời
Năm 1998 ở Anh, bác sĩ Harold Shipman bị phát hiện đã giết hàng trăm bệnh nhân trong hơn 20 năm. Các nhà thống kê sau đó chạy CUSUM trên số ca tử vong của mỗi bác sĩ và thấy đường của ông ta lẽ ra đã vượt ngưỡng từ giữa thập niên 1980. Từ đó ngành y Anh theo dõi số liệu theo kiểu này.
# Lỗi hay gặp
- Cho CUSUM xuống âm. Phải chặn ở 0.
- Lấy $K$ bằng độ dịch muốn bắt, thay vì một nửa.
- Khởi động EWMA bằng 0 thay vì $\mu_0$.
- Ra quyết định theo kỳ vọng cho chuyện chỉ xảy ra một lần và có thể phá sản.
# Câu hỏi
? 1 m=50|100 a=1..4 b=1..4 c=-3..0
$\mu_0=[[m]]$, $K=1$, $s_H(0)=0$. Số liệu: $[[m+a]],[[m+b]],[[m+c]]$. Tính $s_H$ sau ba điểm.
= a+b+c-3>0?a+b+c-3:0
v: [a,b,c].reduce((s,x)=>s+x-1>0?s+x-1:0,0)
k: $s_H(i)=\max[0,x_i-(\mu_0+K)+s_H(i-1)]$.
s: $s_1=[[a-1]]$, $s_2=[[a+b-2]]$, $s_3=\max(0;[[a+b+c-3]])=[[a+b+c-3>0?a+b+c-3:0]]$.
? 1 m=50|100 l=0.1|0.2|0.5 a=2..8 b=-5..5
$\mu_0=[[m]]$, $\lambda=[[l]]$. Hai số đầu: $[[m+a]],[[m+b]]$. Tính $z_2$.
= m+l*(1-l)*a+l*b
v: [m+a,m+b].reduce((z,x)=>l*x+(1-l)*z,m)
k: $z_t=\lambda x_t+(1-\lambda)z_{t-1}$, $z_0=\mu_0$.
s: $z_1=[[m+l*a]]$. $z_2=[[l]]\cdot[[m+b]]+[[1-l]]\cdot[[m+l*a]]=[[m+l*(1-l)*a+l*b]]$.
? 2 l=0.1|0.2|0.25|0.4 s=2|5|10 n=1|4|5
EWMA có $\lambda=[[l]]$, $\sigma=[[s]]$, nhóm cỡ $[[n]]$. Khi chạy lâu, giới hạn cách đường giữa bao nhiêu?
= 3*s/sqrt(n)*sqrt(l/(2-l))
v: 3*sqrt(S(k=>(l*(1-l)**k)**2,0,400)*s*s/n)
k: Khi $t$ lớn, phương sai của $z_t$ là $\frac{\sigma^2}n\cdot\frac\lambda{2-\lambda}$.
s: $3\cdot[[s/sqrt(n)]]\cdot\sqrt{\dfrac{[[l]]}{[[2-l]]}}\approx[[3*s/sqrt(n)*sqrt(l/(2-l))]]$.
? 2
Muốn phát hiện nhanh dịch chuyển **nhỏ và kéo dài** của trung bình, nên dùng gì?
* CUSUM hoặc EWMA
- X-bar của Shewhart
- Biểu đồ R
- Biểu đồ Pareto
k: Biểu đồ có trí nhớ cộng dồn được bằng chứng yếu.
s: Shewhart chỉ nhìn điểm hiện tại nên chậm với dịch chuyển dưới $1.5\sigma$.
? 2 a=20..40 b=60..90 c=40..50 p=0.2|0.4|0.6
Hành động 1 tốn $[[a]]$ nếu nắng, $[[b]]$ nếu mưa. Hành động 2 luôn tốn $[[c]]$. Xác suất mưa $[[p]]$. Tính chi phí kỳ vọng của hành động 1 và chi phí của lựa chọn **minimax**.
= a*(1-p)+b*p ; c
l: kỳ vọng ; minimax
v: [mv([[a,b],[c,c]],[1-p,p])[0],b<c?b:c]
k: Kỳ vọng là trung bình có trọng số. Minimax nhìn trường hợp xấu nhất.
s: $[[a]]\cdot[[1-p]]+[[b]]\cdot[[p]]=[[a*(1-p)+b*p]]$. Xấu nhất: $[[b]]$ và $[[c]]$, minimax chọn hành động 2.
? 2 l=0.1|0.2|0.3|0.5 k=2..5
Trong EWMA với $\lambda=[[l]]$, số liệu cách đây $[[k]]$ bước có trọng số bao nhiêu?
= l*(1-l)**k
v: range(0,k).reduce((z,i)=>l*(i==0?1:0)+(1-l)*z,0)
k: Trọng số giảm theo cấp số nhân.
s: $[[l]]\cdot[[1-l]]^{[[k]]}\approx[[l*(1-l)**k]]$.
? 3 h=4|5|8 d=1|1.5|2
CUSUM tính theo đơn vị sai số chuẩn: $K=0.5$, $H=[[h]]$. Nếu mỗi điểm lệch **đúng** $[[d]]$ (không nhiễu), sau bao nhiêu điểm thì $s_H>H$?
= floor(h/(d-0.5)+1e-9)+1
v: range(1,200).find(n=>S(()=>d-0.5,1,n)>h+1e-9)
k: Mỗi điểm góp thêm $d-K$.
s: Mỗi điểm thêm $[[d-0.5]]$. $n>\dfrac{[[h]]}{[[d-0.5]]}=[[h/(d-0.5)]]$, nên $n=[[floor(h/(d-0.5)+1e-9)+1]]$.
? 2 p=2..8 a=40..90 b=5..20 c=20..35
Quán cà phê chọn: bán ngoài trời, lãi $[[a]]$ triệu nếu nắng và lỗ $[[b]]$ triệu nếu mưa, hoặc bán trong nhà, luôn lãi $[[c]]$ triệu. Xác suất nắng $[[p/10]]$. Theo cây quyết định, lãi kỳ vọng của lựa chọn tốt nhất là bao nhiêu?
= (p*a-(10-p)*b)/10>c?(p*a-(10-p)*b)/10:c
u: triệu
v: [c,dot([p/10,1-p/10],[a,-b])].sort((x,y)=>y-x)[0]
k: Vòng tròn: lấy kỳ vọng. Ô vuông: chọn nhánh lớn nhất.
s: Ngoài trời: $[[p/10]]\cdot[[a]]-[[1-p/10]]\cdot[[b]]=[[(p*a-(10-p)*b)/10]]$. Trong nhà: $[[c]]$. Chọn số lớn hơn.
