# Giới hạn thi cuối kỳ – Big Data

> **Nguồn duy nhất dùng để soạn file này:**
>
> - `On_tap_Big_data_English_2026.pdf` – slide ôn tập của thầy, 101 trang (dưới đây gọi là **[PDF tr.N]**).
> - 8 bản ghi âm lời dặn của thầy, đánh số 1 → 8 theo thời gian (gọi là **[B1 mm:ss]** … **[B8 mm:ss]**, kèm mốc thời gian trong bản ghi).
>
> Mỗi ý bên dưới đều có trích nguồn. Câu nào không có trích nguồn thì không phải lời thầy, và được ghi rõ là *“ghi chú của người soạn”*.
> Bản ghi là bản chuyển giọng nói thành chữ nên có thể nghe nhầm vài chữ; khi thấy mâu thuẫn, hãy hỏi lại thầy.

---

## 1. Hình thức thi và cách tính điểm

| Mục | Nội dung | Nguồn |
|---|---|---|
| Thời gian | **90 phút** | [PDF tr.100], [B7 03:55] |
| Trắc nghiệm | **20 câu – 5 điểm**. Mỗi câu 4 lựa chọn, **chỉ đúng một** đáp án | [PDF tr.100], [B7 03:55] |
| Tự luận | **5 câu – 5 điểm**, mỗi câu 1 điểm | [PDF tr.100], [B7 03:55] |
| Tài liệu | ⚠️ **Hai nguồn nói khác nhau**: PDF ghi *“Allow using books, laptop, Internet”*. Trong lớp thầy nói về nguyên tắc thầy không giới hạn, nhưng **trường không cho dùng mạng**, nên **tài liệu giấy mang gì cũng được** | [PDF tr.100] ↔ [B7 03:55] |
| Điểm tổng kết | Thi cuối kỳ **50%** – Seminar **20%** – Mini-project (bài tập lớn) **30%** | [PDF tr.101] |

*Ghi chú của người soạn:* vì quy định về tài liệu mâu thuẫn, nên **chuẩn bị sẵn tài liệu giấy** và hỏi lại thầy xem có được mang laptop không.

### Dạng câu tự luận thầy đã báo trước
- **Chắc chắn có 1 câu về ứng dụng** của dữ liệu lớn trong một lĩnh vực (ví dụ Smart City, y tế). Có câu chỉ cần liệt kê và nói sơ qua; có câu hỏi sâu hơn: *cho một vấn đề, đề xuất lời giải* (ví dụ dùng Bloom filter, Clustering, Recommendation System…). Thầy cần **bài toán thực tế và giải pháp áp vào giải được gì**, không cần lời giải quá chi tiết. [B1 10:50]
- **Chắc chắn có 1 bài MapReduce** tương tự bài *tìm bạn chung*: “năm nào tôi cũng cho một cái bài tương tự như vậy”, “chắc chắn có một bài nha”, có thể khó hơn chút xíu. [B4 05:20], [B4 12:40]
- **Bloom filter:** “chắc chắn tôi có câu hỏi về cái đó”. Thầy sẽ hỏi ứng dụng thực tế và đánh giá hiệu quả ở chỗ nào. [B5 08:40], [B8 00:00]
- **Recommendation System:** “chắc chắn tôi sẽ cho cái ứng dụng này”, có thể ra dạng *cho một ứng dụng như thế này là một bài toán*. [B5 00:00], [B8 00:00]
- **Visualization:** “chắc chắn tôi cũng có cho câu hỏi” – trực quan hoá dữ liệu nhỏ và dữ liệu lớn **khác nhau chỗ nào**. [B7 02:50]
- PageRank và PPR: thầy hỏi **ứng dụng** của chúng. [B6 07:03]

> ❗ **Cảnh báo của thầy:** nếu đề yêu cầu cho ví dụ ứng dụng Bloom filter mà bạn đưa lại đúng ví dụ **Spam Mail** trong bài giảng thì **không có điểm** – phải cho ví dụ khác. [B5 13:30]

---

## 2. Phạm vi theo từng chương

Thứ tự chương dưới đây theo **PDF ôn tập** (khác với đề cương môn). Mỗi chương có 4 phần:

- **PDF ôn tập có:** những chủ đề xuất hiện trong slide ôn tập.
- **Thầy nhấn mạnh:** lời dặn trong bản ghi.
- **Thầy nói không hỏi sâu / không cần:** lời thầy, để biết chỗ nào chỉ cần nắm ý.
- **Có trong slide bài giảng nhưng KHÔNG có trong PDF ôn tập:** *ghi chú của người soạn* – độ ưu tiên thấp hơn, nhưng thầy chưa nói là bỏ.

### Ch1 – Introduction to Big Data *(đề cương: Chương 1)*
- **PDF ôn tập có:** Big Data là gì; **4V** [PDF tr.3]; ba góc nhìn triết học – kinh doanh – kỹ thuật [PDF tr.4–7]; **ứng dụng Big Data**: Smart city/village, Industry 4.0, Agriculture 4.0, các lĩnh vực giáo dục, môi trường, y tế, giao thông, an ninh, du lịch, an toàn thực phẩm, năng lượng…; kết hợp IoT + 5G + HPC + AI + Blockchain/3D printing/VR-AR [PDF tr.8].
- **Thầy nhấn mạnh:**
  - 4 chiều **Volume, Velocity, Variety, Veracity**. [B1 00:00]
  - Volume: không chỉ là dung lượng, mà còn là **số mẫu dữ liệu** – chạy giải thuật $n^2$, $n^3$ trên hàng tỷ mẫu là “tiêu”. [B1 00:22]
  - Velocity: **bài toán gốc là thời gian xử lý** khi dữ liệu đến (ví dụ ICU, xe đang chạy), tuỳ ứng dụng từ mili-giây đến giây; nhiều dữ liệu đến cùng lúc; phải cân bằng chất lượng dịch vụ và chi phí tài nguyên. [B1 01:32–04:01]
  - Variety: có cấu trúc / phi cấu trúc / multimedia → AI multimodal. [B1 08:35]
  - Veracity: dữ liệu thiếu (“lỗ chỗ”) hoặc **sai** (outlier phải loại). [B1 09:20]
  - Ví dụ ứng dụng thầy đưa: **Personalized Learning** (cá nhân hoá học tập) chính là bài toán **Recommendation System**. [B1 12:43]
- **Thầy nói không hỏi sâu / không cần:**
  - Ngay sau khi giảng xong 4V, thầy nói: *“Thôi cái này biết thôi chứ cũng không nhất thiết, tôi cũng không hỏi đâu… nguyên tắc của nó là dữ liệu lớn của mình là đi theo dạng thống kê nhiều hơn là logic.”* [B1 10:20]. *Ghi chú của người soạn:* bản ghi không rõ “cái này” là 4V hay slide “thống kê vs logic” (góc nhìn triết học) – đừng bỏ hẳn 4V.
  - Scaling, Cloud, Serverless, Cloud Native: “không có nói trong cái course này”. [B1 04:58]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** chữ V thứ 5 *Value*, chuỗi giá trị (value chain), nút thắt cổ chai.

### Ch2 – Finding similar items *(đề cương: Chương 3)*
- **PDF ôn tập có:** ví dụ tìm ảnh tương tự (vector đặc trưng 4k chiều, tìm láng giềng gần nhanh) [PDF tr.10]; 3 bước **Shingling → Min-Hashing → LSH** [PDF tr.11]; định nghĩa độ đo khoảng cách (4 tiên đề), Jaccard, Cosine, Euclid L2, L1/Manhattan [PDF tr.12]; shingles và băm shingle [PDF tr.13]; Min-Hashing: $\Pr[h(C_1)=h(C_2)] = sim$, ví dụ ma trận chữ ký [PDF tr.14]; **LSH** chia b băng × r hàng, $P = 1-(1-t^r)^b$, bảng với r = 5, b = 20 [PDF tr.15].
- **Thầy nhấn mạnh:**
  - Hai ý: một giải pháp cụ thể, và một **hướng giải vấn đề rộng hơn** – không cần giống 100%, giống 80–90% là giống; đối tượng → **vector đặc trưng** → đo khoảng cách tuỳ bài toán. [B1 14:15], [B2 00:00]
  - So từng cặp là $N^2$; Big Data muốn $\log N$, tốt nhất **O(1)** (không phụ thuộc số phần tử). [B2 00:40]
  - MinHash làm vector dài thành ngắn mà vẫn giữ độ tương đồng; **MinHash chỉ dùng cho Jaccard**, Euclid/Cosine có kỹ thuật khác; độ dài chữ ký thường khoảng 100. [B2 02:35], [B2 04:40]
  - **LSH giải quyết bài toán $N^2$**: chia band, hash từng band vào bucket; giống 100% trong band thì cùng bucket; chỉ cần một band trùng là ứng viên. Trong band là **AND**, giữa các band là **OR**. [B2 03:45–06:35]
  - Đường cong **S**: hai vùng lỗi **False Negative / False Positive**; có thể dời ngưỡng, đẩy S lên/xuống bằng nhiều hàm hash AND/OR. [B2 07:35–09:15]
  - Phải hiểu **các độ đo là gì, r là gì, b là số band** – “tôi sẽ hỏi vậy thôi”. [B2 10:15]
- **Thầy nói không hỏi sâu / không cần:**
  - Shingling “có thể quên đi” (bài rất cụ thể). [B2 02:02]
  - MinHash: “tôi cũng chả hỏi các anh chị tính tay đâu”. [B2 03:45]
  - Công thức LSH: “tôi sẽ không bao giờ hỏi các anh chị công thức này làm sao”, “tôi sẽ hỏi… cái này xài được ở đâu”. [B2 06:35], [B2 10:15]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** chi tiết họ $(d_1,d_2,p_1,p_2)$-sensitive, LSH cho Cosine (random hyperplanes) và Euclid (chiếu lên đường thẳng), các độ đo Haversine/Dice/Chebyshev/Hamming, kỹ thuật cho độ tương tự rất cao.

### Ch3 – Dimensionality reduction *(đề cương: Chương 4)*
- **PDF ôn tập có:** mục tiêu tìm các trục của dữ liệu [PDF tr.16]; **PCA**: PC1, PC2 [PDF tr.17]; **Power Iteration** $x_{k+1} = Mx_k/\|Mx_k\|$, $\lambda_1 = x^TMx$, $M^* = M - \lambda_1xx^T$ [PDF tr.18]; **SVD**: định nghĩa, tính chất, giảm chiều bằng cách đặt σ nhỏ nhất = 0 [PDF tr.19–23]; **CUR** [PDF tr.24–26]; so sánh **SVD & CUR** (thưa/dày, biểu đồ accuracy – space ratio – time) [PDF tr.27–28].
- ⚠️ **Hai nguồn khác nhau về U của CUR:** PDF ôn tập [tr.25] ghi $W^+ = YZ^+X^T$ và **$U = Y(Z^+)^2X^T$**; slide bài giảng Chương 4 ghi $U = W^+$. Thầy nói **không cần quan tâm cách chọn C, R và cách tính U** [B3 05:25]; nếu đề hỏi thì nên ghi theo PDF ôn tập và hỏi lại thầy.
- **Thầy nhấn mạnh:**
  - Bài toán tổng quát n chiều → k chiều; chọn đường chiếu **bảo toàn phân bố/khoảng cách** (đường ngang làm nhiều điểm trùng nhau là lựa chọn tệ). [B3 00:00–00:50]
  - SVD: tách $A = U\Sigma V^T$; bỏ thành phần ứng với giá trị đường chéo nhỏ; giữ khoảng 70–80% trọng số. [B3 01:30–03:50] *(Slide bài giảng Chương 4 ghi quy tắc giữ 80–90% “năng lượng” $\sum\sigma_i^2$.)*
  - CUR: lấy ngẫu nhiên cột/hàng **theo trọng số** (cột quan trọng xuất hiện nhiều hơn). [B3 03:50]
  - **SVD khác CUR chỗ nào** (nên quan tâm): SVD có U, V **đặc** và lớn, Σ thưa; CUR có C, R lấy từ A nên **thưa** (ví dụ ma trận gợi ý user × sản phẩm cực thưa) ⇒ CUR tính ít hơn, ít bộ nhớ hơn; SVD độ chính xác tăng nhanh hơn. “Trong thực chiến thì CUR sẽ tốt hơn SVD.” PCA là một giải pháp tốt. [B3 05:25–08:13]
  - Dữ liệu lớn phải chú ý **tiết kiệm tính toán, tiết kiệm lưu trữ**. [B3 07:03]
- **Thầy nói không hỏi sâu / không cần:**
  - PCA/SVD: “tôi sẽ cũng không hỏi các anh chị quá kỹ… ý tưởng thôi”. [B3 01:30]
  - Cách chọn C, R, U: “không cần quan tâm”. [B3 05:25]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** Autoencoder / sequence autoencoder, Isomap, ví dụ truy vấn concept space (có trong Quiz LMS và file BT.xlsx).

### Ch4 – Map-Reduce (Hadoop) & Spark *(đề cương: Chương 2)*
- **PDF ôn tập có:** ý tưởng **“Bring Computation to Data!”**, kiến trúc MapReduce & HDFS (namenode, jobtracker, tasktracker, datanode) [PDF tr.30]; ví dụ đếm xu [PDF tr.31]; `map`, `reduce`, `partition`, `combine` [PDF tr.32]; sơ đồ map → combine → partition → shuffle & sort → reduce [PDF tr.33]; word count [PDF tr.34]; **bài tìm bạn chung** (Problem 3) – đề, Mapper/Reducer, ví dụ đầy đủ [PDF tr.35–37].
- **Thầy nhấn mạnh:**
  - Map: từ dữ liệu tạo ra dữ liệu (key-value); Reduce: từ dữ liệu tính ra kết quả; **cùng key thì kéo về cùng một hàm Reduce**. [B4 00:00]
  - Khi giải bài MapReduce phải **nghĩ hàm Reduce trước** (cần input gì cho Reduce), rồi mới thiết kế Map tạo ra đúng dữ liệu đó. [B4 01:00–04:45]
  - **Bài bạn chung**: key là cặp đã sắp thứ tự (AB), value là danh sách bạn; Reduce lấy **giao**. Lỗi hay gặp: quên rằng phải **cùng key** mới kéo về cùng Reduce. [B4 05:20–12:40]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** chi tiết HDFS (replica, NameNode/DataNode), các mẫu combiner (trung bình, in-mapper combining), top-K, các bài max nhiệt độ / độ dài từ / chỉ mục, toàn bộ phần **Spark** (RDD, transformation/action, lineage). *Ghi chú của người soạn:* PDF ôn tập không có slide Spark nào; nhưng ở bản ghi 5, khi nói về Data streaming, thầy dặn “xem lại ý nghĩa của Kafka với Spark” [B5 04:22].

### Ch5 – Recommender systems *(đề cương: Chương 7)*
- **PDF ôn tập có:** mô hình utility matrix [PDF tr.38]; 3 vấn đề chính [PDF tr.39]; ma trận thưa, **cold start**, 3 hướng content-based / collaborative / latent factor [PDF tr.40]; **content-based** – ý tưởng, ưu, nhược [PDF tr.41–43]; **collaborative filtering** – tìm user tương tự (Jaccard, cosine, Pearson), dự đoán rating, item-item, ví dụ $r_{1,5} = 2{,}6$, common practice với baseline $b_{xi} = \mu + b_x + b_i$, item-item vs user-user, ưu/nhược [PDF tr.44–51].
- **Thầy nhấn mạnh:**
  - Hai nguyên tắc Content-based và Collaborative Filtering (bản ghi: *“Content-based, rồi Item-based đúng không? Hay là cái Collaborative Filtering”*); “về coi kỹ lại những giải pháp này”. **Chắc chắn có câu ứng dụng** – bài toán rất hot, công nghiệp ở đâu cũng cần. [B5 00:00]
  - Nắm điểm chính: *“Content-based hay Item-based khác gì Collaborative?”*; **cold start là gì**. [B5 00:00] *(Ghi chú của người soạn: trong slide, item-item là một biến thể của collaborative filtering.)*
  - Ví dụ: Personalized Learning = Recommendation System. [B1 12:43]
- **Thầy nói không hỏi sâu / không cần:** “Không cần đi quá sâu vào từng công thức này”. [B5 00:00]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** TF-IDF chi tiết, đánh giá (RMSE, Spearman…), interpolation weights, latent factor model chi tiết (regularization, SGD), Netflix Prize.

### Ch6 – Clustering *(đề cương: Chương 8)*
- **PDF ôn tập có:** định nghĩa phân cụm [PDF tr.52]; Cosine / Jaccard / Euclid cho tài liệu [PDF tr.53]; hierarchical (agglomerative/divisive) và point assignment [PDF tr.54]; 3 câu hỏi của hierarchical, trường hợp Euclidean (centroid) và non-Euclidean (clustroid, single-link, cohesion) [PDF tr.55–58]; khi nào dừng [PDF tr.59]; **K-means** [PDF tr.60]; chọn k [PDF tr.61].
- **Thầy nhấn mạnh:** “Clustering cũng là một bài quan trọng… đặt nặng vào phần **K-means**”: chấm điểm seed (tâm) → gán điểm vào tâm gần nhất → tính lại tâm → gom lại, cho tới khi lần trước và lần sau gần giống nhau thì dừng. [B5 01:12]; K-means cũng là một phương pháp **lặp** giống power iteration. [B6 05:22]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** BFR, CURE, silhouette, bisecting K-means, các độ đo cho biến nhị phân/nominal/ordinal/hỗn hợp, phân cụm phân tán, deep clustering. *(Quiz LMS chương 8 có hỏi BFR/CURE.)*

### Ch7 – Data streaming *(đề cương: Chương 5)*
- **PDF ôn tập có:** mô hình xử lý luồng (ad-hoc / standing queries, bộ nhớ làm việc giới hạn) [PDF tr.62]; **kiến trúc** collection → message queuing (**Kafka**) → analysis (**Spark**) → in-memory store → data access; ThingsBoard [PDF tr.63–64]; các bài toán trên luồng: sampling, truy vấn trên cửa sổ trượt [PDF tr.65]; **sampling** tỉ lệ cố định (vì sao lấy mẫu ngây thơ sai, lấy mẫu theo user bằng hàm băm, lời giải tổng quát a/b) và **reservoir sampling** [PDF tr.66–71]; **Bloom filter** – bài lọc email, cấu trúc, phân tích phi tiêu, công thức tổng quát (S có m phần tử, n bit, k hàm), ví dụ 0,1175 [PDF tr.72–78].
- **Thầy nhấn mạnh:**
  - Ứng dụng rất rộng. **Vì sao không truyền dữ liệu trực tiếp từ nguồn đến ứng dụng?** Truyền thẳng là point-to-point (1-1); mình cần **N-to-N** ⇒ cần **Broker / Message Queue**; thêm tầng vì sensor truyền tốn kém, cần gom lại; chia sẻ **dữ liệu đã xử lý** chứ không phải dữ liệu thô (tầng tiền xử lý). [B5 02:23]
  - “Xem lại ý nghĩa của **Kafka** với **Spark**.” [B5 04:22]
  - Phần **giải thuật** rất quan trọng: ý tưởng **cấu trúc dữ liệu xác suất** – từ tập D lớn → tập d nhỏ, áp $f'$ cho kết quả tương đương; đa phần dùng **hashing**. Hai lớp: (1) **Sampling** – **Reservoir Sampling** (kích thước mẫu cố định, phân bố giống nhau); (2) kỹ thuật dựa trên hashing. [B5 05:05–07:03]
  - **Bloom filter** (chắc chắn có câu): bài toán x có thuộc tập không; duyệt là O(n), cây là O(log n), Bloom là **O(1)**; có **False Positive** (không có false negative); giảm FP bằng **tăng kích thước mảng** và **dùng nhiều hàm hash**; có công thức FP theo số hàm hash và kích thước mảng. [B5 08:40–13:30] *(Lưu ý ký hiệu: trên lớp thầy gọi kích thước mảng là **m**; slide và PDF ôn tập [tr.77] gọi kích thước mảng là **n**, số phần tử của S là **m**.)*
  - Ứng dụng thầy đưa: Spam Mail (ví dụ kinh điển – **không dùng lại**); **Blacklist ngân hàng** (chia sẻ danh sách nợ xấu qua số CCCD mà không lộ danh tính); **Whitelist** (thành viên đã đóng tiền) – “chia sẻ dữ liệu mà không lộ dữ liệu”. Vấn đề mở: **không xoá được phần tử** bằng cách đặt bit về 0; dùng bộ đếm số nguyên thì tốn bộ nhớ hơn nhiều. [B5 13:30–17:20]
- **Thầy nói không hỏi sâu / không cần:**
  - ThingsBoard “có thể tạm thời bỏ qua”. [B5 04:22]
  - Count-Min Sketch, HyperLogLog: “đọc qua cho biết thôi”, cho ví dụ thầy sẽ hỏi Bloom filter. [B5 17:20]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** chi tiết delivery semantics, các mẫu ingestion, stream time / event time, sliding/tumbling window, Flajolet–Martin, Edge/Fog/Cloud.

### Ch8 – PageRank *(đề cương: Chương 6)*
- **PDF ôn tập có:** liên kết là phiếu bầu [PDF tr.79]; random surfer, vector riêng chính [PDF tr.80]; **flow model** kèm ví dụ truyền năng lượng [PDF tr.81]; ma trận stochastic M [PDF tr.82]; dạng vector riêng [PDF tr.83]; **power iteration**, điều kiện dừng $|r^{(t+1)} - r^{(t)}|_1 < \varepsilon$, ~50 vòng [PDF tr.84]; **dead ends, spider traps** [PDF tr.85]; **teleport** β = 0,8–0,9 [PDF tr.86]; **Google matrix** [PDF tr.87].
- **Thầy nhấn mạnh:**
  - Mỗi nút chia đều năng lượng cho các out-link, lặp $x_0 \to x_1 \to \dots$ (**Power Iteration** – phương pháp lặp giải gần đúng). [B6 00:46–03:55]
  - **Điều kiện hội tụ:** không dùng được $|x_k - x^*| < \varepsilon$ vì không biết $x^*$; dùng **$|x_k - x_{k+1}| < \varepsilon$** – lặp thêm không cải thiện nữa thì dừng. [B6 03:55]
  - Ý tưởng lặp này có trong K-means, huấn luyện Machine Learning/Deep Learning; giải bài toán dữ liệu lớn “quy lại chỉ có một hai hướng” (lặp; cấu trúc dữ liệu xác suất). [B6 05:22]
  - **Chú ý Dead End và Spider Trap** – có thể hỏi “ra cái bẫy”. [B6 07:03]
  - Sẽ hỏi **ứng dụng của PageRank**. [B6 07:03]
- **Thầy nói không hỏi sâu / không cần:** “Bài này thì tôi cũng không hỏi sâu đâu”. [B6 07:03]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** tính PageRank quy mô lớn (sparse matrix, block-based, block-stripe), Topic-specific/TrustRank.

### Ch9 – Graph computing *(đề cương: Chương 9)*
- **PDF ôn tập có:** tìm cụm liên kết dày [PDF tr.88]; ý tưởng seed node + **Personalized PageRank** [PDF tr.89–90]; **conductance**, vol(A) [PDF tr.91]; **sweep** [PDF tr.92–93]; tính PPR, **Approximate PPR (PageRank-Nibble)**, lazy random walk, residual, **push** [PDF tr.94–97]; ε càng nhỏ thì random walk lan càng xa [PDF tr.98].
- **Thầy nhấn mạnh:**
  - **PPR khác PageRank ở chỗ nào:** PageRank mỗi bước dùng **tất cả** nút và cạnh (ma trận M) nên nặng; PPR **chỉ tính những nút có năng lượng** (khác 0) và hàng xóm của chúng ⇒ nhanh hơn rất nhiều. [B7 00:00–01:25]
  - Nguyên tắc Big Data: **không đụng tới toàn bộ dữ liệu nếu không cần**. [B7 01:25]
  - Ai nghĩ ra được **ứng dụng** của PPR thì hay. [B7 01:25], [B6 07:03]
- **Thầy nói không hỏi sâu / không cần:** “không kỳ vọng các anh chị hiểu quá sâu”, “không đặt các anh chị vào tâm thế là phải hiểu nó hết”. [B7 01:25]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** modularity, configuration model, k-NN graph, NN-Descent.

### Ch10 – Big data visualization & Review *(đề cương: Chương 10)*
- **PDF ôn tập có:** 6 kỹ thuật – (1) Pixel Oriented Visualization, (2) Aggregation & Level of Details (LOD), (3) Distortion, (4) Clutter Reduction, (5) Query based Visualization, (6) **Parallel Computing via GPU or GPGPU** [PDF tr.99]. *(Phần chữ của slide bài giảng Chương 10 không nhắc tới GPU; mục 6 chỉ thấy trong PDF ôn tập.)*
- **Thầy nhấn mạnh:** chắc chắn có câu hỏi **trực quan hoá dữ liệu nhỏ và dữ liệu lớn khác nhau chỗ nào**. Visualize không phải vẽ hình cho đẹp: phải cho người dùng **tương tác** (interactive), thực hiện **query**, xử lý dữ liệu; **không visualize dữ liệu thô**, chỉ visualize dữ liệu **đã xử lý/tổng hợp**. [B7 02:50]
- **Có trong slide bài giảng nhưng không có trong PDF ôn tập:** nguyên tắc Tufte (Lie Factor, data-ink ratio, chartjunk), lý do trực quan hoá, thách thức (số pixel), công cụ.

---

## 3. Seminar và Bài tập lớn (Mini-project)

| | Seminar (20%) | Bài tập lớn / Mini-project (30%) |
|---|---|---|
| Nộp | **Slide** + **video** thuyết trình (gửi link) | **Report** (không cần dài) + **slide** + **bài trình bày** (gửi link) |
| Document | Không cần; tài liệu tham khảo ghi ở **reference** cuối slide | Report |
| Link nộp | Hai link **khác nhau** cho Seminar và Bài tập lớn | |
| Source code | Không cần upload lên chỗ nộp; để trên **GitHub**, ghi link (video, source code) trong một trang của slide | |

Nguồn: [B8 00:27–02:23]; tỉ lệ điểm [PDF tr.101].

Thầy nói nếu nhóm nào thiếu, thầy sẽ hỏi lại; theo kinh nghiệm, sinh viên thường lấy điểm Seminar và Bài tập lớn tốt hơn điểm thi, nên cố gắng làm bài tập lớn cho tốt. [B8 02:23]

---

## 4. Tóm tắt ưu tiên ôn tập *(ghi chú của người soạn, tổng hợp từ các mục trên)*

1. **Chắc chắn có trong tự luận:**
   - Ứng dụng Big Data trong một lĩnh vực + đề xuất giải pháp.
   - Bài MapReduce kiểu tìm bạn chung.
   - Bloom filter: ví dụ ứng dụng **khác Spam Mail** và đánh giá hiệu quả.
   - Ứng dụng Recommendation System.
   - Trực quan hoá dữ liệu nhỏ khác dữ liệu lớn.
2. **Nắm vững ý tưởng (không cần tính tay công thức):**
   - LSH: AND/OR, r, b, đường cong S, FP/FN.
   - SVD khác CUR.
   - Content-based khác Collaborative filtering; cold start.
   - K-means.
   - Vì sao cần broker; ý nghĩa của Kafka và Spark; Reservoir sampling.
   - Power iteration và điều kiện dừng; Dead end, Spider trap; teleport.
   - PPR khác PageRank.
3. **Đọc cho biết:**
   - Count-Min Sketch, HyperLogLog.
   - Phần nằm trong slide bài giảng nhưng không có trong PDF ôn tập.
