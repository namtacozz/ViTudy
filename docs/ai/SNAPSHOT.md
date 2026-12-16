# SNAPSHOT.md — Bản Tiêu Hóa Dự Án Toàn Diện ViTudy

> **Commit Hash:** `372cd8c` | **Ngày cập nhật:** `2026-12-15` | **Tác giả:** Senior Staff Engineer

---

## 1. Tóm Tắt Dự Án & Sức Khỏe Repo (Health Summary)
* **Định nghĩa (5 dòng):** ViTudy là không gian bàn học 2.5D tích hợp AI tập trung vào vòng lặp cốt lõi: Bàn học vô cực với 4 vật thể học tập (`BookSpread`, `PaperSheet`, `StickyNoteItem`, `ExamQuizCard`), động cơ học tập Hybrid (Non-AI TextRank/Cloze/SM-2 + AI Gateway đa chế độ ChatGPT/Gemini/OpenAI), hỏi đáp từng dòng Inteline nối dây SVG, kết hợp Chợ KnowInherit 85/15 và nạp ViToken qua VietQR.
* **Giai đoạn phát triển:** Đã hoàn tất tinh gọn dự án về chuẩn MVP Core (`scripts/` còn 2; `AGENTS.md` cô đọng), lược bỏ phân hệ giải trí/phụ trợ ngoài phạm vi (BoardGame, Social/WebRTC, Discord Activity, Pomodoro, các vật thể phụ) và giữ lại **Streak Pet vịt 4 giai đoạn (`FloatingPet`)** dùng ảnh tại `public/brand/pet/`.
* **Sức khỏe Repo (Health):**
  * `Unit & Integration Tests`: **Pass** (`pnpm test`: 26/26 files, 91/91 tests pass).
  * `TypeCheck`: **Pass** (`npx tsc --noEmit`: 0 lỗi).
  * `Build`: **Pass** (`pnpm run build:pages` xuất tĩnh sạch 100%).

---

## 2. Tech Stack & Lệnh Thực Thi (Stack & Commands)
* **Công nghệ cốt lõi:** Next.js `15.1.7` (App Router), React `19.0.0`, TailwindCSS `3.4.17`, Framer Motion `12.4.7`, Lucide React `1.16.0`, Tesseract.js `7.0.0`, TypeScript `5.7.3`, Supabase PostgreSQL + `pgvector`.
* **Lệnh cơ bản:**
  * `pnpm dev`: Khởi chạy môi trường phát triển local trên cổng 3000.
  * `pnpm build`: Biên dịch production và kiểm tra kiểu TypeScript toàn dự án.
  * `pnpm run docs:index`: Tự động trích xuất ký hiệu và cập nhật chỉ mục tài liệu.
  * `pnpm run docs:check`: Kiểm tra tính hợp lệ và phát hiện ký hiệu stale trong tài liệu.
  * `node scripts/test-chrome-devtools.mjs`: Chạy bộ test tương tác tự động trực tiếp trên Chrome Remote Debugging port 9222.

---

## 3. Sơ Đồ Kiến Trúc & Danh Sách Module (Architecture & Modules)

```mermaid
graph TD
    Client["Client: InfiniteDesk 2.5D Canvas & VR HUD"]
    NLP["Non-AI Engine (TextRank, TF-IDF, Cloze Quiz)"]
    Hook["Hook: useDeskItemInteraction (Drag & 360° atan2)"]
    Gateway["Next.js Route /api/ai/chat (Multi-Mode Gateway)"]
    Supa[("Supabase: 11 Tables + pgvector + RLS")]
    Codex["ChatGPT Codex Backend (originator: codex_cli_rs)"]
    Gemini["Google Gemini API (BYOK)"]
    OpenAI["OpenAI Official API (System Managed)"]

    Client --> Hook
    Client --> NLP
    Client <--> Gateway
    Gateway --> Codex
    Gateway --> Gemini
    Gateway --> OpenAI
    Client -.-> Supa
```

* **Module 1: 2.5D Infinite Desk (`components/canvas/` & `components/objects/`):** Không gian bàn học vô cực, xoay tự do 360° qua `useDeskItemInteraction`, sách mở đôi 940x630, tờ đề thi tương tác A4 `exam_sheet`, phân trang động, lớp vẽ bút dạ quang.
* **Module 2: VR HUD (`components/hud/`):** 4 góc điều hướng đơn sắc, ví ViToken, chợ tri thức KnowInherit, hộp công cụ bút vẽ, thanh hiện diện học nhóm MultiplayerBar và minimap.
* **Module 3: Non-AI Engine (`src/lib/nonAiEngine.ts`):** Xử lý văn bản $0 token (TextRank, Cloze Deletion, Flashcard định nghĩa, Roadmap).
* **Module 4: Inteline RAG & Threads (`components/modals/IntelineModal.tsx` & `VisualLinkThreads.tsx`):** Popover hỏi AI khi bôi đen chữ, tạo đường dây nối SVG trực quan từ sách sang ghi chú.
* **Module 5: KnowInherit Marketplace (`components/modals/KnowInheritPublishModal.tsx`):** Chợ chia sẻ tài liệu học tập chuẩn giá SRS 5.1 (5/15/30/50 ViToken), chia sẻ doanh thu 85% cho tác giả và 15% cho sàn.
* **Module 6: STudy Modular Tools (`components/modals/study-tools/`):** 5 subtab độc lập (`SummaryTab`, `QuizTab`, `FlashcardTab`, `RoadmapTab`, `OcrTab`).

---

## 4. Bản Đồ File Thu Gọn (Condensed File Map — Top 35 Files)

| File | Vai Trò Chức Năng Chính | Size |
|---|---|---|
| [`src/app/page.tsx`](file:///F:/AppMaking/ViTudy/src/app/page.tsx) | Trang chủ điều hướng: Desktop StudySpace hoặc Mobile Companion | `S` |
| [`src/app/layout.tsx`](file:///F:/AppMaking/ViTudy/src/app/layout.tsx) | Nạp font Open Sans & Patrick Hand, bọc ViToken & StudySpace Provider | `S` |
| [Supabase ai-chat](../../supabase/functions/ai-chat/index.ts#L419) | Cổng AI Gateway đa chế độ: ChatGPT Codex, Gemini BYOK, OpenAI System | `L` |
| [`src/hooks/useDeskItemInteraction.ts`](file:///F:/AppMaking/ViTudy/src/hooks/useDeskItemInteraction.ts) | Hook tái sử dụng: kéo thả và xoay tự do 360° Math.atan2 quanh tâm | `M` |
| [`src/components/canvas/StudySpaceDeskView.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/StudySpaceDeskView.tsx) | Wrapper trung tâm kết nối toàn bộ Canvas, HUD 4 góc và modal | `S` |
| [`src/components/canvas/InfiniteDesk.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/InfiniteDesk.tsx) | Mặt bàn 2.5D vô cực, xử lý pan canvas, phóng to thu nhỏ | `M` |
| [`src/components/canvas/DeskGrid.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/DeskGrid.tsx) | Lưới caro nền trắng tinh khiết chống mỏi mắt | `S` |
| [`src/components/canvas/DeskDrawingCanvas.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/DeskDrawingCanvas.tsx) | Render nét vẽ tự do và bút dạ quang multiply | `S` |
| [`src/components/canvas/DeskDrawingInteractionLayer.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/DeskDrawingInteractionLayer.tsx) | Bắt sự kiện kéo vẽ mượt mà, phân định vẽ vs di chuyển bàn (Alt+Drag) | `M` |
| [`src/components/canvas/Minimap.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/Minimap.tsx) | Bản đồ radar thu nhỏ, click/drag định vị camera | `M` |
| [`src/components/canvas/VisualLinkThreads.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/VisualLinkThreads.tsx) | Vẽ đường dây nối SVG giữa sách và giấy note Inteline | `S` |
| [`src/components/objects/BookSpread.tsx`](file:///F:/AppMaking/ViTudy/src/components/objects/BookSpread.tsx) | Cuốn sách mở đôi 940x630, gờ mép trang 2.5D, popover bôi đen Inteline | `L` |
| [`src/components/objects/PaperSheet.tsx`](file:///F:/AppMaking/ViTudy/src/components/objects/PaperSheet.tsx) | Tờ giấy đơn lẻ & Tờ đề thi tương tác A4 (chấm điểm trực tiếp trên bàn) | `L` |
| [`src/components/objects/StickyNoteItem.tsx`](file:///F:/AppMaking/ViTudy/src/components/objects/StickyNoteItem.tsx) | Giấy ghi chú Patrick Hand font, NFC normalized, placeholder rỗng | `M` |
| [`src/components/hud/TopLeftNav.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/TopLeftNav.tsx) | HUD trên-trái: chuyển bàn học, tìm tài liệu, đồng bộ góc nhìn | `M` |
| [`src/components/hud/TopRightWallet.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/TopRightWallet.tsx) | HUD trên-phải: ví ViToken, chuỗi streak (Anti-sybil), chọn mô hình AI | `L` |
| [`src/components/hud/BottomLeftKnowledge.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/BottomLeftKnowledge.tsx) | HUD dưới-trái: tải tài liệu OS native và mở chợ KnowInherit 85/15 | `L` |
| [`src/components/hud/BottomRightToolkit.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/BottomRightToolkit.tsx) | HUD dưới-phải: công cụ bút dạ quang, tạo note, zoom 100% | `M` |
| [`src/components/hud/MultiplayerBar.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/MultiplayerBar.tsx) | HUD trên-giữa: avatar thành viên học nhóm, đồng bộ góc nhìn | `M` |
| [`src/components/hud/VrFrameOverlay.tsx`](file:///F:/AppMaking/ViTudy/src/components/hud/VrFrameOverlay.tsx) | Khung viền 4 góc và nhãn "Không gian học 2.5D" phong cách VR | `S` |
| [`src/components/modals/IntelineModal.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/IntelineModal.tsx) | Hộp thoại hỏi đáp AI ngữ cảnh sâu từng dòng, tạo sticky thread | `M` |
| [`src/components/modals/StudyToolsModal.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/StudyToolsModal.tsx) | Hộp thoại STudy điều phối 5 subtabs học tập | `M` |
| [`src/components/modals/study-tools/SummaryTab.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/study-tools/SummaryTab.tsx) | Subtab Tóm tắt TextRank / AI | `S` |
| [`src/components/modals/study-tools/QuizTab.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/study-tools/QuizTab.tsx) | Subtab Trắc nghiệm & Xuất đề thi A4 ra bàn học | `M` |
| [`src/components/modals/study-tools/FlashcardTab.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/study-tools/FlashcardTab.tsx) | Subtab Thẻ ghi nhớ 2 mặt | `S` |
| [`src/components/modals/study-tools/RoadmapTab.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/study-tools/RoadmapTab.tsx) | Subtab Lộ trình ôn tập đồng bộ số trang | `S` |
| [`src/components/modals/study-tools/OcrTab.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/study-tools/OcrTab.tsx) | Subtab Nhận diện chữ viết tay qua OCR | `S` |
| [`src/components/modals/KnowInheritPublishModal.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/KnowInheritPublishModal.tsx) | Hộp thoại chia sẻ tài liệu: AI chấm điểm và định giá 85/15 | `M` |
| [`src/components/mobile/MobileCompanionView.tsx`](file:///F:/AppMaking/ViTudy/src/components/mobile/MobileCompanionView.tsx) | Chế độ xem phụ trợ trên điện thoại di động | `M` |
| [`src/context/StudySpaceContext.tsx`](file:///F:/AppMaking/ViTudy/src/context/StudySpaceContext.tsx) | Quản lý state bàn học, toạ độ, nét vẽ, thi trắc nghiệm, lưu localStorage | `L` |
| [`src/context/ViTokenContext.tsx`](file:///F:/AppMaking/ViTudy/src/context/ViTokenContext.tsx) | Quản lý ví ViToken, streak điểm danh, mua bán 85/15, cấu hình AI | `M` |
| [`src/lib/nonAiEngine.ts`](file:///F:/AppMaking/ViTudy/src/lib/nonAiEngine.ts) | Thuật toán TextRank, TF-IDF, Cloze Deletion, Heuristic Roadmap | `M` |
| [`src/utils/pagination.ts`](file:///F:/AppMaking/ViTudy/src/utils/pagination.ts) | Động cơ phân trang chính xác theo chiều cao DOM, chống cụt chữ | `M` |
| [`src/utils/textNormalization.ts`](file:///F:/AppMaking/ViTudy/src/utils/textNormalization.ts) | Chuẩn hóa Unicode NFC toàn diện | `S` |
| [`supabase/schema.sql`](file:///F:/AppMaking/ViTudy/supabase/schema.sql) | DDL CSDL: 11 bảng (kèm space_members), pgvector, RLS, hàm chuyển tiền 85/15 | `M` |

---

## 5. Tóm Tắt Lược Đồ Dữ Liệu (Data Model Summary)
* **Bảng người dùng & ví:** `profiles` (UUID PK, ViToken balance, streak, custom keys, ChatGPT token), `vitoken_transactions` (nhật ký biến động số dư).
* **Bảng không gian & vật thể:** `study_spaces` (bàn học, toạ độ camera), `desk_documents` (sách, giấy, binder flag), `document_pages` (nội dung trang + `vector(1536)` cho semantic search), `desk_sticky_notes` (ghi chú màu vàng), `desk_drawings` (nét vẽ bút JSONB), `inteline_threads` (dây nối trực quan).
* **Bảng chợ KnowInherit:** `know_inherit_listings` (tài liệu, hạng C/B/A/S, điểm AI, giá cố định), `know_inherit_purchases` (giao dịch chia sẻ 85% tác giả / 15% sàn).
* **Bảo mật:** RLS bật trên toàn bộ 10 bảng; hàm nguyên tử `process_know_inherit_purchase` bảo toàn tiền tệ.

---

## 6. Ma Trận Tính Năng Thu Gọn (Condensed Feature Status)
* `SRS 3.1` (Non-AI Baseline Engine: TextRank, Cloze Quiz, Flashcard): **DONE** ([`src/lib/nonAiEngine.ts`](file:///F:/AppMaking/ViTudy/src/lib/nonAiEngine.ts)).
* `SRS 3.2` (Multi-Mode AI Gateway: Codex, Gemini BYOK, OpenAI System): **DONE** ([Supabase ai-chat](../../supabase/functions/ai-chat/index.ts#L419)).
* `SRS 3.3` (ViToken Economy: Streak, Starter Grant): **DONE** ([`src/context/ViTokenContext.tsx`](file:///F:/AppMaking/ViTudy/src/context/ViTokenContext.tsx)).
* `SRS 4.1` (STudy Modal 4 tab): **DONE** ([`src/components/modals/StudyToolsModal.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/StudyToolsModal.tsx)).
* `SRS 5.1 & 5.2` (KnowInherit Chợ 85/15 & Thẩm định AI): **DONE** ([`src/components/modals/KnowInheritPublishModal.tsx`](file:///F:/AppMaking/ViTudy/src/components/modals/KnowInheritPublishModal.tsx)).
* `SRS 6.1 - 6.5` (2.5D Infinite Desk, Sách 940x630, Xoay 360°, Vẽ tự do, Minimap): **DONE** ([`src/components/canvas/InfiniteDesk.tsx`](file:///F:/AppMaking/ViTudy/src/components/canvas/InfiniteDesk.tsx)).
* `SRS 6.6` (Học nhóm thời gian thực) **DROPPED (MVP)**. Đã lược bỏ WebRTC từ bản MVP Core.
* `SRS 7.1` (Inteline Contextual Popover & SVG Threads): **DONE** ([`src/components/objects/BookSpread.tsx`](file:///F:/AppMaking/ViTudy/src/components/objects/BookSpread.tsx)).

---

## 7. Cấu Trúc Giao Diện (UI Structure Summary)
* **Thẩm mỹ:** Bảng màu đơn sắc Monochromatic (`white`, `black`, `slate-100` đến `slate-900`). Giữ màu thực cho Giấy note vàng (`#fef08a`), nét bút vẽ và minimap. Mặt bàn trắng kẻ ô caro mảnh (`DeskGrid`).
* **Sách 2.5D:** `940 × 630px`, nghiêng `-1.5°`, gờ gáy xếp trang 2 bên, bóng đổ đa tầng, tiêu đề 100% full width, nút tách trang hover, phím mũi tên lật trang.
* **Tương tác chuột:** Kéo chuột bình thường di chuyển bàn học; cầm bút vẽ tự do mọi nơi; giữ `Alt + Drag` để di chuyển bàn khi cầm bút.

---

## 8. Đối chiếu MVP và các vấn đề cần kiểm tra

* [ISSUE-013](09_ISSUES_AND_TODO.md) ghi nhận chênh lệch giữa ngưỡng số dư trên giao diện và giá theo mô hình ở máy chủ. [Cấu hình ban đầu](../../supabase/migrations/0003_rate_limit_and_ai_costs.sql#L26) đặt GPT-4o mini ở mức 1 ViToken. Cần đối chiếu cấu hình triển khai trước khi ước tính chi phí theo lượt.
* Tra cứu [trạng thái từng tính năng](08_FEATURE_STATUS.md) và [danh sách vấn đề](09_ISSUES_AND_TODO.md) để phân biệt chức năng đã lược bỏ với lỗi đang mở.

---

## 9. Năm bản ghi gần nhất trong [nhật ký](11_CHANGELOG.md)

1. `2026-12-16 19:22` Nâng độ nét render PDF (HiDPI WebP 0.94) và nâng cấp Sticky Note (giữ nguyên khung + cuộn, tăng/giảm cỡ chữ, resize 8 hướng).
2. `2026-12-16 19:03` Phủ khít trang ảnh tài liệu lên phần giấy sách/giấy đơn và tách `CanvasTransformContext` + RAF-coalesced pan tối ưu hiệu năng.
3. `2026-12-15 16:18` Bỏ thuật ngữ kỹ thuật nội bộ (`KnowInherit`, `STudy`, `Inteline`) và bỏ tích mục 1, 4 ở Cam kết AI trên bản gốc.
4. `2026-12-15 16:15` Áp dụng tinh hoa nội dung và `/humanizer` trực tiếp vào bản báo cáo gốc (`Bao_cao_ca_nhan_LeVoThanhNam_Nhom6.docx`/`.pdf`, giữ nguyên cấu trúc 6 bảng).
5. `2026-12-15 16:05` Đánh giá, sửa lỗi đối chiếu mẫu/codebase và viết lại báo cáo cá nhân Nhóm 6 chuẩn `/humanizer` (10 trang A4).

---

## 10. Cách Hỏi Thêm Chi Tiết Về Dự Án Này (How to Ask Me)
Để tra cứu sâu từng khía cạnh kỹ thuật cụ thể, hãy yêu cầu đọc các file tài liệu sau:
* Muốn biết chi tiết DDL bảng và RLS $\rightarrow$ Mở [`04_DATA_MODEL.md`](file:///F:/AppMaking/ViTudy/docs/ai/04_DATA_MODEL.md).
* Muốn tìm ký hiệu hàm, hook, component $\rightarrow$ Mở [`03_SYMBOL_INDEX.md`](file:///F:/AppMaking/ViTudy/docs/ai/03_SYMBOL_INDEX.md).
* Muốn hiểu cấu trúc cây thư mục $\rightarrow$ Mở [`02_FILE_MAP.md`](file:///F:/AppMaking/ViTudy/docs/ai/02_FILE_MAP.md).
* Muốn xem chi tiết các tuyến API AI $\rightarrow$ Mở [`05_API_AND_ROUTES.md`](file:///F:/AppMaking/ViTudy/docs/ai/05_API_AND_ROUTES.md).
* Muốn tra cứu lý do kiến trúc đưa ra $\rightarrow$ Mở [`10_DECISIONS.md`](file:///F:/AppMaking/ViTudy/docs/ai/10_DECISIONS.md).
