-- Migration 0022: Remove board game / empty / duplicate listings and curate 16 rich cross-disciplinary MVP documents

DELETE FROM public.know_inherit_listings WHERE title ILIKE '%board game%' OR title ILIKE '%bản vẽ mới%' OR title = 'Trang 2' OR pages IS NULL OR jsonb_typeof(pages) != 'array' OR jsonb_array_length(pages) = 0;

DELETE FROM public.know_inherit_listings WHERE id NOT IN (
  '00000000-0000-4000-8000-000000000101',
  '00000000-0000-4000-8000-000000000102',
  '00000000-0000-4000-8000-000000000103',
  '00000000-0000-4000-8000-000000000104',
  '00000000-0000-4000-8000-000000000105',
  '00000000-0000-4000-8000-000000000106',
  '00000000-0000-4000-8000-000000000107',
  '00000000-0000-4000-8000-000000000108',
  '00000000-0000-4000-8000-000000000109',
  '00000000-0000-4000-8000-000000000110',
  '00000000-0000-4000-8000-000000000111',
  '00000000-0000-4000-8000-000000000112',
  '00000000-0000-4000-8000-000000000113',
  '00000000-0000-4000-8000-000000000114',
  '00000000-0000-4000-8000-000000000115',
  '00000000-0000-4000-8000-000000000116'
) AND title IN (
  'Giải tích toán học — Đạo hàm, Tích phân & Giới hạn',
  'Đại số tuyến tính — Không gian vectơ & Ma trận',
  'Cấu trúc dữ liệu & Giải thuật — Từ Big-O đến Đồ thị',
  'Lý thuyết xác suất, Phân phối chuẩn & Thống kê suy luận',
  'Kinh tế học vi mô — Cung cầu & Cân bằng thị trường',
  'Cơ học cổ điển — Ba định luật Newton & Bảo toàn năng lượng',
  'Nhập môn Học máy & Mạng Nơ-ron Sâu (Machine Learning)',
  'Kiến trúc Phần mềm, Design Patterns & Nguyên lý SOLID',
  'Phát triển Web Hiện đại với React, TypeScript & Next.js',
  'Hệ điều hành & Mạng máy tính — Tiến trình, Bộ nhớ & TCP/IP',
  'Thiết kế Cơ sở dữ liệu Quan hệ, Chuẩn hóa 3NF & Tối ưu SQL',
  'Cẩm nang Ngữ pháp & Viết Học thuật IELTS Academic (Band 7.5+)',
  'Đề Thi Thử Toán Cao Cấp: Giải Tích & Đại Số Tuyến Tính',
  'Đề Thi Thử Học Máy & Đánh Giá Mô Hình AI (ML Basics)',
  'Đề Thi Trắc Nghiệm Hệ Điều Hành, Mạng & Cơ Sở Dữ Liệu',
  'Đề Thi Trắc Nghiệm Pháp Luật Đại Cương & Sở Hữu Trí Tuệ'
);

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000101',
  NULL,
  'TS. Nguyễn Minh Tuấn (ĐH Bách Khoa)',
  'Giải tích toán học — Đạo hàm, Tích phân & Giới hạn',
  'Hệ thống kiến thức giải tích hàm một biến và nhiều biến: giới hạn, liên tục, đạo hàm, tích phân Riemann và chuỗi Taylor.',
  'Toán học',
  'book',
  'B',
  15,
  88,
  'Chương 1: Giới hạn dãy số & Hàm số liên tục. Chương 2: Đạo hàm, vi phân và quy tắc L’Hôpital. Chương 3: Tích phân xác định và ứng dụng hình học.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000101',
  '[{"pageNumber":1,"title":"Chương 1: Giới hạn & Hàm số liên tục","text":"## 1.1 Khái niệm Giới hạn hàm số\nCho hàm số $f(x)$ xác định trên một lân cận của điểm $x_0$ (có thể trừ tại $x_0$). Ta nói $\\lim_{x \\to x_0} f(x) = L$ nếu với mọi $\\varepsilon > 0$, tồn tại $\\delta > 0$ sao cho:\n$$0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon$$\n\nCác giới hạn cơ bản cần ghi nhớ:\n• $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$\n• $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e \\approx 2.71828$\n• $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$ và $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$\n\nHàm số $f(x)$ liên tục tại $x_0$ khi và chỉ khi $\\lim_{x \\to x_0} f(x) = f(x_0)$. Định lý giá trị trung gian (Bolzano-Cauchy): nếu $f$ liên tục trên $[a, b]$ và $f(a)f(b) < 0$ thì tồn tại ít nhất một nghiệm $c \\in (a, b)$ sao cho $f(c) = 0$."},{"pageNumber":2,"title":"Chương 2: Đạo hàm, Vi phân & Khai triển Taylor","text":"## 2.1 Định nghĩa Đạo hàm & Ý nghĩa Hình học\nĐạo hàm tại $x_0$ đo tốc độ biến thiên tức thời của hàm số và là hệ số góc tiếp tuyến tại $(x_0, f(x_0))$:\n$$f''(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$$\n\n## 2.2 Quy tắc L’Hôpital & Công thức Taylor\n• Khi gặp dạng vô định $\\frac{0}{0}$ hoặc $\\frac{\\infty}{\\infty}$: $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f''(x)}{g''(x)}$ (nếu giới hạn vế phải tồn tại).\n• Khai triển Maclaurin bậc $n$ quanh $0$:\n$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$$\nVí dụ: $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + o(x^3)$, giúp xấp xỉ nhanh giá trị hàm số và đánh giá giới hạn phức tạp."},{"pageNumber":3,"title":"Chương 3: Tích phân & Định lý Cơ bản của Vi tích phân","text":"## 3.1 Định lý Newton-Leibniz\nNếu $f(x)$ liên tục trên $[a, b]$ và $F(x)$ là một nguyên hàm của $f(x)$ ($F''(x) = f(x)$), thì:\n$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$\n\nHai phương pháp tính tích phân trọng tâm:\n• **Đổi biến số:** Đặt $u = g(x) \\implies du = g''(x)\\,dx$, đổi cận tương ứng.\n• **Tích phân từng phần:** $\\int u\\,dv = uv - \\int v\\,du$ (ưu tiên đặt $u$ theo thứ tự Logarit – Đa thức – Lượng giác – Mũ).\n\nỨng dụng thực tế: Tính diện tích hình phẳng $S = \\int_a^b |f(x) - g(x)|\\,dx$, thể tích vật thể tròn xoay $V = \\pi \\int_a^b [f(x)]^2\\,dx$ và độ dài cung đường cong."},{"pageNumber":4,"title":"Chương 4: Chuỗi số & Tiêu chuẩn Hội tụ","text":"## 4.1 Chuỗi số dương & Các tiêu chuẩn kiểm tra\nChuỗi $\\sum_{n=1}^{\\infty} u_n$ hội tụ chỉ khi dãy tổng riêng $S_N = \\sum_{n=1}^N u_n$ có giới hạn hữu hạn. Điều kiện cần để hội tụ là $\\lim_{n \\to \\infty} u_n = 0$.\n\nCác tiêu chuẩn phổ biến cho chuỗi số dương ($u_n > 0$):\n• **Tiêu chuẩn D’Alembert (Tỉ số):** Xét $D = \\lim_{n \\to \\infty} \\frac{u_{n+1}}{u_n}$. Nếu $D < 1$ chuỗi hội tụ; $D > 1$ chuỗi phân kỳ.\n• **Tiêu chuẩn Cauchy (Căn số):** Xét $C = \\lim_{n \\to \\infty} \\sqrt[n]{u_n}$. Nếu $C < 1$ hội tụ; $C > 1$ phân kỳ.\n• **Chuỗi Riemann:** $\\sum_{n=1}^\\infty \\frac{1}{n^\\alpha}$ hội tụ khi $\\alpha > 1$ và phân kỳ khi $\\alpha \\le 1$."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000102',
  NULL,
  'PGS. Lê Hoàng (Khoa Toán - Tin)',
  'Đại số tuyến tính — Không gian vectơ & Ma trận',
  'Không gian vectơ, ánh xạ tuyến tính, định thức, trị riêng và phân rã SVD ứng dụng trực tiếp trong AI và Đồ họa 3D.',
  'Toán học',
  'book',
  'A',
  30,
  93,
  'Chương 1: Hệ phương trình tuyến tính & Phép khử Gauss. Chương 2: Không gian vectơ & Cơ sở. Chương 3: Trị riêng, vectơ riêng & Chéo hóa ma trận.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000102',
  '[{"pageNumber":1,"title":"Chương 1: Ma trận & Phép khử Gauss","text":"## 1.1 Hệ phương trình tuyến tính $Ax = b$\nMọi hệ $m$ phương trình tuyến tính $n$ ẩn đều viết gọn dưới dạng ma trận $Ax = b$ với $A \\in \\mathbb{R}^{m \\times n}$.\nBa phép biến đổi sơ cấp trên dòng bảo toàn tập nghiệm:\n• Hoán vị hai dòng ($R_i \\leftrightarrow R_j$).\n• Nhân một dòng với hằng số khác 0 ($R_i \\leftarrow c R_i, c \\ne 0$).\n• Cộng bội của một dòng vào dòng khác ($R_i \\leftarrow R_i + c R_j$).\n\nĐịnh lý Kronecker-Capelli: Hệ $Ax = b$ có nghiệm khi và chỉ khi $\\text{rank}(A) = \\text{rank}([A|b])$. Nếu $\\text{rank}(A) = n$ (số ẩn), nghiệm là duy nhất."},{"pageNumber":2,"title":"Chương 2: Không gian vectơ & Độc lập tuyến tính","text":"## 2.1 Tổ hợp tuyến tính & Số chiều (Dimension)\nTập vectơ ${v_1, v_2, \\dots, v_k}$ gọi là độc lập tuyến tính nếu phương trình:\n$$c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = 0$$\nchỉ có duy nhất nghiệm tầm thường $c_1 = c_2 = \\dots = c_k = 0$.\n\nMột hệ vừa độc lập tuyến tính vừa sinh ra toàn bộ không gian $V$ được gọi là một **cơ sở (Basis)** của $V$. Số phần tử của một cơ sở bất kỳ là số chiều $\\dim(V)$. Định lý hạng-không (Rank-Nullity):\n$$\\text{rank}(A) + \\dim(\\ker A) = n$$"},{"pageNumber":3,"title":"Chương 3: Định thức & Ma trận nghịch đảo","text":"## 3.1 Tính chất của Định thức $\\det(A)$\nCho ma trận vuông $A \\in \\mathbb{R}^{n \\times n}$. Các mệnh đề sau tương đương nhau:\n• $A$ khả nghịch (tồn tại $A^{-1}$ sao cho $AA^{-1} = I_n$).\n• $\\det(A) \\ne 0$.\n• $\\text{rank}(A) = n$.\n• Các cột (và các hàng) của $A$ độc lập tuyến tính.\n• $0$ không phải là giá trị riêng của $A$.\n\nQuy tắc nhân định thức: $\\det(AB) = \\det(A)\\det(B)$ và $\\det(A^{-1}) = \\frac{1}{\\det(A)}$."},{"pageNumber":4,"title":"Chương 4: Trị riêng, Vectơ riêng & Chéo hóa","text":"## 4.1 Đa thức đặc trưng\nSố vô hướng $\\lambda$ là giá trị riêng của $A$ và $v \\ne 0$ là vectơ riêng tương ứng nếu:\n$$Av = \\lambda v \\iff (A - \\lambda I)v = 0$$\nCác giá trị riêng là nghiệm của phương trình đặc trưng $\\det(A - \\lambda I) = 0$.\n\nNếu $A$ có đủ $n$ vectơ riêng độc lập tuyến tính lập thành ma trận $P$, ta có thể chéo hóa: $A = P D P^{-1}$ với $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$, giúp tính lũy thừa $A^k = P D^k P^{-1}$ cực nhanh trong chuỗi Markov và giải hệ vi phân."},{"pageNumber":5,"title":"Chương 5: Phân rã SVD & Ứng dụng PCA","text":"## 5.1 Phân rã Giá trị Suy biến (SVD)\nMọi ma trận thực $A \\in \\mathbb{R}^{m \\times n}$ hạng $r$ đều phân tích được thành:\n$$A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T$$\nTrong đó $U, V$ là các ma trận trực giao ($U^T U = I, V^T V = I$) và $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r > 0$ là các giá trị suy biến.\nĐịnh lý Eckart-Young khẳng định $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$ là xấp xỉ hạng $k$ tốt nhất theo chuẩn Frobenius — nền tảng của nén ảnh và giảm chiều dữ liệu PCA."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000103',
  NULL,
  'ThS. Phạm Quốc Bảo',
  'Cấu trúc dữ liệu & Giải thuật — Từ Big-O đến Đồ thị',
  'Phân tích độ phức tạp Big-O, danh sách liên kết, cây cân bằng AVL/BST, bảng băm, quy hoạch động và thuật toán đồ thị Dijkstra/BFS/DFS.',
  'Khoa học máy tính',
  'book',
  'A',
  30,
  94,
  'Chương 1: Đánh giá độ phức tạp thuật toán. Chương 2: Cây tìm kiếm nhị phân & Heap. Chương 3: Đồ thị BFS, DFS, Dijkstra & Quy hoạch động.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000103',
  '[{"pageNumber":1,"title":"Chương 1: Độ phức tạp Thuật toán & Cấu trúc Tuyến tính","text":"## 1.1 Ký pháp tiệm cận Big-O\nThứ tự tăng trưởng phổ biến từ tối ưu nhất đến chậm nhất:\n$$O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n) < O(n!)$$\n\nSo sánh Array và Linked List:\n• **Mảng động (Dynamic Array):** Truy cập ngẫu nhiên $O(1)$, thêm cuối trung bình $O(1)$, chèn/xóa giữa $O(n)$.\n• **Danh sách liên kết (Linked List):** Chèn/xóa tại con trỏ biết trước $O(1)$, tìm kiếm tuần tự $O(n)$.\n• **Stack (LIFO) & Queue (FIFO):** Nền tảng của đệ quy hệ thống, phân tích biểu thức và duyệt theo chiều rộng."},{"pageNumber":2,"title":"Chương 2: Cây Nhị Phân, Heap & Bảng Băm","text":"## 2.1 Binary Search Tree (BST) & AVL\nTrong BST, mọi khóa ở cây con trái đều nhỏ hơn nút gốc và cây con phải lớn hơn nút gốc. Độ phức tạp tìm kiếm là $O(h)$ với $h$ là chiều cao cây. Cây tự cân bằng (AVL / Red-Black) đảm bảo $h = O(\\log n)$ mọi lúc.\n\n## 2.2 Priority Queue (Min-Heap / Max-Heap)\nCây nhị phân hoàn chỉnh lưu bằng mảng: nút cha $i$ có con tại $2i+1$ và $2i+2$. Lấy phần tử nhỏ nhất $O(1)$, thêm/xóa $O(\\log n)$.\n\n## 2.3 Bảng băm (Hash Table)\nÁnh xạ khóa qua hàm băm $h(k) \\bmod m$. Xử lý đụng độ bằng Chaining hoặc Open Addressing, đạt tra cứu trung bình $O(1)$."},{"pageNumber":3,"title":"Chương 3: Thuật toán Đồ thị (BFS, DFS, Dijkstra)","text":"## 3.1 Duyệt Đồ thị\n• **BFS (Breadth-First Search):** Dùng Queue, tìm đường đi ngắn nhất trên đồ thị không trọng số trong $O(V + E)$.\n• **DFS (Depth-First Search):** Dùng Stack/Đệ quy, ứng dụng phát hiện chu trình, sắp xếp tô-pô (Topological Sort) và tìm thành phần liên thông mạnh.\n\n## 3.2 Đường đi ngắn nhất & Cây khung nhỏ nhất\n• **Dijkstra:** Tìm đường đi ngắn nhất từ một đỉnh với trọng số không âm, độ phức tạp $O((V + E)\\log V)$ khi dùng Min-Heap.\n• **Kruskal & Prim:** Tìm cây khung nhỏ nhất (MST) bằng thuật toán tham lam và Union-Find (DSU)."},{"pageNumber":4,"title":"Chương 4: Chia để trị & Quy hoạch động (DP)","text":"## 4.1 Định lý Thợ (Master Theorem)\nVới hệ thức $T(n) = aT(n/b) + f(n)$: Merge Sort và Quick Sort trung bình đạt $O(n \\log n)$. Tìm kiếm nhị phân đạt $O(\\log n)$.\n\n## 4.2 Quy hoạch động (Dynamic Programming)\nÁp dụng khi bài toán có hai tính chất: **cấu trúc con tối ưu** và **bài toán con gối nhau**.\nCác bài toán kinh điển: Balo 0/1 (0/1 Knapsack), Dãy con tăng dài nhất (LIS $O(n \\log n)$), Xâu con chung dài nhất (LCS $O(mn)$)."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000104',
  NULL,
  'ThS. Trần Minh Đức',
  'Lý thuyết xác suất, Phân phối chuẩn & Thống kê suy luận',
  'Không gian xác suất, định lý Bayes, các phân phối rời rạc/liên tục (Binomial, Poisson, Gaussian) và kiểm định giả thuyết thống kê.',
  'Khoa học dữ liệu',
  'book',
  'B',
  15,
  90,
  'Chương 1: Xác suất có điều kiện & Định lý Bayes. Chương 2: Biến ngẫu nhiên & Kỳ vọng/Phương sai. Chương 3: Kiểm định giả thuyết & p-value.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000104',
  '[{"pageNumber":1,"title":"Chương 1: Không gian xác suất & Định lý Bayes","text":"## 1.1 Tiên đề Kolmogorov & Xác suất có điều kiện\nXác suất xảy ra biến cố $A$ khi biết biến cố $B$ đã xảy ra ($P(B) > 0$):\n$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$\nHai biến cố $A, B$ độc lập khi $P(A \\cap B) = P(A)P(B)$.\n\n## 1.2 Định lý Bayes\n$$P(H \\mid E) = \\frac{P(E \\mid H) \\cdot P(H)}{P(E)}$$\nTrong đó $P(H)$ là xác suất tiên nghiệm (Prior), $P(E \\mid H)$ là khả năng hợp lý (Likelihood), và $P(H \\mid E)$ là xác suất hậu nghiệm (Posterior) — nền tảng của bộ lọc thư rác Naive Bayes và suy luận Bayes."},{"pageNumber":2,"title":"Chương 2: Biến ngẫu nhiên, Kỳ vọng & Phương sai","text":"## 2.1 Các tham số đặc trưng\nVới biến ngẫu nhiên liên tục có hàm mật độ $f(x)$:\n• **Kỳ vọng:** $E[X] = \\mu = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$\n• **Phương sai:** $\\text{Var}(X) = \\sigma^2 = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$\n• **Độ lệch chuẩn:** $\\sigma = \\sqrt{\\text{Var}(X)}$\n\nTính chất tuyến tính của kỳ vọng: $E[aX + bY] = aE[X] + bE[Y]$ luôn đúng ngay cả khi $X$ và $Y$ không độc lập."},{"pageNumber":3,"title":"Chương 3: Các Phân phối Xác suất Trọng yếu","text":"## 3.1 Phân phối Rời rạc\n• **Nhị thức $B(n, p)$:** Số lần thành công trong $n$ phép thử Bernoulli độc lập, $E[X] = np$, $\\text{Var}(X) = np(1-p)$.\n• **Poisson $\\text{Pois}(\\lambda)$:** Mô hình hóa số sự kiện xảy ra trong một khoảng thời gian cố định, $E[X] = \\text{Var}(X) = \\lambda$.\n\n## 3.2 Phân phối Chuẩn (Gaussian) $\\mathcal{N}(\\mu, \\sigma^2)$\nHàm mật độ hình chuông đối xứng qua $\\mu$. Quy tắc 68–95–99.7: khoảng $68.2\\%$ dữ liệu nằm trong $\\mu \\pm \\sigma$, $95.4\\%$ trong $\\mu \\pm 2\\sigma$, và $99.7\\%$ trong $\\mu \\pm 3\\sigma$."},{"pageNumber":4,"title":"Chương 4: Định lý Giới hạn Trung tâm & Kiểm định Giả thuyết","text":"## 4.1 Định lý Giới hạn Trung tâm (CLT)\nKhi cỡ mẫu $n$ đủ lớn ($n \\ge 30$), trung bình mẫu $\\bar{X}$ xấp xỉ phân phối chuẩn $\\mathcal{N}(\\mu, \\sigma^2/n)$ bất kể phân phối gốc của tổng thể là gì.\n\n## 4.2 Kiểm định Giả thuyết & p-value\nĐặt giả thuyết không $H_0$ và đối thuyết $H_1$. Chọn mức ý nghĩa $\\alpha = 0.05$: nếu $p\\text{-value} < \\alpha$, ta bác bỏ $H_0$ vì bằng chứng thống kê đủ mạnh. Sai lầm loại I là bác bỏ nhầm $H_0$ đúng; sai lầm loại II là chấp nhận nhầm $H_0$ sai."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000105',
  NULL,
  'TS. Vũ Lan Anh (ĐH Kinh tế)',
  'Kinh tế học vi mô — Cung cầu & Cân bằng thị trường',
  'Tóm tắt trọng tâm Kinh tế học vi mô: quy luật cung cầu, độ co giãn theo giá, thặng dư tiêu dùng, phân tích cận biên và 4 cấu trúc thị trường.',
  'Kinh tế & Quản trị',
  'paper',
  'C',
  5,
  87,
  '1. Đường cầu, đường cung và điểm cân bằng thị trường (P*, Q*). 2. Độ co giãn của cầu theo giá. 3. Phân tích lợi ích biên (MB) & chi phí biên (MC).',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000105',
  '[{"pageNumber":1,"title":"1. Quy luật Cung - Cầu & Điểm Cân bằng","text":"## 1.1 Cơ chế Thị trường\n• **Luật cầu:** Khi các yếu tố khác không đổi (*Ceteris Paribus*), giá hàng hóa tăng làm lượng cầu giảm ($Q_D$ nghịch biến với $P$).\n• **Luật cung:** Giá tăng khuyến khích doanh nghiệp mở rộng sản xuất làm lượng cung tăng ($Q_S$ đồng biến với $P$).\n• **Điểm cân bằng thị trường:** Xác định tại $Q_D(P^*) = Q_S(P^*)$, nơi không có dư cung hay thiếu hụt.\n\n## 1.2 Độ co giãn của cầu theo giá ($E_d$)\n$$E_d = \\frac{\\%\\Delta Q_D}{\\%\\Delta P}$$\nNếu $|E_d| > 1$ cầu co giãn mạnh (tăng giá sẽ làm giảm tổng doanh thu); nếu $|E_d| < 1$ cầu ít co giãn (hàng thiết yếu)."},{"pageNumber":2,"title":"2. Phân tích Cận biên & Tối đa hóa Lợi nhuận","text":"## 2.1 Nguyên lý Tối ưu Cận biên\nMọi quyết định kinh tế hợp lý dựa trên so sánh **lợi ích biên ($MB$)** và **chi phí biên ($MC$)**:\n• Doanh nghiệp tối đa hóa lợi nhuận tại mức sản lượng $Q^*$ thỏa mãn $MR(Q^*) = MC(Q^*)$ (Doanh thu biên bằng Chi phí biên).\n• Người tiêu dùng tối đa hóa độ thỏa dụng khi tỷ lệ độ thỏa dụng biên trên mỗi đồng chi tiêu bằng nhau giữa các hàng hóa: $\\frac{MU_X}{P_X} = \\frac{MU_Y}{P_Y}$."},{"pageNumber":3,"title":"3. So sánh 4 Cấu trúc Thị trường","text":"## 3.1 Phân loại Thị trường\n• **Cạnh tranh hoàn hảo:** Rất nhiều người bán, sản phẩm đồng nhất, không rào cản gia nhập, doanh nghiệp là người chấp nhận giá ($P = MR = MC$).\n• **Cạnh tranh độc quyền:** Nhiều người bán nhưng sản phẩm có sự khác biệt (thương hiệu, chất lượng), tự do gia nhập dài hạn.\n• **Độc quyền nhóm (Oligopoly):** Một số ít doanh nghiệp lớn chi phối, phụ thuộc chiến lược lẫn nhau (mô hình Lý thuyết trò chơi).\n• **Độc quyền thuần túy:** Duy nhất 1 nhà cung cấp, rào cản gia nhập tuyệt đối, gây mất mát vô ích (Deadweight Loss) cho xã hội."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000106',
  NULL,
  'ThS. Đỗ Quang Huy',
  'Cơ học cổ điển — Ba định luật Newton & Bảo toàn năng lượng',
  'Tổng hợp hệ thống công thức Cơ học Newton, hệ quy chiếu quán tính, công cơ học, động năng, thế năng và định luật bảo toàn động lượng.',
  'Vật lý & Sinh học',
  'paper',
  'C',
  5,
  86,
  'Định luật I (Quán tính), Định luật II (F = ma), Định luật III (Hành động - Phản hành động), Định luật bảo toàn cơ năng và động lượng.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000106',
  '[{"pageNumber":1,"title":"1. Ba Định luật Chuyển động của Newton","text":"## 1.1 Các nguyên lý cơ bản\n• **Định luật I (Quán tính):** Một vật không chịu tác dụng của lực nào hoặc chịu các lực có hợp lực bằng 0 sẽ giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.\n• **Định luật II:** Gia tốc của vật cùng hướng với hợp lực tác dụng và tỷ lệ thuận với độ lớn hợp lực:\n$$\\vec{F}_{\\text{net}} = m\\vec{a} = \\frac{d\\vec{p}}{dt}$$\n• **Định luật III:** Khi vật A tác dụng lên vật B một lực $\\vec{F}_{AB}$, vật B đồng thời tác dụng lại vật A một phản lực $\\vec{F}_{BA} = -\\vec{F}_{AB}$ cùng phương, ngược chiều, cùng độ lớn (đặt vào hai vật khác nhau)."},{"pageNumber":2,"title":"2. Công, Cơ năng & Định luật Bảo toàn","text":"## 2.1 Năng lượng và Động lượng\n• **Công cơ học:** $A = F \\cdot s \\cdot \\cos\\alpha$. Công suất tức thời $P = \\vec{F} \\cdot \\vec{v}$.\n• **Động năng:** $W_đ = \\frac{1}{2}mv^2$. Định lý động năng: $A_{\\text{ngoại lực}} = \\Delta W_đ$.\n• **Bảo toàn cơ năng:** Trong trường lực thế (trọng lực, lực đàn hồi), nếu không có ma sát: $W = W_đ + W_t = \\text{const}$.\n• **Bảo toàn động lượng:** Trong hệ cô lập ($\\sum \\vec{F}_{\\text{ngoại}} = \\vec{0}$), tổng động lượng $\\sum m_i \\vec{v}_i$ được bảo toàn tuyệt đối."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000107',
  NULL,
  'TS. Nguyễn Hải Đăng (Viện AI)',
  'Nhập môn Học máy & Mạng Nơ-ron Sâu (Machine Learning)',
  'Giáo trình toàn diện về Học có giám sát, Bias-Variance Tradeoff, Regularization L1/L2, Gradient Descent, CNN và kiến trúc Transformer.',
  'AI & Học máy',
  'book',
  'S',
  50,
  96,
  'Chương 1: Hồi quy tuyến tính & Logistic. Chương 2: Bias-Variance Tradeoff & Overfitting. Chương 3: Mạng Nơ-ron & Transformer Self-Attention.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000107',
  '[{"pageNumber":1,"title":"Chương 1: Học có giám sát — Linear & Logistic Regression","text":"## 1.1 Hồi quy tuyến tính (Linear Regression)\nDự đoán giá trị liên tục $\\hat{y} = w^T x + b$ bằng cách tối thiểu hóa hàm mất mát MSE:\n$$\\mathcal{L}(w, b) = \\frac{1}{N} \\sum_{i=1}^N (\\hat{y}_i - y_i)^2$$\nNghiệm giải tích (Normal Equation): $w^* = (X^T X)^{-1} X^T y$.\n\n## 1.2 Hồi quy Logistic (Phân loại nhị phân)\nÁp dụng hàm Sigmoid $\\sigma(z) = \\frac{1}{1 + e^{-z}}$ để biến đổi đầu ra thành xác suất $P(y=1 \\mid x) \\in (0, 1)$, tối ưu hóa bằng hàm mất mát Binary Cross-Entropy:\n$$\\mathcal{L}_{\\text{BCE}} = -\\frac{1}{N} \\sum_{i=1}^N \\left[y_i \\log(\\hat{y}_i) + (1-y_i)\\log(1-\\hat{y}_i)\\right]$$"},{"pageNumber":2,"title":"Chương 2: Đánh đổi Bias-Variance & Chống Overfitting","text":"## 2.1 Phân tích Sai số Tổng quát\nSai số kỳ vọng của mô hình được phân tách thành ba thành phần:\n$$\\text{Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Noise}$$\n• **Underfitting (High Bias):** Mô hình quá đơn giản, học không hết quy luật trên tập train lẫn test.\n• **Overfitting (High Variance):** Mô hình học thuộc nhiễu của tập train, sai số tập train rất thấp nhưng tập test cao.\n\n## 2.2 Kỹ thuật Regularization\n• **Ridge (L2):** Cộng $\\lambda \\|w\\|_2^2$ làm trọng số nhỏ đều.\n• **Lasso (L1):** Cộng $\\lambda \\|w\\|_1$ giúp triệt tiêu trọng số thừa về 0 (chọn đặc trưng tự động).\n• **Dropout & Early Stopping:** Tắt ngẫu nhiên nơ-ron khi huấn luyện mạng sâu."},{"pageNumber":3,"title":"Chương 3: Cây Quyết định, Random Forest & Gradient Boosting","text":"## 3.1 Tiêu chí phân nhánh Cây Quyết định\nChọn thuộc tính phân nhánh giúp giảm tối đa độ hỗn loạn (Impurity):\n• **Gini Impurity:** $G = 1 - \\sum_{k=1}^C p_k^2$\n• **Entropy:** $H = -\\sum_{k=1}^C p_k \\log_2(p_k)$, tối đa hóa Information Gain.\n\n## 3.2 Học kết hợp (Ensemble Learning)\n• **Bagging (Random Forest):** Huấn luyện song song nhiều cây độc lập trên các tập mẫu bootstrap, giảm mạnh Variance.\n• **Boosting (XGBoost, LightGBM):** Huấn luyện tuần tự các cây mới để sửa phần sai số còn dư (residual) của các cây trước, đạt độ chính xác hàng đầu trên dữ liệu bảng."},{"pageNumber":4,"title":"Chương 4: Mạng Tích chập (CNN) cho Thị giác Máy tính","text":"## 4.1 Cơ chế Tích chập & Chia sẻ Trọng số\nThay vì kết nối dày đặc toàn bộ pixel, CNN dùng các bộ lọc (Kernel) trượt qua ảnh để trích xuất đặc trưng không gian bất biến tịnh tiến:\n• Các tầng đầu học cạnh, góc, kết cấu đơn giản.\n• Các tầng sâu tổng hợp thành bộ phận vật thể và ngữ nghĩa tổng thể.\n• **Pooling (Max/Average Pooling):** Giảm kích thước không gian, tăng vùng tiếp nhận (Receptive Field) và giảm tham số.\n• **Residual Connection (ResNet):** Kết nối tắt $y = F(x) + x$ giải quyết triệt để vấn đề triệt tiêu đạo hàm (Vanishing Gradient) ở mạng hàng trăm tầng."},{"pageNumber":5,"title":"Chương 5: Kiến trúc Transformer & Self-Attention","text":"## 5.1 Scaled Dot-Product Attention\nCơ chế cốt lõi thay thế hoàn toàn RNN/LSTM nhờ khả năng xử lý song song toàn bộ chuỗi văn bản:\n$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V$$\nTrong đó $Q$ (Query), $K$ (Key), $V$ (Value) được chiếu tuyến tính từ embedding đầu vào, chia cho $\\sqrt{d_k}$ để ổn định gradient trước khi qua softmax.\n\n**Multi-Head Attention** chạy song song nhiều đầu chú ý để cùng lúc nắm bắt quan hệ cú pháp, ngữ nghĩa và tham chiếu xa trong câu, kết hợp **Positional Encoding** để bảo toàn thứ tự từ."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000108',
  NULL,
  'KS. Trần Nhật Minh',
  'Kiến trúc Phần mềm, Design Patterns & Nguyên lý SOLID',
  '5 nguyên lý SOLID, các mẫu thiết kế kinh điển (Singleton, Factory, Strategy, Observer, Adapter) và kiến trúc Clean Architecture trong dự án thực tế.',
  'Kỹ thuật phần mềm',
  'book',
  'A',
  30,
  92,
  'Chương 1: 5 Nguyên lý SOLID. Chương 2: Nhóm Creational & Structural Patterns. Chương 3: Behavioral Patterns & Clean Architecture.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000108',
  '[{"pageNumber":1,"title":"Chương 1: 5 Nguyên lý Thiết kế SOLID","text":"## 1.1 Nền tảng Mã nguồn Dễ bảo trì\n• **S — Single Responsibility Principle:** Một lớp/module chỉ nên có duy nhất một lý do để thay đổi.\n• **O — Open/Closed Principle:** Mở cho việc mở rộng (qua kế thừa/interface), đóng với việc sửa đổi code cũ đang chạy ổn định.\n• **L — Liskov Substitution Principle:** Đối tượng lớp con phải thay thế được lớp cha mà không làm sai lệch tính đúng đắn của chương trình.\n• **I — Interface Segregation Principle:** Tách các interface lớn thành nhiều interface nhỏ chuyên biệt theo nhu cầu của từng client.\n• **D — Dependency Inversion Principle:** Module cấp cao không phụ thuộc trực tiếp vào module cấp thấp; cả hai đều phụ thuộc vào abstraction."},{"pageNumber":2,"title":"Chương 2: Creational & Structural Patterns","text":"## 2.1 Khởi tạo đối tượng (Creational)\n• **Factory Method / Abstract Factory:** Tách rời logic khởi tạo đối tượng khỏi code sử dụng, dễ dàng hoán đổi nhà cung cấp (ví dụ: chuyển đổi AI Provider OpenAI/Gemini).\n• **Builder:** Dựng đối tượng phức tạp có nhiều tham số tùy chọn theo từng bước rõ ràng.\n\n## 2.2 Cấu trúc (Structural)\n• **Adapter:** Chuyển đổi giao diện của một thư viện cũ/bên thứ 3 sang giao diện mà hệ thống hiện tại mong muốn.\n• **Decorator:** Gắn thêm hành vi mới (như logging, caching, auth) bọc quanh đối tượng mà không sửa lớp gốc."},{"pageNumber":3,"title":"Chương 3: Behavioral Patterns & Giao tiếp Sự kiện","text":"## 3.1 Hành vi (Behavioral)\n• **Strategy:** Đóng gói một họ thuật toán (ví dụ: chiến lược tính giá hoặc chiến lược phân trang) để có thể hoán đổi linh hoạt lúc chạy.\n• **Observer / Pub-Sub:** Một chủ thể phát thông báo tự động tới nhiều đối tượng đăng ký theo dõi khi trạng thái thay đổi.\n• **Command:** Đóng gói yêu cầu thành đối tượng độc lập để hỗ trợ hàng đợi, ghi log và cơ chế Hoàn tác / Làm lại (Undo/Redo)."},{"pageNumber":4,"title":"Chương 4: Clean Architecture & Kiểm thử","text":"## 4.1 Quy tắc Phụ thuộc Hướng tâm\nChia hệ thống thành 4 lớp đồng tâm: **Entities** (lõi nghiệp vụ) $\\leftarrow$ **Use Cases** $\\leftarrow$ **Interface Adapters** $\\leftarrow$ **Frameworks & DB**.\nMọi phụ thuộc chỉ được phép trỏ vào trong; phần lõi nghiệp vụ không bao giờ import trực tiếp thư viện UI hay SQL driver. Nhờ đó ta có thể viết Unit Test nhanh trong vài mili-giây bằng mock adapter mà không cần khởi động DB thật."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000109',
  NULL,
  'Lê Vũ Nam (Senior Frontend)',
  'Phát triển Web Hiện đại với React, TypeScript & Next.js',
  'Kiến trúc Component, Hooks, tối ưu render với memo/useCallback, định tuyến App Router và chiến lược tối ưu Core Web Vitals.',
  'Kỹ thuật phần mềm',
  'book',
  'A',
  30,
  91,
  'Chương 1: Mô hình Component & Hooks. Chương 2: Tối ưu hiệu năng Render. Chương 3: Next.js App Router, Static Export & Bảo mật CSP.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000109',
  '[{"pageNumber":1,"title":"Chương 1: Tư duy Component & Quản lý State","text":"## 1.1 Luồng dữ liệu một chiều & Hooks\nReact tổ chức giao diện thành cây các hàm thuần túy ánh xạ từ trạng thái sang DOM ảo ($UI = f(state)$).\n• **useState / useReducer:** Quản lý trạng thái cục bộ; ưu tiên `useReducer` khi nhiều chuyển đổi trạng thái phụ thuộc lẫn nhau.\n• **useEffect:** Chỉ dùng để đồng bộ với hệ thống bên ngoài (DOM event, WebSocket, timer), luôn khai báo đầy đủ cleanup function để tránh rò rỉ bộ nhớ.\n• **Custom Hooks:** Trích xuất logic dùng chung (như kéo thả, debounce, xác thực) giúp component UI sạch sẽ, dễ kiểm thử."},{"pageNumber":2,"title":"Chương 2: Tối ưu Hiệu năng 60 FPS","text":"## 2.1 Tránh Re-render Thừa & Bảo toàn Độ nét\n• Bọc các phần tử nặng (như sách, thẻ bài trên canvas lớn) bằng `React.memo` kèm props ổn định (`useCallback`, `useMemo`).\n• **rAF Coalescing:** Khi xử lý sự kiện tần suất cao (cuộn chuột zoom, kéo pan), gom nhiều sự kiện vào 1 lần cập nhật mỗi khung hình (16.6ms) qua `requestAnimationFrame`.\n• **Viewport Culling:** Chỉ mount hoặc render các phần tử nằm trong vùng nhìn thấy của màn hình cộng thêm khoảng đệm an toàn."},{"pageNumber":3,"title":"Chương 3: Next.js App Router & Static Export","text":"## 3.1 Server vs Client Components\nNext.js App Router mặc định render component trên server giúp giảm kích thước JS gửi xuống trình duyệt. Các component có tương tác sự kiện hoặc truy cập `window`/`localStorage` phải khai báo chỉ thị `''use client''`.\nVới mô hình `output: ''export''`, toàn bộ các tuyến trang được biên dịch trước thành HTML/CSS/JS tĩnh để triển khai miễn phí trên CDN hoặc GitHub Pages với độ trễ cực thấp."},{"pageNumber":4,"title":"Chương 4: TypeScript Chặt chẽ & Bảo mật Frontend","text":"## 4.1 Type Safety & Content Security Policy (CSP)\n• Dùng Discriminated Unions (ví dụ `type ItemType = ''book'' | ''paper'' | ''sticky_note''`) để trình biên dịch kiểm tra vét cạn mọi trường hợp trong `switch/if`.\n• Thiết lập chính sách **CSP** giới hạn rõ nguồn tải script, ảnh và API được phép kết nối, kết hợp xác thực OAuth2 PKCE và lưu trữ an toàn để phòng chống XSS."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000110',
  NULL,
  'TS. Hoàng Gia Khánh',
  'Hệ điều hành & Mạng máy tính — Tiến trình, Bộ nhớ & TCP/IP',
  'Cơ chế lập lịch CPU, Deadlock, phân trang bộ nhớ ảo, mô hình OSI 7 tầng, bắt tay 3 bước TCP, định tuyến IP và giao thức HTTP/HTTPS.',
  'Khoa học máy tính',
  'book',
  'A',
  30,
  90,
  'Chương 1: Tiến trình, Luồng & Lập lịch CPU. Chương 2: Bộ nhớ ảo & Deadlock. Chương 3: Mô hình TCP/IP, DNS & Bảo mật TLS.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000110',
  '[{"pageNumber":1,"title":"Chương 1: Tiến trình (Process) & Luồng (Thread)","text":"## 1.1 Sự khác biệt cốt lõi\n• **Process:** Chương trình đang thực thi có không gian địa chỉ bộ nhớ độc lập. Chuyển ngữ cảnh giữa các process tốn nhiều chi phí.\n• **Thread:** Đơn vị thực thi nhỏ nhất nằm trong process, chia sẻ chung Heap và tài nguyên của process nhưng có Stack và thanh ghi riêng.\n\n## 1.2 Thuật toán lập lịch CPU\n• **FCFS & SJF:** SJF cho thời gian chờ trung bình tối ưu nhưng có thể gây đói tài nguyên (Starvation) cho tác vụ dài.\n• **Round Robin:** Chia lát thời gian (Time Quantum) đều nhau, đảm bảo tính phản hồi cho hệ thống tương tác."},{"pageNumber":2,"title":"Chương 2: Đồng bộ, Deadlock & Bộ nhớ Ảo","text":"## 2.1 4 Điều kiện xảy ra Deadlock (Coffman)\nBế tắc xảy ra đồng thời khi thỏa mãn đủ 4 điều kiện:\n1. Loại trừ tương hỗ (Mutual Exclusion).\n2. Giữ và chờ (Hold and Wait).\n3. Không trưng dụng (No Preemption).\n4. Chờ vòng tròn (Circular Wait).\n\n## 2.2 Phân trang Bộ nhớ ảo (Paging)\nChia bộ nhớ vật lý thành các Frame và bộ nhớ logic thành các Page cùng kích thước, ánh xạ qua **Page Table** và tăng tốc phần cứng bằng bộ nhớ đệm **TLB**."},{"pageNumber":3,"title":"Chương 3: Kiến trúc TCP/IP & Giao thức Truyền tải","text":"## 3.1 So sánh TCP và UDP\n• **TCP:** Hướng kết nối, bắt tay 3 bước (SYN $\\to$ SYN-ACK $\\to$ ACK), đảm bảo thứ tự và không mất gói tin nhờ cơ chế kiểm soát tắc nghẽn và gửi lại. Phù hợp cho HTTP, Web, Email.\n• **UDP:** Không kết nối, tiêu đề gọn nhẹ 8 byte, độ trễ cực thấp, chấp nhận mất gói. Phù hợp cho DNS, VoIP, Video Streaming, Game thời gian thực."},{"pageNumber":4,"title":"Chương 4: Tầng Ứng dụng — DNS, HTTP/2 & TLS","text":"## 4.1 Vòng đời một Request Web\n1. Trình duyệt phân giải tên miền qua hệ thống **DNS** (thường chạy trên UDP cổng 53).\n2. Thiết lập kết nối TCP và bắt tay **TLS** để trao đổi khóa phiên mã hóa đầu cuối (HTTPS).\n3. Gửi yêu cầu **HTTP** (GET/POST/PUT/DELETE) với mã trạng thái phản hồi chuẩn (2xx Thành công, 3xx Chuyển hướng, 4xx Lỗi Client, 5xx Lỗi Server)."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000111',
  NULL,
  'KS. Nguyễn Thảo Vy',
  'Thiết kế Cơ sở dữ liệu Quan hệ, Chuẩn hóa 3NF & Tối ưu SQL',
  'Các dạng chuẩn 1NF, 2NF, 3NF, thuộc tính ACID của giao dịch, cơ chế B-Tree Index và cách tránh N+1 Query trong PostgreSQL.',
  'Khoa học dữ liệu',
  'paper',
  'B',
  15,
  89,
  '1. Chuẩn hóa 1NF → 2NF → 3NF. 2. Thuộc tính giao dịch ACID & Mức cô lập. 3. B-Tree Index, Composite Index và đọc EXPLAIN ANALYZE.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000111',
  '[{"pageNumber":1,"title":"1. Chuẩn hóa Cơ sở dữ liệu (1NF – 3NF)","text":"## 1.1 Các mức chuẩn hóa chống dư thừa dữ liệu\n• **1NF (Dạng chuẩn 1):** Mọi thuộc tính chỉ chứa giá trị nguyên tử (Atomic), không chứa mảng hay nhóm lặp trong một ô.\n• **2NF (Dạng chuẩn 2):** Đạt 1NF và mọi thuộc tính không khóa phải phụ thuộc hoàn toàn vào toàn bộ khóa chính (loại bỏ phụ thuộc bộ phận trên khóa ghép).\n• **3NF (Dạng chuẩn 3):** Đạt 2NF và không có thuộc tính không khóa nào phụ thuộc bắc cầu vào khóa chính ($A \\to B \\to C$)."},{"pageNumber":2,"title":"2. Giao dịch ACID & Toàn vẹn Dữ liệu","text":"## 2.1 Bốn trụ cột ACID\n• **Atomicity (Nguyên tử):** Giao dịch hoặc thành công trọn vẹn, hoặc rollback toàn bộ (ví dụ: chuyển ViToken trừ người mua và cộng tác giả trong cùng một RPC).\n• **Consistency (Nhất quán):** Dữ liệu luôn thỏa mãn mọi ràng buộc CHECK, FOREIGN KEY trước và sau giao dịch.\n• **Isolation (Cô lập):** Các giao dịch chạy đồng thời không làm sai lệch trạng thái của nhau (MVCC, Row-level lock `FOR UPDATE`).\n• **Durability (Bền vững):** Dữ liệu đã commit được ghi bền xuống đĩa (WAL)."},{"pageNumber":3,"title":"3. Chiến lược Đánh chỉ mục (Indexing) & EXPLAIN","text":"## 3.1 Tối ưu Truy vấn PostgreSQL\n• **B-Tree Index:** Mặc định và hiệu quả nhất cho truy vấn bằng (`=`), so sánh khoảng (`<`, `>`, `BETWEEN`) và sắp xếp (`ORDER BY`).\n• **Quy tắc cột trái của Composite Index:** Chỉ mục trên `(space_id, created_at)` hỗ trợ tốt truy vấn lọc theo `space_id` hoặc cả hai, nhưng không tối ưu nếu chỉ lọc theo `created_at`.\n• Dùng `EXPLAIN ANALYZE` để phát hiện `Seq Scan` trên bảng lớn và bổ sung Index đúng chỗ."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000112',
  NULL,
  'ThS. Phạm Ngọc Hà (IELTS 8.5)',
  'Cẩm nang Ngữ pháp & Viết Học thuật IELTS Academic (Band 7.5+)',
  'Cấu trúc câu phức ăn điểm Grammatical Range, chiến lược viết IELTS Writing Task 1 (biểu đồ/quy trình) và Task 2 (Opinion, Discussion, Problem-Solution).',
  'Ngoại ngữ & Luật',
  'book',
  'B',
  15,
  91,
  'Chương 1: 4 Tiêu chí chấm điểm Writing. Chương 2: Ngôn ngữ mô tả xu hướng Task 1. Chương 3: Lập luận PEEL cho Task 2.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000112',
  '[{"pageNumber":1,"title":"Chương 1: 4 Tiêu chí Chấm điểm & Câu Phức Chuẩn","text":"## 1.1 Tiêu chí Đánh giá IELTS Writing\nBài viết được chấm đều trên 4 trụ cột (mỗi cột 25%):\n1. **Task Achievement / Response:** Trả lời đúng trọng tâm, đủ ý, có quan điểm rõ ràng xuyên suốt.\n2. **Coherence & Cohesion:** Mạch lạc giữa các đoạn, dùng từ nối tự nhiên không lạm dụng.\n3. **Lexical Resource:** Dùng từ vựng học thuật chính xác theo văn cảnh (Collocations), tránh lặp từ.\n4. **Grammatical Range & Accuracy:** Kết hợp linh hoạt câu đơn, câu ghép, mệnh đề quan hệ, câu điều kiện và đảo ngữ."},{"pageNumber":2,"title":"Chương 2: Chiến lược IELTS Writing Task 1","text":"## 2.1 Bố cục 4 đoạn chuẩn (150+ từ, 20 phút)\n• **Introduction:** Diễn đạt lại đề bài (Paraphrase) bằng từ đồng nghĩa và cấu trúc khác.\n• **Overview (Quan trọng nhất):** Nêu 2–3 xu hướng tổng quát nổi bật nhất hoặc giá trị cao nhất/thấp nhất — tuyệt đối không đưa số liệu chi tiết vào Overview.\n• **Body 1 & Body 2:** Nhóm số liệu thông minh theo thời gian hoặc theo đối tượng để so sánh.\n\nTừ vựng mô tả biến động: *surge, soar, plummet, fluctuate, plateau, account for, overtake*."},{"pageNumber":3,"title":"Chương 3: Mô hình Lập luận PEEL cho Task 2","text":"## 3.1 Cấu trúc một đoạn Thân bài (Body Paragraph)\nÁp dụng công thức **PEEL** để bài nghị luận chặt chẽ, thuyết phục:\n• **P — Point:** Câu chủ đề nêu luận điểm chính của đoạn.\n• **E — Explain:** Giải thích nguyên nhân hoặc cơ chế tại sao luận điểm đó đúng.\n• **E — Example:** Đưa ví dụ cụ thể, thực tế hoặc giả định hợp lý để minh họa.\n• **L — Link:** Chốt lại đoạn, liên kết trực tiếp về câu hỏi đề bài."},{"pageNumber":4,"title":"Chương 4: Tránh các Lỗi Phổ biến Mất điểm","text":"## 4.1 Danh sách Kiểm tra trước khi Nộp bài\n• Không viết tắt (*don’t, can’t* $\\to$ *do not, cannot*) trong văn phong học thuật.\n• Tránh tuyệt đối lỗi **Comma Splice** (nối hai mệnh đề độc lập chỉ bằng dấu phẩy mà thiếu liên từ hoặc dấu chấm phẩy).\n• Kiểm tra sự hòa hợp chủ ngữ – động từ (Subject-Verb Agreement) và chia đúng thì (quá khứ cho số liệu lịch sử ở Task 1)."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000113',
  NULL,
  'CLB Học Thuật Toán - Tin',
  'Đề Thi Thử Toán Cao Cấp: Giải Tích & Đại Số Tuyến Tính',
  'Bộ đề thi trắc nghiệm tương tác gồm 6 câu hỏi trọng tâm về ma trận khả nghịch, định thức, trị riêng, giới hạn L’Hôpital và tích phân.',
  'Toán học',
  'exam',
  'A',
  30,
  93,
  'Câu 1: Điều kiện ma trận vuông khả nghịch. Câu 2: Trị riêng của ma trận. Câu 3: Giới hạn cơ bản. Câu 4: Chuỗi Riemann. Câu 5: Định lý Newton-Leibniz. Câu 6: Hạng của ma trận.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000113',
  '[{"pageNumber":1,"title":"Câu 1: Ma trận khả nghịch","text":"Kiểm tra điều kiện cần và đủ để ma trận vuông cấp n khả nghịch."},{"pageNumber":2,"title":"Câu 2: Giá trị riêng","text":"Phương trình đặc trưng và tính chất tổng các giá trị riêng."},{"pageNumber":3,"title":"Câu 3: Giới hạn hàm số","text":"Tính giới hạn dạng vô định bằng quy tắc L’Hôpital."},{"pageNumber":4,"title":"Câu 4: Sự hội tụ của chuỗi số","text":"Áp dụng tiêu chuẩn chuỗi Riemann."},{"pageNumber":5,"title":"Câu 5: Tích phân từng phần","text":"Thứ tự ưu tiên đặt ẩn phụ khi tính tích phân."},{"pageNumber":6,"title":"Câu 6: Định lý Rank-Nullity","text":"Mối quan hệ giữa hạng ma trận và số chiều không gian hạt nhân."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000114',
  NULL,
  'Nhóm Nghiên cứu AI Lab',
  'Đề Thi Thử Học Máy & Đánh Giá Mô Hình AI (ML Basics)',
  'Bộ đề trắc nghiệm 6 câu chuẩn mực về Overfitting, Regularization L1/L2, F1-Score, Precision/Recall, Gradient Descent và cơ chế Attention.',
  'AI & Học máy',
  'exam',
  'A',
  30,
  95,
  'Câu 1: Phân biệt Precision & Recall. Câu 2: Overfitting & Regularization. Câu 3: L1 vs L2. Câu 4: Softmax & Cross-Entropy. Câu 5: Attention scaling. Câu 6: Random Forest.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000114',
  '[{"pageNumber":1,"title":"Câu 1: Precision vs Recall","text":"Lựa chọn thước đo đánh giá cho bài toán chẩn đoán bệnh hiếm."},{"pageNumber":2,"title":"Câu 2: Hiện tượng Overfitting","text":"Nhận diện dấu hiệu High Variance trên tập huấn luyện và kiểm thử."},{"pageNumber":3,"title":"Câu 3: Regularization L1 & L2","text":"Tác động của Lasso (L1) lên vector trọng số."},{"pageNumber":4,"title":"Câu 4: Hàm kích hoạt tầng cuối","text":"Chọn hàm kích hoạt cho bài toán phân loại đa lớp loại trừ lẫn nhau."},{"pageNumber":5,"title":"Câu 5: Scaled Dot-Product Attention","text":"Ý nghĩa của phép chia cho căn bậc hai của d_k."},{"pageNumber":6,"title":"Câu 6: Bagging & Random Forest","text":"Cơ chế giảm phương sai của mô hình Ensemble."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000115',
  NULL,
  'Ban Chuyên Môn Khoa CNTT',
  'Đề Thi Trắc Nghiệm Hệ Điều Hành, Mạng & Cơ Sở Dữ Liệu',
  'Bộ đề tổng hợp 6 câu hỏi cốt lõi về Độ phức tạp thuật toán, Deadlock, Bắt tay TCP, B-Tree Index và Chuẩn hóa CSDL.',
  'Khoa học máy tính',
  'exam',
  'B',
  15,
  91,
  'Câu 1: Độ phức tạp tìm kiếm nhị phân. Câu 2: Điều kiện Deadlock. Câu 3: Bắt tay 3 bước TCP. Câu 4: Giao thức DNS. Câu 5: Chuẩn 3NF. Câu 6: Thuộc tính ACID.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000115',
  '[{"pageNumber":1,"title":"Câu 1: Tìm kiếm nhị phân","text":"Đánh giá độ phức tạp thời gian trường hợp xấu nhất."},{"pageNumber":2,"title":"Câu 2: Ngăn ngừa Deadlock","text":"Bốn điều kiện Coffman dẫn đến bế tắc tài nguyên."},{"pageNumber":3,"title":"Câu 3: Thiết lập kết nối TCP","text":"Thứ tự các gói tin trong bắt tay 3 bước."},{"pageNumber":4,"title":"Câu 4: Tầng giao vận của DNS","text":"Giao thức mặc định cho truy vấn phân giải tên miền."},{"pageNumber":5,"title":"Câu 5: Chuẩn hóa dữ liệu 3NF","text":"Loại bỏ phụ thuộc bắc cầu trong thiết kế bảng."},{"pageNumber":6,"title":"Câu 6: Tính nguyên tử ACID","text":"Đảm bảo an toàn cho giao dịch tài chính."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';

INSERT INTO public.know_inherit_listings (id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, full_content_url, pages, status)
VALUES (
  '00000000-0000-4000-8000-000000000116',
  NULL,
  'ThS. Lê Minh Ngọc (Khoa Luật)',
  'Đề Thi Trắc Nghiệm Pháp Luật Đại Cương & Sở Hữu Trí Tuệ',
  'Bộ đề ôn tập 6 câu hỏi về cấu trúc quy phạm pháp luật, năng lực hành vi dân sự, quyền tác giả, hợp đồng và trách nhiệm pháp lý.',
  'Ngoại ngữ & Luật',
  'exam',
  'B',
  15,
  88,
  'Câu 1: 3 bộ phận của quy phạm pháp luật. Câu 2: Độ tuổi thành niên. Câu 3: Bảo hộ quyền tác giả. Câu 4: Hiệu lực hợp đồng. Câu 5: Lỗi cố ý vs vô ý. Câu 6: Hiến pháp.',
  'supabase://know_inherit/00000000-0000-4000-8000-000000000116',
  '[{"pageNumber":1,"title":"Câu 1: Quy phạm pháp luật","text":"Cấu trúc 3 bộ phận kinh điển của một quy phạm pháp luật."},{"pageNumber":2,"title":"Câu 2: Năng lực hành vi dân sự","text":"Độ tuổi có năng lực hành vi dân sự đầy đủ theo Bộ luật Dân sự."},{"pageNumber":3,"title":"Câu 3: Quyền tác giả","text":"Thời điểm phát sinh quyền tác giả đối với tác phẩm sáng tạo."},{"pageNumber":4,"title":"Câu 4: Điều kiện hiệu lực hợp đồng","text":"Các điều kiện bắt buộc để giao dịch dân sự có hiệu lực."},{"pageNumber":5,"title":"Câu 5: Yếu tố lỗi","text":"Phân biệt các hình thức lỗi trong trách nhiệm pháp lý."},{"pageNumber":6,"title":"Câu 6: Hệ thống văn bản QPPL","text":"Văn bản có hiệu lực pháp lý cao nhất trong hệ thống pháp luật."}]'::jsonb,
  'published'
)
ON CONFLICT (id) DO UPDATE SET
  author_name = EXCLUDED.author_name,
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  subject = EXCLUDED.subject,
  doc_type = EXCLUDED.doc_type,
  tier = EXCLUDED.tier,
  price = EXCLUDED.price,
  ai_quality_score = EXCLUDED.ai_quality_score,
  preview_content = EXCLUDED.preview_content,
  pages = EXCLUDED.pages,
  status = 'published';
