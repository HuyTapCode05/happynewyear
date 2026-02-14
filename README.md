# Website Bóc Lì Xì 🧧

Website bóc lì xì với tính năng giới hạn mỗi thiết bị chỉ được bóc một lần.

🌐 **Live Demo**: [Xem website](https://huyTapCode05.github.io/happynewyear/)

## 🚀 Deploy lên GitHub Pages

### Cách 1: Bật GitHub Pages (Đơn giản nhất)

1. Vào repository trên GitHub: https://github.com/HuyTapCode05/happynewyear
2. Click vào **Settings** (ở menu trên cùng)
3. Scroll xuống phần **Pages** (ở sidebar bên trái)
4. Ở phần **Source**, chọn branch **main** và folder **/ (root)**
5. Click **Save**
6. Đợi vài phút, website sẽ có tại: `https://huyTapCode05.github.io/happynewyear/`

### Cách 2: Sử dụng GitHub Actions (Đã setup sẵn)

Workflow đã được tạo sẵn trong `.github/workflows/deploy.yml`. Chỉ cần:
1. Bật GitHub Pages trong Settings như trên
2. Mỗi lần push code lên branch `main`, website sẽ tự động deploy

## Tính năng

- 🎁 Giao diện đẹp mắt với hiệu ứng mở phong bì 3D
- 🎉 Hiệu ứng confetti khi bóc lì xì
- 🔒 Mỗi thiết bị chỉ được bóc một lần (sử dụng localStorage)
- 💰 Nhiều mức lì xì ngẫu nhiên từ 10,000 VNĐ đến 500,000 VNĐ
- 📱 Responsive, hoạt động tốt trên mobile và desktop
- 🔄 Lưu kết quả đã bóc để xem lại

## Cách sử dụng

1. Mở file `index.html` trong trình duyệt
2. Nhấn vào phong bì để bóc lì xì
3. Xem kết quả và chia sẻ với bạn bè

## Cấu trúc file

- `index.html` - File HTML chính
- `styles.css` - File CSS cho styling
- `script.js` - File JavaScript xử lý logic

## Lưu ý

- Website sử dụng localStorage để lưu trạng thái đã bóc lì xì
- Nếu xóa dữ liệu trình duyệt (clear cache/localStorage), có thể bóc lại
- Để triển khai production, nên kết hợp với backend để tracking chính xác hơn

## Tùy chỉnh

Bạn có thể tùy chỉnh các mức lì xì trong file `script.js`:

```javascript
const LIXI_AMOUNTS = [
    { amount: 10000, message: 'Chúc bạn năm mới an khang, thịnh vượng!' },
    // Thêm các mức khác...
];
```

