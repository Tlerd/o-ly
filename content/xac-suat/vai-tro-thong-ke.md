time: 20
# Hình dung
Mẹ nấu nồi canh lớn. Muốn biết canh mặn hay nhạt, mẹ khuấy đều rồi nếm một thìa. Mẹ không cần uống hết nồi.
Thống kê là nghệ thuật nếm một thìa rồi nói về cả nồi. Bí quyết không phải là thìa to, mà là khuấy đều.
@sim lln {"n":60,"p":0.5}
# Bài giảng
### Tổng thể và mẫu
**Tổng thể** là tất cả những thứ ta muốn biết: mọi bóng đèn nhà máy làm ra. **Mẫu** là phần ta thật sự đo: 50 bóng lấy ra thử.
Số tính từ tổng thể, như trung bình thật $\mu$, gọi là **tham số**. Ta thường không biết nó. Số tính từ mẫu, như $\bar x$, gọi là **thống kê**. Ta dùng thống kê để đoán tham số.

### Vì sao số đo cứ nhảy
Đo hai lần, bạn hiếm khi được hai số giống hệt. Nhiệt độ, nguyên liệu, tay người đo đều thay đổi chút ít. Đó là **biến thiên**. Mô hình đơn giản nhất là
$$X=\mu+\varepsilon$$
Số đo bằng giá trị thật cộng nhiễu. Thống kê giúp tách tín hiệu $\mu$ khỏi nhiễu $\varepsilon$.

### Ba cách có số liệu
1. **Dùng số liệu cũ** (hồi cứu). Rẻ, nhưng hay thiếu và lẫn nhiều nguyên nhân.
2. **Quan sát**. Ta nhìn quy trình chạy mà không can thiệp. Thấy được liên hệ, khó kết luận nguyên nhân.
3. **Thí nghiệm có thiết kế**. Ta chủ động đổi một yếu tố và giữ các yếu tố khác. Đây là cách mạnh nhất để nói về nguyên nhân.

### Vì sao phải ngẫu nhiên
Phân công ngẫu nhiên (**randomization**) làm các nguyên nhân ẩn rải đều vào các nhóm. Giống như khuấy nồi canh. Không có nó, ta dễ gặp **biến gây nhiễu**: kem bán chạy và số vụ đuối nước cùng tăng, nhưng cả hai do trời nóng.

### Quan sát theo thời gian
Số liệu theo thời gian cần được vẽ theo thứ tự. Quy trình có thể trôi dần hoặc nhảy bậc. Nếu chỉ tính trung bình, bạn sẽ không thấy điều đó. **Biểu đồ kiểm soát** ở cuối môn học này giải đúng bài đó.

### Hai loại mô hình
Mô hình **cơ học** suy ra từ định luật, như $I=U/R$. Mô hình **thực nghiệm** khớp từ số liệu, như đường thẳng hồi quy. Kỹ sư dùng cả hai.
# Công thức
- **Trung bình mẫu**: $\bar x=\dfrac{x_1+\cdots+x_n}{n}$. Chia đều cho mọi số đo.
  ~ Ba người góp tiền ăn, 30, 50 và 70 nghìn. Chia đều lại thì mỗi người 50. Đó là trung bình.
  > x_1+\cdots+x_n | gom tất cả lại
  > n | chia đều cho bấy nhiêu phần
  + a=30[0..100/10] b=50[0..100/10] c=70[0..100/10]
  = \frac{[[a]]+[[b]]+[[c]]}3=[[(a+b+c)/3]] | đường ngang trong hình
  # 0..4 0..110 [người|nghìn]: bars [a,b,c][k-1], 1, 3 @2; line 0.4,(a+b+c)/3,3.6,(a+b+c)/3 @1
- **Mô hình số đo**: $X=\mu+\varepsilon$. Giá trị thật cộng nhiễu.
  ~ Cân cùng một quả táo năm lần ra năm số hơi khác. Quả táo không đổi, chỉ cái cân run tay.
  > \mu | cân nặng thật
  > \varepsilon | phần run tay, lúc cộng lúc trừ
  + m=200[150..250/10] e=3[-8..8]
  = X=[[m]][[+e]]=[[m+e]] | gam, số hiện trên cân
- **Tần suất**: $\hat p=\dfrac{\text{số lần xảy ra}}{n}$. Phần của mẫu có tính chất ta quan tâm.
  ~ Hỏi 200 khách, 30 người thích món mới. Vậy khoảng 15% khách thích.
  > \text{số lần xảy ra} | đếm được bao nhiêu
  > n | hỏi bao nhiêu người
  + x=30[0..200/5] n=200[200..500/50]
  = \hat p=\frac{[[x]]}{[[n]]}=[[x/n]] | tức là $[[100*x/n]]\%$
- **Độ rộng**: $\max-\min$. Thước đo biến thiên thô nhất.
  ~ Người cao nhất trừ người thấp nhất. Tính rất nhanh nhưng chỉ nhìn hai người, bỏ qua cả lớp.
  > \max | số lớn nhất
  > \min | số nhỏ nhất
  + a=150[140..160] b=175[165..190]
  = [[b]]-[[a]]=[[b-a]] | cm
# Ví dụ
**Đề.** Hai công thức keo dán, mỗi loại thử 4 mẫu. Lực kéo đứt (N): loại A là 21, 23, 22, 22; loại B là 18, 29, 20, 27.

**Bước 1.** Trung bình A: $(21+23+22+22)/4=22$.

**Bước 2.** Trung bình B: $(18+29+20+27)/4=23.5$.

**Bước 3.** Độ rộng: A là $23-21=2$; B là $29-18=11$.

**Kết luận.** B mạnh hơn trên trung bình 1.5 N, nhưng nhiễu của B lớn hơn hẳn. Với 4 mẫu, ta chưa thể nói B tốt hơn. Các chương sau cho cách trả lời bằng con số.
# Ngoài đời
Năm 1936, một tạp chí Mỹ hỏi ý kiến hơn hai triệu người rồi đoán sai người thắng cử tổng thống. Người được hỏi lấy từ danh sách chủ xe và chủ điện thoại, tức nhóm giàu hơn mặt bằng chung. Cùng năm, nhóm của Gallup hỏi khoảng 50 nghìn người và đoán đúng.
Mẫu lớn mà lệch thì vẫn sai. Thìa canh lấy ở chỗ chưa khuấy thì to mấy cũng vô ích.
# Lỗi hay gặp
- Nhầm tương quan với nguyên nhân.
- Nghĩ mẫu càng lớn thì càng đúng, bất kể lấy mẫu thế nào.
- Gọi trung bình mẫu là "trung bình thật".
- Bỏ thứ tự thời gian của số liệu.
# Câu hỏi
? 1 a=18..24 b=18..24 c=18..24 d=18..24 e=18..24
Đo điện trở 5 linh kiện: [[a]], [[b]], [[c]], [[d]], [[e]] (ohm). Tính trung bình mẫu.
= (a+b+c+d+e)/5
u: ohm
v: mean([a,b,c,d,e])
k: Trung bình mẫu bằng tổng các số đo chia cho số lượng số đo.
s: Tổng là $[[a+b+c+d+e]]$. Chia cho 5: $\bar x=[[(a+b+c+d+e)/5]]$.
? 1
Nhà máy làm 10 000 bóng đèn mỗi ngày. Kỹ sư thử 50 bóng và thấy tuổi thọ trung bình 1200 giờ. Số 1200 là gì?
* Một thống kê, dùng để đoán tham số
- Tham số của tổng thể
- Cỡ mẫu
- Biến gây nhiễu
k: Số tính từ mẫu là thống kê. Số của cả tổng thể là tham số.
s: 1200 giờ tính từ 50 bóng, nên nó là thống kê. Tuổi thọ trung bình của cả 10 000 bóng là tham số chưa biết.
? 1 n=40|50|80|200 k=3..12
Kiểm tra [[n]] sản phẩm thấy [[k]] phế phẩm. Tính tần suất phế phẩm.
= k/n
v: mean(Array.from({length:n},(_,i)=>+(i<k)))
k: Tần suất là số lần xảy ra chia cho cỡ mẫu.
s: $\hat p=\dfrac{[[k]]}{[[n]]}=[[k/n]]$.
? 2
Người uống nhiều cà phê trong một khảo sát ngủ ít hơn. Kết luận nào hợp lý nhất?
* Có liên hệ, nhưng khảo sát này chưa chứng minh cà phê là nguyên nhân
- Cà phê chắc chắn làm ngủ ít
- Ngủ ít chắc chắn làm người ta uống cà phê
- Không có liên hệ gì
k: Nghiên cứu quan sát cho thấy liên hệ. Muốn nói về nguyên nhân, cần thí nghiệm phân công ngẫu nhiên.
s: Công việc căng thẳng có thể vừa làm ngủ ít vừa làm uống nhiều cà phê. Đó là biến gây nhiễu.
? 2 m=50..80 e=-4..4!0 f=-4..4!0 g=-4..4!0
Khối lượng thật của vật là [[m]] g. Ba lần cân có nhiễu $[[e]]$, $[[f]]$, $[[g]]$ g theo mô hình $X=\mu+\varepsilon$. Tính trung bình ba lần cân.
= m+(e+f+g)/3
u: g
v: mean([m+e,m+f,m+g])
k: Mỗi số đo bằng giá trị thật cộng nhiễu. Khi lấy trung bình, nhiễu trái dấu bù trừ nhau.
s: Ba số đo: $[[m+e]]$, $[[m+f]]$, $[[m+g]]$. Trung bình $=[[m]]+\dfrac{[[e+f+g]]}{3}=[[m+(e+f+g)/3]]$.
? 3
Muốn biết loại phân bón mới có làm tăng năng suất không, cách nào cho kết luận về nguyên nhân mạnh nhất?
* Chia ngẫu nhiên các thửa ruộng thành hai nhóm, một nhóm bón loại mới
- Hỏi các nông dân đã tự chọn loại mới
- So năng suất năm nay với năm ngoái
- Bón loại mới ở mọi thửa rồi đo
k: Phân công ngẫu nhiên rải đều các nguyên nhân ẩn vào các nhóm. Cần có nhóm đối chứng để so.
s: Nông dân tự chọn loại mới có thể vốn giỏi hơn. So hai năm thì lẫn với thời tiết. Bón hết thì không có gì để so.
? 3 a=10..20 d=3..6 n=5..8
Một quy trình cho số đo đều bằng [[a]] trong [[n]] giờ đầu, rồi nhảy lên [[a+d]] trong [[n]] giờ sau. Trung bình cả ca là bao nhiêu, và nó lệch bao nhiêu so với mức hiện tại?
= a+d/2 ; d/2
l: Trung bình ; Độ lệch
v: [mean([...Array(n).fill(a),...Array(n).fill(a+d)]), a+d-mean([...Array(n).fill(a),...Array(n).fill(a+d)])]
k: Trung bình gộp che mất cú nhảy theo thời gian. Phải vẽ số liệu theo thứ tự.
s: Trung bình $=\dfrac{[[a]]+[[a+d]]}{2}=[[a+d/2]]$. Mức hiện tại là $[[a+d]]$, lệch $[[d/2]]$. Con số trung bình không tả đúng giờ nào cả.
