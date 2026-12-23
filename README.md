# Bình Giang | Marketing Portfolio

Portfolio song ngữ (Việt / Anh) của Nguyễn Thị Bình Giang. Trang tĩnh, không cần cài đặt hay build.

## Ý tưởng: Thân áo thứ năm

Sông sâu còn có kẻ dò, nào ai lấy thước mà đo lòng người. Áo dài xưa có năm thân, thân thứ năm may khuất bên trong là chính người mặc áo. Lòng người cũng có một phần khuất như vậy, và nghề Marketing bắt đầu từ việc lắng nghe phần ấy. Năm chiếc khuy (Nhân, Nghĩa, Lễ, Trí, Tín) giữ mười dự án, mỗi chữ hai dự án, và mỗi dự án nằm trong một chiếc hộp trang sức xưa.

Vào trang là mở khuy áo: tà ngoài lật ra, lộ lớp trong màu đỏ, rồi mới tới nội dung. Áo chỉ mở khi người xem bấm.

Lời văn tiếng Việt dùng một giọng mộc mạc, dựa trên ca dao tục ngữ, tránh chen tiếng Anh ngoài tên riêng. Các câu chữ vàng là thơ lục bát (`poems` trong `data.js`).

## Xem thử trên máy

Chạy một static server tại thư mục này, ví dụ:

```
npx serve .
```

## Đưa lên GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Cấu trúc

| File | Vai trò |
| --- | --- |
| `index.html` | Khung trang. Chữ song ngữ nằm trong `data-en` / `data-vi` |
| `data.js` | Nội dung 10 dự án, big idea (`messages`), slide chọn cho phần câu chuyện (`storySlides`) |
| `app.js` | Dựng danh sách dự án, trang dự án, trình xem slide, đổi ngôn ngữ |
| `silk-motion.js` | Dải lụa cuộn theo tay người xem |
| `ao.js` | Màn mở đầu: mở năm chiếc khuy áo dài |
| `hop.js` | Hiệu ứng mở hộp trang sức |
| `style.css` | Bố cục gốc |
| `heritage.css` | Khuy áo, hộp, dải lụa, trang big idea. Nạp sau `style.css` |
| `assets/decks/<dự án>/` | 240 slide của 10 dự án |
| `assets/craft/` | Gấm, cói, nhung, khuy, khuyết, đồng xu, tua rua. `nen-<id>.webp` là nền riêng của từng dự án |

## Thêm dự án mới

1. Xuất slide thành `assets/decks/<id>/01.webp`, `02.webp`, ...
2. Thêm dự án vào `projects`, `details`, `storySlides`, `poems`, `kinds` trong `data.js`, và ảnh nền `assets/craft/nen-<id>.webp`.
3. Thêm `<id>` vào `order` và `caseQuestions` trong `app.js`.

## Ghi chú

- Hiệu ứng mở hộp bỏ qua được bằng một cú bấm hoặc phím bất kỳ, và tự tắt khi máy bật chế độ giảm chuyển động.
- Các dự án là bài tập và đề xuất học thuật, thương hiệu thuộc về chủ sở hữu tương ứng.
