// Nguồn duy nhất cho giá: dùng cho cả bảng giá hiển thị và Offer JSON-LD.

export const pricingTiers = [
  {
    id: "1-device",
    kicker: "CÁ NHÂN CƠ BẢN",
    title: "1 Thiết bị",
    price: "29.000đ",
    featured: false,
    cta: "Chọn gói 1 máy",
    features: [
      "Bản quyền trọn đời cho 01 máy tính Windows",
      "Cập nhật miễn phí các bản nâng cấp",
      "Dùng offline sau khi kích hoạt license",
    ],
  },
  {
    id: "3-devices",
    kicker: "PHỔ BIẾN NHẤT",
    badge: "GIA ĐÌNH & CÔNG VIỆC",
    title: "3 Thiết bị",
    price: "87.000đ",
    featured: true,
    cta: "Chọn gói 3 máy",
    features: [
      "Bản quyền trọn đời cho 03 máy tính (PC & Laptop)",
      "Cập nhật miễn phí các bản nâng cấp",
      "Kích hoạt tự động qua VietQR, dùng offline",
    ],
  },
  {
    id: "5-devices",
    kicker: "NHÓM / VĂN PHÒNG NHỎ",
    title: "5 Thiết bị",
    price: "145.000đ",
    featured: false,
    cta: "Chọn gói 5 máy",
    features: [
      "Bản quyền trọn đời cho 05 máy tính Windows",
      "Phù hợp văn phòng kế toán, studio, team dự án",
      "Dùng offline sau khi kích hoạt license",
    ],
  },
];

// Khớp màn Bản quyền trong app (src/renderer/screens/License.tsx của repo zaloclean).
export const freeFeatures = [
  "Quét toàn bộ dữ liệu Zalo PC, biểu đồ theo tháng, danh sách file lớn nhất",
  "Bộ nhớ tạm, nhật ký lỗi của Zalo",
  "Ảnh xem trước (bản thu nhỏ Zalo tự tạo)",
  "Gói cập nhật và bản Zalo cũ còn sót lại",
];

export const paidFeatures = [
  "Mọi mục của bản miễn phí",
  "Ảnh, video, tin nhắn thoại đã gửi và nhận, giữ lại 3–24 tháng gần nhất",
  "File đã nhận qua Zalo, theo mốc tháng",
  "Ảnh, video bị lưu hai lần",
  "Tài khoản Zalo khác không còn dùng trên máy, chọn từng tài khoản",
];
