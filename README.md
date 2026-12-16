# CSE122 – Bài tập thực hành HTML/CSS/JavaScript

Repository nộp bài thực hành môn **CSE122** trên hệ thống KTZSmartLMS.
Mỗi bài tập nằm trong một thư mục riêng `exNN` (ví dụ `ex01`, `ex02`, ...).

## Mô tả

Tập hợp các trang web được xây dựng bằng HTML5, CSS3 và JavaScript thuần,
đi từ cơ bản (thẻ ngữ nghĩa, bố cục Flexbox/Grid) đến tương tác (JavaScript DOM,
kiểm tra biểu mẫu) và giao diện responsive với Bootstrap.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa: `main`, `section`, `figure`, `article`)
- CSS3: Grid, Flexbox, `text-shadow`, `box-shadow`, media query
- Chế độ tối bằng `prefers-color-scheme`

## Danh sách bài tập

### Bài 19 – Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Thư mục: [`ex19/`](ex19/)

Trang giới thiệu đồi cát Mũi Né (Phan Thiết, Bình Thuận) với bố cục 2 cột:
ảnh đồi cát bên trái, tiêu đề và khung nội dung bên phải.

Điểm nổi bật:
- Bố cục 2 cột bằng CSS Grid: `grid-template-columns: 300px 1fr`
- Tiêu đề vàng đồng `#C9A227`, cỡ 28px, bóng đổ kép bằng `text-shadow`
- Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc 8px
- Ảnh bo góc 8px, đổ bóng bằng `box-shadow`
- Từ khóa địa danh (Phan Thiết, Hòn Rơm) được tô đậm màu đỏ
- Responsive: dưới 700px chuyển thành 1 cột
- Hỗ trợ chế độ tối

### Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Thư mục: [`ex20/`](ex20/)

Trang thử nghiệm 13 hiệu ứng ảnh: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow,
Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Bấm nút để đổi hiệu ứng, nút đang chọn sáng màu xanh.

Điểm nổi bật:
- Thuộc tính `filter`: `grayscale`, `invert`, `blur`, `drop-shadow`
- `transform: scale(-1, 1)` và `scale(1, -1)` để lật ảnh
- Bộ lọc SVG `<filter id="song">` (`feTurbulence` + `feDisplacementMap`) tạo gợn sóng
- Chữ vàng ánh kim bằng `linear-gradient` và `background-clip: text`
- Mặt nạ ảnh bằng `mask-image: radial-gradient(...)`
- Chuyển hiệu ứng mượt bằng `transition` kết hợp biến CSS (`--g`, `--inv`, ...)
- Đổi hiệu ứng bằng JavaScript thuần, nút điều khiển có `aria-pressed`

### Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư mục: [`ex23/`](ex23/)

Trang thư viện 6 ảnh danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc,
Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) xếp trên lưới 3 cột.

Điểm nổi bật:
- Lưới 3 cột bằng CSS Grid, chuyển 2 cột và 1 cột trên màn hình nhỏ
- Cắt ảnh tràn khung bằng `overflow: hidden` và `object-fit: cover`
- Phóng to ảnh mượt khi rê chuột: `.o-anh:hover img { transform: scale(1.12); }`
- Lớp phủ tên địa danh bằng `position: absolute` và `linear-gradient`
- Ảnh bo góc 12px, đổ bóng mềm; hỗ trợ chế độ tối

### Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Thư mục: [`ex24/`](ex24/)

Trang bảng giá khoá học gồm 3 gói: Starter (0 đ), Pro (499k/tháng, nổi bật) và Team (1.2tr/tháng).
Bài chỉ dùng HTML và CSS thuần, không dùng ảnh ngoài.

Điểm nổi bật:
- Lưới 3 cột `repeat(3, 1fr)`, ba thẻ cao bằng nhau
- Gói Pro nổi bật: viền `2px solid #4f46e5`, nhấc cao `translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)`
- Thẻ dùng Flexbox dọc, danh sách quyền lợi `flex: 1` để nút ba thẻ thẳng hàng ở đáy
- Responsive: dưới 768px chuyển thành 1 cột và bỏ nâng gói Pro
- Hiệu ứng hover mượt và hỗ trợ chế độ tối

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
