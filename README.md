# ViTudy

ViTudy là không gian bàn học 2.5D trực quan trên trình duyệt, nơi người học mở sách, tài liệu (PDF/DOCX/TXT/URL), ghi chú và đề thi trên cùng một mặt bàn thay vì phải chuyển qua lại giữa nhiều cửa sổ hay tab khác nhau.

Trang chạy thực tế (Live Demo): https://namtacozz.github.io/ViTudy/

---

## Tính năng chính

### 1. Mặt bàn học vô tận (Infinite Workspace)
- Di chuyển góc nhìn bằng cách giữ chuột trái kéo mặt bàn hoặc bấm các phím `W`, `A`, `S`, `D` và 4 phím mũi tên.
- Phóng to, thu nhỏ mượt mà bằng con lăn chuột hoặc pinch-zoom với cơ chế gom sự kiện qua `requestAnimationFrame`, giữ khung hình ổn định 60 fps.
- Bản đồ thu nhỏ (Minimap) ở góc dưới bên phải hỗ trợ quan sát tổng thể vị trí các tài liệu và nhấp chuột để chuyển nhanh tầm nhìn (phím `M`).

### 2. Sách mở đôi 2.5D & Tờ giấy A4
- Giao diện sách mở hai trang (`980×640px`) với 5 màu bìa da và 6 thanh đánh dấu dạng chữ V khuyết (bookmark tabs) bên rìa phải: Tóm tắt (STudy), Tập trung đọc (Focus 0°), Phóng to toàn màn hình, Tách trang thành tờ rời, Xoay góc tự do 360°, và Xóa sách.
- Hiệu ứng lật trang 3D uốn cong theo thao tác kéo chuột thực tế, nạp sẵn trang kế tiếp để triệt tiêu độ trễ hiển thị.
- Hiển thị công thức toán học, vật lý bằng KaTeX có bộ nhớ đệm HTML (`katexHtmlCache`) giúp giảm thời gian xử lý khi cuộn trang.
- Tách trang tài liệu đang đọc thành tờ giấy đơn (`PaperSheet`) đặt cạnh sách để đối chiếu hoặc làm đề thi chấm điểm trực tiếp trên bàn.

### 3. Bút vẽ, Ghi chú dán & Hỏi đáp Inteline
- Công cụ bút mực và bút dạ quang hỗ trợ viết, vẽ trực tiếp trên mặt bàn học hoặc lên bề mặt sách, tờ giấy và giấy ghi chú (`Alt + Drag` để pan bàn khi đang cầm bút).
- Nét mực vẽ trên tài liệu tự động chuyển đổi sang hệ tọa độ cục bộ (`attachedToItemId`), luôn bám chặt và di chuyển, xoay chuẩn xác theo tài liệu.
- Bôi đen đoạn văn bản bất kỳ trên sách/giấy để gọi **Inteline** hỏi đáp AI từng dòng và ghim thành giấy ghi chú nối chỉ đỏ (SVG đinh ghim kéo thả được).

### 4. Bộ công cụ ôn tập STudy & Trắc nghiệm 3D
- Công cụ **STudy** tích hợp ngay trên ruột sách/tờ giấy với 4 tab: **Tóm tắt**, **Trắc nghiệm**, **Thẻ ghi nhớ (Flashcard)** và **Lộ trình học**.
- Hỗ trợ cả chế độ **Non-AI** (TextRank, Cloze Deletion, mẫu định nghĩa, chạy 100% phía client) lẫn **AI thật** qua nhiều cổng cấu hình.
- Thẻ bài thi trắc nghiệm 3D (`ExamQuizCard`) lật hai mặt: mặt trước làm bài và chấm điểm tức thì, mặt sau xem lại giải thích chi tiết từng câu.
- Hệ thống Flashcard sử dụng thuật toán lặp lại ngắt quãng (**SuperMemo SM-2**) theo dõi chu kỳ ôn tập.

### 5. Trợ lý AI đa chế độ & BYOK (Bring Your Own Key)
- Hỗ trợ 4 nguồn AI linh hoạt: **AI Hệ thống** (dùng ViToken), **Google Gemini (BYOK)**, **OpenAI (BYOK)** và **ChatGPT OAuth cá nhân** (PKCE).
- Khóa API cá nhân được lưu trữ cục bộ tại `localStorage` của trình duyệt người dùng, không lưu lên máy chủ.

### 6. Chợ tài liệu KnowInherit (85/15) & Nạp ViToken
- Người học có thể xuất bản tài liệu tự biên soạn lên Chợ **KnowInherit** với 4 khung giá chuẩn (5 / 15 / 30 / 50 ViToken), chia doanh thu tự động 85% tác giả / 15% nền tảng qua RPC nguyên tử `process_know_inherit_purchase`.
- Nạp ViToken qua mã **VietQR** (MBBank) với 4 gói nạp (20V / 50V / 100V / 300V) và xử lý giao dịch tự động qua Webhook SePay.
- **Chế độ kiểm thử đồ án (dành cho giảng viên / người đánh giá):** Trong hộp thoại Nạp ViToken có nút **Nạp thử 50 V (0đ)** và ở màn hình QR có nút mô phỏng thanh toán thành công tức thì. Các nút kiểm thử này tự động hiển thị khi chạy ở `localhost`, hoặc khi mở Live Demo kèm tham số `?dev=true`:
  `https://namtacozz.github.io/ViTudy/?dev=true`

---

## Công nghệ sử dụng

- **Giao diện:** Next.js 15 (App Router, Static Export), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, KaTeX.
- **Dữ liệu và xác thực:** Supabase (Auth PKCE, PostgreSQL RLS, `pgvector`, Storage).
- **Lưu trữ cục bộ & Offline:** IndexedDB (`idb`) và `localStorage` hỗ trợ chế độ khách trải nghiệm trước khi đăng nhập.
- **Thanh toán:** VietQR và Webhook SePay.
- **Kiểm thử:** Vitest (**25 test files, 86 unit & component tests**).

---

## Hướng dẫn cài đặt và chạy cục bộ

### Yêu cầu hệ thống
- Node.js phiên bản 20 trở lên.
- pnpm (phiên bản 9 trở lên).

### Các bước cài đặt

1. Sao chép mã nguồn về máy:
```bash
git clone https://github.com/namtacozz/ViTudy.git
cd ViTudy
```

2. Cài đặt các gói phụ thuộc:
```bash
pnpm install
```

3. Cấu hình biến môi trường:
Tạo file `.env.local` tại thư mục gốc của dự án với các thông tin:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_BASE_PATH=
```

4. Chạy máy chủ phát triển (development server):
```bash
pnpm dev
```
Mở trình duyệt tại địa chỉ `http://localhost:3000` để xem ứng dụng.

5. Chạy kiểm thử tự động & kiểm tra chất lượng:
```bash
pnpm test
pnpm run lint
pnpm exec tsc --noEmit
pnpm run docs:check
```

6. Đóng gói bản tĩnh cho GitHub Pages:
```bash
pnpm run build:pages
```
Các file tĩnh sẽ được xuất ra thư mục `out/` kèm theo file `.nojekyll`.

---

## Triển khai lên GitHub Pages

Dự án đã được cấu hình quy trình tự động qua GitHub Actions tại `.github/workflows/deploy.yml`. Khi có commit mới được đẩy lên nhánh `main`:
1. GitHub Actions tự động cài đặt các phụ thuộc và biên dịch tĩnh với biến `GITHUB_PAGES=true` và `NEXT_PUBLIC_BASE_PATH=/ViTudy`.
2. Bản xuất bản trong thư mục `out/` được tải lên môi trường GitHub Pages tại địa chỉ:
   `https://namtacozz.github.io/ViTudy/`

---

## Giấy phép

Dự án được phát triển phục vụ mục đích học tập, nghiên cứu và báo cáo đồ án học thuật.
