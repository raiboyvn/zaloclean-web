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
    slug: "xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan",
    title: "Xóa dữ liệu Zalo trên máy tính mà không mất tin nhắn",
    description:
      "Cách xóa dữ liệu Zalo trên máy tính theo từng nhóm tệp, giữ nguyên cơ sở dữ liệu tin nhắn: dùng Quản lý dữ liệu của Zalo PC hoặc Zalo Clean.",
    publishedAt: "2026-11-28",
    author: "Đội ngũ VUVINA",
    readingTime: "5 phút",
    category: "Tối ưu dung lượng",
    content: {
      lead:
        "Muốn giảm dung lượng mà vẫn giữ tin nhắn, hãy chỉ xóa bộ nhớ đệm và tệp ảnh, video, âm thanh; đừng xóa cả thư mục dữ liệu Zalo vì cơ sở dữ liệu tin nhắn cũng nằm trong đó. Bạn có thể làm trong Zalo PC tại Cài đặt > Quản lý dữ liệu, hoặc dùng Zalo Clean để lọc media theo mốc thời gian rồi chọn Dọn an toàn hoặc Dọn nhanh. Ảnh, video đã xóa khỏi máy có thể không còn mở được trong cuộc trò chuyện, nên hãy lưu riêng những tệp quan trọng trước.",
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
          list: [
            "Tin nhắn media: Zalo tính dung lượng media của từng cuộc trò chuyện. Chọn cuộc trò chuyện cần dọn rồi bấm Xóa dữ liệu.",
            "Bộ nhớ đệm: bấm biểu tượng thùng rác ở mục này, sau đó bấm Dọn dẹp.",
            "Tài khoản khác: xóa dữ liệu còn lại của những tài khoản Zalo khác từng đăng nhập trên máy, nếu bạn chắc chắn không cần nữa.",
          ],
          callout: {
            type: "note",
            text:
              "Bài hướng dẫn của Zalo không nói rõ dữ liệu đã xóa bằng các mục trên có khôi phục được hay không. Hãy coi đây là thao tác không hoàn tác.",
          },
        },
        {
          heading: "3. Cách 2: Lọc media theo thời gian bằng Zalo Clean",
          paragraphs: [
            "[Zalo Clean](/) là phần mềm độc lập cho Windows, quét và xử lý dữ liệu ngay trên máy. Ứng dụng dọn ba nhóm tệp là ảnh, video và âm thanh; không đọc nội dung tin nhắn và không xóa cơ sở dữ liệu tin nhắn. Các thư mục khác trong dữ liệu Zalo không thuộc phạm vi dọn media, nên dung lượng giải phóng được có thể nhỏ hơn tổng dung lượng Zalo đang chiếm.",
          ],
          list: [
            "Bước 1: [Tải Zalo Clean cho Windows](/download), mở ứng dụng và quét. Quét và xem trước miễn phí.",
            "Bước 2: Chọn nhóm tệp và mốc thời gian muốn giữ lại, ví dụ 30 ngày, 90 ngày hoặc 1 năm gần nhất.",
            "Bước 3: Xem dung lượng ước tính, chọn Dọn an toàn (chuyển vào Thùng rác Windows) hoặc Dọn nhanh (xóa vĩnh viễn), rồi xác nhận.",
          ],
          callout: {
            type: "tip",
            text:
              "Chưa chắc nên chọn chế độ nào? Xem [Dọn nhanh và Dọn an toàn khác nhau thế nào](/blog/don-nhanh-va-don-an-toan-khac-nhau-the-nao). Dọn an toàn chỉ giải phóng dung lượng sau khi bạn làm trống Thùng rác.",
          },
        },
        {
          heading: "So sánh: xóa thủ công và dùng Zalo Clean",
          paragraphs: [
            "Bảng dưới so sánh ba cách tự làm và hai chế độ của Zalo Clean:",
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
                "Zalo Clean: Dọn an toàn",
                "Ảnh, video, âm thanh theo mốc thời gian",
                "Khôi phục từ Thùng rác trước khi làm trống",
                "Chưa giải phóng dung lượng cho đến khi làm trống Thùng rác",
                "Quét miễn phí; license trọn đời từ 29.000đ",
              ],
              [
                "Zalo Clean: Dọn nhanh",
                "Ảnh, video, âm thanh theo mốc thời gian",
                "Không khôi phục được từ Thùng rác",
                "Giải phóng dung lượng ngay, cần kiểm tra kỹ trước",
                "Quét miễn phí; license trọn đời từ 29.000đ",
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
          "Zalo Clean tập trung vào ba nhóm media là ảnh, video và âm thanh. Với tài liệu đính kèm, bạn tự kiểm tra và quản lý trong Zalo PC.",
      },
      {
        question: "Đã xóa nhầm ảnh, video thì lấy lại được không?",
        answer:
          "Nếu tệp được chuyển vào Thùng rác Windows, ví dụ khi dùng Dọn an toàn, bạn có thể khôi phục trước khi Thùng rác bị làm trống. Tệp đã xóa vĩnh viễn, kể cả bằng Dọn nhanh, không lấy lại được từ Thùng rác.",
      },
    ],
    relatedSlugs: [
      "thu-muc-du-lieu-zalo-pc-nam-o-dau",
      "chuyen-du-lieu-zalo-pc-sang-o-d",
      "don-nhanh-va-don-an-toan-khac-nhau-the-nao",
      "cache-zalo-pc-la-gi-co-nen-xoa-khong",
    ],
  },
  {
    slug: "chuyen-du-lieu-zalo-pc-sang-o-d",
    title: "Chuyển dữ liệu Zalo PC sang ổ D: cách làm và lưu ý",
    description:
      "Hướng dẫn chuyển dữ liệu Zalo PC sang ổ D bằng tính năng có sẵn trên Windows, so sánh với zCloud và việc dọn bớt dữ liệu, kèm lưu ý an toàn.",
    publishedAt: "2026-11-28",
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
              "Có thể kết hợp: [dọn media cũ không cần nữa](/blog/xoa-du-lieu-zalo-tren-may-tinh-khong-mat-tin-nhan) trước, rồi chuyển phần còn lại sang ổ D để rút ngắn thời gian chuyển. [Zalo Clean](/) giúp xem trước ảnh, video, âm thanh theo mốc thời gian; [tải cho Windows](/download) để quét miễn phí.",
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
                "Tệp theo từng tài khoản, gồm ảnh, video, âm thanh trong ZaloDownloads",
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
                "Không xóa cả thư mục",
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
                "Không xóa tay",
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
            "Với cấu trúc theo tài khoản mà Zalo Clean nhận diện, mỗi tài khoản có một thư mục đặt tên bằng dãy số trong media. Ứng dụng xử lý ba thư mục picture (ảnh), video (video) và voice (âm thanh) bên trong ZaloDownloads. Bản cũ hơn có thể đặt tệp trực tiếp trong ZaloData\\media.",
            "Trên máy thử, ZaloDownloads chiếm 117,22 GB, trong đó picture, video và voice cộng lại khoảng 47,96 GB. Thư mục lớn nhất là resource. Chúng tôi chỉ đo dung lượng, không mở tệp, nên không kết luận bên trong các thư mục còn lại chứa gì.",
          ],
          table: {
            caption: "Các thư mục con trong ZaloDownloads đo trên một máy thử",
            headers: ["Thư mục con", "Đo trên một máy thử", "Zalo Clean có dọn không"],
            rows: [
              ["resource", "65,62 GB", "Không"],
              ["picture", "29,35 GB", "Có (ảnh)"],
              ["video", "18,59 GB", "Có (video)"],
              ["Cache", "2,01 GB", "Không"],
              ["fileNoise", "0,81 GB", "Không"],
              ["richThumb", "0,79 GB", "Không"],
              ["file", "0,03 GB", "Không"],
              ["voice", "0,02 GB", "Có (âm thanh)"],
            ],
          },
          callout: {
            type: "note",
            text:
              "Vì vậy dung lượng Zalo Clean ước tính có thể dọn thường nhỏ hơn tổng thư mục dữ liệu. Đừng tự xóa thư mục resource khi chưa biết nội dung của nó.",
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
            "[Zalo Clean](/) cho phép quét và xem trước dung lượng media theo nhóm miễn phí; [tải cho Windows](/download).",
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
          "Đây là thư mục có thể xuất hiện trong Documents của người dùng. Trên máy thử của chúng tôi thư mục này đang trống. Hãy mở và kiểm tra trước khi xóa bất cứ thứ gì trong đó.",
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
      "Tìm hiểu nguyên nhân Zalo PC làm đầy ổ C và hướng dẫn cách quét, xem trước dữ liệu media để dọn dung lượng an toàn trên máy tính Windows.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-18",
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
            "Để giải quyết bài toán dung lượng mà vẫn đảm bảo an toàn cho máy tính, bạn có thể [tải Zalo Clean cho Windows](/download) để quét và xem trước dữ liệu media hoàn toàn miễn phí.",
            "Zalo Clean hoạt động cục bộ trực tiếp trên máy tính Windows, không can thiệp vào nội dung tin nhắn văn bản hay thông tin tài khoản. Quy trình dọn dẹp diễn ra minh bạch qua các bước:",
          ],
          list: [
            "Bước 1: Quét kiểm tra dung lượng media (ảnh, video, âm thanh) và đo lường dung lượng cache hiện có trên máy tính.",
            "Bước 2: Xem trước danh sách tệp theo từng nhóm và chủ động chọn mốc thời gian giữ lại (ví dụ: giữ lại dữ liệu trong 30 ngày, 90 ngày hoặc 1 năm gần nhất).",
            "Bước 3: Chọn phương thức xử lý phù hợp và xác nhận dọn dẹp.",
          ],
        },
        {
          heading: "4. Lựa chọn giữa Dọn nhanh và Dọn an toàn",
          paragraphs: [
            "Zalo Clean cung cấp hai phương thức dọn dẹp rõ ràng để người dùng lựa chọn tùy theo nhu cầu:",
            "1. Dọn nhanh (Khuyên dùng): Xóa trực tiếp các tệp media đã chọn ngoài mốc thời gian giữ lại, giúp giải phóng dung lượng ổ C ngay lập tức.",
            "2. Dọn an toàn: Chuyển các tệp media đã chọn vào Thùng rác (Recycle Bin) của Windows. Phương thức này giúp bạn có cơ hội kiểm tra lại và khôi phục tệp nếu cần trước khi dọn sạch Thùng rác.",
          ],
          callout: {
            type: "tip",
            text:
              "Bạn có thể truy cập trang [Tải Zalo Clean cho Windows](/download) để trải nghiệm chức năng quét và xem trước dữ liệu media miễn phí trước khi quyết định dọn dẹp.",
          },
        },
      ],
    },
    relatedSlugs: [
      "cache-zalo-pc-la-gi-co-nen-xoa-khong",
      "don-nhanh-va-don-an-toan-khac-nhau-the-nao",
    ],
  },
  {
    slug: "cache-zalo-pc-la-gi-co-nen-xoa-khong",
    title: "Cache Zalo PC là gì? Có nên xóa không?",
    description:
      "Tìm hiểu bản chất bộ nhớ cache Zalo PC, sự khác biệt giữa cache và media, giải đáp thắc mắc xóa cache có mất tin nhắn không và hướng dẫn dọn dung lượng an toàn.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-18",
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
            "Ứng dụng Zalo Clean trên Windows được phát triển để thực hiện chính xác quy trình này. Bạn có thể [tải Zalo Clean cho Windows](/download) để kiểm tra dung lượng cache và quét toàn bộ ảnh, video Zalo PC trên máy tính hoàn toàn miễn phí.",
            "Với Zalo Clean, bạn xem trước được dữ liệu, chủ động chọn mốc thời gian muốn giữ lại (30 ngày, 90 ngày, 1 năm...) và chọn giữa Dọn nhanh (xóa trực tiếp giải phóng ổ C) hoặc Dọn an toàn (chuyển vào Thùng rác để kiểm tra lại).",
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
      "don-nhanh-va-don-an-toan-khac-nhau-the-nao",
    ],
  },
  {
    slug: "smartscreen-la-gi-cach-xu-ly-khi-tai-zalo-clean",
    title: "SmartScreen là gì? Cách xử lý khi tải Zalo Clean",
    description:
      "Hiểu đúng về cảnh báo Microsoft Defender SmartScreen khi tải ứng dụng Windows chưa có chữ ký số và 3 bước xử lý an toàn từ zaloclean.com.",
    publishedAt: "2026-10-12",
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
            "Hiện tại, Zalo Clean đang ở phiên bản beta và chưa trang bị chứng chỉ chữ ký số doanh nghiệp (EV Code Signing). Do đó, Windows sẽ hiển thị cảnh báo để nhắc nhở người dùng tự kiểm tra nguồn gốc trước khi chạy.",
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
      "don-nhanh-va-don-an-toan-khac-nhau-the-nao",
    ],
  },
  {
    slug: "don-nhanh-va-don-an-toan-khac-nhau-the-nao",
    title: "Dọn nhanh và Dọn an toàn trong Zalo Clean khác nhau thế nào?",
    description:
      "So sánh chi tiết 2 phương thức dọn media trong Zalo Clean: Dọn nhanh (xóa vĩnh viễn, khuyên dùng) và Dọn an toàn (chuyển vào Thùng rác Windows).",
    publishedAt: "2026-10-12",
    readingTime: "4 phút",
    category: "Tính năng sản phẩm",
    content: {
      lead:
        "Khi thực hiện dọn dẹp dữ liệu media Zalo PC trên Zalo Clean, ứng dụng cung cấp hai phương thức xử lý riêng biệt: Dọn nhanh và Dọn an toàn. Hiểu rõ sự khác biệt giữa hai chế độ này giúp bạn lựa chọn phương án tối ưu nhất.",
      sections: [
        {
          heading: "1. Phương thức 1: Dọn nhanh (Khuyên dùng)",
          paragraphs: [
            "Dọn nhanh là chế độ mặc định và được khuyên dùng trong Zalo Clean dành cho những trường hợp bạn đã xem trước và chắc chắn không cần giữ lại các tệp media cũ.",
            "Đặc điểm chính của Dọn nhanh:",
          ],
          list: [
            "Cơ chế: Xóa trực tiếp các tệp hình ảnh, video và âm thanh đã chọn theo mốc thời gian lọc.",
            "Tác động dung lượng: Giải phóng dung lượng ổ cứng ngay lập tức sau khi hoàn tất.",
            "Khả năng khôi phục: Tệp không chuyển qua Thùng rác Windows, do đó không thể phục hồi từ Thùng rác sau khi đã dọn.",
          ],
        },
        {
          heading: "2. Phương thức 2: Dọn an toàn (Có thể khôi phục)",
          paragraphs: [
            "Dọn an toàn là lựa chọn thận trọng dành cho người dùng muốn có thêm cơ hội kiểm tra lại các tệp sau khi dọn.",
            "Đặc điểm chính của Dọn an toàn:",
          ],
          list: [
            "Cơ chế: Chuyển các tệp media đã chọn vào Thùng rác (Recycle Bin) của hệ điều hành Windows thay vì xóa vĩnh viễn.",
            "Tác động dung lượng: Dung lượng ổ cứng chưa được giải phóng ngay; dung lượng chỉ thực sự được giải phóng khi bạn làm trống Thùng rác.",
            "Khả năng khôi phục: Bạn có thể mở Thùng rác và khôi phục lại bất kỳ tệp nào trước khi thực hiện dọn dẹp Thùng rác.",
          ],
          callout: {
            type: "tip",
            text:
              "Tóm tắt: Chọn Dọn nhanh khi bạn cần lấy lại dung lượng ổ C ngay lập tức; chọn Dọn an toàn khi bạn muốn giữ bước kiểm tra dự phòng trong Thùng rác.",
          },
        },
        {
          heading: "3. Điểm chung của cả hai phương thức",
          paragraphs: [
            "Dù chọn Dọn nhanh hay Dọn an toàn, Zalo Clean đều tuân thủ các nguyên tắc bảo vệ dữ liệu nghiêm ngặt:",
          ],
          list: [
            "Chỉ tác động lên các nhóm media (ảnh, video, âm thanh) và mốc thời gian bạn đã chủ động tích chọn.",
            "Quá trình quét và dọn diễn ra 100% cục bộ trên máy tính, không gửi dữ liệu lên máy chủ.",
            "Không đọc nội dung tin nhắn văn bản, danh bạ hay can thiệp vào tài khoản Zalo của bạn.",
          ],
        },
      ],
    },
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
