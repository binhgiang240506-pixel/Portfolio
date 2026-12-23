# Bình Giang | Marketing Portfolio

Portfolio song ngữ (Việt / Anh) của Nguyễn Thị Bình Giang. Trang tĩnh, không cần cài đặt hay build.

## Ý tưởng: Thân thứ năm

Áo dài ngũ thân có năm thân vải. Bốn thân ngoài ai cũng thấy, thân thứ năm nằm khuất bên trong, sát người mặc nhất. Portfolio coi insight là thân thứ năm ấy. Năm chiếc khuy (Nhân, Nghĩa, Lễ, Trí, Tín) mở ra năm dự án, và mỗi dự án nằm trong một chiếc hộp trang sức xưa.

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
| `hop.js` | Hiệu ứng mở hộp trang sức |
| `style.css` | Bố cục gốc |
| `heritage.css` | Khuy áo, hộp, dải lụa, trang big idea. Nạp sau `style.css` |
| `assets/decks/<dự án>/` | 240 slide của 10 dự án |
| `assets/craft/` | Gấm, cói, nhung, khuy, khuyết, đồng xu, tua rua |

## Thêm dự án mới

1. Xuất slide thành `assets/decks/<id>/01.webp`, `02.webp`, ...
2. Thêm dự án vào `projects`, `details`, `storySlides` trong `data.js`.
3. Thêm `<id>` vào `order`, `caseQuestions` và `projectHooks` trong `app.js`.

## Ghi chú

- Hiệu ứng mở hộp bỏ qua được bằng một cú bấm hoặc phím bất kỳ, và tự tắt khi máy bật chế độ giảm chuyển động.
- Các dự án là bài tập và đề xuất học thuật, thương hiệu thuộc về chủ sở hữu tương ứng.
