import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "../PolicyPage";
import JsonLd from "../components/JsonLd";
import { DOWNLOAD_URL } from "@/lib/release";
import { absoluteUrl, SOFTWARE_ID, socialMetadata, WEBSITE_ID } from "@/lib/seo";

const title = "Các phiên bản Zalo Clean — Nhật ký thay đổi | Zalo Clean";
const description =
  "Nhật ký thay đổi của Zalo Clean cho Windows: bản 1.0.8 (01/01/2027), 1.0.7, 1.0.6, 1.0.5, 1.0.4, 1.0.3, 1.0.2, 1.0.1, bản chính thức đầu tiên 1.0.0 và các bản thử nghiệm trước đó.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata(title, description, "/phien-ban/"),
  alternates: { canonical: "https://zaloclean.com/phien-ban/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl("/phien-ban/")}#page`,
      url: absoluteUrl("/phien-ban/"),
      name: "Các phiên bản Zalo Clean",
      inLanguage: "vi-VN",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": SOFTWARE_ID },
      dateModified: "2027-01-01",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Phiên bản", item: absoluteUrl("/phien-ban/") },
      ],
    },
  ],
};

const p = "text-body-md leading-relaxed text-on-surface-variant";
const h2 = "text-headline-sm font-semibold md:text-headline-md";
const h3 = "font-semibold text-ink-black";
const list = `${p} list-disc pl-5 space-y-2`;

const betas: [string, string][] = [
  ["1.0.0-beta.9", "12/12/2026"],
  ["1.0.0-beta.8", "12/10/2026"],
  ["1.0.0-beta.7", "07/10/2026"],
  ["1.0.0-beta.6", "07/10/2026"],
  ["1.0.0-beta.5", "30/09/2026"],
  ["1.0.0-beta.4", "30/09/2026"],
  ["1.0.0-beta.3", "29/09/2026"],
];

export default function Page() {
  return (
    <PolicyPage title="Các phiên bản Zalo Clean" kicker="NHẬT KÝ THAY ĐỔI // ZALO CLEAN BY VUVINA">
      <JsonLd data={jsonLd} />
      <p className={p}>
        Bản mới nhất: <strong className="text-ink-black">1.0.8</strong>.{" "}
        <a href={DOWNLOAD_URL} className="text-primary underline underline-offset-4">
          Tải bộ cài
        </a>{" "}
        hoặc xem{" "}
        <Link href="/download/" className="text-primary underline underline-offset-4">
          hướng dẫn cài đặt
        </Link>
        . Cài bản mới đè lên bản cũ được, không cần gỡ trước.
      </p>

      <section id="1.0.8" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.8 — 01/01/2027</h2>
        <ul className={list}>
          <li>Viết lại câu mô tả ở hai mục Dọn sâu cho dễ hiểu hơn.</li>
        </ul>
      </section>

      <section id="1.0.7" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.7 — 31/12/2026</h2>
        <ul className={list}>
          <li>Giao diện mới, gọn và giống app Windows hơn.</li>
          <li>Kiểm tra lại nhanh hơn, vẫn ở nguyên màn Tổng quan trong lúc chờ.</li>
          <li>Dung lượng GB luôn ghi một số lẻ (3,0 GB).</li>
        </ul>
      </section>

      <section id="1.0.6" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.6 — 30/12/2026</h2>
        <ul className={list}>
          <li>Khi dọn có thông báo: ổ đĩa cũ, chậm thì sẽ lâu hơn bình thường, không phải lỗi.</li>
          <li>Hiện số phiên bản ngay dưới tên app.</li>
          <li>Làm lại khung mời ủng hộ của bản miễn phí.</li>
        </ul>
      </section>

      <section id="1.0.5" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.5 — 27/12/2026</h2>
        <ul className={list}>
          <li>Bản miễn phí có thêm lời mời ủng hộ một ly cà phê sau khi dọn xong. Nhiều nhất 30 ngày một lần, tắt hẳn được.</li>
          <li>Phần kiểm tra và dọn giữ nguyên như 1.0.4.</li>
        </ul>
      </section>

      <section id="1.0.4" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.4 — 26/12/2026</h2>
        <ul className={list}>
          <li>Dọn chạy đều hơn, không còn chạy một đoạn rồi đứng.</li>
          <li>Dọn ảnh, video nhanh hơn. Mức nhanh hơn tuỳ máy và ổ đĩa.</li>
        </ul>
      </section>

      <section id="1.0.3" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.3 — 24/12/2026</h2>
        <ul className={list}>
          <li>Chữ trong app to và dễ đọc hơn, dùng font có sẵn của Windows.</li>
          <li>Menu trái gọn hơn khi cửa sổ nhỏ.</li>
        </ul>
      </section>

      <section id="1.0.2" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.2 — 24/12/2026</h2>
        <ul className={list}>
          <li>Quét lần đầu và dọn nhanh hơn nhiều, nhất là khi Zalo có hàng trăm nghìn ảnh, file nhỏ. Mức nhanh hơn tuỳ máy.</li>
          <li>Vẫn kiểm tra lại từng file ngay trước khi xoá, và tự dừng nếu bạn mở Zalo giữa chừng.</li>
        </ul>
      </section>

      <section id="1.0.1" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.1 — 22/12/2026</h2>
        <ul className={list}>
          <li>
            Bỏ tuỳ chọn &quot;Đưa vào Thùng rác&quot;, chỉ còn xoá hẳn. Dữ liệu Zalo có rất nhiều file nhỏ nên đưa vào Thùng rác chậm,
            làm lag máy, và ổ đĩa vẫn chưa trống.
          </li>
          <li>Màn xác nhận gọn hơn; khi chọn ảnh, video, file cũ, bạn phải đồng ý là không lấy lại được thì mới dọn.</li>
        </ul>
      </section>

      <section id="1.0.0" className="space-y-4 scroll-mt-24">
        <h2 className={h2}>1.0.0 — 21/12/2026</h2>
        <p className={p}>Bản chính thức đầu tiên, giao diện và bộ máy quét làm lại toàn bộ so với các bản thử nghiệm.</p>
        <h3 className={h3}>Tính năng</h3>
        <ul className={list}>
          <li>Quét dữ liệu Zalo PC một lần: tổng dung lượng, biểu đồ theo tháng, danh sách file lớn nhất.</li>
          <li>Dọn miễn phí: bộ nhớ tạm, nhật ký lỗi, ảnh xem trước (bản thu nhỏ Zalo tự tạo), gói cập nhật và bản Zalo cũ còn sót lại.</li>
          <li>
            Dọn sâu (license): ảnh, video, tin nhắn thoại và file đã nhận từ trước một mốc tháng (giữ lại 3, 6, 12 hoặc 24 tháng,
            chọn riêng từng mục); ảnh, video bị lưu hai lần; tài khoản Zalo khác không còn dùng trên máy (chọn từng tài khoản).
          </li>
          <li>Chọn Xoá hẳn hoặc Đưa vào Thùng rác; xem dung lượng sẽ dọn trước khi xác nhận; lịch sử dọn.</li>
          <li>Mua và kích hoạt license trong ứng dụng qua VietQR.</li>
        </ul>
        <h3 className={h3}>An toàn</h3>
        <ul className={list}>
          <li>Không dọn khi Zalo đang mở; ứng dụng hướng dẫn thoát hẳn Zalo và tự nhận ra khi Zalo đã thoát.</li>
          <li>Chỉ xoá trong thư mục dữ liệu Zalo, không đi theo lối tắt, kiểm tra lại từng file ngay trước khi xoá.</li>
          <li>Không đọc nội dung tin nhắn, không sửa cơ sở dữ liệu Zalo; tài khoản đang dùng không bao giờ bị dọn.</li>
          <li>Thư mục Zalo Received Files (file bạn đã lưu) không bị dọn.</li>
        </ul>
        <h3 className={h3}>Đổi tên so với bản thử nghiệm</h3>
        <ul className={list}>
          <li>&quot;Dọn nhanh&quot; nay là &quot;Xoá hẳn&quot;; &quot;Dọn an toàn&quot; nay là &quot;Đưa vào Thùng rác&quot;.</li>
          <li>Mốc giữ lại đổi từ 30 ngày, 90 ngày, 1 năm sang 3, 6, 12, 24 tháng.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>Các bản thử nghiệm (beta)</h2>
        <p className={p}>
          Trước bản 1.0.0, Zalo Clean phát hành các bản thử nghiệm sau. Bộ cài vẫn còn trên{" "}
          <a
            href="https://github.com/raiboyvn/zaloclean-releases/releases"
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            trang phát hành GitHub
          </a>
          , nhưng nên dùng bản mới nhất.
        </p>
        <ul className={list}>
          {betas.map(([v, d]) => (
            <li key={v}>
              {v} — {d}
            </li>
          ))}
        </ul>
      </section>
    </PolicyPage>
  );
}
