# AGENTS.md — Quy Chuẩn Thiết Kế & Phát Triển ViTudy (MVP Core)

> ### ⚡ BỘ CHỈ DẪN BẮT BUỘC CHO MỌI AGENT (MANDATORY AGENT DIRECTIVES)
> 1. **Before any work:** Đọc `docs/ai/00_INDEX.md`, sau đó chỉ đọc các tệp liên quan đến tác vụ. Dùng `03_SYMBOL_INDEX.md` và `02_FILE_MAP.md` để định vị code thay vì quét toàn repo.
> 2. **After any work:** Thực hiện UPDATE PROTOCOL trong `docs/ai/00_INDEX.md` Step 4 (`pnpm run docs:index` & `pnpm run docs:check`).
> 3. **If docs and code disagree:** Code là nguồn chân lý; cập nhật lại docs và ghi changelog.
> 4. **Auto-Update Directives:** Mọi quy tắc thiết kế hoặc kỹ thuật mới mà người dùng chốt phải được cập nhật ngay vào `AGENTS.md`.
> 5. **Single Source of Truth:** Chỉ sử dụng duy nhất `AGENTS.md`. Tuyệt đối không tạo hoặc dùng `CLAUDE.md`.

---

## 1. Phạm Vi MVP & Triết Lý Sản Phẩm

ViTudy là không gian bàn học 2.5D tích hợp AI tập trung vào vòng lặp cốt lõi:
**Vào bàn học 2.5D $\rightarrow$ Tải tài liệu (PDF / DOCX / TXT / URL) $\rightarrow$ Đọc, highlight/ghi chú, hỏi AI từng dòng (Inteline) & ôn tập (STudy: Tóm tắt / Trắc nghiệm / Flashcard SM-2 / Lộ trình) $\rightarrow$ Chia sẻ & mua bán tài liệu (KnowInherit 85/15) + Nạp ViToken (VietQR).**

- **4 vật thể học tập trên bàn:** `BookSpread` (sách mở đôi), `PaperSheet` (tờ giấy đơn / đề thi A4), `StickyNoteItem` (ghi chú dán), `ExamQuizCard` (thẻ trắc nghiệm lật mặt 3D).
- **Đồng hành học tập:** **Streak Pet vịt 4 giai đoạn** (`FloatingPet` + `PetGalleryModal`: Trứng $\rightarrow$ Nứt vỏ $\rightarrow$ Vịt con $\rightarrow$ Trưởng thành, điểm danh chuỗi ngày qua `localStorage` kèm trạng thái thức/ngủ).
- **Chế độ hỗ trợ:** `HomePage` (100vh), `/market`, `/dashboard`, `/profile`, `/auth/*`, `MobileCompanionView`.

---

## 2. Bảng Màu, Thương Hiệu & Tài Nguyên Tĩnh

- **Nền tảng & Điểm nhấn:** Nền Trắng (`#ffffff`), Slate-50 (`#f8fafc`), Đen (`#0f172a`), thang độ xám `slate-100..800`. Màu điểm nhấn duy nhất: **Cam ViT `#E0562D`** (hover `#c9451e`), sắc độ đệm `--accent-soft: #FFF7ED`, `--accent-border: #FFEDD5`, `--accent-text: #9A3412` (WCAG AA).
- **Logo & Typography thương hiệu:** Dùng `/icons/vitudy.png`, text "ViTudy" chuẩn `text-lg font-black tracking-tight text-[#E0562D] select-none leading-none`. Không đặt icon La bàn cạnh chữ ViTudy.
- **Biểu tượng ViToken:** Dùng vector `/icons/vitoken.svg` (`viewBox="0 0 1500 1500" width="100%" height="100%"`). Mọi `<img>` icon bắt buộc có class kích thước Tailwind hợp lệ (`w-5 h-5`, `w-6 h-6`, `w-8 h-8`) kèm `width`/`height` và inline `maxWidth`/`maxHeight` phòng vệ.
- **Tương thích subpath (`getAssetPath`):** Mọi đường dẫn tài nguyên tĩnh trong `public/` bắt buộc bọc qua `getAssetPath(path)` (`@/lib/assets`) để chạy sạch trên GitHub Pages (`/ViTudy`).
- **Zero-Emoji Policy:** Nghiêm cấm emoji Unicode trên UI; dùng 100% icon SVG vector (`lucide-react` nét `stroke-[2.4]`, hoặc custom SVG như `RotateTwoWay`).
- **Humanized Vietnamese & Sentence Case:** Tiếng Việt tự nhiên, tắt `spellCheck={false}` trên toàn bộ app, viết hoa chữ cái đầu (Sentence case) cho nhãn/nút/bảng. Không lộ thuật ngữ kỹ thuật nội bộ (SRS, PKCE...) lên UI.

---

## 3. Quy Chuẩn Modal, Portal & HUD

- **Strict React Portal (`createPortal`):** 100% modal toàn màn hình (`TopUpModal`, `MarketModal`, `StudyToolsModal`, `AiConfigModal`, v.v.) phải render qua `createPortal(..., document.body)` với `z-[9990]..z-[9999]`, nền `bg-black/60 backdrop-blur-xs`, đóng khi click backdrop hoặc nhấn `Esc`, nút đóng `X` có hit target tối thiểu 44px.
- **Single-Active Modal Dispatcher:** Mở một modal trên HUD tự động đóng các modal khác.
- **Anti-AI-Slop Minimalist Standards:**
  - Không bọc card trong card; phân tách bằng khoảng trắng và `border-t border-slate-100`.
  - Thanh công cụ ngữ cảnh nổi dùng nền trắng `bg-white/95 border border-slate-200/90 shadow-lg backdrop-blur-md`, tuyệt đối không dùng khối đen tối.
  - Nút hành động chính: Cam ViT `#E0562D`; nút thứ cấp: nền trắng viền xám mảnh.
- **HomePage (100vh Fixed Viewport):** Không cuộn toàn trang (`h-screen overflow-hidden flex`), chỉ cuộn độc lập danh sách "Mở lại gần đây". Hero 3 cột (Quote + Tiếp tục học + Bàn học trống), khối Chợ tài liệu ở thanh bên trái. Nhấp Avatar mở dropdown menu tài khoản. Link gốc `/` luôn mở Trang chủ; nút quay lại bàn học từ các trang con trỏ về `/?view=desk`.

---

## 4. Tương Tác Bàn Học 2.5D & Vật Thể

- **Bàn học vô cực (`InfiniteDesk`):**
  - Chế độ `cursor`: kéo để pan, WASD / phím mũi tên để lia camera, cuộn chuột zoom mượt qua `requestAnimationFrame` coalescing.
  - Chế độ `pen` / `highlighter`: kéo chuột để vẽ trực tiếp; giữ `Alt + Drag` để pan bàn. Nét vẽ trên bề mặt sách/giấy/note tự động gắn tọa độ cục bộ (`attachedToItemId`) qua `ItemDrawingOverlay` để di chuyển và xoay 360° cùng vật thể.
  - **Crisp Vector Sharpness:** Không dùng `will-change: transform` hay `translate3d(..., 0)` trên container bàn học; dùng 2D transform + `textRendering: 'geometricPrecision'`. Toàn bộ vật thể bọc `React.memo`.
  - **Zero Silent Swallowing:** Kéo thả vật thể chồng lên nhau giữ nguyên vị trí và `zIndex`, không tự nuốt/gộp.
  - **Dedicated Drag Handles:** Sách kéo ở viền da/header/footer; Tờ giấy kéo ở header/footer; Sticky note kéo ở băng dính trên/footer; thân văn bản luôn cho phép bôi đen chọn chữ gọi Inteline.
  - **Minimap:** Không có nút `×` xóa; nhấn `M` hoặc nút tròn cam góc dưới phải để ẩn/hiện.
- **Sách 2.5D (`BookSpread` 980×640px):**
  - Bìa da 5 màu preset, lật trang 3D kéo thả mượt (`overflow-visible`), số trang ở góc dưới trái/phải, xóa sách có modal xác nhận an toàn.
  - 6 Bookmark tabs chữ V bên phải: Tóm tắt (STudy), Tập trung (Focus 0°, khóa camera), Phóng to (`FullScreenDocModal`), Tách trang, Xoay 360°, Xoá.
  - Tuyệt đối không chèn lớp chữ mờ (`opacity-0 hover:opacity-10`) đè lên trang ảnh PDF.
- **Tờ giấy đơn (`PaperSheet`):** Luôn 1 trang duy nhất, không thanh cuộn, tự co dãn font chữ. Hỗ trợ chế độ `exam_sheet` (chấm điểm trực tiếp trên bàn).
- **Thẻ trắc nghiệm 3D (`ExamQuizCard` 380×490px):** Lật 3D 2 pha (Turn-Out 160ms $\rightarrow$ tráo nội dung tại 90° $\rightarrow$ Turn-In 180ms), gỡ `preserve-3d` khi `idle` để chữ sắc nét 100%, dải pill điều hướng câu ở đáy thẻ.
- **Dây nối chỉ đỏ (`VisualLinkThreads`):** Render lớp trên cùng (`z-index: 100+`), đinh ghim kéo thả được (`r=14`).

---

## 5. AI Gateway, MathRenderer & Bộ Công Cụ STudy

- **AI Config & Execution:** Hỗ trợ AI Hệ thống (trừ ViToken), Google Gemini (BYOK), OpenAI (BYOK), và ChatGPT OAuth cá nhân (miễn phí ViToken). Mọi tính năng AI trên tài liệu (Tóm tắt, Trắc nghiệm, Flashcard, Lộ trình, Inteline) phải gọi model thật, không giả lập tĩnh khi người dùng chọn AI.
- **KaTeX (`MathRenderer`):** Biên dịch đầy đủ `$$...$$`, `\[...\]`, `$...$`, `\(...\)`, và `**...**` với bộ nhớ đệm `katexHtmlCache`.
- **STudy In-situ Overlay:**
  - Mount trực tiếp bên trong ruột sách (`top-3 bottom-3 left-[42px] right-[42px]`) hoặc mặt giấy (`PaperSheet`), không che bìa da và bookmark tabs.
  - Cô lập `onWheel` (`data-overlay="true"`, `data-study-tools="true"`) để cuộn nội dung không zoom bàn học.
  - 4 tab: **Tóm tắt**, **Trắc nghiệm**, **Thẻ ghi nhớ** (SM-2), **Lộ trình học** — mount đồng thời để giữ nguyên state khi chuyển tab.
- **UUID Chuẩn Postgres:** Mọi ID bàn học, tài liệu, ghi chú, nét vẽ bắt buộc đi qua `ensureUUID` trước khi đồng bộ Supabase.

---

## 6. Chợ KnowInherit (85/15) & Thanh Toán VietQR

- **Chợ KnowInherit (`/market` & `MarketModal`):** Khung giá chuẩn 5/15/30/50 ViToken, chia doanh thu 85% tác giả / 15% sàn qua RPC nguyên tử `process_know_inherit_purchase`. Thẻ sách bìa nâu, hiển thị Điểm AI/100, lọc theo loại/môn/điểm/giá, dùng duy nhất đơn vị `ViToken`. Khi thiếu ViToken, nút chuyển thành dẫn thẳng tới `TopUpModal`.
- **VietQR & SePay (`TopUpModal`):** MBBank BIN `970422`, template `compact2`, tài khoản `99924052005 - LE VO THANH NAM`. 4 gói nạp: Nhẹ nhàng (20.000đ / 20V), Chăm chỉ (45.000đ / 50V), Try hard (85.000đ / 100V), Nhóm (255.000đ / 300V). Ký hiệu tiền tệ thống nhất hậu tố `đ`. Hỗ trợ `support@vitudy.edu.vn`.
