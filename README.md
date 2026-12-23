# Bình Giang | Marketing Portfolio

Portfolio song ngữ (Việt / Anh) của Nguyễn Thị Bình Giang. Trang tĩnh, không cần cài đặt hay build.

## Ý tưởng: Thân áo thứ năm

Sông sâu còn có kẻ dò, nào ai lấy thước mà đo lòng người. Áo ngũ thân có năm thân, thân thứ năm may khuất bên trong là chính người mặc áo. Lòng người cũng có một phần khuất như vậy, và nghề Marketing bắt đầu từ việc lắng nghe phần ấy. Năm chiếc khuy (Nhân, Nghĩa, Lễ, Trí, Tín) giữ mười một dự án, và mỗi dự án nằm trong một chiếc hộp trang sức xưa.

Vào trang là đứng trước bàn thợ may: áo ngũ thân nào cũng bắt đầu từ một tấm lụa. Bấm "Trải lụa" hoặc kéo cuộn lụa xuống, trang hiện ra trên mặt lụa. Lụa chỉ trải khi người xem bấm hoặc kéo.

Lời văn tiếng Việt dùng một giọng mộc mạc, dựa trên ca dao tục ngữ, tránh chen tiếng Anh ngoài tên riêng. Các câu chữ vàng là thơ lục bát (`poems` trong `data.js`).

## Xem thử trên máy

Chạy một static server tại thư mục này, ví dụ:

```
npx serve .
```

## Đưa lên GitHub Pages

Trang công khai: https://binhgiang240506-pixel.github.io/Portfolio/

Bật một lần ở Settings → Pages → Deploy from a branch → `main` / `(root)`. Sau đó mỗi lần đẩy lên `main`, trang tự cập nhật.

Trước khi đẩy lên, chạy `node phien-ban.mjs` để gắn mã phiên bản cho file CSS và JS. Bỏ bước này thì người xem cũ có thể gặp lỗi vì trình duyệt còn giữ file cũ.

## Cấu trúc

| File | Vai trò |
| --- | --- |
| `index.html` | Khung trang, mặc định tiếng Việt. Chữ song ngữ nằm trong `data-en` / `data-vi` |
| `data.js` | Nội dung 11 dự án, big idea (`messages`), slide chọn cho phần câu chuyện (`storySlides`), ảnh nơi chốn kèm nguồn (`places`), phần Giang làm (`roles`), kỹ năng áp dụng (`skills`) |
| `app.js` | Dựng danh sách dự án, trang dự án, trình xem slide, đổi ngôn ngữ |
| `silk-motion.js` | Dải lụa cuộn theo tay người xem. Đi hết một lượt hoặc quay lại "Tất cả dự án" thì phần này thu về một màn hình, lướt tiếp là xuống phần dưới |
| `lua.js` | Màn mở đầu: trải cuộn lụa trên bàn thợ may |
| `hop.js` | Hiệu ứng mở hộp trang sức |
| `am-thanh.js` | Nhạc nền chạy từ lúc trải lụa, tiếng phấn, trải lụa, mở hộp, cài khuy và khúc nhạc lúc áo thành. Tất cả tự viết: trình duyệt tạo ra ngay lúc xem, riêng nhạc nền xuất sẵn từ công thức `nen` thành `assets/nhac-nen.mp3` |
| `may-ao.js`, `may-ao.css` | Con trỏ phấn may và kim chỉ, vẽ phấn lên bàn may, chọn màu lụa, cài khuy trong từng dự án, năm điều tổng kết khi áo thành |
| `thiep.js` | Vẽ tấm thiệp cảm ơn có tên người xem. Tên chỉ nằm trên máy họ, không gửi đi đâu |
| `dai-lua.js` | Dải lụa liền mạch qua các hộp trên điện thoại, cuộn tới đâu lụa trải tới đó |
| `phien-ban.mjs` | Gắn mã phiên bản, chống lỗi file cũ |
| `style.css` | Bố cục gốc |
| `heritage.css` | Khuy áo, hộp, dải lụa, trang big idea. Nạp sau `style.css` |
| `assets/decks/<dự án>/` | 265 slide của 11 dự án |
| `assets/cpro/` | Ảnh bìa và ảnh thành phố Karlsruhe của dự án Impact Hub |
| `assets/craft/` | Gấm, cói, nhung, khuy, khuyết, đồng xu, tua rua. `nen-<id>.webp` là nền riêng của từng dự án |

## Thêm dự án mới

1. Xuất slide thành `assets/decks/<id>/01.webp`, `02.webp`, ...
2. Thêm dự án vào `projects`, `details`, `storySlides`, `poems`, `keyMessages`, `kinds`, `skills` trong `data.js`, và ảnh nền `assets/craft/nen-<id>.webp`.
3. Thêm `<id>` vào `order` và `caseQuestions` trong `app.js`.

## Nguồn ảnh Karlsruhe

Ảnh lấy từ Wikimedia Commons theo giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), đã cắt và nén lại. Ảnh bìa `cover.webp` được phủ màu, vẽ thêm nan quạt và chữ, dùng lại cũng theo giấy phép này.

- `cover.webp`: [Schlossgarten](https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Karlsruhe_Schlossgarten_(view_from_the_south).jpg), Carsten Steger
- `schlossplatz.webp`: [Schlossplatz](https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Schlossplatz_Karlsruhe_(view_from_the_south).jpg), Carsten Steger
- `palace.webp`: [Karlsruhe Palace](https://commons.wikimedia.org/wiki/File:Aerial_image_of_Karlsruhe_Palace.jpg), Carsten Steger
- `dm.webp`: [dm dialogicum](https://commons.wikimedia.org/wiki/File:Karlsruhe-dm-dialogicumZentrale2021-06-01-12-42-16.jpg), Rolf Kickuth

## Ghi chú

- Hiệu ứng mở hộp bỏ qua được bằng một cú bấm hoặc phím bất kỳ, và tự tắt khi máy bật chế độ giảm chuyển động.
- Các dự án là bài tập và đề xuất học thuật, thương hiệu thuộc về chủ sở hữu tương ứng.
