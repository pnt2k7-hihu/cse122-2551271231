# CSE122 – Bài tập thực hành HTML/CSS/JavaScript

Repository nộp bài thực hành môn **CSE122** trên hệ thống KTZSmartLMS.
Mỗi bài tập nằm trong một thư mục riêng `exNN` (ví dụ `ex01`, `ex02`, ...).

## Mô tả

Tập hợp các trang web được xây dựng bằng HTML5, CSS3 và JavaScript thuần,
đi từ cơ bản (thẻ ngữ nghĩa, bố cục Flexbox/Grid) đến tương tác (JavaScript DOM,
kiểm tra biểu mẫu) và giao diện responsive với Bootstrap.

## Cấu trúc thư mục

```
cse122-2551271231/
├── README.md
├── .gitignore
└── exNN/
    ├── index.html      # trang chính của bài
    ├── css/
    │   └── style.css   # toàn bộ CSS
    ├── js/
    │   └── script.js   # toàn bộ JavaScript (nếu bài có dùng)
    └── images/         # ảnh của bài (nếu bài có dùng)
```

## Cách chạy

Các bài không cần cài đặt hay build, chỉ cần một trình duyệt:

1. Tải hoặc clone repository về máy:
   ```bash
   git clone https://github.com/pnt2k7-hihu/cse122-2551271231.git
   ```
2. Mở thư mục `exNN` của bài cần xem.
3. Mở tệp `index.html` bằng trình duyệt (nhấp đúp), hoặc dùng tiện ích
   *Live Server* trong VS Code.

Các bài dùng Bootstrap (ví dụ `ex25`, `ex26`, `ex30`) cần kết nối Internet
vì thư viện được nạp qua CDN.

## Tác giả

- **Họ tên:** Phạm Ngọc Tuấn
- **Mã sinh viên:** 2551271231
- **Lớp:** 67ANM2
- **Môn học:** CSE122

## Quy ước làm việc

- Tên thư mục và tệp viết bằng tiếng Anh, chữ thường, không dấu cách.
- Thông điệp commit theo quy ước *Conventional Commits*:
  `feat:` (thêm tính năng/bài mới), `fix:` (sửa lỗi), `style:` (chỉnh giao diện),
  `docs:` (tài liệu), `refactor:` (tổ chức lại mã).
