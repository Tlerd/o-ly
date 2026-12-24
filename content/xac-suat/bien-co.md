time: 30
# Hình dung
Trong túi có 10 viên kẹo: 3 viên dâu, 7 viên bạc hà. Nhắm mắt lấy một viên. Khả năng trúng dâu là 3 phần trong 10.
Xác suất chỉ là như vậy: đếm số cách bạn thích, chia cho số cách có thể xảy ra. Phần khó là đếm cho khéo, không sót và không trùng.
@sim lln {"n":300,"p":0.3,"title":"Lấy kẹo nhiều lần, tần suất tiến về 0.3"}
# Bài giảng
### Không gian mẫu và biến cố
**Không gian mẫu** $S$ là tập mọi kết quả có thể. Tung một xúc xắc: $S=\{1,2,3,4,5,6\}$.
**Biến cố** là một nhóm kết quả ta quan tâm, như $A$ = "ra số chẵn" $=\{2,4,6\}$.
- $A\cup B$ (hợp): $A$ xảy ra **hoặc** $B$ xảy ra, hoặc cả hai.
- $A\cap B$ (giao): **cả hai** cùng xảy ra.
- $A'$ (bù): $A$ **không** xảy ra.
- $A$ và $B$ **xung khắc** khi không thể cùng xảy ra: $A\cap B=\emptyset$.

### Ba luật nền
Xác suất không âm. Tổng của cả không gian mẫu bằng 1. Các biến cố xung khắc thì cộng xác suất với nhau. Mọi công thức khác suy ra từ ba luật này.

### Quy tắc cộng
Đếm người thích trà hoặc cà phê. Nếu cộng hai nhóm, người thích cả hai bị đếm hai lần. Vậy phải trừ đi một lần:
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$

### Bốn cách đếm
1. **Quy tắc nhân**: 3 áo và 4 quần cho $3\cdot4=12$ bộ.
2. **Hoán vị**: xếp $n$ người vào $n$ ghế có $n!$ cách.
3. **Chỉnh hợp**: chọn $k$ trong $n$ và **có** thứ tự, như trao huy chương vàng, bạc, đồng.
4. **Tổ hợp**: chọn $k$ trong $n$, **không** kể thứ tự, như chọn nhóm trực nhật.

Tổ hợp bằng chỉnh hợp chia $k!$, vì mỗi nhóm $k$ người bị đếm $k!$ lần.

### Mẹo biến cố bù
Thấy chữ "ít nhất một", hãy nghĩ đến "không có cái nào". Tính cái bù thường nhanh hơn nhiều.
# Công thức
- **Đồng khả năng**: $P(A)=\dfrac{\text{số kết quả thuộc }A}{\text{số kết quả của }S}$.
  ~ Rút một viên bi trong túi mà không nhìn. Túi có bao nhiêu phần bi đỏ thì cơ hội ra đỏ bấy nhiêu.
  > \text{số kết quả thuộc }A | số viên bi đỏ
  > \text{số kết quả của }S | tất cả bi trong túi
  + a=3[0..10] n=10[10..20]
  = \frac{[[a]]}{[[n]]}=[[a/n]] | cơ hội ra bi đỏ
- **Bù**: $P(A')=1-P(A)$.
  ~ Khả năng mưa 30% thì khả năng không mưa là 70%. Hai chuyện đó chia nhau trọn 100%.
  > 1 | chắc chắn một trong hai
  > P(A) | chuyện $A$ xảy ra
  + p=0.3[0..1/0.05]
  = 1-[[p]]=[[1-p]] | chuyện $A$ không xảy ra
- **Cộng**: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
  ~ Lớp có người biết bơi, người biết đàn. Cộng hai danh sách thì ai biết cả hai bị đếm hai lần, phải trừ một lần.
  > P(A) | biết bơi
  > P(B) | biết đàn
  > P(A\cap B) | biết cả hai, bị đếm lặp
  + a=0.5[0.3..0.6/0.05] b=0.4[0.3..0.6/0.05] c=0.2[0..0.3/0.05]
  = [[a]]+[[b]]-[[c]]=[[a+b-c]] | biết ít nhất một thứ
  # -3.6..3.6 -2.2..2.2 bare: circle -0.9,0,1.6 @1; circle 0.9,0,1.6 @2; text -1.5,0,Math.round((a-c)*100)/100 @1; text 0,0,c @3; text 1.5,0,Math.round((b-c)*100)/100 @2
- **Chỉnh hợp**: $P^n_k=\dfrac{n!}{(n-k)!}$. Có thứ tự.
  ~ Trao huy chương vàng, bạc, đồng cho 8 người chạy. Người vàng có 8 cách, bạc còn 7, đồng còn 6. Đổi thứ tự là kết quả khác.
  > n! | xếp hạng tất cả mọi người
  > (n-k)! | bỏ thứ tự của người không có giải
  + n=8[3..12] k=3[0..3]
  = \frac{[[n]]!}{[[n-k]]!}=[[P(n,k)]] | cách trao
- **Tổ hợp**: $\dbinom nk=\dfrac{n!}{k!(n-k)!}$. Không thứ tự.
  ~ Chọn 3 bạn đi trực nhật trong 8 bạn. Chọn An rồi Bình hay Bình rồi An cũng là một nhóm, nên chia bớt số cách xếp.
  > n! | xếp hàng tất cả
  > k! | thứ tự trong nhóm được chọn không quan trọng
  > (n-k)! | thứ tự nhóm còn lại cũng không quan trọng
  + n=8[3..12] k=3[0..3]
  = \frac{[[P(n,k)]]}{[[k]]!}=[[C(n,k)]] | nhóm
# Ví dụ
**Đề.** Lô 50 linh kiện có 3 cái hỏng. Lấy ngẫu nhiên 6 cái. Xác suất có đúng 2 cái hỏng là bao nhiêu?

**Bước 1.** Mọi cách lấy: $\dbinom{50}{6}=15\,890\,700$.

**Bước 2.** Cách có đúng 2 hỏng: chọn 2 trong 3 cái hỏng, rồi 4 trong 47 cái tốt: $3\cdot178\,365=535\,095$.

**Bước 3.** Chia: $P=\dfrac{535\,095}{15\,890\,700}\approx0.034$.
# Ngoài đời
Vé số Vietlott 6/45: chọn 6 số trong 45. Có $\dbinom{45}{6}=8\,145\,060$ cách, nên một vé trúng độc đắc với xác suất khoảng 1 trên 8 triệu.
Mật khẩu 8 chữ thường có $26^8\approx2.1\cdot10^{11}$ khả năng. Thêm chữ hoa và chữ số thì thành $62^8\approx2.2\cdot10^{14}$, nhiều hơn khoảng một nghìn lần.
# Lỗi hay gặp
- Cộng xác suất mà quên trừ phần giao.
- Nhầm chỉnh hợp với tổ hợp. Hỏi: đổi thứ tự có thành kết quả khác không?
- Coi các kết quả là đồng khả năng khi chúng không phải. Tổng hai xúc xắc bằng 7 dễ ra hơn tổng bằng 2.
- Nhầm xung khắc với độc lập. Bài sau nói rõ.
# Câu hỏi
? 1 a=0.3|0.4|0.5 b=0.2|0.35|0.45 c=0.05|0.1|0.15
Cho $P(A)=[[a]]$, $P(B)=[[b]]$, $P(A\cap B)=[[c]]$. Tính $P(A\cup B)$.
= a+b-c
v: (a-c)+(b-c)+c
k: Phần giao bị đếm hai lần khi cộng, nên trừ đi một lần.
s: $[[a]]+[[b]]-[[c]]=[[a+b-c]]$.
? 1 n=6..12 k=2..4
Chọn một nhóm $[[k]]$ người từ $[[n]]$ người, không kể thứ tự. Có bao nhiêu cách?
= C(n,k)
v: fact(n)/fact(k)/fact(n-k)
k: Không kể thứ tự thì dùng tổ hợp $\dbinom nk=\dfrac{n!}{k!(n-k)!}$.
s: $\dbinom{[[n]]}{[[k]]}=\dfrac{[[P(n,k)]]}{[[fact(k)]]}=[[C(n,k)]]$.
? 1 n=6..12
Một giải chạy có $[[n]]$ người. Có bao nhiêu cách trao huy chương vàng, bạc, đồng?
= n*(n-1)*(n-2)
v: C(n,3)*fact(3)
k: Ba huy chương khác nhau, nên có thứ tự: dùng quy tắc nhân.
s: Vàng có $[[n]]$ cách, bạc $[[n-1]]$, đồng $[[n-2]]$. Tích là $[[P(n,3)]]$.
? 2 s=4..10
Tung hai xúc xắc cân đối. Xác suất tổng bằng $[[s]]$ là bao nhiêu?
= (6-abs(s-7))/36
v: sum(range(1,6).map(i=>range(1,6).filter(j=>i+j===s).length))/36
k: Có 36 cặp đồng khả năng. Đếm số cặp có tổng đúng yêu cầu.
s: Có $[[6-abs(s-7)]]$ cặp cho tổng $[[s]]$. Xác suất $\dfrac{[[6-abs(s-7)]]}{36}\approx[[(6-abs(s-7))/36]]$.
? 2 n=3..8
Tung đồng xu cân đối $[[n]]$ lần. Xác suất có ít nhất một lần ngửa là bao nhiêu?
= 1-0.5**n
v: S(k=>binom(k,n,0.5),1,n)
k: "Ít nhất một" là phần bù của "không có lần nào".
s: Toàn sấp có xác suất $\dfrac1{2^{[[n]]}}=[[0.5**n]]$. Phần bù: $[[1-0.5**n]]$.
? 2
$A$ và $B$ xung khắc, cả hai có xác suất dương. Câu nào đúng?
* $P(A\cup B)=P(A)+P(B)$
- $P(A\cap B)=P(A)P(B)$
- $P(A)+P(B)=1$
- $A$ và $B$ có thể cùng xảy ra
k: Xung khắc nghĩa là phần giao rỗng, nên $P(A\cap B)=0$.
s: Thay $P(A\cap B)=0$ vào quy tắc cộng. Tổng không bắt buộc bằng 1, vì có thể còn kết quả nằm ngoài cả hai.
? 3 N=20|30|40 K=3..6 n=3..5
Lô $[[N]]$ sản phẩm có $[[K]]$ cái hỏng. Lấy ngẫu nhiên $[[n]]$ cái. Xác suất có ít nhất một cái hỏng là bao nhiêu?
= 1-C(N-K,n)/C(N,n)
v: S(k=>hyper(k,N,K,n),1,n)
k: Tính phần bù: cả $n$ cái đều tốt. Số cách là tổ hợp vì không kể thứ tự.
s: Toàn tốt: $\dfrac{\binom{[[N-K]]}{[[n]]}}{\binom{[[N]]}{[[n]]}}=\dfrac{[[C(N-K,n)]]}{[[C(N,n)]]}\approx[[C(N-K,n)/C(N,n)]]$. Phần bù $\approx[[1-C(N-K,n)/C(N,n)]]$.
