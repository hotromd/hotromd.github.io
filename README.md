# MD Helper

Ứng dụng web miễn phí để đọc, viết, quản lý và xuất tài liệu Markdown ngay trong trình duyệt — một sản phẩm của **[Hỗ Trợ Giải Pháp Số (Hotroso)](https://hotroso.github.io/)**.

Dùng thử ngay tại **[hotromd.github.io](https://hotromd.github.io/)** (hỗ trợ cả **Tiếng Việt** và **English**, cài được như ứng dụng **PWA** để dùng offline).

## Tính năng nổi bật

- **4 chế độ làm việc (`Alt+1/2/3/4`)**:
  - **Soạn thảo (Edit)**, **Chia đôi (Split)**, **Xem trước (Preview)** và **Chuyên nghiệp (Pro)** — sửa trực tiếp trên giao diện hiển thị với thanh công cụ định dạng, bảng lưới chọn kích thước, thanh công cụ hàng/cột bảng tương tác, popover chèn ảnh/liên kết, sửa Callout và công thức toán; tài liệu vẫn lưu chuẩn Markdown (kèm HTML nhúng đã làm sạch khi cần).
- **Hỗ trợ Markdown mở rộng**:
  - GitHub Flavored Markdown (GFM), danh sách công việc (bấm tick trực tiếp ở chế độ xem trước),
  - **GitHub Alerts** (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`),
  - Công thức toán **LaTeX / KaTeX** (`$inline$` và `$$block$$`),
  - Sơ đồ **Mermaid** (tự chuyển thành ảnh khi xuất Word hoặc sao chép),
  - Tô màu cú pháp code (`highlight.js`).
- **Dán thông minh (Smart Paste)**:
  - Dán bảng và nội dung có định dạng trực tiếp từ **Excel, Google Sheets, Word** (giữ bảng, màu, viền, font, căn lề).
  - Bôi đen văn bản rồi dán URL để tự tạo liên kết Markdown.
- **Quản lý nhiều tài liệu**:
  - Thư mục (kéo-thả tài liệu và thả file `.md` trực tiếp vào thư mục), ghim tài liệu, sắp xếp, mẫu tài liệu (**Templates**), mục lục tự động (**Outline/TOC**),
  - Tìm kiếm toàn văn không dấu trên tất cả tài liệu (`/` hoặc `Ctrl+Shift+F`), Tìm & Thay thế trong tài liệu (`Ctrl+F` / `Ctrl+H`),
  - **Thùng rác (Trash)** cho phép khôi phục tài liệu đã xóa.
- **Xuất & Sao lưu linh hoạt**:
  - Xuất **Markdown (`.md`)**, **HTML**, **Word**, **PDF**, **ZIP** (xuất toàn bộ tài liệu dạng `.md`), sao chép từng khối/mục có giữ định dạng khi rê chuột, và sao lưu/khôi phục toàn bộ dữ liệu dạng **JSON**.
- **Giao diện & Quyền riêng tư**:
  - Giao diện **Sáng / Tối / Tự động**, hỗ trợ PWA offline.
  - Tự động lưu trong bộ nhớ trình duyệt trên thiết bị hiện tại; **không gửi tài liệu lên máy chủ**.

## Chạy trên máy

Không cần cài đặt hay build. Clone repository, mở thư mục dự án và chạy một web server tĩnh:

```sh
python3 -m http.server 8000
```

Sau đó mở <http://localhost:8000/>. Ứng dụng dùng `marked` và CSS giao diện có sẵn trong `lib/`; các thư viện bổ sung như highlight code, KaTeX và Mermaid được tải theo nhu cầu khi tài liệu sử dụng.

## Lưu ý dữ liệu

Tài liệu được lưu cục bộ trong trình duyệt hiện tại và không tự đồng bộ giữa các thiết bị. Hãy dùng chức năng **Sao lưu** hoặc **Xuất tất cả dạng Markdown (.zip)** để lưu bản dự phòng an toàn.
