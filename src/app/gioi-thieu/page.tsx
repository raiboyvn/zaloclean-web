import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "../PolicyPage";
import JsonLd from "../components/JsonLd";
import { pricingTiers } from "@/data/pricing";
import { APP_VERSION, SUPPORT_EMAIL } from "@/lib/release";
import {
  absoluteUrl,
  NON_AFFILIATION_NOTICE,
  ORGANIZATION_ID,
  PROVIDER_STATEMENT,
  SOFTWARE_ID,
  socialMetadata,
  WEBSITE_ID,
} from "@/lib/seo";

const title = "Giới thiệu Zalo Clean và VUVINA | Zalo Clean";
const description =
  "Zalo Clean là phần mềm Windows quét và dọn dữ liệu Zalo PC trên máy, do VUVINA phát triển. Cách hoạt động, những gì ứng dụng không làm, giới hạn và liên hệ.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata(title, description, "/gioi-thieu/"),
  alternates: { canonical: "https://zaloclean.com/gioi-thieu/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${absoluteUrl("/gioi-thieu/")}#page`,
      url: absoluteUrl("/gioi-thieu/"),
      name: "Giới thiệu Zalo Clean",
      inLanguage: "vi-VN",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": SOFTWARE_ID },
      mainEntity: { "@id": ORGANIZATION_ID },
      dateModified: "2026-12-21",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Giới thiệu", item: absoluteUrl("/gioi-thieu/") },
      ],
    },
  ],
};

const p = "text-body-md leading-relaxed text-on-surface-variant";
const h2 = "text-headline-sm font-semibold md:text-headline-md";
const prices = pricingTiers.map((t) => `${t.price} (${t.title.toLowerCase()})`).join(", ");

const facts: [string, string][] = [
  ["Zalo Clean là gì", "Phần mềm Windows quét và dọn dữ liệu Zalo PC ngay trên máy tính để giải phóng dung lượng ổ C."],
  ["Ai phát triển", PROVIDER_STATEMENT],
  ["Chạy trên", "Windows 10 và Windows 11 (64-bit). Hiện chỉ có bản Windows."],
  ["Giá", `Quét và dọn cơ bản miễn phí. License trọn đời để dọn sâu: ${prices}.`],
  ["Phiên bản hiện tại", `${APP_VERSION}, phát hành ngày 21/12/2026.`],
  ["Liên hệ", SUPPORT_EMAIL],
];

export default function Page() {
  return (
    <PolicyPage title="Giới thiệu Zalo Clean" kicker="GIỚI THIỆU // ZALO CLEAN BY VUVINA">
      <JsonLd data={jsonLd} />
      <section className="space-y-4">
        <h2 className={h2}>Tóm tắt nhanh</h2>
        <dl className="divide-y divide-outline-variant/40 hairline-all">
          {facts.map(([k, v]) => (
            <div key={k} className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 p-4">
              <dt className="font-semibold text-ink-black">{k}</dt>
              <dd className={p}>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>1. Vì sao có Zalo Clean</h2>
        <p className={p}>
          Zalo PC lưu ảnh, video, tin nhắn thoại và file nhận trong trò chuyện xuống máy tính và không tự xoá, nên ổ C đầy
          dần theo thời gian. Mục Quản lý dữ liệu của Zalo PC dọn theo từng cuộc trò chuyện; còn xoá tay trong thư mục
          AppData thì dễ xoá nhầm cơ sở dữ liệu tin nhắn.
        </p>
        <p className={p}>
          Zalo Clean cho bạn thấy Zalo đang chiếm bao nhiêu, chia theo từng mục và theo tháng, rồi dọn theo những quy tắc
          rõ ràng mà bạn chọn trước, ví dụ chỉ giữ lại ảnh, video của 6 tháng gần nhất.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>2. Cách Zalo Clean hoạt động</h2>
        <ul className={`${p} list-disc pl-5 space-y-2`}>
          <li>Quét thư mục dữ liệu Zalo PC trên máy: đọc tên, kích thước, ngày của file và vài byte đầu để nhận ra loại file (ảnh, video…).</li>
          <li>Bạn tích các mục muốn dọn và chọn giữ lại 3, 6, 12 hoặc 24 tháng gần nhất cho ảnh, video, file đã nhận.</li>
          <li>Chỉ dọn khi Zalo PC đã thoát hẳn, để không đụng vào file Zalo đang dùng.</li>
          <li>Chỉ xoá trong thư mục dữ liệu Zalo, không đi theo lối tắt (symlink, junction) ra ngoài.</li>
          <li>Kiểm tra lại từng file ngay trước khi xoá: vẫn nằm đúng chỗ, chưa bị thay đổi.</li>
          <li>File đã chọn được xoá hẳn sau khi bạn xác nhận, ổ đĩa trống ngay; mỗi lần dọn được ghi vào lịch sử trong ứng dụng.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>3. Zalo Clean không làm gì</h2>
        <ul className={`${p} list-disc pl-5 space-y-2`}>
          <li>Không đọc nội dung tin nhắn, danh bạ hay lịch sử trò chuyện.</li>
          <li>Không sửa cơ sở dữ liệu của Zalo; tài khoản Zalo đang dùng không bao giờ bị dọn.</li>
          <li>Không dọn thư mục Zalo Received Files, nơi bạn chủ động lưu file về.</li>
          <li>Không gửi dữ liệu quét lên máy chủ. Internet chỉ dùng khi mua và kích hoạt license.</li>
          <li>Không cần đăng nhập Zalo.</li>
        </ul>
        <p className={p}>{NON_AFFILIATION_NOTICE}</p>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>4. Kiểm thử</h2>
        <p className={p}>
          Mỗi bản phát hành được chạy bộ kiểm thử tự động. Thao tác xoá chỉ được kiểm thử trên thư mục dữ liệu giả lập,
          không chạy trên dữ liệu Zalo thật của người dùng.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>5. Giới hạn cần biết</h2>
        <ul className={`${p} list-disc pl-5 space-y-2`}>
          <li>
            Bộ cài chưa có chữ ký số, nên Windows có thể hiện cảnh báo SmartScreen. Xem{" "}
            <Link href="/download/#smartscreen" className="text-primary underline underline-offset-4">
              hướng dẫn xử lý
            </Link>
            .
          </li>
          <li>Ảnh, video, file đã dọn không mở lại được trong cuộc trò chuyện Zalo; file đã Xoá hẳn không lấy lại được.</li>
          <li>Dung lượng dọn được tuỳ dữ liệu trên từng máy.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>6. Liên hệ</h2>
        <p className={p}>
          Câu hỏi, góp ý hoặc cần hỗ trợ:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="break-words text-primary underline underline-offset-4">
            {SUPPORT_EMAIL}
          </a>
          . Xem thêm{" "}
          <Link href="/phien-ban/" className="text-primary underline underline-offset-4">
            các phiên bản
          </Link>{" "}
          và{" "}
          <a href="https://vuvina.vn/" className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">
            VUVINA
          </a>
          .
        </p>
      </section>
    </PolicyPage>
  );
}
