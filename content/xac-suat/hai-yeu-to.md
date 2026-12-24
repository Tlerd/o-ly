time: 25
# Hình dung
Đường làm cà phê ngon hơn. Khuấy một mình chẳng làm gì. Nhưng **đường cộng khuấy** thì khác hẳn đường không khuấy. Hiệu quả của cái này phụ thuộc cái kia: đó là **tương tác**. Thử từng yếu tố riêng lẻ thì không bao giờ thấy.
@sim interaction
# Bài giảng
### Thiết kế giai thừa
Thử **mọi tổ hợp** của hai yếu tố. A có $a$ mức, B có $b$ mức, mỗi tổ hợp lặp $n$ lần. Mỗi lần đo được dùng hai việc: cho cả A lẫn B. Rẻ hơn thử từng cái, và thấy được tương tác.

### Đọc hình
Vẽ kết quả theo A, mỗi mức của B một đường. **Song song**: không tương tác. **Không song song**: có. Cắt nhau: tương tác mạnh đến mức lời khuyên về A đảo ngược tùy B.

### Bảng phân tích
$$SS_T=SS_A+SS_B+SS_{AB}+SS_E$$
Bậc: $a-1$, $b-1$, $(a-1)(b-1)$, $ab(n-1)$. Mỗi tỉ số $F$ đều chia cho $MS_E$.

### Đọc theo thứ tự
Xem tương tác **trước**. Có tương tác mạnh thì "hiệu ứng chính của A" gần như vô nghĩa: phải nói A **ở từng mức** của B.

### Cần lặp lại
$n=1$ thì không còn bậc nào cho sai số, không tách được tương tác khỏi nhiễu.

### Chỉ một quan sát mỗi ô
Khi không thể lặp, ta phải **giả sử** không có tương tác và lấy $MS_{AB}$ làm sai số. Giả sử này kiểm tra được phần nào bằng phép thử một bậc tự do của Tukey, hoặc bằng cách xem phần dư.

### Ba yếu tố trở lên
Tách tổng bình phương y như cũ, chỉ nhiều mảnh hơn: ba hiệu ứng chính, ba tương tác đôi, một tương tác ba. Bậc tự do của tương tác là tích các bậc thành phần. Cần ít nhất hai lần lặp để có sai số riêng. Trong thực tế, tương tác từ ba yếu tố trở lên thường nhỏ.
# Công thức
- **Bậc**: $A$: $a-1$; $B$: $b-1$; $AB$: $(a-1)(b-1)$; sai số: $ab(n-1)$.
  ~ Pha cà phê: 2 loại hạt, 3 mức nước. Đếm thông tin cho từng câu hỏi: hạt nào, nước nào, và hạt với nước có hợp nhau không.
  > (a-1)(b-1) | câu hỏi "có hợp nhau không"
  > ab(n-1) | nhiễu, từ các lần pha lặp lại
  + a=2[2..5] b=3[2..5] n=3[2..6]
  = [[a-1]]+[[b-1]]+[[(a-1)*(b-1)]]+[[a*b*(n-1)]]=[[a*b*n-1]] | cộng lại đúng bằng tổng số lần pha trừ 1
- **Thống kê**: $F_A=\dfrac{MS_A}{MS_E}$, $F_B=\dfrac{MS_B}{MS_E}$, $F_{AB}=\dfrac{MS_{AB}}{MS_E}$.
  ~ Ba câu hỏi, một cách trả lời: chênh lệch của nó gấp mấy lần nhiễu. Hỏi câu "hợp nhau" trước tiên.
  > \dfrac{MS_A}{MS_E} | loại hạt có quan trọng không
  > \dfrac{MS_B}{MS_E} | lượng nước có quan trọng không
  > \dfrac{MS_{AB}}{MS_E} | hai thứ có hợp nhau kiểu riêng không
  + A=20[0..60] B=12[0..60] C=2[0..60] E=3[1..10]
  = F_A=[[A/E]],\ F_B=[[B/E]],\ F_{AB}=[[C/E]] | quanh 1 là chỉ có nhiễu
- **Tương tác tại ô**: $\bar y_{ij}-\bar y_{i.}-\bar y_{.j}+\bar y_{..}$.
  ~ Hạt ngon thêm 2 điểm, nước ngon thêm 3 điểm, vậy cả hai phải thêm 5. Thực tế thêm 8 thì 3 điểm dư là do chúng hợp nhau.
  > \bar y_{ij} | điểm thật của ô
  > \bar y_{i.} | phần của hạt
  > \bar y_{.j} | phần của nước
  > \bar y_{..} | bị trừ hai lần nên cộng lại
  + y=14[5..20]
  = [[y]]-[[(8+y)/2]]-[[(9+y)/2]]+[[(5+8+9+y)/4]]=[[y-(8+y)/2-(9+y)/2+(22+y)/4]] | bốn ô là $5,9,8$ và $[[y]]$; bằng 0 khi ô cuối là 12
  # -0.3..1.5 0..21 [nước ít, nhiều|điểm]: line 0,5,1,9 @1; line 0,8,1,y @2; dot 0,5,1,9 @1; dot 0,8,1,y @2
# Ví dụ
**Đề.** Độ bám của sơn lót: 3 loại sơn, 2 cách phun, mỗi ô 3 lần. $SS_A=4.58$, $SS_B=4.91$, $SS_{AB}=0.24$, $SS_E=0.99$.

**Bước 1.** Bậc 2, 1, 2, 12. $MS_E=0.0825$.

**Bước 2.** $F_{AB}=\dfrac{0.12}{0.0825}=1.45$: không có tương tác rõ.

**Bước 3.** $F_A=27.8$, $F_B=59.5$: cả hai đều mạnh. Vì không tương tác, chọn loại sơn tốt nhất và cách phun tốt nhất một cách độc lập.
# Ngoài đời
Thuốc an thần làm buồn ngủ chút ít. Rượu cũng vậy. Uống **cả hai** thì có thể ngừng thở. Hai tác dụng không cộng mà nhân lên. Tờ hướng dẫn thuốc luôn có mục "tương tác thuốc", và chỉ có thí nghiệm thử đủ mọi tổ hợp mới phát hiện được.
# Lỗi hay gặp
- Thử từng yếu tố một rồi ghép hai mức "tốt nhất" lại.
- Nói về hiệu ứng chính khi tương tác rất mạnh.
- Lẫn tương tác với tương quan. Tương tác là A đổi **hiệu quả** của B.
- $n=1$ mà vẫn muốn kiểm định tương tác.
# Câu hỏi
? 1 a=2..4 b=2..5 n=2..4
A có $[[a]]$ mức, B có $[[b]]$ mức, lặp $[[n]]$ lần. Tìm bậc tự do của tương tác và của sai số.
= (a-1)*(b-1) ; a*b*(n-1)
l: $AB$ ; sai số
v: [a*b-1-(a-1)-(b-1),a*b*n-a*b]
k: $(a-1)(b-1)$ và $ab(n-1)$.
s: $[[(a-1)*(b-1)]]$ và $[[a]]\cdot[[b]]\cdot[[n-1]]=[[a*b*(n-1)]]$.
? 1
Hai đường trong biểu đồ tương tác **song song**. Nghĩa là gì?
* Hiệu quả của A như nhau ở mọi mức của B
- A không có tác dụng
- B không có tác dụng
- A và B tương quan với nhau
k: Song song là cùng độ dốc.
s: Khoảng cách giữa hai đường là hiệu ứng của B, độ dốc là hiệu ứng của A. Cả hai vẫn có thể lớn.
? 2 p=10..30 q=5..15 r=5..15 t=-8..8!0
Trung bình bốn ô: (A thấp, B thấp) $[[p]]$; (A cao, B thấp) $[[p+q]]$; (A thấp, B cao) $[[p+r]]$; (A cao, B cao) $[[p+q+r+t]]$. Hiệu quả của A ở B cao **lớn hơn** ở B thấp bao nhiêu?
= t
v: dot([1,-1,-1,1],[p,p+q,p+r,p+q+r+t])
k: Tương tác là hiệu của hai hiệu.
s: Ở B cao: $[[q+t]]$. Ở B thấp: $[[q]]$. Hiệu $[[t]]$.
? 2 b=2|3 n=3|4 s=10..40 e=12..36
A có 3 mức, B có $[[b]]$ mức, $n=[[n]]$. $SS_{AB}=[[s]]$, $SS_E=[[e]]$. Tính $F_{AB}$.
= (s/(2*(b-1)))/(e/(3*b*(n-1)))
v: s*3*b*(n-1)/(e*2*(b-1))
k: Chia cho bậc rồi lấy tỉ số với $MS_E$.
s: $MS_{AB}=\dfrac{[[s]]}{[[2*(b-1)]]}$, $MS_E=\dfrac{[[e]]}{[[3*b*(n-1)]]}$. $F_{AB}\approx[[(s/(2*(b-1)))/(e/(3*b*(n-1)))]]$.
? 2 a=20..30 b=30..40 c=25..35 d=40..60
Trung bình bốn ô: dòng một $[[a]],[[b]]$; dòng hai $[[c]],[[d]]$. Nếu **không** có tương tác thì ô cuối phải là bao nhiêu?
= b+c-a
v: solve([[1,0,0],[1,1,0],[1,0,1]],[a,b,c]).reduce((x,y)=>x+y)
k: Không tương tác: hiệu ứng cộng thẳng.
s: $[[a]]+([[b]]-[[a]])+([[c]]-[[a]])=[[b+c-a]]$, còn thực tế là $[[d]]$.
? 2
Tương tác AB rất mạnh, còn hiệu ứng chính của A gần 0. Kết luận nào hợp lý?
* A có tác dụng, nhưng chiều tác dụng phụ thuộc mức của B
- A không quan trọng, có thể bỏ
- Thí nghiệm sai
- B không quan trọng
k: Hiệu ứng chính là trung bình trên các mức của B.
s: A làm tăng ở mức này, giảm ở mức kia, trung bình ra 0.
? 3 a=2|3 b=2|3 n=2|3 q=20..40 r=20..40 s=10..30 e=10..30
A có $[[a]]$ mức, B có $[[b]]$ mức, $n=[[n]]$. $SS_A=[[q]]$, $SS_B=[[r]]$, $SS_{AB}=[[s]]$, $SS_T=[[q+r+s+e]]$. Tính $F_A$.
= (q/(a-1))/(e/(a*b*(n-1)))
v: q*a*b*(n-1)/((a-1)*(q+r+s+e-q-r-s))
k: Tìm $SS_E$ bằng phép trừ.
s: $SS_E=[[e]]$, $MS_E=\dfrac{[[e]]}{[[a*b*(n-1)]]}$. $F_A\approx[[(q/(a-1))/(e/(a*b*(n-1)))]]$.
