// Nguồn duy nhất cho giá: dùng cho cả bảng giá hiển thị và Offer JSON-LD.

export const pricingTiers = [
  { id: "1-device", title: "1 Thiết bị", label: "1 máy", price: "29.000đ" },
  { id: "3-devices", title: "3 Thiết bị", label: "3 máy", price: "87.000đ" },
  { id: "5-devices", title: "5 Thiết bị", label: "5 máy", price: "145.000đ" },
];

// Khớp màn Bản quyền trong app (src/renderer/screens/License.tsx của repo zaloclean), viết ngắn cho web.
export const freeFeatures = [
  "Xem Zalo đang chiếm bao nhiêu",
  "Dọn bộ nhớ tạm và ảnh xem trước",
  "Dọn bản Zalo cũ còn sót lại",
];

export const paidFeatures = [
  "Mọi thứ của bản miễn phí",
  "Dọn ảnh, video, file, tin nhắn thoại cũ; giữ lại các tháng gần đây",
  "Dọn ảnh, video bị lưu hai lần",
  "Dọn tài khoản Zalo không còn dùng trên máy",
];
