export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  faqs?: { question: string; answer: string }[];
  readingTime: string;
  category: string;
  content: {
    lead: string;
    sections: {
      heading: string;
      paragraphs: string[];
      list?: string[];
      table?: {
        caption: string;
        headers: string[];
        rows: string[][];
      };
      code?: string;
      // Hình minh hoạ đặt sau đoạn văn. Ảnh trong public/images/blog/, ghi rõ nguồn trong caption.
      figures?: { src: string; alt: string; caption: string; width: number; height: number }[];
      callout?: {
        type: "tip" | "warning" | "note";
        text: string;
      };
    }[];
  };
  relatedSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "man-hinh-zalo-pc-bi-phong-to-cach-chinh-lai",
    title: "Màn hình Zalo PC bị phóng to trên máy tính: nguyên nhân và cách chỉnh lại",
    description:
      "Zalo trên máy tính bỗng to bất thường, chữ và cửa sổ tràn màn hình? Kiểm tra Kính lúp, tỷ lệ hiển thị, cỡ chữ của Windows và máy hai màn hình theo thứ tự, từ cách dễ nhất.",
    publishedAt: "2026-12-21",
    author: "Đội ngũ VUVINA",
    readingTime: "4 phút",
    category: "Hướng dẫn",
    content: {
      lead:
        "Khi Zalo PC bỗng to bất thường, nguyên nhân thường nằm ở Windows chứ không phải ở Zalo: Kính lúp đang bật, tỷ lệ hiển thị hoặc cỡ chữ của Windows đã bị tăng, hoặc cửa sổ Zalo vừa chuyển sang màn hình khác tỷ lệ. Trên Zalo PC 26.12.10 chúng tôi dùng thử, phần Cài đặt không có mục chỉnh cỡ chữ hay thu phóng, nên hãy kiểm tra Windows theo thứ tự dưới đây.",
      sections: [
        {
          heading: "1. Kiểm tra nhanh theo thứ tự",
          paragraphs: [
            "Làm lần lượt, dừng lại ở bước nào Zalo trở về bình thường. Các bước đầu không đổi cài đặt lâu dài của máy.",
          ],
          figures: [
            { src: "/images/blog/zalo-phong-to-kiem-tra.svg", alt: "Sơ đồ 5 bước kiểm tra khi Zalo PC bị phóng to: tắt Kính lúp, thu phóng lại cửa sổ, kiểm tra Tỷ lệ và Độ phân giải, kiểm tra cỡ chữ, cài đặt tương thích DPI", caption: "Thứ tự kiểm tra, từ dễ đến khó.", width: 1200, height: 640 },
          ],
        },
        {
          heading: "2. Kính lúp (Magnifier) đang bật",
          paragraphs: [
            "Nếu không chỉ Zalo mà cả màn hình, kể cả thanh tác vụ, đều to và di theo con trỏ chuột, gần như chắc chắn Kính lúp của Windows đang bật. Phím Windows cùng dấu cộng sẽ bật Kính lúp, nên rất dễ bấm nhầm.",
          ],
          list: [
            "Nhấn phím Windows + Esc để tắt Kính lúp.",
            "Nếu chỉ muốn thu nhỏ lại, nhấn phím Windows + dấu trừ.",
          ],
        },
        {
          heading: "3. Máy có hai màn hình khác tỷ lệ",
          paragraphs: [
            "Laptop cắm thêm màn hình rời, hoặc hai màn hình có tỷ lệ hiển thị khác nhau: khi kéo cửa sổ Zalo từ màn này sang màn kia, Windows vẽ lại cửa sổ theo tỷ lệ của màn mới, nên Zalo có thể trông to hơn hẳn hoặc tràn ra ngoài.",
          ],
          list: [
            "Kéo Zalo về màn hình bạn hay dùng.",
            "Nhấn đúp vào thanh tiêu đề Zalo, hoặc nhấn phím Windows + mũi tên lên để phóng cửa sổ vừa màn hình.",
            "Vẫn chưa đúng: thoát hẳn Zalo rồi mở lại trên màn hình đó.",
          ],
        },
        {
          heading: "4. Tỷ lệ hiển thị và độ phân giải của Windows",
          paragraphs: [
            "Nếu mọi ứng dụng (trình duyệt, File Explorer, Zalo) đều to hơn trước, Windows đang dùng tỷ lệ hoặc độ phân giải khác mức khuyến nghị. Việc này hay xảy ra sau khi cập nhật driver màn hình, cắm màn hình mới hoặc có người chỉnh giúp.",
          ],
          list: [
            "Mở Cài đặt > Hệ thống > Màn hình (Settings > System > Display).",
            "Ở Tỷ lệ (Scale), chọn mức có ghi Khuyến nghị (Recommended).",
            "Ở Độ phân giải màn hình (Display resolution), cũng chọn mức Khuyến nghị.",
            "Máy hai màn hình: bấm chọn từng màn ở hình phía trên rồi kiểm tra riêng.",
          ],
        },
        {
          heading: "5. Cỡ chữ của Windows đã bị tăng",
          paragraphs: [
            "Khác với Tỷ lệ, cỡ chữ chỉ làm chữ to lên. Nếu chữ trong Zalo và các ứng dụng khác to bất thường nhưng biểu tượng vẫn bình thường, hãy kiểm tra mục này.",
          ],
          list: [
            "Mở Cài đặt > Trợ năng > Kích cỡ văn bản (Settings > Accessibility > Text size).",
            "Kéo thanh trượt về 100% rồi bấm Áp dụng.",
          ],
        },
        {
          heading: "6. Zalo PC không có mục chỉnh cỡ chữ",
          paragraphs: [
            "Chúng tôi đã kiểm tra trên Zalo PC 26.12.10: trong Cài đặt, mục Giao diện chỉ có chế độ Sáng, Tối, Hệ thống và tuỳ chọn hình nền chat; không có mục chỉnh cỡ chữ hay thu phóng. Trên máy thử, các phím Ctrl + dấu cộng và Ctrl + dấu trừ cũng không làm giao diện Zalo thay đổi.",
            "Nếu bạn dùng Zalo Web (chat.zalo.me) trên trình duyệt thì khác: trang có thể bị phóng to bằng Ctrl + dấu cộng hoặc Ctrl + lăn chuột. Nhấn Ctrl + 0 để trả trang về 100%.",
          ],
        },
        {
          heading: "7. Cách cuối: cài đặt tương thích DPI",
          paragraphs: [
            "Chỉ thử khi các bước trên không giúp được và Zalo vẫn bị mờ hoặc sai kích thước riêng trên máy bạn. Đây là cài đặt của Windows cho từng ứng dụng, không phải của Zalo.",
          ],
          list: [
            "Thoát hẳn Zalo PC.",
            "Nhấn chuột phải vào biểu tượng Zalo trên màn hình nền, chọn Properties, mở thẻ Compatibility.",
            "Bấm Change high DPI settings, đánh dấu Override high DPI scaling behavior, chọn Application, bấm OK.",
            "Mở lại Zalo. Nếu không khá hơn, vào lại đúng chỗ đó và bỏ dấu để trả về như cũ.",
          ],
          callout: {
            type: "note",
            text:
              "Cài đặt này gắn với tệp Zalo.exe. Khi Zalo cập nhật lên phiên bản mới, có thể bạn phải đặt lại.",
          },
        },
      ],
    },
    faqs: [
      {
        question: "Vì sao cả màn hình bị phóng to và di theo chuột?",
        answer:
          "Đó là Kính lúp (Magnifier) của Windows. Nhấn phím Windows + Esc để tắt.",
      },
      {
        question: "Zalo PC có chỉnh được cỡ chữ không?",
        answer:
          "Trên Zalo PC 26.12.10 chúng tôi kiểm tra, Cài đặt không có mục chỉnh cỡ chữ. Kích thước chữ của Zalo đi theo Tỷ lệ và Kích cỡ văn bản của Windows.",
      },
      {
        question: "Ctrl + 0 có đưa Zalo về bình thường không?",
        answer:
          "Ctrl + 0 dùng cho Zalo Web trên trình duyệt. Trên Zalo PC 26.12.10, máy thử của chúng tôi không thấy phím thu phóng có tác dụng; hãy kiểm tra Kính lúp và tỷ lệ hiển thị của Windows.",
      },
    ],
    relatedSlugs: [
      "zalo-pc-day-bo-nho-nguyen-nhan-cach-don-an-toan",
      "giai-phong-dung-luong-zalo-tren-may-tinh",
      "thu-muc-du-lieu-zalo-pc-nam-o-dau",
    ],
  },
  {
    slug: "giai-phong-dung-luong-zalo-tren-may-tinh",
    title: "Giải phóng dung lượng Zalo trên máy tính: kiểm tra và dọn từng phần",
    description:
      "Zalo PC chiếm hàng chục GB ổ cứng? Cách xem Zalo đang chiếm bao nhiêu, phần nào dọn được ngay, phần nào cần cân nhắc, và thứ tự dọn để không mất tin nhắn.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    author: "Đội ngũ VUVINA",
    readingTime: "6 phút",
    category: "Tối ưu dung lượng",
    content: {
      lead:
        "Dung lượng Zalo PC gồm nhiều phần: bộ nhớ đệm, ảnh xem trước, bản Zalo cũ, ảnh, video, file trong các cuộc trò chuyện, dữ liệu của tài khoản cũ và cơ sở dữ liệu tin nhắn. Muốn giải phóng nhiều mà không mất tin nhắn, hãy xem trước Zalo đang chiếm bao nhiêu, dọn phần an toàn trước, sau đó mới tới ảnh, video, file cũ.",
      sections: [
        {
          heading: "1. Xem Zalo đang chiếm bao nhiêu",
          paragraphs: [
            "Trong Zalo PC, bấm biểu tượng bánh răng ở góc dưới bên trái, chọn Cài đặt rồi Quản lý dữ liệu. Màn này cho biết tổng dung lượng Zalo, ổ đang lưu và ba phần chính.",
          ],
          figures: [
            { src: "/images/blog/zalo-pc-quan-ly-du-lieu.png", alt: "Màn Quản lý dữ liệu của Zalo PC với tổng dung lượng, vị trí lưu trữ, Tin nhắn media, Bộ nhớ đệm và Dữ liệu hệ thống", caption: "Cài đặt > Quản lý dữ liệu trong Zalo PC 26.12.10. Trên máy thử ngày 21/12/2026, ảnh, video, file (Tin nhắn media) chiếm phần lớn.", width: 1098, height: 978 },
          ],
          list: [
            "Tin nhắn media: ảnh, video, file, tin nhắn thoại đã lưu trên máy. Thường là phần lớn nhất.",
            "Bộ nhớ đệm: dữ liệu tạm, có nút thùng rác để dọn.",
            "Dữ liệu hệ thống: tin nhắn văn bản và dữ liệu để Zalo chạy. Không dọn phần này.",
          ],
        },
        {
          heading: "2. Phần nào dọn được, phần nào không",
          paragraphs: [
            "Mỗi phần có mức rủi ro khác nhau. Sơ đồ cho biết vị trí từng phần; bảng tóm tắt dọn xong mất gì, theo cách Zalo Clean 1.0 phân loại.",
          ],
          table: {
            caption: "Các phần trong dữ liệu Zalo PC và mức an toàn khi dọn",
            headers: ["Phần", "Dọn xong mất gì", "Công cụ"],
            rows: [
              ["Bộ nhớ đệm, nhật ký lỗi", "Không mất gì; Zalo tự tạo lại", "Zalo PC; Zalo Clean (miễn phí)"],
              ["Ảnh xem trước (bản thu nhỏ)", "Ảnh gốc vẫn còn; Zalo tạo lại khi mở cuộc trò chuyện", "Zalo Clean (miễn phí)"],
              ["Bản Zalo cũ sau khi cập nhật", "Không; bản đang dùng được giữ", "Zalo Clean (miễn phí)"],
              ["Dữ liệu tài khoản Zalo không còn dùng", "Ảnh, video, file của tài khoản đó trên máy", "Zalo Clean (license)"],
              ["Ảnh, video, file cũ", "Không mở lại được từ máy này", "Zalo PC theo cuộc trò chuyện; Zalo Clean theo tháng (license)"],
              ["Cơ sở dữ liệu tin nhắn", "Tin nhắn văn bản", "Không dọn"],
            ],
          },
          figures: [
            { src: "/images/blog/cay-thu-muc-zalo-pc.svg", alt: "Sơ đồ thư mục dữ liệu Zalo PC và phần Zalo Clean dọn", caption: "Vị trí từng phần trong thư mục dữ liệu Zalo PC.", width: 1200, height: 738 },
          ],
        },
        {
          heading: "3. Thứ tự dọn nên làm",
          paragraphs: [
            "Đi từ phần không mất gì đến phần cần cân nhắc. Nhiều máy chỉ cần hai bước đầu là đủ chỗ trống.",
          ],
          figures: [
            { src: "/images/blog/giai-phong-dung-luong-thu-tu.svg", alt: "Sơ đồ 5 bước giải phóng dung lượng Zalo PC", caption: "Thứ tự dọn đề xuất.", width: 1200, height: 640 },
          ],
        },
        {
          heading: "4. Dọn phần an toàn trước",
          paragraphs: [
            "Trong Quản lý dữ liệu của Zalo PC, bấm biểu tượng thùng rác ở dòng Bộ nhớ đệm. Phần này thường chỉ vài GB.",
            "Ảnh xem trước và bản Zalo cũ còn sót lại sau mỗi lần cập nhật không có nút dọn trong Zalo PC. [Zalo Clean](/download) dọn các phần này miễn phí, kèm bộ nhớ tạm và nhật ký lỗi.",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-don-mien-phi.png", alt: "Các mục dọn miễn phí trong Zalo Clean: ảnh xem trước, bản Zalo cũ", caption: "Mục dọn miễn phí trong Zalo Clean 1.0 (số liệu minh hoạ).", width: 1586, height: 348 },
          ],
        },
        {
          heading: "5. Dọn ảnh, video, file cũ",
          paragraphs: [
            "Đây thường là phần lớn nhất, nhưng dọn xong thì không mở lại được ảnh, video, file đó trong Zalo trên máy này. Hãy lưu riêng những file còn cần trước.",
            "Có hai cách. Mục Tin nhắn media trong Zalo PC cho chọn cuộc trò chuyện rồi xoá toàn bộ media của cuộc trò chuyện đó. Zalo Clean thì dọn theo mốc tháng trên mọi cuộc trò chuyện: bạn chọn giữ lại 3, 6, 12 hoặc 24 tháng gần nhất. Xem cách tính mốc trong bài [xoá ảnh, video, file Zalo cũ theo tháng](/blog/xoa-anh-video-file-zalo-cu-theo-thang).",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-giu-lai-theo-thang-1-0-8.png", alt: "Mục ảnh, video trong Zalo Clean với ô chọn số tháng giữ lại", caption: "Chọn số tháng giữ lại cho từng mục trong Zalo Clean 1.0 (số liệu minh hoạ).", width: 1586, height: 298 },
          ],
          callout: {
            type: "tip",
            text:
              "Zalo Clean xoá hẳn nên ổ đĩa trống ngay, nhưng không lấy lại được. Chưa chắc chắn thì chọn giữ lại nhiều tháng hơn. Xem [dọn xong có lấy lại được không](/blog/don-bang-zalo-clean-co-lay-lai-duoc-khong).",
          },
        },
        {
          heading: "6. Máy từng đăng nhập nhiều tài khoản",
          paragraphs: [
            "Máy dùng chung hoặc máy cũ của người khác thường còn dữ liệu của những tài khoản không ai dùng nữa. Zalo Clean liệt kê từng tài khoản không có file mới trong 6 tháng để bạn chọn, và không bao giờ đụng tài khoản dùng gần nhất. Chi tiết trong bài [xoá dữ liệu tài khoản Zalo cũ](/blog/xoa-du-lieu-tai-khoan-zalo-cu-tren-may-tinh).",
          ],
        },
        {
          heading: "7. Vẫn chật: chuyển dữ liệu sang ổ khác",
          paragraphs: [
            "Nếu cần giữ toàn bộ ảnh, video, file, hãy chuyển dữ liệu Zalo sang ổ D hoặc ổ còn trống bằng nút Thay đổi ở phần Vị trí lưu trữ trong Quản lý dữ liệu. Xem hướng dẫn [chuyển dữ liệu Zalo PC sang ổ D](/blog/chuyen-du-lieu-zalo-pc-sang-o-d).",
          ],
        },
        {
          heading: "8. Những việc không nên làm",
          paragraphs: ["Một số cách hay được chia sẻ nhưng dễ gây mất dữ liệu:"],
          list: [
            "Xoá cả thư mục ZaloData hoặc các thư mục dãy số bằng tay: có thể mất tin nhắn hoặc dữ liệu của tài khoản đang dùng.",
            "Dọn khi Zalo đang mở: file đang dùng có thể bị lỗi. Hãy thoát hẳn Zalo trước khi dọn bằng bất kỳ công cụ nào ngoài Zalo.",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Giải phóng dung lượng Zalo có mất tin nhắn không?",
        answer:
          "Không, nếu bạn không đụng tới Dữ liệu hệ thống (cơ sở dữ liệu tin nhắn). Dọn bộ nhớ đệm, ảnh xem trước, bản Zalo cũ không mất gì; dọn ảnh, video, file thì không mở lại được các file đó từ máy này.",
      },
      {
        question: "Phần nào trong Zalo PC chiếm nhiều dung lượng nhất?",
        answer:
          "Thường là Tin nhắn media: ảnh, video, file, tin nhắn thoại đã lưu trên máy. Xem con số cụ thể trong Cài đặt > Quản lý dữ liệu.",
      },
      {
        question: "Dọn được bao nhiêu mà không mất ảnh, video?",
        answer:
          "Tuỳ máy. Bộ nhớ đệm, ảnh xem trước và bản Zalo cũ dọn được mà không mất ảnh, video, file; Zalo Clean quét miễn phí và cho biết con số trước khi dọn.",
      },
    ],
    relatedSlugs: [
      "xoa-anh-video-file-zalo-cu-theo-thang",
      "zalo-clean-khac-gi-quan-ly-du-lieu-zalo-pc",
      "chuyen-du-lieu-zalo-pc-sang-o-d",
    ],
  },
  {
    slug: "zalo-clean-khac-gi-quan-ly-du-lieu-zalo-pc",
    title: "Zalo Clean khác gì mục Quản lý dữ liệu có sẵn trong Zalo PC?",
    description:
      "So sánh mục Quản lý dữ liệu của Zalo PC với Zalo Clean: dọn theo cuộc trò chuyện hay theo mốc tháng, những gì mỗi bên dọn được, khả năng lấy lại và chi phí.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    author: "Đội ngũ VUVINA",
    readingTime: "5 phút",
    category: "Tính năng sản phẩm",
    content: {
      lead:
        "Zalo PC có sẵn mục Quản lý dữ liệu để dọn theo từng cuộc trò chuyện, dọn bộ nhớ đệm và dữ liệu của tài khoản khác, miễn phí và do chính Zalo làm. Zalo Clean là phần mềm độc lập, dọn theo mục và theo mốc tháng trên tất cả cuộc trò chuyện cùng lúc, và cho xem dung lượng trước. Nếu chỉ cần dọn vài cuộc trò chuyện lớn, dùng Zalo PC là đủ; nếu muốn dọn mọi thứ cũ hơn một mốc tháng, Zalo Clean nhanh hơn.",
      sections: [
        {
          heading: "1. Mục Quản lý dữ liệu của Zalo PC làm được gì",
          paragraphs: [
            "Theo [hướng dẫn của Zalo Help](https://help.zalo.me/huong-dan/chuyen-muc/zalo-cong-viec/giai-quyet-van-de-day-dung-luong-o-cung-khi-dung-zalo-pc/), bạn vào Cài đặt > Quản lý dữ liệu. Tên mục có thể khác theo phiên bản Zalo PC.",
          ],
          figures: [
            { src: "/images/blog/zalo-pc-quan-ly-du-lieu.png", alt: "Màn Quản lý dữ liệu của Zalo PC", caption: "Cài đặt > Quản lý dữ liệu trong Zalo PC 26.12.10 (ảnh chụp trên máy thử ngày 21/12/2026).", width: 1098, height: 978 },
          ],
          list: [
            "Tin nhắn media: bấm vào để xem dung lượng media của từng cuộc trò chuyện, chọn cuộc trò chuyện rồi bấm Xóa dữ liệu.",
            "Bộ nhớ đệm: bấm biểu tượng thùng rác bên cạnh để dọn.",
            "Tài khoản khác: theo Zalo Help, xóa dữ liệu của các tài khoản Zalo khác từng đăng nhập trên máy. Trên máy thử chỉ có một tài khoản, mục này không hiện.",
            "Vị trí lưu trữ: chuyển dữ liệu sang ổ khác, xem bài [chuyển dữ liệu Zalo PC sang ổ D](/blog/chuyen-du-lieu-zalo-pc-sang-o-d).",
          ],
        },
        {
          heading: "2. Zalo Clean làm được gì",
          paragraphs: [
            "[Zalo Clean](/) quét toàn bộ dữ liệu Zalo PC trên máy một lần, cho biết dung lượng theo từng mục và theo tháng, rồi dọn theo những mục bạn tích:",
          ],
          figures: [
            { src: "/images/zalo-clean-app-1-0-8.png", alt: "Màn Tổng quan của Zalo Clean", caption: "Màn Tổng quan của Zalo Clean 1.0 (số liệu minh hoạ).", width: 1648, height: 1284 },
          ],
          list: [
            "Miễn phí: bộ nhớ tạm, nhật ký lỗi, ảnh xem trước (bản thu nhỏ Zalo tự tạo), gói cập nhật và bản Zalo cũ còn sót lại sau khi cập nhật.",
            "Có license: ảnh, video, tin nhắn thoại và file đã nhận từ trước một mốc tháng, trên mọi cuộc trò chuyện; ảnh, video bị lưu hai lần; tài khoản Zalo khác không còn dùng, chọn từng tài khoản.",
            "Xoá hẳn sau khi bạn xác nhận, ổ đĩa trống ngay; chỉ dọn khi Zalo đã thoát hẳn.",
          ],
        },
        {
          heading: "So sánh nhanh",
          paragraphs: ["Bảng dưới tóm tắt khác biệt chính:"],
          table: {
            caption: "Quản lý dữ liệu của Zalo PC và Zalo Clean",
            headers: ["Tiêu chí", "Quản lý dữ liệu (Zalo PC)", "Zalo Clean"],
            rows: [
              ["Chọn dữ liệu", "Theo từng cuộc trò chuyện", "Theo mục, mốc 3, 6, 12, 24 tháng, trên mọi cuộc trò chuyện"],
              ["Xem trước", "Dung lượng từng cuộc trò chuyện", "Dung lượng từng mục, biểu đồ theo tháng, file lớn nhất"],
              ["Lấy lại sau khi dọn", "Zalo Help không nêu cách khôi phục", "Không; ứng dụng nhắc và hỏi đồng ý trước khi xoá ảnh, video, file cũ"],
              ["Bản Zalo cũ, gói cập nhật, nhật ký lỗi", "Không có trong hướng dẫn của Zalo Help", "Có (miễn phí)"],
              ["Ảnh, video bị lưu hai lần", "Không có trong hướng dẫn của Zalo Help", "Có (license), chỉ xoá bản thừa có nội dung giống hệt"],
              ["Tài khoản khác trên máy", "Có", "Có (license), chỉ tài khoản không dùng 6 tháng, chọn từng tài khoản"],
              ["Người làm", "Zalo", "VUVINA, phần mềm độc lập"],
              ["Chi phí", "Miễn phí", "Dọn cơ bản miễn phí; dọn sâu cần license trọn đời từ 29.000đ"],
            ],
          },
          callout: {
            type: "note",
            text:
              "Zalo Clean không phải sản phẩm của Zalo hay VNG. Ứng dụng không đọc tin nhắn và không sửa cơ sở dữ liệu của Zalo.",
          },
        },
        {
          heading: "3. Nên dùng cách nào",
          paragraphs: [
            "Hai cách không loại trừ nhau. Một gợi ý thực tế:",
          ],
          list: [
            "Chỉ vài cuộc trò chuyện chiếm nhiều chỗ: dọn trong Quản lý dữ liệu của Zalo PC.",
            "Muốn giữ lại ảnh, video, file gần đây và bỏ phần cũ trên mọi cuộc trò chuyện: dùng Zalo Clean với mốc tháng.",
            "Máy có bản Zalo cũ, gói cập nhật thừa hoặc ảnh lưu hai lần: Zalo Clean dọn được phần này.",
            "Ổ C vẫn chật sau khi dọn: chuyển dữ liệu sang ổ D bằng tính năng có sẵn của Zalo PC.",
          ],
          callout: {
            type: "tip",
            text:
              "[Tải Zalo Clean](/download) để quét miễn phí và xem từng mục chiếm bao nhiêu trước khi quyết định.",
          },
        },
      ],
    },
    faqs: [
      {
        question: "Đã có Quản lý dữ liệu trong Zalo PC thì có cần Zalo Clean không?",
        answer:
          "Không bắt buộc. Zalo Clean hữu ích khi bạn muốn dọn theo mốc tháng trên mọi cuộc trò chuyện cùng lúc, xem dung lượng trước, hoặc dọn bản Zalo cũ và ảnh lưu hai lần.",
      },
      {
        question: "Dùng cả hai có xung đột không?",
        answer:
          "Không. Zalo Clean chỉ dọn khi Zalo đã thoát và kiểm tra lại từng file ngay trước khi xoá; file đã xoá bằng Zalo PC thì đơn giản là không còn để dọn. Nên bấm Kiểm tra lại trong Zalo Clean sau khi dọn bằng Zalo PC để số liệu khớp.",
      },
    ],
    relatedSlugs: [
      "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
      "xoa-anh-video-file-zalo-cu-theo-thang",
      "xoa-du-lieu-tai-khoan-zalo-cu-tren-may-tinh",
    ],
  },
  {
    slug: "xoa-du-lieu-tai-khoan-zalo-cu-tren-may-tinh",
    title: "Xoá dữ liệu tài khoản Zalo cũ trên máy tính: cách làm an toàn",
    description:
      "Máy tính từng đăng nhập nhiều tài khoản Zalo vẫn giữ ảnh, video, file của từng tài khoản. Cách nhận ra tài khoản không còn dùng và xoá dữ liệu của nó mà không ảnh hưởng tài khoản đang dùng.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    author: "Đội ngũ VUVINA",
    readingTime: "4 phút",
    category: "Tối ưu dung lượng",
    content: {
      lead:
        "Mỗi tài khoản Zalo từng đăng nhập trên máy có một thư mục riêng trong dữ liệu Zalo PC, và ảnh, video, file của tài khoản đó vẫn nằm lại sau khi bạn đăng xuất. Bạn có thể xoá dữ liệu này bằng mục Tài khoản khác trong Quản lý dữ liệu của Zalo PC, hoặc bằng Zalo Clean: ứng dụng chỉ đề xuất những tài khoản không có file mới trong 6 tháng, không bao giờ đụng tài khoản dùng gần nhất, và cho chọn từng tài khoản.",
      sections: [
        {
          heading: "1. Vì sao máy còn dữ liệu của tài khoản cũ",
          paragraphs: [
            "Máy dùng chung trong văn phòng, máy cũ của người khác, hoặc bạn từng đổi số điện thoại: mỗi lần đăng nhập một tài khoản Zalo mới, Zalo PC tạo một thư mục đặt tên bằng dãy số trong thư mục media. Xem vị trí thư mục trong bài [thư mục dữ liệu Zalo PC nằm ở đâu](/blog/thu-muc-du-lieu-zalo-pc-nam-o-dau).",
            "Không nên tự xoá các thư mục dãy số này bằng tay: nhìn tên thư mục không biết được tài khoản nào đang dùng.",
          ],
        },
        {
          heading: "2. Cách 1: Dùng mục Tài khoản khác trong Zalo PC",
          paragraphs: [
            "Theo [Zalo Help](https://help.zalo.me/huong-dan/chuyen-muc/zalo-cong-viec/giai-quyet-van-de-day-dung-luong-o-cung-khi-dung-zalo-pc/), mục Quản lý dữ liệu có phần xoá dữ liệu của tài khoản khác từng đăng nhập trên máy. Chỉ làm khi bạn chắc chắn không cần dữ liệu đó nữa; hướng dẫn của Zalo không nêu cách khôi phục. Trên máy thử chỉ đăng nhập một tài khoản (Zalo PC 26.12.10), chúng tôi không thấy mục này trong Quản lý dữ liệu.",
          ],
        },
        {
          heading: "3. Cách 2: Dùng Zalo Clean",
          paragraphs: [
            "Trong [Zalo Clean](/), mục \"Tài khoản Zalo khác không còn dùng trên máy này\" nằm trong nhóm dọn sâu và cần license. Cách ứng dụng chọn tài khoản:",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-tai-khoan-khong-dung.png", alt: "Mục tài khoản Zalo không còn dùng trong Zalo Clean, mỗi tài khoản một dòng có mốc thời gian và dung lượng", caption: "Mỗi tài khoản cũ một dòng, chọn riêng từng tài khoản (số liệu minh hoạ).", width: 1586, height: 406 },
          ],
          list: [
            "Tài khoản được coi là không còn dùng khi file mới nhất của nó cũ hơn 6 tháng.",
            "Tài khoản có file mới nhất trên máy (thường là tài khoản bạn đang dùng) không bao giờ bị dọn, kể cả khi đã lâu không mở Zalo.",
            "Mỗi tài khoản hiện thành một dòng: \"Tài khoản 1: không dùng từ MM/YYYY\", kèm dùng từ tháng nào, số cuộc trò chuyện, số ảnh, video, tin nhắn thoại và dung lượng. Tên và ảnh đại diện nằm trong dữ liệu đã mã hoá của Zalo nên ứng dụng không hiển thị.",
            "Bạn bỏ tích những tài khoản muốn giữ; chỉ tài khoản đang tích mới bị dọn.",
            "Ứng dụng dọn ảnh, video, tin nhắn thoại, file nhận và ảnh xem trước của tài khoản đó; không sửa cơ sở dữ liệu tin nhắn.",
          ],
          callout: {
            type: "warning",
            text:
              "Sau khi dọn, ảnh, video, file của tài khoản đó không mở lại được trong Zalo trên máy này. Nếu còn cần, hãy lưu riêng trước.",
          },
        },
        {
          heading: "4. Các bước trong Zalo Clean",
          paragraphs: ["Quy trình gồm bốn bước:"],
          list: [
            "Bước 1: [Tải Zalo Clean](/download), mở và quét.",
            "Bước 2: Ở nhóm dọn sâu, mở mục tài khoản không còn dùng, xem danh sách và bỏ tích tài khoản muốn giữ.",
            "Bước 3: Thoát hẳn Zalo PC.",
            "Bước 4: Bấm nút Dọn, xem lại dung lượng rồi xác nhận.",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Xoá dữ liệu tài khoản cũ có ảnh hưởng tài khoản đang dùng không?",
        answer:
          "Không. Zalo Clean chỉ dọn tài khoản không có file mới trong 6 tháng và không bao giờ dọn tài khoản có file mới nhất trên máy.",
      },
      {
        question: "Đăng nhập lại tài khoản cũ thì còn tin nhắn không?",
        answer:
          "Zalo Clean không xoá cơ sở dữ liệu tin nhắn. Ảnh, video, file đã dọn thì không mở lại được từ máy này.",
      },
      {
        question: "Vì sao không thấy tên tài khoản?",
        answer:
          "Tên và ảnh đại diện nằm trong dữ liệu đã mã hoá của Zalo. Zalo Clean không giải mã dữ liệu của Zalo, nên chỉ hiển thị mốc thời gian, số cuộc trò chuyện và dung lượng để bạn nhận ra.",
      },
    ],
    relatedSlugs: [
      "thu-muc-du-lieu-zalo-pc-nam-o-dau",
      "zalo-clean-khac-gi-quan-ly-du-lieu-zalo-pc",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "xoa-anh-video-file-zalo-cu-theo-thang",
    title: "Xoá ảnh, video, file Zalo cũ theo tháng trên máy tính",
    description:
      "Cách giữ lại ảnh, video, file Zalo PC của vài tháng gần nhất và xoá phần cũ hơn trên mọi cuộc trò chuyện, mốc tháng được tính thế nào và cần lưu ý gì.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    author: "Đội ngũ VUVINA",
    readingTime: "4 phút",
    category: "Hướng dẫn",
    content: {
      lead:
        "Muốn giữ ảnh, video, file Zalo của mấy tháng gần đây và bỏ phần cũ hơn, bạn chọn mốc giữ lại 3, 6, 12 hoặc 24 tháng cho từng mục trong Zalo Clean. Ứng dụng ghi thẳng sẽ dọn những file từ trước tháng nào, cho xem dung lượng trước, và chỉ dọn khi Zalo đã thoát hẳn. File đã dọn không mở lại được trong cuộc trò chuyện, nên hãy lưu riêng file quan trọng trước.",
      sections: [
        {
          heading: "1. Những mục dọn được theo tháng",
          paragraphs: ["Trong [Zalo Clean](/), hai mục sau có mốc tháng riêng và cần license:"],
          figures: [
            { src: "/images/blog/zalo-clean-giu-lai-theo-thang-1-0-8.png", alt: "Mục Ảnh, video, tin nhắn thoại trong Zalo Clean với ô chọn Giữ lại 6 tháng gần nhất và dòng Xoá từ tháng 06/2026 trở về trước", caption: "Mục ảnh, video trong Zalo Clean 1.0: chọn số tháng giữ lại, ứng dụng ghi thẳng mốc sẽ dọn (số liệu minh hoạ).", width: 1586, height: 298 },
          ],
          list: [
            "Ảnh, video, tin nhắn thoại đã gửi và nhận.",
            "File đã nhận qua Zalo: tài liệu, file nén… nhận trong trò chuyện. Thư mục Zalo Received Files, nơi bạn chủ động lưu file về, không bao giờ bị dọn.",
          ],
        },
        {
          heading: "2. Mốc tháng được tính thế nào",
          paragraphs: [
            "\"Giữ lại 6 tháng gần nhất\" tính cả tháng hiện tại. Ví dụ đang là tháng 12/2026: giữ từ tháng 07/2026 đến nay, dọn những file từ trước tháng 07/2026. Ứng dụng ghi thẳng mốc này dưới tên mục để bạn khỏi phải tính.",
            "Thời điểm của file là ngày file được lưu xuống máy (ngày sửa đổi mà Windows ghi nhận), thường là lúc bạn gửi hoặc nhận.",
          ],
          figures: [
            { src: "/images/blog/moc-giu-lai-6-thang.svg", alt: "Sơ đồ: giữ lại 6 tháng gần nhất khi đang là tháng 12/2026 thì giữ từ 07/2026, dọn file từ trước tháng 07/2026", caption: "Giữ lại 6 tháng gần nhất: tháng hiện tại tính là 1 trong 6 tháng.", width: 1200, height: 400 },
          ],
          table: {
            caption: "Ví dụ mốc dọn khi đang là tháng 12/2026",
            headers: ["Chọn giữ lại", "Giữ file từ", "Dọn file từ trước"],
            rows: [
              ["3 tháng gần nhất", "10/2026", "tháng 10/2026"],
              ["6 tháng gần nhất", "07/2026", "tháng 07/2026"],
              ["12 tháng gần nhất", "01/2026", "tháng 01/2026"],
              ["24 tháng gần nhất", "01/2025", "tháng 01/2025"],
            ],
          },
          callout: {
            type: "tip",
            text:
              "Mỗi mục có mốc riêng: ví dụ giữ ảnh, video 12 tháng nhưng file đã nhận chỉ 6 tháng. Nếu một mục báo không có file nào cũ hơn mốc đã chọn, hãy chọn giữ ít tháng hơn.",
          },
        },
        {
          heading: "3. Các bước",
          paragraphs: ["Quy trình gồm năm bước:"],
          figures: [
            { src: "/images/blog/zalo-clean-xac-nhan-don.png", alt: "Màn Xác nhận dọn của Zalo Clean: xoá hẳn, ổ đĩa trống ngay, kèm ô đồng ý khi dọn ảnh, video, file cũ", caption: "Bước cuối: tích ô đồng ý rồi mới bấm dọn được.", width: 1616, height: 336 },
          ],
          list: [
            "Bước 1: [Tải Zalo Clean](/download), mở và quét. Biểu đồ theo tháng cho thấy dữ liệu dồn vào giai đoạn nào.",
            "Bước 2: Ở nhóm dọn sâu, tích mục ảnh, video hoặc file đã nhận.",
            "Bước 3: Chọn số tháng giữ lại cho từng mục, xem dung lượng sẽ dọn.",
            "Bước 4: Thoát hẳn Zalo PC.",
            "Bước 5: Bấm nút Dọn, xem lại dung lượng, tích ô đồng ý rồi xác nhận. File được xoá hẳn, ổ đĩa trống ngay.",
          ],
        },
        {
          heading: "4. Cần lưu ý",
          paragraphs: ["Trước khi dọn theo tháng, nên kiểm tra mấy điều sau:"],
          list: [
            "Ảnh, video, file đã dọn không mở lại được trong cuộc trò chuyện Zalo; tin nhắn chữ vẫn còn.",
            "Nếu dùng zCloud, đọc [lưu ý của Zalo về zCloud](https://help.zalo.me/huong-dan/chuyen-muc/dich-vu-nang-cao/giai-dap-ve-zcloud/cach-giai-phong-bo-nho-zalo-hieu-qua-voi-zcloud/) trước khi xoá dữ liệu trong trò chuyện.",
            "File đã dọn không lấy lại được. Lần đầu dọn, nên giữ lại 12 hoặc 24 tháng, thấy ổn rồi mới giảm số tháng.",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Dọn ảnh cũ theo tháng có mất tin nhắn không?",
        answer:
          "Không. Zalo Clean không đọc và không sửa cơ sở dữ liệu tin nhắn. Chỉ ảnh, video, file đã dọn là không mở lại được trong cuộc trò chuyện.",
      },
      {
        question: "Có chọn được giữ 30 ngày không?",
        answer:
          "Bản 1.0 có các mốc 3, 6, 12 và 24 tháng. Trước bản 1.0, các bản thử nghiệm dùng mốc 30 ngày, 90 ngày và 1 năm.",
      },
    ],
    relatedSlugs: [
      "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
      "zalo-clean-khac-gi-quan-ly-du-lieu-zalo-pc",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
    title: "Xóa dữ liệu Zalo trên máy tính mà không mất tin nhắn",
    description:
      "Cách xóa dữ liệu Zalo trên máy tính theo từng nhóm tệp, giữ nguyên cơ sở dữ liệu tin nhắn: dùng Quản lý dữ liệu của Zalo PC hoặc Zalo Clean.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-22",
    author: "Đội ngũ VUVINA",
    readingTime: "5 phút",
    category: "Tối ưu dung lượng",
    content: {
      lead:
        "Muốn giảm dung lượng mà vẫn giữ tin nhắn, hãy chỉ xóa bộ nhớ đệm và tệp ảnh, video, âm thanh; đừng xóa cả thư mục dữ liệu Zalo vì cơ sở dữ liệu tin nhắn cũng nằm trong đó. Bạn có thể làm trong Zalo PC tại Cài đặt > Quản lý dữ liệu, hoặc dùng Zalo Clean để dọn ảnh, video, file cũ hơn số tháng bạn chọn giữ lại. Ảnh, video đã xóa khỏi máy có thể không còn mở được trong cuộc trò chuyện, nên hãy lưu riêng những tệp quan trọng trước.",
      sections: [
        {
          heading: "1. Chuẩn bị trước khi xóa",
          paragraphs: [
            "Xóa dữ liệu là thao tác khó đảo ngược. Hãy dành vài phút cho các việc sau:",
          ],
          list: [
            "Lưu ảnh, video, tài liệu công việc quan trọng sang một thư mục khác ngoài thư mục dữ liệu Zalo, hoặc sang ổ lưu trữ riêng.",
            "Xem thư mục nào đang chiếm chỗ theo hướng dẫn [thư mục dữ liệu Zalo PC nằm ở đâu](/blog/thu-muc-du-lieu-zalo-pc-nam-o-dau).",
            "Nếu đang dùng zCloud, đọc cảnh báo ở mục 4 trước khi xóa nội dung trong cuộc trò chuyện.",
          ],
        },
        {
          heading: "2. Cách 1: Xóa bằng mục Quản lý dữ liệu trong Zalo PC",
          paragraphs: [
            "Theo [hướng dẫn của Zalo Help](https://help.zalo.me/huong-dan/chuyen-muc/zalo-cong-viec/giai-quyet-van-de-day-dung-luong-o-cung-khi-dung-zalo-pc/), bạn bấm biểu tượng bánh răng, chọn Cài đặt, rồi mở mục Quản lý dữ liệu. Tên nút có thể thay đổi theo phiên bản Zalo PC.",
          ],
          figures: [
            { src: "/images/blog/zalo-pc-quan-ly-du-lieu.png", alt: "Màn Quản lý dữ liệu của Zalo PC gồm Tin nhắn media, Bộ nhớ đệm và Dữ liệu hệ thống", caption: "Cài đặt > Quản lý dữ liệu trong Zalo PC 26.12.10 (ảnh chụp trên máy thử ngày 21/12/2026).", width: 1098, height: 978 },
          ],
          list: [
            "Tin nhắn media: Zalo tính dung lượng media của từng cuộc trò chuyện. Chọn cuộc trò chuyện cần dọn rồi bấm Xóa dữ liệu.",
            "Bộ nhớ đệm: bấm biểu tượng thùng rác ở mục này, sau đó bấm Dọn dẹp.",
            "Tài khoản khác: theo Zalo Help, xóa dữ liệu còn lại của những tài khoản Zalo khác từng đăng nhập trên máy, nếu bạn chắc chắn không cần nữa. Trên máy thử chỉ đăng nhập một tài khoản (Zalo PC 26.12.10), màn này chỉ có Tin nhắn media, Bộ nhớ đệm và Dữ liệu hệ thống.",
          ],
          callout: {
            type: "note",
            text:
              "Bài hướng dẫn của Zalo không nói rõ dữ liệu đã xóa bằng các mục trên có khôi phục được hay không. Hãy coi đây là thao tác không hoàn tác.",
          },
        },
        {
          heading: "3. Cách 2: Dọn theo mốc tháng bằng Zalo Clean",
          paragraphs: [
            "[Zalo Clean](/) là phần mềm độc lập cho Windows, quét và xử lý dữ liệu ngay trên máy. Bản miễn phí dọn bộ nhớ tạm, nhật ký lỗi, ảnh xem trước (bản thu nhỏ Zalo tự tạo), gói cập nhật và bản Zalo cũ. Có license thì dọn thêm ảnh, video, tin nhắn thoại, file đã nhận theo mốc tháng, ảnh bị lưu hai lần và tài khoản Zalo khác không còn dùng. Ứng dụng không đọc nội dung tin nhắn, không sửa cơ sở dữ liệu tin nhắn và chỉ dọn khi Zalo đã thoát hẳn.",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-giu-lai-theo-thang-1-0-8.png", alt: "Mục ảnh, video trong Zalo Clean với ô chọn số tháng giữ lại", caption: "Zalo Clean 1.0: chọn số tháng giữ lại cho từng mục (số liệu minh hoạ).", width: 1586, height: 298 },
          ],
          list: [
            "Bước 1: [Tải Zalo Clean cho Windows](/download), mở ứng dụng và quét. Quét và dọn cơ bản miễn phí.",
            "Bước 2: Tích các mục muốn dọn. Với ảnh, video và file đã nhận, chọn giữ lại 3, 6, 12 hoặc 24 tháng gần nhất cho từng mục; ứng dụng ghi rõ sẽ dọn những file từ trước tháng nào.",
            "Bước 3: Thoát hẳn Zalo PC, bấm nút Dọn, xem lại dung lượng rồi xác nhận.",
          ],
          callout: {
            type: "tip",
            text:
              "File được xoá hẳn nên ổ đĩa trống ngay, nhưng không lấy lại được. Xem [mục nào cần lưu riêng trước khi dọn](/blog/don-bang-zalo-clean-co-lay-lai-duoc-khong).",
          },
        },
        {
          heading: "So sánh: xóa thủ công và dùng Zalo Clean",
          paragraphs: [
            "Bảng dưới so sánh hai cách tự làm và Zalo Clean:",
          ],
          table: {
            caption: "So sánh các cách xóa dữ liệu Zalo trên máy tính",
            headers: ["Cách làm", "Chọn dữ liệu", "Khả năng khôi phục", "Điểm cần lưu ý", "Chi phí"],
            rows: [
              [
                "Quản lý dữ liệu trong Zalo PC",
                "Theo cuộc trò chuyện, bộ nhớ đệm, tài khoản khác",
                "Zalo Help không nêu cách khôi phục",
                "Do chính Zalo thực hiện",
                "Miễn phí",
              ],
              [
                "Xóa tay trong File Explorer",
                "Tự chọn từng thư mục, tệp",
                "Phím Delete thường đưa tệp vào Thùng rác; Shift + Delete xóa vĩnh viễn",
                "Dễ xóa nhầm cơ sở dữ liệu hoặc tệp cấu hình",
                "Miễn phí",
              ],
              [
                "Zalo Clean",
                "Theo mục (bộ nhớ tạm, ảnh, video, file đã nhận…), mốc 3–24 tháng",
                "Không lấy lại được",
                "Ổ đĩa trống ngay, cần kiểm tra kỹ trước",
                "Dọn cơ bản miễn phí; dọn sâu cần license trọn đời từ 29.000đ",
              ],
            ],
          },
        },
        {
          heading: "4. Những rủi ro cần tránh",
          paragraphs: [
            "Phần lớn sự cố đến từ việc xóa quá tay trong thư mục dữ liệu:",
          ],
          list: [
            "Không xóa cả thư mục ZaloData hoặc Zalo Data. Trong đó có cơ sở dữ liệu tin nhắn và cấu hình của Zalo.",
            "Không xóa tệp mà bạn không biết là gì, kể cả khi dung lượng lớn.",
            "Không làm trống Thùng rác khi chưa kiểm tra lại, nếu bạn đang trông vào nó để khôi phục.",
            "Không trông chờ ảnh, video đã xóa sẽ tự tải lại khi mở cuộc trò chuyện cũ.",
          ],
          callout: {
            type: "warning",
            text:
              "Người dùng zCloud: [Zalo Help khuyến cáo](https://help.zalo.me/huong-dan/chuyen-muc/dich-vu-nang-cao/giai-dap-ve-zcloud/cach-giai-phong-bo-nho-zalo-hieu-qua-voi-zcloud/) không xóa trực tiếp dữ liệu trong trò chuyện để giải phóng dung lượng, vì dữ liệu đó cũng bị xóa khỏi zCloud.",
          },
        },
      ],
    },
    faqs: [
      {
        question: "Xóa bộ nhớ đệm Zalo PC có mất tin nhắn không?",
        answer:
          "Bộ nhớ đệm là dữ liệu tạm, tách biệt với cơ sở dữ liệu tin nhắn. Nên dùng nút Dọn dẹp ở mục Bộ nhớ đệm trong Zalo PC thay vì tự xóa thư mục. Trang hướng dẫn của Zalo không nêu cam kết riêng về tin nhắn, vì vậy hãy sao lưu những gì quan trọng trước.",
      },
      {
        question: "Zalo Clean có xóa tài liệu như Word, Excel hay PDF không?",
        answer:
          "Có, nếu bạn chọn. Từ bản 1.0, mục \"File đã nhận qua Zalo\" (tài liệu, file nén… nhận trong trò chuyện) dọn được theo mốc tháng, cần license. Thư mục Zalo Received Files, nơi bạn chủ động lưu file về, không bao giờ bị dọn.",
      },
      {
        question: "Đã xóa nhầm ảnh, video thì lấy lại được không?",
        answer:
          "File xoá bằng Zalo Clean thì không lấy lại được. File xoá tay bằng phím Delete thường còn trong Thùng rác Windows cho tới khi bạn dọn Thùng rác. Hãy lưu riêng ảnh, video quan trọng trước khi xoá.",
      },
    ],
    relatedSlugs: [
      "xoa-anh-video-file-zalo-cu-theo-thang",
      "zalo-clean-khac-gi-quan-ly-du-lieu-zalo-pc",
      "thu-muc-du-lieu-zalo-pc-nam-o-dau",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "chuyen-du-lieu-zalo-pc-sang-o-d",
    title: "Chuyển dữ liệu Zalo PC sang ổ D: cách làm và lưu ý",
    description:
      "Hướng dẫn chuyển dữ liệu Zalo PC sang ổ D bằng tính năng có sẵn trên Windows, so sánh với zCloud và việc dọn bớt dữ liệu, kèm lưu ý an toàn.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-21",
    author: "Đội ngũ VUVINA",
    readingTime: "5 phút",
    category: "Hướng dẫn",
    content: {
      lead:
        "Trên Windows, cách nên dùng là tính năng có sẵn của Zalo PC: Cài đặt > Quản lý dữ liệu > Thay đổi, chọn ổ D rồi bấm Chuyển dữ liệu và không tắt máy trong lúc chuyển. Việc này giải phóng phần lớn dung lượng dữ liệu trên ổ C nhưng không làm tổng dữ liệu nhỏ đi. Ổ C vẫn còn phần chương trình Zalo và một phần cấu hình, bộ nhớ đệm.",
      sections: [
        {
          heading: "1. Kiểm tra trước khi chuyển",
          paragraphs: [
            "Một lần chuyển dữ liệu lớn có thể mất nhiều thời gian. Chuẩn bị kỹ để tránh bị gián đoạn:",
          ],
          list: [
            "Đo dung lượng hiện tại theo bài [thư mục dữ liệu Zalo PC nằm ở đâu](/blog/thu-muc-du-lieu-zalo-pc-nam-o-dau).",
            "Bảo đảm ổ đích còn trống nhiều hơn dung lượng dữ liệu cần chuyển.",
            "Ưu tiên ổ cố định bên trong máy. Nếu đặt dữ liệu trên ổ rời, Zalo sẽ không truy cập được khi ổ bị rút ra.",
            "Sao lưu các tệp quan trọng, cắm nguồn cho laptop và tạm tránh khởi động lại hay cập nhật Windows.",
          ],
        },
        {
          heading: "2. Cách 1: Dùng tính năng chuyển dữ liệu của Zalo PC",
          paragraphs: [
            "Các bước dưới đây theo [bài hướng dẫn của Zalo Help](https://help.zalo.me/huong-dan/chuyen-muc/zalo-cong-viec/giai-quyet-van-de-day-dung-luong-o-cung-khi-dung-zalo-pc/). Zalo ghi rõ cách này chỉ áp dụng cho hệ điều hành Windows.",
          ],
          figures: [
            { src: "/images/blog/zalo-pc-quan-ly-du-lieu.png", alt: "Màn Quản lý dữ liệu của Zalo PC với phần Vị trí lưu trữ và nút Thay đổi", caption: "Nút Thay đổi ở phần Vị trí lưu trữ, trong Cài đặt > Quản lý dữ liệu (Zalo PC 26.12.10, máy thử ngày 21/12/2026).", width: 1098, height: 978 },
          ],
          list: [
            "Bước 1: Mở Zalo PC, bấm biểu tượng bánh răng và chọn Cài đặt.",
            "Bước 2: Chọn mục Quản lý dữ liệu.",
            "Bước 3: Bấm nút Thay đổi ở phần vị trí lưu trữ.",
            "Bước 4: Chọn ổ đĩa muốn chuyển tới, ví dụ ổ D.",
            "Bước 5: Bấm Chuyển dữ liệu, không tắt máy trong lúc chuyển. Zalo sẽ khởi động lại khi hoàn tất.",
          ],
          callout: {
            type: "note",
            text:
              "Theo Zalo Help, nếu quá trình chuyển gặp lỗi thì dữ liệu vẫn được giữ nguyên ở vị trí cũ.",
          },
        },
        {
          heading: "3. Sau khi chuyển: kiểm tra lại",
          paragraphs: [
            "Mở vài cuộc trò chuyện có ảnh, video cũ để chắc chắn tệp vẫn hiển thị, rồi xem lại dung lượng trống của ổ C. Đừng tự xóa thư mục còn sót lại trên ổ C chỉ vì thấy dữ liệu đã nằm ở ổ mới.",
            "Ví dụ đo trên một máy thử ngày 28/11/2026, nơi dữ liệu Zalo nằm ở ổ khác ổ C: thư mục Zalo Data ở ổ đó chiếm 125,19 GB, còn %APPDATA%\\ZaloData trên ổ C vẫn chiếm 0,68 GB và thư mục cài đặt Zalo chiếm 1,76 GB. Đây là số của một máy, không phải mức trung bình.",
          ],
        },
        {
          heading: "4. Các cách khác và ưu, nhược điểm",
          paragraphs: [
            "Ngoài chuyển ổ, bạn có thể đưa bớt media cũ lên zCloud hoặc xóa những tệp không còn cần. Một số bài trên mạng còn hướng dẫn tự sao chép thư mục rồi tạo liên kết (junction) bằng dòng lệnh; cách này không có trong hướng dẫn của Zalo nên chúng tôi không khuyến nghị.",
          ],
          table: {
            caption: "So sánh các cách giảm dung lượng Zalo trên ổ C",
            headers: ["Cách làm", "Ưu điểm", "Nhược điểm"],
            rows: [
              [
                "Chuyển ổ bằng Zalo PC",
                "Có sẵn trong Zalo, giữ dữ liệu trên máy",
                "Chỉ áp dụng cho Windows; cần ổ đích đủ chỗ; tổng dữ liệu không giảm",
              ],
              [
                "[zCloud tự động giải phóng dung lượng](https://help.zalo.me/huong-dan/chuyen-muc/dich-vu-nang-cao/giai-dap-ve-zcloud/cach-giai-phong-bo-nho-zalo-hieu-qua-voi-zcloud/)",
                "Gỡ bớt media cũ đã lưu trên zCloud khỏi máy",
                "Là dịch vụ có gói dung lượng; chỉ gỡ được dữ liệu đã lưu lên zCloud; cần Internet để xem lại; không hỗ trợ Zalo trên trình duyệt",
              ],
              [
                "Dọn bớt dữ liệu",
                "Giảm thật sự tổng dung lượng",
                "Tệp đã xóa vĩnh viễn không lấy lại được; cần chọn lọc kỹ",
              ],
              [
                "Tự sao chép và tạo junction",
                "Không phụ thuộc nút chuyển trong Zalo",
                "Không được Zalo hướng dẫn; sai bước có thể khiến Zalo không đọc được dữ liệu; Zalo Clean không đi theo liên kết",
              ],
            ],
          },
          callout: {
            type: "tip",
            text:
              "Có thể kết hợp: [dọn media cũ không cần nữa](/blog/xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan) trước, rồi chuyển phần còn lại sang ổ D để rút ngắn thời gian chuyển. [Zalo Clean](/) cho xem dung lượng từng mục và dọn ảnh, video, file cũ theo mốc tháng; [tải cho Windows](/download) để quét miễn phí.",
          },
        },
      ],
    },
    faqs: [
      {
        question: "Chuyển dữ liệu Zalo sang ổ D có mất tin nhắn không?",
        answer:
          "Tính năng này dùng để đổi vị trí lưu trữ, và Zalo Help cho biết nếu quá trình gặp lỗi thì dữ liệu vẫn được giữ ở vị trí cũ. Dù vậy bạn nên sao lưu những gì quan trọng và không tắt máy trong lúc chuyển.",
      },
      {
        question: "Máy Mac có chuyển được theo cách này không?",
        answer: "Không. Zalo Help ghi cách chuyển dữ liệu sang ổ đĩa khác chỉ áp dụng cho hệ điều hành Windows.",
      },
      {
        question: "Chuyển xong thì ổ C có còn dữ liệu Zalo không?",
        answer:
          "Có thể vẫn còn. Chương trình Zalo được cài trên ổ C vẫn nằm đó, và trên máy thử của chúng tôi thư mục %APPDATA%\\ZaloData vẫn giữ cấu hình, nhật ký và bộ nhớ đệm.",
      },
    ],
    relatedSlugs: [
      "thu-muc-du-lieu-zalo-pc-nam-o-dau",
      "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
    ],
  },
  {
    slug: "thu-muc-du-lieu-zalo-pc-nam-o-dau",
    title: "Thư mục dữ liệu Zalo PC nằm ở đâu trên Windows?",
    description:
      "Đường dẫn thư mục dữ liệu Zalo PC trên Windows, các thư mục con chiếm dung lượng, cách kiểm tra bằng File Explorer hoặc PowerShell và thư mục không nên xóa.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-21",
    author: "Đội ngũ VUVINA",
    readingTime: "5 phút",
    category: "Kiến thức kỹ thuật",
    content: {
      lead:
        "Trên máy Windows mà chúng tôi kiểm tra, Zalo PC dùng thư mục %APPDATA%\\ZaloData, tức C:\\Users\\<tên người dùng>\\AppData\\Roaming\\ZaloData. Khi dữ liệu được đặt ở ổ khác, phần lớn nằm trong thư mục Zalo Data trên ổ đó, còn ZaloData trên ổ C vẫn giữ cấu hình và bộ nhớ đệm. Phiên bản Zalo khác có thể dùng đường dẫn khác, nên hãy kiểm tra theo các bước dưới đây.",
      sections: [
        {
          heading: "1. Cách mở thư mục dữ liệu",
          paragraphs: [
            "Thư mục AppData mặc định bị ẩn, nhưng bạn mở thẳng được bằng hộp thoại Run:",
          ],
          list: [
            "Nhấn Windows + R, nhập %APPDATA% rồi nhấn Enter, sau đó tìm thư mục ZaloData.",
            "Trong Zalo PC, mở Cài đặt > Quản lý dữ liệu để xem phần vị trí lưu trữ, nơi có nút Thay đổi.",
            "Nếu từng chuyển dữ liệu, tìm thư mục Zalo Data trên ổ bạn đã chọn.",
            "Một số hướng dẫn nhắc đến %LOCALAPPDATA%\\ZaloPC. Trên máy thử của chúng tôi không có thư mục này; nếu máy bạn có, hãy xem nó như dữ liệu của Zalo và không xóa vội.",
          ],
        },
        {
          heading: "2. Các thư mục chiếm dung lượng",
          paragraphs: [
            "Số liệu dưới đây đo trên một máy thử ngày 28/11/2026 (thư mục chương trình mới nhất là Zalo-26.11.12), chỉ đọc dung lượng, không mở nội dung. Máy của bạn sẽ khác tùy cách sử dụng. 1 GB ở đây tính theo cách hiển thị của Windows (1.024 MB).",
          ],
          table: {
            caption: "Dung lượng các thư mục Zalo PC đo trên một máy thử",
            headers: ["Thư mục", "Chứa gì", "Đo trên một máy thử", "Nên làm gì"],
            rows: [
              [
                "Zalo Data (ổ đã chọn)",
                "Dữ liệu chính khi không đặt trên ổ C",
                "125,19 GB",
                "Không xóa cả thư mục",
              ],
              [
                "Zalo Data\\media",
                "Tệp theo từng tài khoản: ảnh, video, tin nhắn thoại, file nhận trong ZaloDownloads",
                "117,58 GB (khoảng 94% Zalo Data)",
                "Dọn có chọn lọc",
              ],
              [
                "Zalo Data\\message",
                "Cơ sở dữ liệu tin nhắn (thư mục Database, 7,03 GB) và dữ liệu tìm kiếm",
                "7,60 GB",
                "Tuyệt đối không xóa tay",
              ],
              [
                "%APPDATA%\\ZaloData",
                "Cấu hình, nhật ký, bộ nhớ đệm",
                "0,68 GB",
                "Không xóa cả thư mục; Zalo Clean dọn riêng nhật ký và bộ nhớ đệm",
              ],
              [
                "ZaloData\\Partitions",
                "Dữ liệu của trình duyệt nhúng, phần lớn là bộ nhớ đệm",
                "329 MB",
                "Không xóa tay",
              ],
              [
                "ZaloData\\Cache",
                "Bộ nhớ đệm",
                "314 MB",
                "Ưu tiên nút dọn trong Zalo PC",
              ],
              [
                "%LOCALAPPDATA%\\Programs\\Zalo",
                "Chương trình Zalo, trên máy thử còn 3 thư mục phiên bản",
                "1,76 GB",
                "Không xóa tay; Zalo Clean dọn bản cũ, giữ bản đang dùng",
              ],
              [
                "%LOCALAPPDATA%\\zalo-updater",
                "Tệp phục vụ cập nhật",
                "132 MB",
                "Không xóa tay",
              ],
            ],
          },
        },
        {
          heading: "3. Bên trong thư mục media",
          paragraphs: [
            "Mỗi tài khoản có một thư mục đặt tên bằng dãy số trong media. Zalo bản mới lưu tệp của từng cuộc trò chuyện trong ZaloDownloads\\resource, gồm picture (ảnh), video, voice (tin nhắn thoại), file và fileNoise (file nhận), richThumb và Cache (ảnh xem trước). Các thư mục picture, video bên ngoài resource thường là bản lưu hai lần của cùng một file. Bản cũ hơn có thể đặt tệp trực tiếp trong ZaloData\\media.",
            "Trên máy thử, ZaloDownloads chiếm 117,22 GB theo cách Windows tính. Nhiều tệp trong picture, video, Cache, fileNoise, richThumb là cùng một file với bản trong resource (Windows gọi là hard link), nên cộng dung lượng từng thư mục sẽ ra số lớn hơn thực tế. Zalo Clean nhận ra các file này, chỉ tính dung lượng một lần và chỉ xoá khi xoá được cùng lúc mọi tên của file.",
          ],
          figures: [
            { src: "/images/blog/cay-thu-muc-zalo-pc.svg", alt: "Sơ đồ thư mục dữ liệu Zalo PC: media, resource, message, AppData và Programs, kèm phần Zalo Clean dọn", caption: "Các thư mục chính của Zalo PC và phần Zalo Clean 1.0 dọn.", width: 1200, height: 738 },
          ],
          table: {
            caption: "Các thư mục con trong ZaloDownloads đo trên một máy thử",
            headers: ["Thư mục con", "Đo trên một máy thử", "Zalo Clean 1.0 dọn thế nào"],
            rows: [
              ["resource", "65,62 GB", "Ảnh, video, tin nhắn thoại, file nhận theo mốc tháng (license)"],
              ["picture", "29,35 GB", "Bản ảnh lưu hai lần (license)"],
              ["video", "18,59 GB", "Bản video lưu hai lần (license)"],
              ["Cache", "2,01 GB", "Ảnh xem trước (miễn phí)"],
              ["fileNoise", "0,81 GB", "File đã nhận theo mốc tháng (license)"],
              ["richThumb", "0,79 GB", "Ảnh xem trước (miễn phí)"],
              ["file", "0,03 GB", "File đã nhận theo mốc tháng (license)"],
              ["voice", "0,02 GB", "Tin nhắn thoại theo mốc tháng (license)"],
            ],
          },
          callout: {
            type: "note",
            text:
              "Số đo theo thư mục ở bảng trên lấy từ File Explorer nên có phần trùng nhau; Zalo Clean hiển thị dung lượng thật sau khi bỏ phần trùng. Đừng tự xóa thư mục resource bằng tay: tin nhắn vẫn còn nhưng ảnh, video trong đó sẽ không mở lại được.",
          },
        },
        {
          heading: "4. Cách kiểm tra dung lượng",
          paragraphs: [
            "Cách đơn giản nhất là nhấp chuột phải vào thư mục, chọn Properties và chờ Windows tính xong. Nếu quen dùng PowerShell, lệnh sau chỉ đọc và in ra tổng dung lượng của ZaloData:",
          ],
          code:
            '"{0:N2} GB" -f ((Get-ChildItem "$env:APPDATA\\ZaloData" -Recurse -File -Force -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum / 1GB)',
          list: [
            "Đổi đường dẫn trong lệnh nếu dữ liệu của bạn nằm ở ổ khác. Thư mục nhiều tệp có thể mất vài phút để tính.",
            "[Zalo Clean](/) quét miễn phí và cho biết dung lượng từng mục, theo tháng; [tải cho Windows](/download).",
          ],
          callout: {
            type: "warning",
            text:
              "Biết đường dẫn không có nghĩa nên xóa tay. Xem [cách xóa dữ liệu Zalo mà không mất tin nhắn](/blog/xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan) hoặc [chuyển dữ liệu sang ổ D](/blog/chuyen-du-lieu-zalo-pc-sang-o-d).",
          },
        },
      ],
    },
    faqs: [
      {
        question: "Thư mục Zalo Received Files là gì?",
        answer:
          "Đây là thư mục có thể xuất hiện trong Documents của người dùng, chứa file bạn chủ động lưu về từ Zalo. Zalo Clean không bao giờ dọn thư mục này. Hãy tự mở và kiểm tra trước khi xóa bất cứ thứ gì trong đó.",
      },
      {
        question: "Có xóa được thư mục ZaloData không?",
        answer:
          "Không nên. Thư mục này chứa cấu hình của Zalo, và khi dữ liệu chưa được chuyển ổ thì cơ sở dữ liệu cùng tệp media cũng có thể nằm trong đó. Hãy dùng chức năng dọn trong Zalo PC hoặc công cụ có xem trước.",
      },
      {
        question: "Vì sao tôi không thấy thư mục AppData?",
        answer:
          "AppData là thư mục ẩn. Nhập %APPDATA% vào hộp thoại Run (Windows + R) hoặc thanh địa chỉ của File Explorer để mở trực tiếp.",
      },
    ],
    relatedSlugs: [
      "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
      "chuyen-du-lieu-zalo-pc-sang-o-d",
    ],
  },
  {
    slug: "zalo-pc-day-bo-nho-nguyen-nhan-cach-don-an-toan",
    title: "Zalo PC đầy bộ nhớ: nguyên nhân và cách dọn an toàn",
    description:
      "Tìm hiểu nguyên nhân Zalo PC làm đầy ổ C và cách quét, chọn mục và dọn dung lượng an toàn trên máy tính Windows bằng Zalo Clean.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-22",
    readingTime: "4 phút",
    category: "Tối ưu dung lượng",
    content: {
      lead:
        "Khi sử dụng Zalo PC hàng ngày cho công việc, ổ đĩa C của máy tính thường bị đầy dần mà người dùng không rõ lý do. Nhiều máy tính sau vài tháng làm việc ghi nhận Zalo chiếm từ vài GB đến hàng chục GB bộ nhớ, khiến hệ điều hành cảnh báo dung lượng thấp và hoạt động chậm chạp.",
      sections: [
        {
          heading: "1. Vì sao Zalo PC chiếm nhiều dung lượng ổ đĩa?",
          paragraphs: [
            "Khác với Zalo trên điện thoại có cơ chế lưu trữ linh hoạt, ứng dụng Zalo PC trên hệ điều hành Windows mặc định tải và lưu trữ dữ liệu cục bộ vào thư mục người dùng trên ổ C (thường nằm trong đường dẫn ẩn AppData). Mỗi bức ảnh, video hay tệp tài liệu được gửi và nhận qua các cuộc trò chuyện đều được lưu trực tiếp xuống máy tính.",
            "Theo thời gian, lượng dữ liệu này tích lũy ngày càng nhiều mà không tự động giải phóng. Để xử lý hiệu quả, người dùng cần phân biệt rõ hai thành phần chính gây tốn bộ nhớ:",
          ],
          list: [
            "Tệp đa phương tiện (Media): Gồm hình ảnh, video và tin nhắn thoại gửi nhận trong các nhóm công việc. Đây là thành phần chiếm phần lớn dung lượng ổ đĩa (thường từ 80% đến hơn 90%).",
            "Bộ nhớ đệm (Cache): Các tệp tạm phát sinh để nạp nhanh giao diện, biểu tượng cảm xúc và ảnh thu nhỏ. Phần này thường chiếm dung lượng nhỏ hơn và tự sinh lại khi sử dụng.",
          ],
        },
        {
          heading: "2. Những rủi ro khi tự xóa thủ công trong thư mục Windows",
          paragraphs: [
            "Nhiều người dùng khi thấy ổ C báo đỏ thường mở hộp thoại Run, tìm đến thư mục ZaloPC trong AppData để xóa toàn bộ tệp bên trong. Tuy nhiên, thao tác thủ công này tiềm ẩn nhiều rủi ro lớn đối với người dùng không chuyên.",
            "Bên trong thư mục ZaloPC không chỉ có ảnh hay video cũ mà còn chứa cơ sở dữ liệu lưu cấu hình, thông tin phiên đăng nhập và các khóa định danh. Nếu xóa nhầm các tệp cơ sở dữ liệu hệ thống, Zalo PC có thể bị lỗi, tự đăng xuất hoặc không thể khởi động bình thường.",
            "Ngược lại, nếu chọn cách dọn dẹp từng cuộc trò chuyện trong phần cài đặt mặc định của Zalo, bạn sẽ phải thao tác thủ công qua từng nhóm và người chat, rất tốn thời gian và khó kiểm soát tệp theo thời gian tạo.",
          ],
          callout: {
            type: "warning",
            text:
              "Cảnh báo: Tuyệt đối không tự ý xóa cả thư mục AppData\\Local\\ZaloPC vì có thể làm hỏng phiên làm việc và lỗi đồng bộ ứng dụng.",
          },
        },
        {
          heading: "3. Cách kiểm tra và dọn dẹp dữ liệu an toàn với Zalo Clean",
          paragraphs: [
            "Để giải quyết bài toán dung lượng mà vẫn đảm bảo an toàn cho máy tính, bạn có thể [tải Zalo Clean cho Windows](/download): quét và dọn cơ bản (bộ nhớ tạm, ảnh xem trước, bản Zalo cũ) hoàn toàn miễn phí.",
            "Zalo Clean hoạt động cục bộ trực tiếp trên máy tính Windows, không can thiệp vào nội dung tin nhắn văn bản hay thông tin tài khoản. Quy trình dọn dẹp diễn ra minh bạch qua các bước:",
          ],
          figures: [
            { src: "/images/zalo-clean-app-1-0-8.png", alt: "Màn Tổng quan của Zalo Clean: dung lượng Zalo đang chiếm, phần sẽ dọn và danh sách mục", caption: "Màn Tổng quan của Zalo Clean 1.0 (số liệu minh hoạ).", width: 1648, height: 1284 },
          ],
          list: [
            "Bước 1: Quét để xem Zalo PC đang chiếm bao nhiêu, chia theo ảnh, video, file nhận, bộ nhớ tạm, bản cài Zalo và theo tháng.",
            "Bước 2: Tích các mục muốn dọn; với ảnh, video và file đã nhận, chọn giữ lại 3, 6, 12 hoặc 24 tháng gần nhất cho từng mục.",
            "Bước 3: Thoát hẳn Zalo PC, bấm nút Dọn, xem lại dung lượng rồi xác nhận.",
          ],
        },
        {
          heading: "4. Xoá hẳn, ổ C trống ngay",
          paragraphs: [
            "Zalo Clean xoá hẳn những mục đã chọn, không đưa vào Thùng rác, nên ổ C trống ngay sau khi dọn.",
            "File đã dọn không lấy lại được. Khi bạn chọn ảnh, video, file cũ, ứng dụng yêu cầu tích ô đồng ý trước; hãy lưu riêng những file còn cần.",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-xac-nhan-don.png", alt: "Màn Xác nhận dọn của Zalo Clean: xoá hẳn, ổ đĩa trống ngay, kèm ô đồng ý khi dọn ảnh, video, file cũ", caption: "Bước xác nhận khi có chọn ảnh, video, file cũ.", width: 1616, height: 336 },
          ],
          callout: {
            type: "tip",
            text:
              "Bạn có thể truy cập trang [Tải Zalo Clean cho Windows](/download) để quét và dọn cơ bản miễn phí trước khi quyết định mua license.",
          },
        },
      ],
    },
    relatedSlugs: [
      "cache-zalo-pc-la-gi-co-nen-xoa-khong",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "cache-zalo-pc-la-gi-co-nen-xoa-khong",
    title: "Cache Zalo PC là gì? Có nên xóa không?",
    description:
      "Tìm hiểu bản chất bộ nhớ cache Zalo PC, sự khác biệt giữa cache và media, giải đáp thắc mắc xóa cache có mất tin nhắn không và hướng dẫn dọn dung lượng an toàn.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-22",
    readingTime: "4 phút",
    category: "Kiến thức kỹ thuật",
    content: {
      lead:
        "Khi tìm cách giải phóng dung lượng ổ C cho máy tính Windows, người dùng thường nghe nhắc đến việc 'xóa cache Zalo PC'. Vậy bộ nhớ cache thực chất là gì, việc xóa cache có làm mất tin nhắn không, và làm thế nào để dọn dẹp dung lượng Zalo một cách an toàn?",
      sections: [
        {
          heading: "1. Bản chất bộ nhớ cache Zalo PC và sự khác biệt với Media",
          paragraphs: [
            "Cache (bộ nhớ đệm) là tập hợp các tệp dữ liệu tạm thời mà Zalo PC tạo ra và lưu trên ổ C. Mục đích của cache là giúp ứng dụng phản hồi nhanh hơn, tải giao diện tức thì và không phải nạp lại các tài nguyên tĩnh mỗi khi bạn chuyển qua lại giữa các màn hình trò chuyện.",
            "Để tránh hiểu nhầm, người dùng cần phân biệt rõ giữa Cache và Media:",
          ],
          list: [
            "Bộ nhớ cache: Bao gồm hình ảnh thu nhỏ (thumbnails), biểu tượng cảm xúc, tệp đệm giao diện và dữ liệu phiên làm việc tạm thời. Kích thước cache thường dao động từ vài trăm MB đến vài GB.",
            "Tệp media gốc: Bao gồm hình ảnh chất lượng cao, video, tệp ghi âm giọng nói và tài liệu đính kèm. Đây mới chính là nguyên nhân lớn nhất khiến ổ C bị đầy sau nhiều tháng làm việc.",
          ],
        },
        {
          heading: "2. Xóa cache Zalo PC có mất tin nhắn không?",
          paragraphs: [
            "Câu trả lời là KHÔNG. Việc xóa bộ nhớ đệm cache thuần túy không làm mất lịch sử tin nhắn văn bản hay danh bạ của bạn, vì các nội dung trò chuyện được lưu trữ trong cơ sở dữ liệu riêng biệt của ứng dụng.",
            "Tuy nhiên, việc can thiệp vào cache thường không mang lại hiệu quả lâu dài. Trên hệ điều hành Windows, cache sẽ tự động tái tạo khi bạn tiếp tục mở ứng dụng và nhắn tin. Vì vậy, chỉ xóa cache sẽ không giải quyết triệt để tình trạng ổ C bị đầy dung lượng.",
          ],
          figures: [
            { src: "/images/blog/zalo-pc-quan-ly-du-lieu.png", alt: "Màn Quản lý dữ liệu của Zalo PC, mục Bộ nhớ đệm có nút thùng rác để dọn", caption: "Mục Bộ nhớ đệm trong Cài đặt > Quản lý dữ liệu, tách riêng với Dữ liệu hệ thống chứa tin nhắn (Zalo PC 26.12.10).", width: 1098, height: 978 },
          ],
          callout: {
            type: "note",
            text:
              "Lưu ý: Xóa cache không làm mất tin nhắn chữ, nhưng nếu bạn xóa nhầm file cơ sở dữ liệu trong thư mục AppData, phiên đăng nhập có thể bị lỗi.",
          },
        },
        {
          heading: "3. Rủi ro khi tự ý tìm xóa thư mục cache trong Windows",
          paragraphs: [
            "Nhiều bài hướng dẫn trên mạng khuyên người dùng mở hộp thoại Run rồi nhập %localappdata%\\ZaloPC để xóa thủ công. Mặc dù trong thư mục này có chứa cache, nhưng nó cũng chứa các tệp cấu hình quan trọng của tài khoản.",
            "Người dùng phổ thông rất khó phân biệt đâu là tệp cache có thể xóa an toàn và đâu là tệp hệ thống của Zalo. Việc xóa nhầm có thể khiến ứng dụng không mở được, mất trạng thái đăng nhập hoặc lỗi đồng bộ tin nhắn.",
          ],
        },
        {
          heading: "4. Giải pháp tối ưu dung lượng thực tế và an toàn",
          paragraphs: [
            "Để giải phóng dung lượng Zalo PC hiệu quả và bền vững, phương pháp tối ưu là giữ nguyên cơ sở dữ liệu tin nhắn, kiểm tra dung lượng cache để nắm tổng thể, và tập trung lọc dọn kho media cũ theo mốc thời gian.",
            "Ứng dụng Zalo Clean trên Windows được phát triển để thực hiện chính xác quy trình này. Bạn có thể [tải Zalo Clean cho Windows](/download) để quét toàn bộ dữ liệu Zalo PC và dọn bộ nhớ tạm, ảnh xem trước miễn phí.",
            "Với Zalo Clean, bạn xem dung lượng từng mục, chọn giữ lại 3, 6, 12 hoặc 24 tháng gần nhất cho ảnh, video, file đã nhận. File được xoá hẳn sau khi bạn xác nhận nên ổ C trống ngay.",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-don-mien-phi.png", alt: "Các mục dọn miễn phí trong Zalo Clean: ảnh xem trước, bản Zalo cũ", caption: "Các mục dọn miễn phí trong Zalo Clean 1.0 (số liệu minh hoạ).", width: 1586, height: 348 },
          ],
          callout: {
            type: "tip",
            text:
              "Bạn có thể truy cập trang [Tải Zalo Clean](/download) để kiểm tra dung lượng media và cache trên máy tính của mình bất cứ lúc nào.",
          },
        },
      ],
    },
    relatedSlugs: [
      "zalo-pc-day-bo-nho-nguyen-nhan-cach-don-an-toan",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "smartscreen-la-gi-cach-xu-ly-khi-tai-zalo-clean",
    title: "SmartScreen là gì? Cách xử lý khi tải Zalo Clean",
    description:
      "Hiểu đúng về cảnh báo Microsoft Defender SmartScreen khi tải ứng dụng Windows chưa có chữ ký số và 3 bước xử lý an toàn từ zaloclean.com.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-21",
    readingTime: "4 phút",
    category: "Bảo mật & Cài đặt",
    content: {
      lead:
        "Khi tải bộ cài đặt Zalo Clean trên Windows 10 hoặc Windows 11, bạn có thể bắt gặp màn hình màu xanh với thông báo 'Windows protected your PC'. Đây là cơ chế bảo vệ quen thuộc của hệ điều hành Windows.",
      sections: [
        {
          heading: "1. Microsoft Defender SmartScreen là gì?",
          paragraphs: [
            "Microsoft Defender SmartScreen là tính năng bảo mật tích hợp sẵn trong Windows nhằm ngăn chặn các tệp thực thi chưa rõ nguồn gốc hoặc chưa có đủ độ uy tín (reputation) tải xuống trên hệ thống của Microsoft.",
            "Zalo Clean 1.0 chưa có chữ ký số (code signing). Do đó, Windows có thể hiển thị cảnh báo để nhắc người dùng tự kiểm tra nguồn gốc trước khi chạy.",
          ],
          callout: {
            type: "note",
            text:
              "Lưu ý: Cảnh báo SmartScreen không đồng nghĩa với việc ứng dụng có mã độc, mà là thông báo ứng dụng chưa được nhận diện chữ ký số thương mại.",
          },
        },
        {
          heading: "2. Ba bước xử lý an toàn khi gặp cảnh báo",
          paragraphs: [
            "Để đảm bảo an toàn tuyệt đối cho máy tính của bạn, hãy tuân thủ 3 bước tiêu chuẩn:",
          ],
          figures: [
            { src: "/images/smartscreen-guide-desktop.svg", alt: "Minh hoạ hai bước bấm More info rồi Run anyway trên cảnh báo SmartScreen", caption: "Hình minh hoạ thao tác trên Windows.", width: 820, height: 280 },
          ],
          list: [
            "Bước 1: Đảm bảo bạn tải ứng dụng từ website chính thức zaloclean.com, trỏ tới kho phát hành chính thức của dự án.",
            "Bước 2: Nếu tin tưởng nguồn tải, bấm vào dòng chữ 'More info' (Thông tin thêm), sau đó chọn nút 'Run anyway' (Vẫn chạy) khi Windows hiển thị tùy chọn này.",
            "Bước 3: Nếu Windows hoặc phần mềm diệt virus trên máy cảnh báo phát hiện mã độc cụ thể, tuyệt đối không tiếp tục cài đặt.",
          ],
        },
        {
          heading: "3. Nguyên tắc an toàn: Không tắt Windows Defender",
          paragraphs: [
            "Bạn không bao giờ cần phải tắt Windows Defender hay vô hiệu hóa SmartScreen trong cài đặt hệ thống để cài đặt Zalo Clean.",
            "SmartScreen là lớp bảo vệ hữu ích của Windows. Việc chỉ cho phép chạy từng ứng dụng cụ thể khi đã xác minh nguồn gốc giúp máy tính của bạn luôn duy trì trạng thái an toàn tối đa.",
          ],
          callout: {
            type: "warning",
            text:
              "Không tìm cách can thiệp sâu vào hệ thống hay vô hiệu hóa tính năng bảo mật của Windows nếu hệ thống chặn hoàn toàn mà không cung cấp tùy chọn Run anyway.",
          },
        },
      ],
    },
    relatedSlugs: [
      "zalo-pc-day-bo-nho-nguyen-nhan-cach-don-an-toan",
      "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    ],
  },
  {
    slug: "don-bang-zalo-clean-co-lay-lai-duoc-khong",
    title: "Dọn bằng Zalo Clean có lấy lại được không?",
    description:
      "Zalo Clean xoá hẳn những mục bạn chọn để ổ đĩa trống ngay. Mục nào dọn không mất gì, mục nào cần lưu riêng trước, và vì sao từ bản 1.0.1 không còn tuỳ chọn Đưa vào Thùng rác.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-22",
    readingTime: "3 phút",
    category: "Tính năng sản phẩm",
    content: {
      lead:
        "Không. Zalo Clean xoá hẳn những mục bạn chọn, ổ đĩa trống ngay và file không lấy lại được. Các mục như bộ nhớ tạm, ảnh xem trước, bản Zalo cũ dọn xong không ảnh hưởng gì; còn ảnh, video, file cũ thì hãy lưu riêng những gì còn cần trước khi dọn.",
      sections: [
        {
          heading: "1. Mục nào dọn được ngay, mục nào cần cân nhắc",
          paragraphs: ["Mức ảnh hưởng tuỳ vào mục bạn chọn:"],
          table: {
            caption: "Dọn xong thì mất gì",
            headers: ["Mục", "Sau khi dọn", "Cần lưu trước không"],
            rows: [
              ["Bộ nhớ tạm, nhật ký lỗi", "Không mất dữ liệu của bạn", "Không"],
              ["Ảnh xem trước (bản thu nhỏ)", "Ảnh gốc vẫn còn; Zalo tạo lại khi mở cuộc trò chuyện", "Không"],
              ["Gói cập nhật, bản Zalo cũ", "Bản Zalo đang dùng được giữ nguyên", "Không"],
              ["Ảnh, video bị lưu hai lần", "Chỉ xoá bản thừa có nội dung giống hệt", "Không"],
              ["Ảnh, video, tin nhắn thoại, file đã nhận từ trước mốc tháng", "Không mở lại được trong Zalo trên máy này", "Có, nếu còn cần"],
              ["Tài khoản Zalo không còn dùng", "Ảnh, video, file của tài khoản đó trên máy bị xoá", "Có, nếu còn cần"],
            ],
          },
        },
        {
          heading: "2. Zalo Clean nhắc bạn thế nào trước khi xoá",
          paragraphs: [
            "Trước khi dọn, ứng dụng hiện tổng dung lượng và từng mục sẽ dọn. Nếu có mục làm mất ảnh, video, file cũ, mục đó được ghi rõ \"Mất hẳn trong Zalo\" và bạn phải tích ô đồng ý thì nút dọn mới bấm được.",
          ],
          figures: [
            { src: "/images/blog/zalo-clean-xac-nhan-don.png", alt: "Màn Xác nhận dọn của Zalo Clean: xoá hẳn, ổ đĩa trống ngay, kèm ô đồng ý khi dọn ảnh, video, file cũ", caption: "Màn Xác nhận dọn khi có chọn ảnh, video, file cũ.", width: 1616, height: 336 },
          ],
          list: [
            "Chỉ dọn những mục bạn đã tích và chỉ khi Zalo đã thoát hẳn.",
            "Kiểm tra lại từng file ngay trước khi xoá; file vừa thay đổi được giữ lại.",
            "Không đọc nội dung tin nhắn, không sửa cơ sở dữ liệu Zalo; tài khoản đang dùng không bao giờ bị dọn.",
          ],
        },
        {
          heading: "3. Cách giữ lại ảnh, video, file còn cần",
          paragraphs: ["Làm một trong các cách sau trước khi dọn:"],
          list: [
            "Mở cuộc trò chuyện trong Zalo, lưu ảnh, video, file quan trọng ra thư mục riêng hoặc ổ đĩa khác.",
            "Chọn giữ lại nhiều tháng hơn, ví dụ 12 hoặc 24 tháng gần nhất.",
            "Bỏ tích mục ảnh, video, file cũ và chỉ dọn các mục an toàn.",
          ],
        },
        {
          heading: "4. Vì sao không còn Đưa vào Thùng rác",
          paragraphs: [
            "Bản 1.0.0 trở về trước có thêm tuỳ chọn Đưa vào Thùng rác. Từ bản 1.0.1 chúng tôi bỏ tuỳ chọn này vì dữ liệu Zalo gồm rất nhiều file nhỏ: đưa vào Thùng rác chậm, có thể làm lag máy, và ổ đĩa vẫn chưa trống cho tới khi bạn dọn Thùng rác.",
            "Nếu trước đây bạn đã dọn bằng cách đưa vào Thùng rác, các file đó vẫn nằm trong Thùng rác Windows cho tới khi bạn dọn Thùng rác.",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Lỡ dọn nhầm ảnh, video thì làm sao?",
        answer:
          "Zalo Clean không khôi phục được file đã xoá. Hãy thử tìm ảnh, video đó trên điện thoại hoặc hỏi người đã gửi hay nhận.",
      },
      {
        question: "Dọn xong có mất tin nhắn không?",
        answer:
          "Không. Zalo Clean không đọc và không sửa cơ sở dữ liệu tin nhắn. Chỉ ảnh, video, file đã dọn là không mở lại được trên máy này.",
      },
    ],
    relatedSlugs: [
      "zalo-pc-day-bo-nho-nguyen-nhan-cach-don-an-toan",
      "cache-zalo-pc-la-gi-co-nen-xoa-khong",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

export function getPostModifiedDate(post: BlogPost): string {
  return post.updatedAt ?? post.publishedAt;
}
