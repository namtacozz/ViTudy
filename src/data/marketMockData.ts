import { ExamQuestion } from '@/types/studyspace';

export type MarketCategory =
  | 'math'
  | 'ai_ml'
  | 'cs'
  | 'software'
  | 'data'
  | 'economics'
  | 'science'
  | 'humanities';

export interface MarketItem {
  id: string;
  title: string;
  author: string;
  aiScore: number;
  price: number;
  type: 'book' | 'paper' | 'exam';
  category: MarketCategory;
  subjectLabel?: string;
  date: string; // DD/MM/YYYY
  summary: string;
  previewText: string;
  purchased?: boolean;
  pages?: { title?: string; text: string }[];
  examQuestions?: ExamQuestion[];
  pageCount?: number;
  downloadsCount?: number;
  updatedDate?: string;
  isAuthorVerified?: boolean;
  aiReviewCount?: number;
}

export const MARKET_CATEGORIES: { id: 'all' | MarketCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả lĩnh vực' },
  { id: 'math', label: 'Toán học' },
  { id: 'ai_ml', label: 'AI & Học máy' },
  { id: 'cs', label: 'Khoa học máy tính' },
  { id: 'software', label: 'Kỹ thuật phần mềm' },
  { id: 'data', label: 'Khoa học dữ liệu' },
  { id: 'economics', label: 'Kinh tế & Quản trị' },
  { id: 'science', label: 'Vật lý & Sinh học' },
  { id: 'humanities', label: 'Ngoại ngữ & Luật' },
];

export const INITIAL_MARKET_ITEMS: MarketItem[] = [
  // 1. Toán học — Book (15V, Hạng B)
  {
    id: '00000000-0000-4000-8000-000000000101',
    title: 'Giải tích toán học — Đạo hàm, Tích phân & Giới hạn',
    author: 'TS. Nguyễn Minh Tuấn (ĐH Bách Khoa)',
    aiScore: 88,
    price: 15,
    type: 'book',
    category: 'math',
    subjectLabel: 'Toán học',
    date: '02/12/2026',
    summary: 'Hệ thống kiến thức giải tích hàm một biến và nhiều biến: giới hạn, liên tục, đạo hàm, tích phân Riemann và chuỗi Taylor.',
    previewText: 'Chương 1: Giới hạn dãy số & Hàm số liên tục. Chương 2: Đạo hàm, vi phân và quy tắc L’Hôpital. Chương 3: Tích phân xác định và ứng dụng hình học.',
    pageCount: 4,
    downloadsCount: 142,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Giới hạn & Hàm số liên tục',
        text: `## 1.1 Khái niệm Giới hạn hàm số
Cho hàm số $f(x)$ xác định trên một lân cận của điểm $x_0$ (có thể trừ tại $x_0$). Ta nói $\\lim_{x \\to x_0} f(x) = L$ nếu với mọi $\\varepsilon > 0$, tồn tại $\\delta > 0$ sao cho:
$$0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon$$

Các giới hạn cơ bản cần ghi nhớ:
• $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$
• $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e \\approx 2.71828$
• $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$ và $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$

Hàm số $f(x)$ liên tục tại $x_0$ khi và chỉ khi $\\lim_{x \\to x_0} f(x) = f(x_0)$. Định lý giá trị trung gian (Bolzano-Cauchy): nếu $f$ liên tục trên $[a, b]$ và $f(a)f(b) < 0$ thì tồn tại ít nhất một nghiệm $c \\in (a, b)$ sao cho $f(c) = 0$.`
      },
      {
        title: 'Chương 2: Đạo hàm, Vi phân & Khai triển Taylor',
        text: `## 2.1 Định nghĩa Đạo hàm & Ý nghĩa Hình học
Đạo hàm tại $x_0$ đo tốc độ biến thiên tức thời của hàm số và là hệ số góc tiếp tuyến tại $(x_0, f(x_0))$:
$$f'(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$$

## 2.2 Quy tắc L’Hôpital & Công thức Taylor
• Khi gặp dạng vô định $\\frac{0}{0}$ hoặc $\\frac{\\infty}{\\infty}$: $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$ (nếu giới hạn vế phải tồn tại).
• Khai triển Maclaurin bậc $n$ quanh $0$:
$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$$
Ví dụ: $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + o(x^3)$, giúp xấp xỉ nhanh giá trị hàm số và đánh giá giới hạn phức tạp.`
      },
      {
        title: 'Chương 3: Tích phân & Định lý Cơ bản của Vi tích phân',
        text: `## 3.1 Định lý Newton-Leibniz
Nếu $f(x)$ liên tục trên $[a, b]$ và $F(x)$ là một nguyên hàm của $f(x)$ ($F'(x) = f(x)$), thì:
$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$

Hai phương pháp tính tích phân trọng tâm:
• **Đổi biến số:** Đặt $u = g(x) \\implies du = g'(x)\\,dx$, đổi cận tương ứng.
• **Tích phân từng phần:** $\\int u\\,dv = uv - \\int v\\,du$ (ưu tiên đặt $u$ theo thứ tự Logarit – Đa thức – Lượng giác – Mũ).

Ứng dụng thực tế: Tính diện tích hình phẳng $S = \\int_a^b |f(x) - g(x)|\\,dx$, thể tích vật thể tròn xoay $V = \\pi \\int_a^b [f(x)]^2\\,dx$ và độ dài cung đường cong.`
      },
      {
        title: 'Chương 4: Chuỗi số & Tiêu chuẩn Hội tụ',
        text: `## 4.1 Chuỗi số dương & Các tiêu chuẩn kiểm tra
Chuỗi $\\sum_{n=1}^{\\infty} u_n$ hội tụ chỉ khi dãy tổng riêng $S_N = \\sum_{n=1}^N u_n$ có giới hạn hữu hạn. Điều kiện cần để hội tụ là $\\lim_{n \\to \\infty} u_n = 0$.

Các tiêu chuẩn phổ biến cho chuỗi số dương ($u_n > 0$):
• **Tiêu chuẩn D’Alembert (Tỉ số):** Xét $D = \\lim_{n \\to \\infty} \\frac{u_{n+1}}{u_n}$. Nếu $D < 1$ chuỗi hội tụ; $D > 1$ chuỗi phân kỳ.
• **Tiêu chuẩn Cauchy (Căn số):** Xét $C = \\lim_{n \\to \\infty} \\sqrt[n]{u_n}$. Nếu $C < 1$ hội tụ; $C > 1$ phân kỳ.
• **Chuỗi Riemann:** $\\sum_{n=1}^\\infty \\frac{1}{n^\\alpha}$ hội tụ khi $\\alpha > 1$ và phân kỳ khi $\\alpha \\le 1$.`
      }
    ]
  },

  // 2. Toán học — Book (30V, Hạng A)
  {
    id: '00000000-0000-4000-8000-000000000102',
    title: 'Đại số tuyến tính — Không gian vectơ & Ma trận',
    author: 'PGS. Lê Hoàng (Khoa Toán - Tin)',
    aiScore: 93,
    price: 30,
    type: 'book',
    category: 'math',
    subjectLabel: 'Toán học',
    date: '04/12/2026',
    summary: 'Không gian vectơ, ánh xạ tuyến tính, định thức, trị riêng và phân rã SVD ứng dụng trực tiếp trong AI và Đồ họa 3D.',
    previewText: 'Chương 1: Hệ phương trình tuyến tính & Phép khử Gauss. Chương 2: Không gian vectơ & Cơ sở. Chương 3: Trị riêng, vectơ riêng & Chéo hóa ma trận.',
    pageCount: 5,
    downloadsCount: 215,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Ma trận & Phép khử Gauss',
        text: `## 1.1 Hệ phương trình tuyến tính $Ax = b$
Mọi hệ $m$ phương trình tuyến tính $n$ ẩn đều viết gọn dưới dạng ma trận $Ax = b$ với $A \\in \\mathbb{R}^{m \\times n}$.
Ba phép biến đổi sơ cấp trên dòng bảo toàn tập nghiệm:
• Hoán vị hai dòng ($R_i \\leftrightarrow R_j$).
• Nhân một dòng với hằng số khác 0 ($R_i \\leftarrow c R_i, c \\ne 0$).
• Cộng bội của một dòng vào dòng khác ($R_i \\leftarrow R_i + c R_j$).

Định lý Kronecker-Capelli: Hệ $Ax = b$ có nghiệm khi và chỉ khi $\\text{rank}(A) = \\text{rank}([A|b])$. Nếu $\\text{rank}(A) = n$ (số ẩn), nghiệm là duy nhất.`
      },
      {
        title: 'Chương 2: Không gian vectơ & Độc lập tuyến tính',
        text: `## 2.1 Tổ hợp tuyến tính & Số chiều (Dimension)
Tập vectơ $\{v_1, v_2, \\dots, v_k\}$ gọi là độc lập tuyến tính nếu phương trình:
$$c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = 0$$
chỉ có duy nhất nghiệm tầm thường $c_1 = c_2 = \\dots = c_k = 0$.

Một hệ vừa độc lập tuyến tính vừa sinh ra toàn bộ không gian $V$ được gọi là một **cơ sở (Basis)** của $V$. Số phần tử của một cơ sở bất kỳ là số chiều $\\dim(V)$. Định lý hạng-không (Rank-Nullity):
$$\\text{rank}(A) + \\dim(\\ker A) = n$$`
      },
      {
        title: 'Chương 3: Định thức & Ma trận nghịch đảo',
        text: `## 3.1 Tính chất của Định thức $\\det(A)$
Cho ma trận vuông $A \\in \\mathbb{R}^{n \\times n}$. Các mệnh đề sau tương đương nhau:
• $A$ khả nghịch (tồn tại $A^{-1}$ sao cho $AA^{-1} = I_n$).
• $\\det(A) \\ne 0$.
• $\\text{rank}(A) = n$.
• Các cột (và các hàng) của $A$ độc lập tuyến tính.
• $0$ không phải là giá trị riêng của $A$.

Quy tắc nhân định thức: $\\det(AB) = \\det(A)\\det(B)$ và $\\det(A^{-1}) = \\frac{1}{\\det(A)}$.`
      },
      {
        title: 'Chương 4: Trị riêng, Vectơ riêng & Chéo hóa',
        text: `## 4.1 Đa thức đặc trưng
Số vô hướng $\\lambda$ là giá trị riêng của $A$ và $v \\ne 0$ là vectơ riêng tương ứng nếu:
$$Av = \\lambda v \\iff (A - \\lambda I)v = 0$$
Các giá trị riêng là nghiệm của phương trình đặc trưng $\\det(A - \\lambda I) = 0$.

Nếu $A$ có đủ $n$ vectơ riêng độc lập tuyến tính lập thành ma trận $P$, ta có thể chéo hóa: $A = P D P^{-1}$ với $D = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$, giúp tính lũy thừa $A^k = P D^k P^{-1}$ cực nhanh trong chuỗi Markov và giải hệ vi phân.`
      },
      {
        title: 'Chương 5: Phân rã SVD & Ứng dụng PCA',
        text: `## 5.1 Phân rã Giá trị Suy biến (SVD)
Mọi ma trận thực $A \\in \\mathbb{R}^{m \\times n}$ hạng $r$ đều phân tích được thành:
$$A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T$$
Trong đó $U, V$ là các ma trận trực giao ($U^T U = I, V^T V = I$) và $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r > 0$ là các giá trị suy biến.
Định lý Eckart-Young khẳng định $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$ là xấp xỉ hạng $k$ tốt nhất theo chuẩn Frobenius — nền tảng của nén ảnh và giảm chiều dữ liệu PCA.`
      }
    ]
  },

  // 3. Khoa học máy tính — Book (30V, Hạng A)
  {
    id: '00000000-0000-4000-8000-000000000103',
    title: 'Cấu trúc dữ liệu & Giải thuật — Từ Big-O đến Đồ thị',
    author: 'ThS. Phạm Quốc Bảo',
    aiScore: 94,
    price: 30,
    type: 'book',
    category: 'cs',
    subjectLabel: 'Khoa học máy tính',
    date: '05/12/2026',
    summary: 'Phân tích độ phức tạp Big-O, danh sách liên kết, cây cân bằng AVL/BST, bảng băm, quy hoạch động và thuật toán đồ thị Dijkstra/BFS/DFS.',
    previewText: 'Chương 1: Đánh giá độ phức tạp thuật toán. Chương 2: Cây tìm kiếm nhị phân & Heap. Chương 3: Đồ thị BFS, DFS, Dijkstra & Quy hoạch động.',
    pageCount: 4,
    downloadsCount: 189,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Độ phức tạp Thuật toán & Cấu trúc Tuyến tính',
        text: `## 1.1 Ký pháp tiệm cận Big-O
Thứ tự tăng trưởng phổ biến từ tối ưu nhất đến chậm nhất:
$$O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n) < O(n!)$$

So sánh Array và Linked List:
• **Mảng động (Dynamic Array):** Truy cập ngẫu nhiên $O(1)$, thêm cuối trung bình $O(1)$, chèn/xóa giữa $O(n)$.
• **Danh sách liên kết (Linked List):** Chèn/xóa tại con trỏ biết trước $O(1)$, tìm kiếm tuần tự $O(n)$.
• **Stack (LIFO) & Queue (FIFO):** Nền tảng của đệ quy hệ thống, phân tích biểu thức và duyệt theo chiều rộng.`
      },
      {
        title: 'Chương 2: Cây Nhị Phân, Heap & Bảng Băm',
        text: `## 2.1 Binary Search Tree (BST) & AVL
Trong BST, mọi khóa ở cây con trái đều nhỏ hơn nút gốc và cây con phải lớn hơn nút gốc. Độ phức tạp tìm kiếm là $O(h)$ với $h$ là chiều cao cây. Cây tự cân bằng (AVL / Red-Black) đảm bảo $h = O(\\log n)$ mọi lúc.

## 2.2 Priority Queue (Min-Heap / Max-Heap)
Cây nhị phân hoàn chỉnh lưu bằng mảng: nút cha $i$ có con tại $2i+1$ và $2i+2$. Lấy phần tử nhỏ nhất $O(1)$, thêm/xóa $O(\\log n)$.

## 2.3 Bảng băm (Hash Table)
Ánh xạ khóa qua hàm băm $h(k) \\bmod m$. Xử lý đụng độ bằng Chaining hoặc Open Addressing, đạt tra cứu trung bình $O(1)$.`
      },
      {
        title: 'Chương 3: Thuật toán Đồ thị (BFS, DFS, Dijkstra)',
        text: `## 3.1 Duyệt Đồ thị
• **BFS (Breadth-First Search):** Dùng Queue, tìm đường đi ngắn nhất trên đồ thị không trọng số trong $O(V + E)$.
• **DFS (Depth-First Search):** Dùng Stack/Đệ quy, ứng dụng phát hiện chu trình, sắp xếp tô-pô (Topological Sort) và tìm thành phần liên thông mạnh.

## 3.2 Đường đi ngắn nhất & Cây khung nhỏ nhất
• **Dijkstra:** Tìm đường đi ngắn nhất từ một đỉnh với trọng số không âm, độ phức tạp $O((V + E)\\log V)$ khi dùng Min-Heap.
• **Kruskal & Prim:** Tìm cây khung nhỏ nhất (MST) bằng thuật toán tham lam và Union-Find (DSU).`
      },
      {
        title: 'Chương 4: Chia để trị & Quy hoạch động (DP)',
        text: `## 4.1 Định lý Thợ (Master Theorem)
Với hệ thức $T(n) = aT(n/b) + f(n)$: Merge Sort và Quick Sort trung bình đạt $O(n \\log n)$. Tìm kiếm nhị phân đạt $O(\\log n)$.

## 4.2 Quy hoạch động (Dynamic Programming)
Áp dụng khi bài toán có hai tính chất: **cấu trúc con tối ưu** và **bài toán con gối nhau**.
Các bài toán kinh điển: Balo 0/1 (0/1 Knapsack), Dãy con tăng dài nhất (LIS $O(n \\log n)$), Xâu con chung dài nhất (LCS $O(mn)$).`
      }
    ]
  },

  // 4. Khoa học dữ liệu — Book (15V, Hạng B)
  {
    id: '00000000-0000-4000-8000-000000000104',
    title: 'Lý thuyết xác suất, Phân phối chuẩn & Thống kê suy luận',
    author: 'ThS. Trần Minh Đức',
    aiScore: 90,
    price: 15,
    type: 'book',
    category: 'data',
    subjectLabel: 'Khoa học dữ liệu',
    date: '03/12/2026',
    summary: 'Không gian xác suất, định lý Bayes, các phân phối rời rạc/liên tục (Binomial, Poisson, Gaussian) và kiểm định giả thuyết thống kê.',
    previewText: 'Chương 1: Xác suất có điều kiện & Định lý Bayes. Chương 2: Biến ngẫu nhiên & Kỳ vọng/Phương sai. Chương 3: Kiểm định giả thuyết & p-value.',
    pageCount: 4,
    downloadsCount: 164,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Không gian xác suất & Định lý Bayes',
        text: `## 1.1 Tiên đề Kolmogorov & Xác suất có điều kiện
Xác suất xảy ra biến cố $A$ khi biết biến cố $B$ đã xảy ra ($P(B) > 0$):
$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$
Hai biến cố $A, B$ độc lập khi $P(A \\cap B) = P(A)P(B)$.

## 1.2 Định lý Bayes
$$P(H \\mid E) = \\frac{P(E \\mid H) \\cdot P(H)}{P(E)}$$
Trong đó $P(H)$ là xác suất tiên nghiệm (Prior), $P(E \\mid H)$ là khả năng hợp lý (Likelihood), và $P(H \\mid E)$ là xác suất hậu nghiệm (Posterior) — nền tảng của bộ lọc thư rác Naive Bayes và suy luận Bayes.`
      },
      {
        title: 'Chương 2: Biến ngẫu nhiên, Kỳ vọng & Phương sai',
        text: `## 2.1 Các tham số đặc trưng
Với biến ngẫu nhiên liên tục có hàm mật độ $f(x)$:
• **Kỳ vọng:** $E[X] = \\mu = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$
• **Phương sai:** $\\text{Var}(X) = \\sigma^2 = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$
• **Độ lệch chuẩn:** $\\sigma = \\sqrt{\\text{Var}(X)}$

Tính chất tuyến tính của kỳ vọng: $E[aX + bY] = aE[X] + bE[Y]$ luôn đúng ngay cả khi $X$ và $Y$ không độc lập.`
      },
      {
        title: 'Chương 3: Các Phân phối Xác suất Trọng yếu',
        text: `## 3.1 Phân phối Rời rạc
• **Nhị thức $B(n, p)$:** Số lần thành công trong $n$ phép thử Bernoulli độc lập, $E[X] = np$, $\\text{Var}(X) = np(1-p)$.
• **Poisson $\\text{Pois}(\\lambda)$:** Mô hình hóa số sự kiện xảy ra trong một khoảng thời gian cố định, $E[X] = \\text{Var}(X) = \\lambda$.

## 3.2 Phân phối Chuẩn (Gaussian) $\\mathcal{N}(\\mu, \\sigma^2)$
Hàm mật độ hình chuông đối xứng qua $\\mu$. Quy tắc 68–95–99.7: khoảng $68.2\\%$ dữ liệu nằm trong $\\mu \\pm \\sigma$, $95.4\\%$ trong $\\mu \\pm 2\\sigma$, và $99.7\\%$ trong $\\mu \\pm 3\\sigma$.`
      },
      {
        title: 'Chương 4: Định lý Giới hạn Trung tâm & Kiểm định Giả thuyết',
        text: `## 4.1 Định lý Giới hạn Trung tâm (CLT)
Khi cỡ mẫu $n$ đủ lớn ($n \\ge 30$), trung bình mẫu $\\bar{X}$ xấp xỉ phân phối chuẩn $\\mathcal{N}(\\mu, \\sigma^2/n)$ bất kể phân phối gốc của tổng thể là gì.

## 4.2 Kiểm định Giả thuyết & p-value
Đặt giả thuyết không $H_0$ và đối thuyết $H_1$. Chọn mức ý nghĩa $\\alpha = 0.05$: nếu $p\\text{-value} < \\alpha$, ta bác bỏ $H_0$ vì bằng chứng thống kê đủ mạnh. Sai lầm loại I là bác bỏ nhầm $H_0$ đúng; sai lầm loại II là chấp nhận nhầm $H_0$ sai.`
      }
    ]
  },

  // 5. Kinh tế & Quản trị — Paper (5V, Hạng C)
  {
    id: '00000000-0000-4000-8000-000000000105',
    title: 'Kinh tế học vi mô — Cung cầu & Cân bằng thị trường',
    author: 'TS. Vũ Lan Anh (ĐH Kinh tế)',
    aiScore: 87,
    price: 5,
    type: 'paper',
    category: 'economics',
    subjectLabel: 'Kinh tế & Quản trị',
    date: '01/12/2026',
    summary: 'Tóm tắt trọng tâm Kinh tế học vi mô: quy luật cung cầu, độ co giãn theo giá, thặng dư tiêu dùng, phân tích cận biên và 4 cấu trúc thị trường.',
    previewText: '1. Đường cầu, đường cung và điểm cân bằng thị trường (P*, Q*). 2. Độ co giãn của cầu theo giá. 3. Phân tích lợi ích biên (MB) & chi phí biên (MC).',
    pageCount: 3,
    downloadsCount: 198,
    isAuthorVerified: true,
    pages: [
      {
        title: '1. Quy luật Cung - Cầu & Điểm Cân bằng',
        text: `## 1.1 Cơ chế Thị trường
• **Luật cầu:** Khi các yếu tố khác không đổi (*Ceteris Paribus*), giá hàng hóa tăng làm lượng cầu giảm ($Q_D$ nghịch biến với $P$).
• **Luật cung:** Giá tăng khuyến khích doanh nghiệp mở rộng sản xuất làm lượng cung tăng ($Q_S$ đồng biến với $P$).
• **Điểm cân bằng thị trường:** Xác định tại $Q_D(P^*) = Q_S(P^*)$, nơi không có dư cung hay thiếu hụt.

## 1.2 Độ co giãn của cầu theo giá ($E_d$)
$$E_d = \\frac{\\%\\Delta Q_D}{\\%\\Delta P}$$
Nếu $|E_d| > 1$ cầu co giãn mạnh (tăng giá sẽ làm giảm tổng doanh thu); nếu $|E_d| < 1$ cầu ít co giãn (hàng thiết yếu).`
      },
      {
        title: '2. Phân tích Cận biên & Tối đa hóa Lợi nhuận',
        text: `## 2.1 Nguyên lý Tối ưu Cận biên
Mọi quyết định kinh tế hợp lý dựa trên so sánh **lợi ích biên ($MB$)** và **chi phí biên ($MC$)**:
• Doanh nghiệp tối đa hóa lợi nhuận tại mức sản lượng $Q^*$ thỏa mãn $MR(Q^*) = MC(Q^*)$ (Doanh thu biên bằng Chi phí biên).
• Người tiêu dùng tối đa hóa độ thỏa dụng khi tỷ lệ độ thỏa dụng biên trên mỗi đồng chi tiêu bằng nhau giữa các hàng hóa: $\\frac{MU_X}{P_X} = \\frac{MU_Y}{P_Y}$.`
      },
      {
        title: '3. So sánh 4 Cấu trúc Thị trường',
        text: `## 3.1 Phân loại Thị trường
• **Cạnh tranh hoàn hảo:** Rất nhiều người bán, sản phẩm đồng nhất, không rào cản gia nhập, doanh nghiệp là người chấp nhận giá ($P = MR = MC$).
• **Cạnh tranh độc quyền:** Nhiều người bán nhưng sản phẩm có sự khác biệt (thương hiệu, chất lượng), tự do gia nhập dài hạn.
• **Độc quyền nhóm (Oligopoly):** Một số ít doanh nghiệp lớn chi phối, phụ thuộc chiến lược lẫn nhau (mô hình Lý thuyết trò chơi).
• **Độc quyền thuần túy:** Duy nhất 1 nhà cung cấp, rào cản gia nhập tuyệt đối, gây mất mát vô ích (Deadweight Loss) cho xã hội.`
      }
    ]
  },

  // 6. Vật lý & Sinh học — Paper (5V, Hạng C)
  {
    id: '00000000-0000-4000-8000-000000000106',
    title: 'Cơ học cổ điển — Ba định luật Newton & Bảo toàn năng lượng',
    author: 'ThS. Đỗ Quang Huy',
    aiScore: 86,
    price: 5,
    type: 'paper',
    category: 'science',
    subjectLabel: 'Vật lý & Sinh học',
    date: '30/11/2026',
    summary: 'Tổng hợp hệ thống công thức Cơ học Newton, hệ quy chiếu quán tính, công cơ học, động năng, thế năng và định luật bảo toàn động lượng.',
    previewText: 'Định luật I (Quán tính), Định luật II (F = ma), Định luật III (Hành động - Phản hành động), Định luật bảo toàn cơ năng và động lượng.',
    pageCount: 2,
    downloadsCount: 112,
    isAuthorVerified: true,
    pages: [
      {
        title: '1. Ba Định luật Chuyển động của Newton',
        text: `## 1.1 Các nguyên lý cơ bản
• **Định luật I (Quán tính):** Một vật không chịu tác dụng của lực nào hoặc chịu các lực có hợp lực bằng 0 sẽ giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.
• **Định luật II:** Gia tốc của vật cùng hướng với hợp lực tác dụng và tỷ lệ thuận với độ lớn hợp lực:
$$\\vec{F}_{\\text{net}} = m\\vec{a} = \\frac{d\\vec{p}}{dt}$$
• **Định luật III:** Khi vật A tác dụng lên vật B một lực $\\vec{F}_{AB}$, vật B đồng thời tác dụng lại vật A một phản lực $\\vec{F}_{BA} = -\\vec{F}_{AB}$ cùng phương, ngược chiều, cùng độ lớn (đặt vào hai vật khác nhau).`
      },
      {
        title: '2. Công, Cơ năng & Định luật Bảo toàn',
        text: `## 2.1 Năng lượng và Động lượng
• **Công cơ học:** $A = F \\cdot s \\cdot \\cos\\alpha$. Công suất tức thời $P = \\vec{F} \\cdot \\vec{v}$.
• **Động năng:** $W_đ = \\frac{1}{2}mv^2$. Định lý động năng: $A_{\\text{ngoại lực}} = \\Delta W_đ$.
• **Bảo toàn cơ năng:** Trong trường lực thế (trọng lực, lực đàn hồi), nếu không có ma sát: $W = W_đ + W_t = \\text{const}$.
• **Bảo toàn động lượng:** Trong hệ cô lập ($\\sum \\vec{F}_{\\text{ngoại}} = \\vec{0}$), tổng động lượng $\\sum m_i \\vec{v}_i$ được bảo toàn tuyệt đối.`
      }
    ]
  },

  // 7. AI & Học máy — Book (50V, Hạng S)
  {
    id: '00000000-0000-4000-8000-000000000107',
    title: 'Nhập môn Học máy & Mạng Nơ-ron Sâu (Machine Learning)',
    author: 'TS. Nguyễn Hải Đăng (Viện AI)',
    aiScore: 96,
    price: 50,
    type: 'book',
    category: 'ai_ml',
    subjectLabel: 'AI & Học máy',
    date: '09/12/2026',
    summary: 'Giáo trình toàn diện về Học có giám sát, Bias-Variance Tradeoff, Regularization L1/L2, Gradient Descent, CNN và kiến trúc Transformer.',
    previewText: 'Chương 1: Hồi quy tuyến tính & Logistic. Chương 2: Bias-Variance Tradeoff & Overfitting. Chương 3: Mạng Nơ-ron & Transformer Self-Attention.',
    pageCount: 5,
    downloadsCount: 312,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Học có giám sát — Linear & Logistic Regression',
        text: `## 1.1 Hồi quy tuyến tính (Linear Regression)
Dự đoán giá trị liên tục $\\hat{y} = w^T x + b$ bằng cách tối thiểu hóa hàm mất mát MSE:
$$\\mathcal{L}(w, b) = \\frac{1}{N} \\sum_{i=1}^N (\\hat{y}_i - y_i)^2$$
Nghiệm giải tích (Normal Equation): $w^* = (X^T X)^{-1} X^T y$.

## 1.2 Hồi quy Logistic (Phân loại nhị phân)
Áp dụng hàm Sigmoid $\\sigma(z) = \\frac{1}{1 + e^{-z}}$ để biến đổi đầu ra thành xác suất $P(y=1 \\mid x) \\in (0, 1)$, tối ưu hóa bằng hàm mất mát Binary Cross-Entropy:
$$\\mathcal{L}_{\\text{BCE}} = -\\frac{1}{N} \\sum_{i=1}^N \\left[y_i \\log(\\hat{y}_i) + (1-y_i)\\log(1-\\hat{y}_i)\\right]$$`
      },
      {
        title: 'Chương 2: Đánh đổi Bias-Variance & Chống Overfitting',
        text: `## 2.1 Phân tích Sai số Tổng quát
Sai số kỳ vọng của mô hình được phân tách thành ba thành phần:
$$\\text{Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Noise}$$
• **Underfitting (High Bias):** Mô hình quá đơn giản, học không hết quy luật trên tập train lẫn test.
• **Overfitting (High Variance):** Mô hình học thuộc nhiễu của tập train, sai số tập train rất thấp nhưng tập test cao.

## 2.2 Kỹ thuật Regularization
• **Ridge (L2):** Cộng $\\lambda \\|w\\|_2^2$ làm trọng số nhỏ đều.
• **Lasso (L1):** Cộng $\\lambda \\|w\\|_1$ giúp triệt tiêu trọng số thừa về 0 (chọn đặc trưng tự động).
• **Dropout & Early Stopping:** Tắt ngẫu nhiên nơ-ron khi huấn luyện mạng sâu.`
      },
      {
        title: 'Chương 3: Cây Quyết định, Random Forest & Gradient Boosting',
        text: `## 3.1 Tiêu chí phân nhánh Cây Quyết định
Chọn thuộc tính phân nhánh giúp giảm tối đa độ hỗn loạn (Impurity):
• **Gini Impurity:** $G = 1 - \\sum_{k=1}^C p_k^2$
• **Entropy:** $H = -\\sum_{k=1}^C p_k \\log_2(p_k)$, tối đa hóa Information Gain.

## 3.2 Học kết hợp (Ensemble Learning)
• **Bagging (Random Forest):** Huấn luyện song song nhiều cây độc lập trên các tập mẫu bootstrap, giảm mạnh Variance.
• **Boosting (XGBoost, LightGBM):** Huấn luyện tuần tự các cây mới để sửa phần sai số còn dư (residual) của các cây trước, đạt độ chính xác hàng đầu trên dữ liệu bảng.`
      },
      {
        title: 'Chương 4: Mạng Tích chập (CNN) cho Thị giác Máy tính',
        text: `## 4.1 Cơ chế Tích chập & Chia sẻ Trọng số
Thay vì kết nối dày đặc toàn bộ pixel, CNN dùng các bộ lọc (Kernel) trượt qua ảnh để trích xuất đặc trưng không gian bất biến tịnh tiến:
• Các tầng đầu học cạnh, góc, kết cấu đơn giản.
• Các tầng sâu tổng hợp thành bộ phận vật thể và ngữ nghĩa tổng thể.
• **Pooling (Max/Average Pooling):** Giảm kích thước không gian, tăng vùng tiếp nhận (Receptive Field) và giảm tham số.
• **Residual Connection (ResNet):** Kết nối tắt $y = F(x) + x$ giải quyết triệt để vấn đề triệt tiêu đạo hàm (Vanishing Gradient) ở mạng hàng trăm tầng.`
      },
      {
        title: 'Chương 5: Kiến trúc Transformer & Self-Attention',
        text: `## 5.1 Scaled Dot-Product Attention
Cơ chế cốt lõi thay thế hoàn toàn RNN/LSTM nhờ khả năng xử lý song song toàn bộ chuỗi văn bản:
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V$$
Trong đó $Q$ (Query), $K$ (Key), $V$ (Value) được chiếu tuyến tính từ embedding đầu vào, chia cho $\\sqrt{d_k}$ để ổn định gradient trước khi qua softmax.

**Multi-Head Attention** chạy song song nhiều đầu chú ý để cùng lúc nắm bắt quan hệ cú pháp, ngữ nghĩa và tham chiếu xa trong câu, kết hợp **Positional Encoding** để bảo toàn thứ tự từ.`
      }
    ]
  },

  // 8. Kỹ thuật phần mềm — Book (30V, Hạng A)
  {
    id: '00000000-0000-4000-8000-000000000108',
    title: 'Kiến trúc Phần mềm, Design Patterns & Nguyên lý SOLID',
    author: 'KS. Trần Nhật Minh',
    aiScore: 92,
    price: 30,
    type: 'book',
    category: 'software',
    subjectLabel: 'Kỹ thuật phần mềm',
    date: '06/12/2026',
    summary: '5 nguyên lý SOLID, các mẫu thiết kế kinh điển (Singleton, Factory, Strategy, Observer, Adapter) và kiến trúc Clean Architecture trong dự án thực tế.',
    previewText: 'Chương 1: 5 Nguyên lý SOLID. Chương 2: Nhóm Creational & Structural Patterns. Chương 3: Behavioral Patterns & Clean Architecture.',
    pageCount: 4,
    downloadsCount: 175,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: 5 Nguyên lý Thiết kế SOLID',
        text: `## 1.1 Nền tảng Mã nguồn Dễ bảo trì
• **S — Single Responsibility Principle:** Một lớp/module chỉ nên có duy nhất một lý do để thay đổi.
• **O — Open/Closed Principle:** Mở cho việc mở rộng (qua kế thừa/interface), đóng với việc sửa đổi code cũ đang chạy ổn định.
• **L — Liskov Substitution Principle:** Đối tượng lớp con phải thay thế được lớp cha mà không làm sai lệch tính đúng đắn của chương trình.
• **I — Interface Segregation Principle:** Tách các interface lớn thành nhiều interface nhỏ chuyên biệt theo nhu cầu của từng client.
• **D — Dependency Inversion Principle:** Module cấp cao không phụ thuộc trực tiếp vào module cấp thấp; cả hai đều phụ thuộc vào abstraction.`
      },
      {
        title: 'Chương 2: Creational & Structural Patterns',
        text: `## 2.1 Khởi tạo đối tượng (Creational)
• **Factory Method / Abstract Factory:** Tách rời logic khởi tạo đối tượng khỏi code sử dụng, dễ dàng hoán đổi nhà cung cấp (ví dụ: chuyển đổi AI Provider OpenAI/Gemini).
• **Builder:** Dựng đối tượng phức tạp có nhiều tham số tùy chọn theo từng bước rõ ràng.

## 2.2 Cấu trúc (Structural)
• **Adapter:** Chuyển đổi giao diện của một thư viện cũ/bên thứ 3 sang giao diện mà hệ thống hiện tại mong muốn.
• **Decorator:** Gắn thêm hành vi mới (như logging, caching, auth) bọc quanh đối tượng mà không sửa lớp gốc.`
      },
      {
        title: 'Chương 3: Behavioral Patterns & Giao tiếp Sự kiện',
        text: `## 3.1 Hành vi (Behavioral)
• **Strategy:** Đóng gói một họ thuật toán (ví dụ: chiến lược tính giá hoặc chiến lược phân trang) để có thể hoán đổi linh hoạt lúc chạy.
• **Observer / Pub-Sub:** Một chủ thể phát thông báo tự động tới nhiều đối tượng đăng ký theo dõi khi trạng thái thay đổi.
• **Command:** Đóng gói yêu cầu thành đối tượng độc lập để hỗ trợ hàng đợi, ghi log và cơ chế Hoàn tác / Làm lại (Undo/Redo).`
      },
      {
        title: 'Chương 4: Clean Architecture & Kiểm thử',
        text: `## 4.1 Quy tắc Phụ thuộc Hướng tâm
Chia hệ thống thành 4 lớp đồng tâm: **Entities** (lõi nghiệp vụ) $\\leftarrow$ **Use Cases** $\\leftarrow$ **Interface Adapters** $\\leftarrow$ **Frameworks & DB**.
Mọi phụ thuộc chỉ được phép trỏ vào trong; phần lõi nghiệp vụ không bao giờ import trực tiếp thư viện UI hay SQL driver. Nhờ đó ta có thể viết Unit Test nhanh trong vài mili-giây bằng mock adapter mà không cần khởi động DB thật.`
      }
    ]
  },

  // 9. Kỹ thuật phần mềm — Book (30V, Hạng A)
  {
    id: '00000000-0000-4000-8000-000000000109',
    title: 'Phát triển Web Hiện đại với React, TypeScript & Next.js',
    author: 'Lê Vũ Nam (Senior Frontend)',
    aiScore: 91,
    price: 30,
    type: 'book',
    category: 'software',
    subjectLabel: 'Kỹ thuật phần mềm',
    date: '07/12/2026',
    summary: 'Kiến trúc Component, Hooks, tối ưu render với memo/useCallback, định tuyến App Router và chiến lược tối ưu Core Web Vitals.',
    previewText: 'Chương 1: Mô hình Component & Hooks. Chương 2: Tối ưu hiệu năng Render. Chương 3: Next.js App Router, Static Export & Bảo mật CSP.',
    pageCount: 4,
    downloadsCount: 204,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Tư duy Component & Quản lý State',
        text: `## 1.1 Luồng dữ liệu một chiều & Hooks
React tổ chức giao diện thành cây các hàm thuần túy ánh xạ từ trạng thái sang DOM ảo ($UI = f(state)$).
• **useState / useReducer:** Quản lý trạng thái cục bộ; ưu tiên \`useReducer\` khi nhiều chuyển đổi trạng thái phụ thuộc lẫn nhau.
• **useEffect:** Chỉ dùng để đồng bộ với hệ thống bên ngoài (DOM event, WebSocket, timer), luôn khai báo đầy đủ cleanup function để tránh rò rỉ bộ nhớ.
• **Custom Hooks:** Trích xuất logic dùng chung (như kéo thả, debounce, xác thực) giúp component UI sạch sẽ, dễ kiểm thử.`
      },
      {
        title: 'Chương 2: Tối ưu Hiệu năng 60 FPS',
        text: `## 2.1 Tránh Re-render Thừa & Bảo toàn Độ nét
• Bọc các phần tử nặng (như sách, thẻ bài trên canvas lớn) bằng \`React.memo\` kèm props ổn định (\`useCallback\`, \`useMemo\`).
• **rAF Coalescing:** Khi xử lý sự kiện tần suất cao (cuộn chuột zoom, kéo pan), gom nhiều sự kiện vào 1 lần cập nhật mỗi khung hình (16.6ms) qua \`requestAnimationFrame\`.
• **Viewport Culling:** Chỉ mount hoặc render các phần tử nằm trong vùng nhìn thấy của màn hình cộng thêm khoảng đệm an toàn.`
      },
      {
        title: 'Chương 3: Next.js App Router & Static Export',
        text: `## 3.1 Server vs Client Components
Next.js App Router mặc định render component trên server giúp giảm kích thước JS gửi xuống trình duyệt. Các component có tương tác sự kiện hoặc truy cập \`window\`/\`localStorage\` phải khai báo chỉ thị \`'use client'\`.
Với mô hình \`output: 'export'\`, toàn bộ các tuyến trang được biên dịch trước thành HTML/CSS/JS tĩnh để triển khai miễn phí trên CDN hoặc GitHub Pages với độ trễ cực thấp.`
      },
      {
        title: 'Chương 4: TypeScript Chặt chẽ & Bảo mật Frontend',
        text: `## 4.1 Type Safety & Content Security Policy (CSP)
• Dùng Discriminated Unions (ví dụ \`type ItemType = 'book' | 'paper' | 'sticky_note'\`) để trình biên dịch kiểm tra vét cạn mọi trường hợp trong \`switch/if\`.
• Thiết lập chính sách **CSP** giới hạn rõ nguồn tải script, ảnh và API được phép kết nối, kết hợp xác thực OAuth2 PKCE và lưu trữ an toàn để phòng chống XSS.`
      }
    ]
  },

  // 10. Khoa học máy tính — Book (30V, Hạng A)
  {
    id: '00000000-0000-4000-8000-000000000110',
    title: 'Hệ điều hành & Mạng máy tính — Tiến trình, Bộ nhớ & TCP/IP',
    author: 'TS. Hoàng Gia Khánh',
    aiScore: 90,
    price: 30,
    type: 'book',
    category: 'cs',
    subjectLabel: 'Khoa học máy tính',
    date: '05/12/2026',
    summary: 'Cơ chế lập lịch CPU, Deadlock, phân trang bộ nhớ ảo, mô hình OSI 7 tầng, bắt tay 3 bước TCP, định tuyến IP và giao thức HTTP/HTTPS.',
    previewText: 'Chương 1: Tiến trình, Luồng & Lập lịch CPU. Chương 2: Bộ nhớ ảo & Deadlock. Chương 3: Mô hình TCP/IP, DNS & Bảo mật TLS.',
    pageCount: 4,
    downloadsCount: 153,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: Tiến trình (Process) & Luồng (Thread)',
        text: `## 1.1 Sự khác biệt cốt lõi
• **Process:** Chương trình đang thực thi có không gian địa chỉ bộ nhớ độc lập. Chuyển ngữ cảnh giữa các process tốn nhiều chi phí.
• **Thread:** Đơn vị thực thi nhỏ nhất nằm trong process, chia sẻ chung Heap và tài nguyên của process nhưng có Stack và thanh ghi riêng.

## 1.2 Thuật toán lập lịch CPU
• **FCFS & SJF:** SJF cho thời gian chờ trung bình tối ưu nhưng có thể gây đói tài nguyên (Starvation) cho tác vụ dài.
• **Round Robin:** Chia lát thời gian (Time Quantum) đều nhau, đảm bảo tính phản hồi cho hệ thống tương tác.`
      },
      {
        title: 'Chương 2: Đồng bộ, Deadlock & Bộ nhớ Ảo',
        text: `## 2.1 4 Điều kiện xảy ra Deadlock (Coffman)
Bế tắc xảy ra đồng thời khi thỏa mãn đủ 4 điều kiện:
1. Loại trừ tương hỗ (Mutual Exclusion).
2. Giữ và chờ (Hold and Wait).
3. Không trưng dụng (No Preemption).
4. Chờ vòng tròn (Circular Wait).

## 2.2 Phân trang Bộ nhớ ảo (Paging)
Chia bộ nhớ vật lý thành các Frame và bộ nhớ logic thành các Page cùng kích thước, ánh xạ qua **Page Table** và tăng tốc phần cứng bằng bộ nhớ đệm **TLB**.`
      },
      {
        title: 'Chương 3: Kiến trúc TCP/IP & Giao thức Truyền tải',
        text: `## 3.1 So sánh TCP và UDP
• **TCP:** Hướng kết nối, bắt tay 3 bước (SYN $\\to$ SYN-ACK $\\to$ ACK), đảm bảo thứ tự và không mất gói tin nhờ cơ chế kiểm soát tắc nghẽn và gửi lại. Phù hợp cho HTTP, Web, Email.
• **UDP:** Không kết nối, tiêu đề gọn nhẹ 8 byte, độ trễ cực thấp, chấp nhận mất gói. Phù hợp cho DNS, VoIP, Video Streaming, Game thời gian thực.`
      },
      {
        title: 'Chương 4: Tầng Ứng dụng — DNS, HTTP/2 & TLS',
        text: `## 4.1 Vòng đời một Request Web
1. Trình duyệt phân giải tên miền qua hệ thống **DNS** (thường chạy trên UDP cổng 53).
2. Thiết lập kết nối TCP và bắt tay **TLS** để trao đổi khóa phiên mã hóa đầu cuối (HTTPS).
3. Gửi yêu cầu **HTTP** (GET/POST/PUT/DELETE) với mã trạng thái phản hồi chuẩn (2xx Thành công, 3xx Chuyển hướng, 4xx Lỗi Client, 5xx Lỗi Server).`
      }
    ]
  },

  // 11. Khoa học dữ liệu — Paper (15V, Hạng B)
  {
    id: '00000000-0000-4000-8000-000000000111',
    title: 'Thiết kế Cơ sở dữ liệu Quan hệ, Chuẩn hóa 3NF & Tối ưu SQL',
    author: 'KS. Nguyễn Thảo Vy',
    aiScore: 89,
    price: 15,
    type: 'paper',
    category: 'data',
    subjectLabel: 'Khoa học dữ liệu',
    date: '06/12/2026',
    summary: 'Các dạng chuẩn 1NF, 2NF, 3NF, thuộc tính ACID của giao dịch, cơ chế B-Tree Index và cách tránh N+1 Query trong PostgreSQL.',
    previewText: '1. Chuẩn hóa 1NF → 2NF → 3NF. 2. Thuộc tính giao dịch ACID & Mức cô lập. 3. B-Tree Index, Composite Index và đọc EXPLAIN ANALYZE.',
    pageCount: 3,
    downloadsCount: 167,
    isAuthorVerified: true,
    pages: [
      {
        title: '1. Chuẩn hóa Cơ sở dữ liệu (1NF – 3NF)',
        text: `## 1.1 Các mức chuẩn hóa chống dư thừa dữ liệu
• **1NF (Dạng chuẩn 1):** Mọi thuộc tính chỉ chứa giá trị nguyên tử (Atomic), không chứa mảng hay nhóm lặp trong một ô.
• **2NF (Dạng chuẩn 2):** Đạt 1NF và mọi thuộc tính không khóa phải phụ thuộc hoàn toàn vào toàn bộ khóa chính (loại bỏ phụ thuộc bộ phận trên khóa ghép).
• **3NF (Dạng chuẩn 3):** Đạt 2NF và không có thuộc tính không khóa nào phụ thuộc bắc cầu vào khóa chính ($A \\to B \\to C$).`
      },
      {
        title: '2. Giao dịch ACID & Toàn vẹn Dữ liệu',
        text: `## 2.1 Bốn trụ cột ACID
• **Atomicity (Nguyên tử):** Giao dịch hoặc thành công trọn vẹn, hoặc rollback toàn bộ (ví dụ: chuyển ViToken trừ người mua và cộng tác giả trong cùng một RPC).
• **Consistency (Nhất quán):** Dữ liệu luôn thỏa mãn mọi ràng buộc CHECK, FOREIGN KEY trước và sau giao dịch.
• **Isolation (Cô lập):** Các giao dịch chạy đồng thời không làm sai lệch trạng thái của nhau (MVCC, Row-level lock \`FOR UPDATE\`).
• **Durability (Bền vững):** Dữ liệu đã commit được ghi bền xuống đĩa (WAL).`
      },
      {
        title: '3. Chiến lược Đánh chỉ mục (Indexing) & EXPLAIN',
        text: `## 3.1 Tối ưu Truy vấn PostgreSQL
• **B-Tree Index:** Mặc định và hiệu quả nhất cho truy vấn bằng (\`=\`), so sánh khoảng (\`<\`, \`>\`, \`BETWEEN\`) và sắp xếp (\`ORDER BY\`).
• **Quy tắc cột trái của Composite Index:** Chỉ mục trên \`(space_id, created_at)\` hỗ trợ tốt truy vấn lọc theo \`space_id\` hoặc cả hai, nhưng không tối ưu nếu chỉ lọc theo \`created_at\`.
• Dùng \`EXPLAIN ANALYZE\` để phát hiện \`Seq Scan\` trên bảng lớn và bổ sung Index đúng chỗ.`
      }
    ]
  },

  // 12. Ngoại ngữ & Luật — Book (15V, Hạng B)
  {
    id: '00000000-0000-4000-8000-000000000112',
    title: 'Cẩm nang Ngữ pháp & Viết Học thuật IELTS Academic (Band 7.5+)',
    author: 'ThS. Phạm Ngọc Hà (IELTS 8.5)',
    aiScore: 91,
    price: 15,
    type: 'book',
    category: 'humanities',
    subjectLabel: 'Ngoại ngữ & Luật',
    date: '08/12/2026',
    summary: 'Cấu trúc câu phức ăn điểm Grammatical Range, chiến lược viết IELTS Writing Task 1 (biểu đồ/quy trình) và Task 2 (Opinion, Discussion, Problem-Solution).',
    previewText: 'Chương 1: 4 Tiêu chí chấm điểm Writing. Chương 2: Ngôn ngữ mô tả xu hướng Task 1. Chương 3: Lập luận PEEL cho Task 2.',
    pageCount: 4,
    downloadsCount: 245,
    isAuthorVerified: true,
    pages: [
      {
        title: 'Chương 1: 4 Tiêu chí Chấm điểm & Câu Phức Chuẩn',
        text: `## 1.1 Tiêu chí Đánh giá IELTS Writing
Bài viết được chấm đều trên 4 trụ cột (mỗi cột 25%):
1. **Task Achievement / Response:** Trả lời đúng trọng tâm, đủ ý, có quan điểm rõ ràng xuyên suốt.
2. **Coherence & Cohesion:** Mạch lạc giữa các đoạn, dùng từ nối tự nhiên không lạm dụng.
3. **Lexical Resource:** Dùng từ vựng học thuật chính xác theo văn cảnh (Collocations), tránh lặp từ.
4. **Grammatical Range & Accuracy:** Kết hợp linh hoạt câu đơn, câu ghép, mệnh đề quan hệ, câu điều kiện và đảo ngữ.`
      },
      {
        title: 'Chương 2: Chiến lược IELTS Writing Task 1',
        text: `## 2.1 Bố cục 4 đoạn chuẩn (150+ từ, 20 phút)
• **Introduction:** Diễn đạt lại đề bài (Paraphrase) bằng từ đồng nghĩa và cấu trúc khác.
• **Overview (Quan trọng nhất):** Nêu 2–3 xu hướng tổng quát nổi bật nhất hoặc giá trị cao nhất/thấp nhất — tuyệt đối không đưa số liệu chi tiết vào Overview.
• **Body 1 & Body 2:** Nhóm số liệu thông minh theo thời gian hoặc theo đối tượng để so sánh.

Từ vựng mô tả biến động: *surge, soar, plummet, fluctuate, plateau, account for, overtake*.`
      },
      {
        title: 'Chương 3: Mô hình Lập luận PEEL cho Task 2',
        text: `## 3.1 Cấu trúc một đoạn Thân bài (Body Paragraph)
Áp dụng công thức **PEEL** để bài nghị luận chặt chẽ, thuyết phục:
• **P — Point:** Câu chủ đề nêu luận điểm chính của đoạn.
• **E — Explain:** Giải thích nguyên nhân hoặc cơ chế tại sao luận điểm đó đúng.
• **E — Example:** Đưa ví dụ cụ thể, thực tế hoặc giả định hợp lý để minh họa.
• **L — Link:** Chốt lại đoạn, liên kết trực tiếp về câu hỏi đề bài.`
      },
      {
        title: 'Chương 4: Tránh các Lỗi Phổ biến Mất điểm',
        text: `## 4.1 Danh sách Kiểm tra trước khi Nộp bài
• Không viết tắt (*don’t, can’t* $\\to$ *do not, cannot*) trong văn phong học thuật.
• Tránh tuyệt đối lỗi **Comma Splice** (nối hai mệnh đề độc lập chỉ bằng dấu phẩy mà thiếu liên từ hoặc dấu chấm phẩy).
• Kiểm tra sự hòa hợp chủ ngữ – động từ (Subject-Verb Agreement) và chia đúng thì (quá khứ cho số liệu lịch sử ở Task 1).`
      }
    ]
  },

  // 13. Toán học — Exam (30V, 6 câu hỏi thật)
  {
    id: '00000000-0000-4000-8000-000000000113',
    title: 'Đề Thi Thử Toán Cao Cấp: Giải Tích & Đại Số Tuyến Tính',
    author: 'CLB Học Thuật Toán - Tin',
    aiScore: 93,
    price: 30,
    type: 'exam',
    category: 'math',
    subjectLabel: 'Toán học',
    date: '09/12/2026',
    summary: 'Bộ đề thi trắc nghiệm tương tác gồm 6 câu hỏi trọng tâm về ma trận khả nghịch, định thức, trị riêng, giới hạn L’Hôpital và tích phân.',
    previewText: 'Câu 1: Điều kiện ma trận vuông khả nghịch. Câu 2: Trị riêng của ma trận. Câu 3: Giới hạn cơ bản. Câu 4: Chuỗi Riemann. Câu 5: Định lý Newton-Leibniz. Câu 6: Hạng của ma trận.',
    pageCount: 6,
    downloadsCount: 184,
    isAuthorVerified: true,
    pages: [
      { title: 'Câu 1: Ma trận khả nghịch', text: 'Kiểm tra điều kiện cần và đủ để ma trận vuông cấp n khả nghịch.' },
      { title: 'Câu 2: Giá trị riêng', text: 'Phương trình đặc trưng và tính chất tổng các giá trị riêng.' },
      { title: 'Câu 3: Giới hạn hàm số', text: 'Tính giới hạn dạng vô định bằng quy tắc L’Hôpital.' },
      { title: 'Câu 4: Sự hội tụ của chuỗi số', text: 'Áp dụng tiêu chuẩn chuỗi Riemann.' },
      { title: 'Câu 5: Tích phân từng phần', text: 'Thứ tự ưu tiên đặt ẩn phụ khi tính tích phân.' },
      { title: 'Câu 6: Định lý Rank-Nullity', text: 'Mối quan hệ giữa hạng ma trận và số chiều không gian hạt nhân.' },
    ],
    examQuestions: [
      {
        id: 'm1',
        question: 'Cho ma trận vuông A cỡ n × n. Điều kiện nào sau đây KHÔNG tương đương với việc A khả nghịch?',
        options: ['det(A) ≠ 0', 'rank(A) = n', 'A có ít nhất một giá trị riêng bằng 0', 'Hệ phương trình Ax = 0 chỉ có nghiệm tầm thường'],
        correctAnswer: 2,
        explanation: 'A khả nghịch khi và chỉ khi 0 KHÔNG phải là giá trị riêng của A (vì det(A) bằng tích các giá trị riêng).'
      },
      {
        id: 'm2',
        question: 'Tổng tất cả các giá trị riêng của một ma trận vuông A bằng giá trị nào sau đây?',
        options: ['Định thức det(A)', 'Vết (Trace) của ma trận A', 'Hạng rank(A)', 'Chuẩn Frobenius của A'],
        correctAnswer: 1,
        explanation: 'Theo định lý Viète trên đa thức đặc trưng, tổng các giá trị riêng luôn bằng vết Tr(A) (tổng các phần tử trên đường chéo chính).'
      },
      {
        id: 'm3',
        question: 'Giá trị của giới hạn lim (x → 0) của (sin(3x) / x) là bao nhiêu?',
        options: ['0', '1', '3', '1/3'],
        correctAnswer: 2,
        explanation: 'Áp dụng giới hạn cơ bản lim(sin(u)/u) = 1: sin(3x)/x = 3 · (sin(3x)/(3x)) → 3 khi x → 0.'
      },
      {
        id: 'm4',
        question: 'Chuỗi số dương ∑ (1 / n^α) từ n = 1 đến ∞ hội tụ khi và chỉ khi:',
        options: ['α > 0', 'α ≥ 1', 'α > 1', 'α < 1'],
        correctAnswer: 2,
        explanation: 'Đây là chuỗi Riemann chuẩn: hội tụ khi α > 1 và phân kỳ khi α ≤ 1 (ví dụ chuỗi điều hòa α = 1 phân kỳ).'
      },
      {
        id: 'm5',
        question: 'Để tính tích phân ∫ x · ln(x) dx bằng phương pháp tích phân từng phần, ta nên đặt u bằng gì?',
        options: ['u = x', 'u = ln(x)', 'u = x · ln(x)', 'u = 1/x'],
        correctAnswer: 1,
        explanation: 'Theo thứ tự ưu tiên đặt u (Logarit – Đa thức – Lượng giác – Mũ), ta đặt u = ln(x) và dv = x dx để khử logarit.'
      },
      {
        id: 'm6',
        question: 'Cho ma trận A kích thước 4 × 6 có rank(A) = 4. Số chiều của không gian nghiệm hệ thuần nhất Ax = 0 (dim ker A) là:',
        options: ['0', '2', '4', '6'],
        correctAnswer: 1,
        explanation: 'Theo định lý Rank-Nullity: rank(A) + dim(ker A) = số cột = 6 ⇒ dim(ker A) = 6 - 4 = 2.'
      }
    ]
  },

  // 14. AI & Học máy — Exam (30V, 6 câu hỏi thật)
  {
    id: '00000000-0000-4000-8000-000000000114',
    title: 'Đề Thi Thử Học Máy & Đánh Giá Mô Hình AI (ML Basics)',
    author: 'Nhóm Nghiên cứu AI Lab',
    aiScore: 95,
    price: 30,
    type: 'exam',
    category: 'ai_ml',
    subjectLabel: 'AI & Học máy',
    date: '09/12/2026',
    summary: 'Bộ đề trắc nghiệm 6 câu chuẩn mực về Overfitting, Regularization L1/L2, F1-Score, Precision/Recall, Gradient Descent và cơ chế Attention.',
    previewText: 'Câu 1: Phân biệt Precision & Recall. Câu 2: Overfitting & Regularization. Câu 3: L1 vs L2. Câu 4: Softmax & Cross-Entropy. Câu 5: Attention scaling. Câu 6: Random Forest.',
    pageCount: 6,
    downloadsCount: 221,
    isAuthorVerified: true,
    pages: [
      { title: 'Câu 1: Precision vs Recall', text: 'Lựa chọn thước đo đánh giá cho bài toán chẩn đoán bệnh hiếm.' },
      { title: 'Câu 2: Hiện tượng Overfitting', text: 'Nhận diện dấu hiệu High Variance trên tập huấn luyện và kiểm thử.' },
      { title: 'Câu 3: Regularization L1 & L2', text: 'Tác động của Lasso (L1) lên vector trọng số.' },
      { title: 'Câu 4: Hàm kích hoạt tầng cuối', text: 'Chọn hàm kích hoạt cho bài toán phân loại đa lớp loại trừ lẫn nhau.' },
      { title: 'Câu 5: Scaled Dot-Product Attention', text: 'Ý nghĩa của phép chia cho căn bậc hai của d_k.' },
      { title: 'Câu 6: Bagging & Random Forest', text: 'Cơ chế giảm phương sai của mô hình Ensemble.' },
    ],
    examQuestions: [
      {
        id: 'ai1',
        question: 'Trong bài toán sàng lọc ung thư (bỏ sót ca bệnh rất nguy hiểm), thước đo nào cần được ưu tiên tối đa hóa?',
        options: ['Specificity', 'Recall (Độ nhạy)', 'Accuracy thô', 'R-squared'],
        correctAnswer: 1,
        explanation: 'Recall = TP / (TP + FN) đo tỷ lệ phát hiện đúng trên tổng số ca bệnh thực tế, giúp giảm thiểu âm tính giả (FN).'
      },
      {
        id: 'ai2',
        question: 'Dấu hiệu điển hình của hiện tượng Overfitting (Quá khớp) khi huấn luyện mô hình là gì?',
        options: ['Sai số tập Train cao và tập Test cũng cao', 'Sai số tập Train rất thấp nhưng sai số tập Test cao', 'Sai số tập Test thấp hơn tập Train', 'Learning rate quá nhỏ nên không hội tụ'],
        correctAnswer: 1,
        explanation: 'Overfitting xảy ra khi mô hình học thuộc cả nhiễu của tập huấn luyện, khiến kết quả Train rất tốt nhưng tổng quát hóa kém trên dữ liệu mới.'
      },
      {
        id: 'ai3',
        question: 'Điểm khác biệt chính của L1 Regularization (Lasso) so với L2 Regularization (Ridge) là:',
        options: ['L1 luôn hội tụ chậm hơn L2', 'L1 có xu hướng ép nhiều trọng số về đúng 0 (tạo mô hình thưa)', 'L1 chỉ dùng cho bài toán phân cụm không giám sát', 'L2 làm tăng số lượng tham số của mạng'],
        correctAnswer: 1,
        explanation: 'Hình học của chuẩn L1 có các đỉnh nhọn trên trục tọa độ nên dễ đẩy các trọng số ít quan trọng về chính xác 0, giúp chọn lọc đặc trưng.'
      },
      {
        id: 'ai4',
        question: 'Ở tầng đầu ra của mạng phân loại ảnh thành 10 lớp rời nhau (chữ số 0–9), hàm kích hoạt phù hợp nhất là:',
        options: ['ReLU', 'Tanh', 'Softmax', 'Linear'],
        correctAnswer: 2,
        explanation: 'Softmax chuẩn hóa vector điểm số logits thành phân phối xác suất có tổng bằng 1 trên cả 10 lớp.'
      },
      {
        id: 'ai5',
        question: 'Trong công thức Attention(Q, K, V) = softmax(QK^T / √d_k) V, phép chia cho √d_k nhằm mục đích gì?',
        options: ['Giảm số lượng tham số của ma trận Q', 'Ngăn tích vô hướng quá lớn đẩy Softmax vào vùng bão hòa có gradient gần 0', 'Thay thế lớp Batch Normalization', 'Chuyển dữ liệu sang không gian phức'],
        correctAnswer: 1,
        explanation: 'Khi d_k lớn, phương sai của tích QK^T tăng theo d_k; chia cho √d_k giữ phương sai bằng 1 để gradient truyền qua Softmax ổn định.'
      },
      {
        id: 'ai6',
        question: 'Thuật toán Random Forest cải thiện so với một Cây Quyết định đơn lẻ chủ yếu bằng cách nào?',
        options: ['Giảm Bias bằng cách huấn luyện tuần tự', 'Giảm Variance bằng kỹ thuật Bagging và chọn ngẫu nhiên tập con đặc trưng', 'Loại bỏ hoàn toàn nhu cầu chia tập train/test', 'Sử dụng hồi quy tuyến tính ở mỗi nút lá'],
        correctAnswer: 1,
        explanation: 'Random Forest lấy trung bình (hoặc bầu chọn) từ nhiều cây độc lập xây trên mẫu bootstrap và tập đặc trưng ngẫu nhiên để giảm mạnh Variance.'
      }
    ]
  },

  // 15. Khoa học máy tính — Exam (15V, 6 câu hỏi thật)
  {
    id: '00000000-0000-4000-8000-000000000115',
    title: 'Đề Thi Trắc Nghiệm Hệ Điều Hành, Mạng & Cơ Sở Dữ Liệu',
    author: 'Ban Chuyên Môn Khoa CNTT',
    aiScore: 91,
    price: 15,
    type: 'exam',
    category: 'cs',
    subjectLabel: 'Khoa học máy tính',
    date: '08/12/2026',
    summary: 'Bộ đề tổng hợp 6 câu hỏi cốt lõi về Độ phức tạp thuật toán, Deadlock, Bắt tay TCP, B-Tree Index và Chuẩn hóa CSDL.',
    previewText: 'Câu 1: Độ phức tạp tìm kiếm nhị phân. Câu 2: Điều kiện Deadlock. Câu 3: Bắt tay 3 bước TCP. Câu 4: Giao thức DNS. Câu 5: Chuẩn 3NF. Câu 6: Thuộc tính ACID.',
    pageCount: 6,
    downloadsCount: 176,
    isAuthorVerified: true,
    pages: [
      { title: 'Câu 1: Tìm kiếm nhị phân', text: 'Đánh giá độ phức tạp thời gian trường hợp xấu nhất.' },
      { title: 'Câu 2: Ngăn ngừa Deadlock', text: 'Bốn điều kiện Coffman dẫn đến bế tắc tài nguyên.' },
      { title: 'Câu 3: Thiết lập kết nối TCP', text: 'Thứ tự các gói tin trong bắt tay 3 bước.' },
      { title: 'Câu 4: Tầng giao vận của DNS', text: 'Giao thức mặc định cho truy vấn phân giải tên miền.' },
      { title: 'Câu 5: Chuẩn hóa dữ liệu 3NF', text: 'Loại bỏ phụ thuộc bắc cầu trong thiết kế bảng.' },
      { title: 'Câu 6: Tính nguyên tử ACID', text: 'Đảm bảo an toàn cho giao dịch tài chính.' },
    ],
    examQuestions: [
      {
        id: 'cs1',
        question: 'Độ phức tạp thời gian ở trường hợp xấu nhất của thuật toán Tìm kiếm nhị phân (Binary Search) trên mảng đã sắp xếp gồm n phần tử là:',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 1,
        explanation: 'Mỗi bước so sánh loại bỏ một nửa không gian tìm kiếm nên số bước tối đa tỉ lệ với log2(n).'
      },
      {
        id: 'cs2',
        question: 'Đâu KHÔNG phải là một trong 4 điều kiện Coffman cần thiết để xảy ra Deadlock?',
        options: ['Loại trừ tương hỗ (Mutual Exclusion)', 'Giữ và chờ (Hold and Wait)', 'Chờ vòng tròn (Circular Wait)', 'Lập lịch ưu tiên (Preemptive Scheduling)'],
        correctAnswer: 3,
        explanation: 'Deadlock yêu cầu điều kiện "Không trưng dụng" (No Preemption), không phải Preemptive Scheduling.'
      },
      {
        id: 'cs3',
        question: 'Trình tự đúng của quá trình bắt tay 3 bước (3-Way Handshake) khi thiết lập kết nối TCP là:',
        options: ['ACK → SYN → SYN-ACK', 'SYN → SYN-ACK → ACK', 'SYN → ACK → FIN', 'FIN → ACK → SYN'],
        correctAnswer: 1,
        explanation: 'Client gửi SYN, Server phản hồi SYN-ACK, và Client xác nhận lại bằng ACK để bắt đầu truyền dữ liệu.'
      },
      {
        id: 'cs4',
        question: 'Truy vấn phân giải tên miền DNS thông thường mặc định sử dụng giao thức tầng giao vận nào ở cổng 53?',
        options: ['UDP', 'ICMP', 'ARP', 'SSH'],
        correctAnswer: 0,
        explanation: 'Truy vấn DNS ngắn gọn và cần độ trễ thấp nên mặc định chạy trên UDP cổng 53 (chỉ dùng TCP khi chuyển vùng hoặc gói quá lớn).'
      },
      {
        id: 'cs5',
        question: 'Một bảng quan hệ đạt dạng chuẩn 3 (3NF) khi đạt 2NF và:',
        options: ['Mọi cột đều phải là kiểu số nguyên', 'Không có phụ thuộc bắc cầu từ khóa chính qua thuộc tính không khóa', 'Chỉ có duy nhất một khóa ngoại', 'Không cho phép giá trị NULL'],
        correctAnswer: 1,
        explanation: '3NF loại bỏ phụ thuộc hàm bắc cầu giữa các thuộc tính không khóa nhằm tránh bất thường khi cập nhật/xóa.'
      },
      {
        id: 'cs6',
        question: 'Trong giao dịch ngân hàng (trừ tiền tài khoản A và cộng tiền tài khoản B), thuộc tính nào của ACID đảm bảo không bao giờ xảy ra trạng thái trừ tiền A nhưng chưa cộng cho B?',
        options: ['Atomicity (Tính nguyên tử)', 'Availability (Tính sẵn sàng)', 'Latency (Độ trễ)', 'Sharding (Phân mảnh)'],
        correctAnswer: 0,
        explanation: 'Atomicity đảm bảo giao dịch thực thi theo nguyên tắc "tất cả hoặc không có gì" — nếu bước cộng thất bại, bước trừ sẽ được rollback.'
      }
    ]
  },

  // 16. Ngoại ngữ & Luật — Exam (15V, 6 câu hỏi thật)
  {
    id: '00000000-0000-4000-8000-000000000116',
    title: 'Đề Thi Trắc Nghiệm Pháp Luật Đại Cương & Sở Hữu Trí Tuệ',
    author: 'ThS. Lê Minh Ngọc (Khoa Luật)',
    aiScore: 88,
    price: 15,
    type: 'exam',
    category: 'humanities',
    subjectLabel: 'Ngoại ngữ & Luật',
    date: '07/12/2026',
    summary: 'Bộ đề ôn tập 6 câu hỏi về cấu trúc quy phạm pháp luật, năng lực hành vi dân sự, quyền tác giả, hợp đồng và trách nhiệm pháp lý.',
    previewText: 'Câu 1: 3 bộ phận của quy phạm pháp luật. Câu 2: Độ tuổi thành niên. Câu 3: Bảo hộ quyền tác giả. Câu 4: Hiệu lực hợp đồng. Câu 5: Lỗi cố ý vs vô ý. Câu 6: Hiến pháp.',
    pageCount: 6,
    downloadsCount: 138,
    isAuthorVerified: true,
    pages: [
      { title: 'Câu 1: Quy phạm pháp luật', text: 'Cấu trúc 3 bộ phận kinh điển của một quy phạm pháp luật.' },
      { title: 'Câu 2: Năng lực hành vi dân sự', text: 'Độ tuổi có năng lực hành vi dân sự đầy đủ theo Bộ luật Dân sự.' },
      { title: 'Câu 3: Quyền tác giả', text: 'Thời điểm phát sinh quyền tác giả đối với tác phẩm sáng tạo.' },
      { title: 'Câu 4: Điều kiện hiệu lực hợp đồng', text: 'Các điều kiện bắt buộc để giao dịch dân sự có hiệu lực.' },
      { title: 'Câu 5: Yếu tố lỗi', text: 'Phân biệt các hình thức lỗi trong trách nhiệm pháp lý.' },
      { title: 'Câu 6: Hệ thống văn bản QPPL', text: 'Văn bản có hiệu lực pháp lý cao nhất trong hệ thống pháp luật.' },
    ],
    examQuestions: [
      {
        id: 'law1',
        question: 'Một quy phạm pháp luật hoàn chỉnh thông thường gồm 3 bộ phận nào?',
        options: ['Giả định – Quy định – Chế tài', 'Mở đầu – Nội dung – Kết luận', 'Chủ thể – Khách thể – Nội dung', 'Lập pháp – Hành pháp – Tư pháp'],
        correctAnswer: 0,
        explanation: 'Cấu trúc quy phạm pháp luật gồm: Giả định (hoàn cảnh áp dụng), Quy định (quy tắc xử sự) và Chế tài (hậu quả pháp lý nếu vi phạm).'
      },
      {
        id: 'law2',
        question: 'Theo Bộ luật Dân sự Việt Nam hiện hành, người có năng lực hành vi dân sự đầy đủ là người:',
        options: ['Từ đủ 15 tuổi trở lên', 'Từ đủ 16 tuổi trở lên', 'Từ đủ 18 tuổi trở lên (trừ trường hợp mất/hạn chế năng lực)', 'Từ đủ 21 tuổi trở lên'],
        correctAnswer: 2,
        explanation: 'Người thành niên là người từ đủ 18 tuổi trở lên và có năng lực hành vi dân sự đầy đủ nếu không bị Tòa án tuyên bố mất/hạn chế.'
      },
      {
        id: 'law3',
        question: 'Quyền tác giả đối với một tài liệu học thuật hoặc phần mềm phát sinh kể từ thời điểm nào?',
        options: ['Khi nộp đơn đăng ký tại Cục Bản quyền', 'Kể từ khi tác phẩm được sáng tạo và thể hiện dưới một hình thức vật chất nhất định', 'Khi tác phẩm được bán lần đầu tiên', 'Sau 30 ngày kể từ ngày xuất bản'],
        correctAnswer: 1,
        explanation: 'Quyền tác giả phát sinh tự động ngay khi tác phẩm được định hình dưới hình thức vật chất nhất định, không phụ thuộc việc đã đăng ký hay chưa.'
      },
      {
        id: 'law4',
        question: 'Yếu tố nào sau đây khiến một giao dịch dân sự (hợp đồng) bị tuyên bố VÔ HIỆU?',
        options: ['Ký kết qua phương thức điện tử', 'Mục đích và nội dung giao dịch vi phạm điều cấm của luật hoặc trái đạo đức xã hội', 'Không công chứng dù luật không bắt buộc', 'Giá trị hợp đồng nhỏ hơn 1 triệu đồng'],
        correctAnswer: 1,
        explanation: 'Điều 117 Bộ luật Dân sự quy định mục đích và nội dung không được vi phạm điều cấm của luật, không trái đạo đức xã hội.'
      },
      {
        id: 'law5',
        question: 'Hành vi nhận thức rõ hành vi của mình là nguy hiểm cho xã hội, thấy trước hậu quả có thể xảy ra và mong muốn hậu quả đó xảy ra thuộc loại lỗi nào?',
        options: ['Lỗi vô ý vì quá tự tin', 'Lỗi vô ý do cẩu thả', 'Lỗi cố ý trực tiếp', 'Sự kiện bất khả kháng'],
        correctAnswer: 2,
        explanation: 'Lỗi cố ý trực tiếp hội đủ cả hai dấu hiệu: nhận thức rõ tính nguy hiểm và mong muốn hậu quả xảy ra.'
      },
      {
        id: 'law6',
        question: 'Trong hệ thống văn bản quy phạm pháp luật Việt Nam, văn bản nào có hiệu lực pháp lý cao nhất?',
        options: ['Bộ luật', 'Nghị định của Chính phủ', 'Hiến pháp', 'Thông tư của Bộ trưởng'],
        correctAnswer: 2,
        explanation: 'Hiến pháp là luật cơ bản của Nhà nước, có hiệu lực pháp lý cao nhất; mọi văn bản khác phải phù hợp với Hiến pháp.'
      }
    ]
  }
];
