import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/QuoteLink";
import JsonLd from "@/components/seo/JsonLd";
import { ServiceGuidanceSection } from "@/components/service/ServiceGuidanceSection";
import { ServiceLocalTrustSection } from "@/components/service/ServiceLocalTrustSection";
import { buildMarketingMetadata, siteConfig } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/structured-data";

export const metadata = buildMarketingMetadata({
  title: "Đóng Pin Xe Điện Đà Nẵng – Xe Đạp Điện, Xe Máy Điện 48V 60V",
  description:
    "Dịch vụ đóng pin xe đạp điện, xe máy điện Lithium tại Đà Nẵng (48V, 60V, 72V). Kiểm tra pin 0đ, đo khoang xe trước khi đóng, chọn cell & BMS đúng tải, tra bảo hành bằng SĐT.",
  path: "/dich-vu/dong-pin-xe-dien-da-nang",
});

const heroPoints = [
  "Đo khoang xe & kiểm tra bộ cũ 0đ trước khi chốt",
  "Chọn cell đồng đều & BMS đúng dòng xả động cơ",
  "Tra cứu bảo hành trực tiếp bằng SĐT trên web",
] as const;

const commonConfigs = [
  {
    badge: "Đi học & đi làm",
    details:
      "Phù hợp xe đạp điện chạy quãng đường hằng ngày trong phố, ưu tiên gọn nhẹ, dễ tháo sạc và ổn định điện áp.",
    specs: ["48V 15Ah – 20Ah", "BMS bảo vệ sạc xả", "Đo vừa đúng hộp xe"],
    title: "Pin xe đạp điện 48V phổ thông",
  },
  {
    badge: "Chạy nhiều / giao hàng",
    details:
      "Dành cho khách chạy đường dài hoặc giao hàng cần tăng quãng đường mỗi lần sạc mà vẫn giữ an toàn nhiệt và độ bền cell.",
    specs: ["48V 25Ah – 30Ah", "Cân nội trở kỹ trước khi hàn", "Tư vấn sạc tương thích"],
    title: "Pin xe điện dung lượng cao",
  },
  {
    badge: "Xe máy điện",
    details:
      "Cấu hình dòng xả lớn cho xe máy điện lên dốc, chở nặng, hạn chế sụt áp đột ngột khi vặn ga lớn.",
    specs: ["60V / 72V theo xe", "BMS chịu tải phù hợp", "Kiểm tra đầu cắm & dây dẫn"],
    title: "Pin xe máy điện 60V – 72V",
  },
  {
    badge: "Tiết kiệm chi phí",
    details:
      "Kiểm tra cell lệch áp, mạch BMS hoặc dây kết nối của khối pin cũ để đánh giá xem có phục hồi được trước khi đóng mới.",
    specs: ["Test sơ bộ 0đ", "Không ép đóng mới nếu sửa được", "Báo rõ chi phí trước khi làm"],
    title: "Kiểm tra, sửa mạch & phục hồi pin cũ",
  },
] as const;

const comparisonRows = [
  {
    criteria: "Trọng lượng khối nguồn",
    leadAcid: "Nặng (4–5 bình chì thường 16–25 kg)",
    lithium: "Nhẹ hơn đáng kể, dễ dắt xe và dễ tháo mang lên nhà sạc",
  },
  {
    criteria: "Tuổi thọ chu kỳ sạc xả",
    leadAcid: "Thường nhanh chai nếu sạc xả sâu hoặc để cạn bình",
    lithium: "Chu kỳ sạc xả cao hơn rõ rệt khi chọn đúng cell và sạc chuẩn",
  },
  {
    criteria: "Tùy chỉnh theo nhu cầu",
    leadAcid: "Cố định theo kích thước bình chì sẵn có",
    lithium: "Cân được dung lượng Ah và dòng xả theo đúng khoang chứa của xe",
  },
  {
    criteria: "Bảo vệ an toàn điện",
    leadAcid: "Không có mạch cân bằng cell tích hợp",
    lithium: "Có mạch BMS chống quá sạc, quá xả, quá dòng và ngắn mạch",
  },
] as const;

const guidanceSteps = [
  {
    title: "Đo xe, sạc và bộ cũ",
    description:
      "Kiểm tra điện áp xe (48V/60V/72V), kích thước khoang chứa pin, công suất động cơ và bộ sạc đang dùng.",
  },
  {
    title: "Chốt cấu hình cell & BMS",
    description:
      "Tư vấn dung lượng Ah phù hợp quãng đường đi mỗi ngày, dòng xả BMS và mức ngân sách hợp lý.",
  },
  {
    title: "Hàn khối, test tải & bàn giao",
    description:
      "Kiểm tra độ cân bằng điện áp, sạc xả thực tế, hướng dẫn cách dùng và cấp thông tin bảo hành theo SĐT.",
  },
] as const;

const priceFactors = [
  "Điện áp hệ của xe (48V, 60V, 72V) và dung lượng Ah mong muốn theo quãng đường di chuyển.",
  "Loại cell Lithium / LiFePO4, độ mới, nội trở và khả năng chịu dòng xả liên tục.",
  "Mạch bảo vệ BMS theo công suất động cơ, vỏ hộp chống rung/chống ẩm và dây giắc kết nối.",
  "Xe đã có bộ sạc Lithium tương thích sẵn hay cần bổ sung sạc đúng chuẩn điện áp.",
] as const;

const serviceFaqs = [
  {
    question: "Xe đang dùng bình ắc quy chì có chuyển sang đóng pin Lithium được không?",
    answer:
      "Được. Minh Hồng sẽ đo kích thước hộp bình trên xe, kiểm tra điện áp 48V/60V/72V và tư vấn bộ sạc tương thích để thay thế gọn gàng và an toàn.",
  },
  {
    question: "Giá đóng pin xe đạp điện tại Đà Nẵng khoảng bao nhiêu?",
    answer:
      "Mức tham khảo cho pin xe đạp điện thường từ 2.000.000–5.000.000 VNĐ và xe máy điện từ 3.500.000–8.000.000 VNĐ tùy dung lượng Ah, loại cell và cấu hình BMS. Giá chốt luôn báo sau khi kiểm tra xe/pin thực tế.",
  },
  {
    question: "Khi nào nên đi kiểm tra pin xe điện?",
    answer:
      "Khi xe đi nhanh hết điện hơn trước, lên dốc hoặc vặn ga mạnh bị tụt vạch/ngắt nguồn, sạc nhanh đầy bất thường hoặc pin nóng/phồng vỏ. Bạn có thể mang qua kiểm tra sơ bộ 0đ.",
  },
  {
    question: "Đóng pin xe điện tại Minh Hồng có bảo hành không?",
    answer:
      "Có. Thông tin bảo hành được ghi rõ theo cấu hình và khách hàng có thể tự kiểm tra nhanh bất cứ lúc nào bằng số điện thoại tại mục Tra cứu bảo hành trên website.",
  },
] as const;

const localTrustCases = [
  {
    title: "Xe đạp điện đi học, đi làm hằng ngày",
    situation:
      "Bình ắc quy cũ nặng và xuống nhanh sau 1 năm, khách muốn khối pin nhẹ hơn để dễ tháo sạc.",
    decision: "đo hộp bình, tư vấn cấu hình 48V đủ quãng đường thật và kiểm tra luôn sạc tương thích.",
  },
  {
    title: "Xe điện đi nhiều cần tăng quãng đường",
    situation:
      "Khách chạy giao hàng hoặc đi liên quận ở Đà Nẵng cần pin trụ lâu, không ngắt tải khi leo dốc.",
    decision: "chọn cell đồng đều nội trở, BMS dư tải an toàn và căn lại kích thước chống rung trong khoang.",
  },
  {
    title: "Pin xe điện cũ bị sụt áp hoặc sạc không vào",
    situation:
      "Khách chưa rõ do hỏng sạc, ngắt BMS hay chai cell nên lo tốn tiền thay cả bộ không cần thiết.",
    decision: "test sơ bộ miễn phí 0đ để xác định đúng lỗi trước khi đề xuất sửa mạch hay đóng mới.",
  },
] as const;

const prepareItems = [
  "Tên dòng xe hoặc ảnh khoang chứa pin / bình ắc quy cũ.",
  "Điện áp xe đang chạy (48V, 60V, 72V) và ảnh tem bộ sạc hiện tại.",
  "Quãng đường muốn đi mỗi lần sạc và nhu cầu đi 1 người hay chở nặng.",
  "Tình trạng đang gặp: nhanh hết điện, ngắt nguồn giữa đường hay cần đổi từ ắc quy sang pin.",
] as const;

export default function EbikeBatteryServicePage() {
  return (
    <>
      <JsonLd
        data={[
          buildServiceJsonLd("ebikeBattery"),
          buildBreadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Dịch vụ", path: "/dich-vu" },
            { name: "Đóng pin Lithium", path: "/dich-vu/dong-pin" },
            { name: "Đóng pin xe điện Đà Nẵng", path: "/dich-vu/dong-pin-xe-dien-da-nang" },
          ]),
          buildFaqJsonLd(serviceFaqs),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Đường dẫn trang" className="mb-6 font-body text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-primary">Trang chủ</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/dich-vu/dong-pin" className="hover:text-primary">Đóng pin Lithium</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-slate-800">Đóng pin xe điện Đà Nẵng</li>
          </ol>
        </nav>

        <section className="relative mb-14 overflow-hidden rounded-[1.75rem] border border-red-100 bg-[linear-gradient(135deg,#fff7ed,#ffffff_54%,#fff1f2)] p-6 shadow-[0_30px_90px_-48px_rgba(15,23,42,0.42)] md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-sm font-semibold text-primary">
                Đóng pin xe điện tại Đà Nẵng
              </span>
              <h1 className="mt-5 bg-linear-to-r from-red-800 via-primary to-orange-500 bg-clip-text font-heading text-3xl font-extrabold leading-tight text-transparent md:text-5xl">
                Đóng pin xe đạp điện, xe máy điện Đà Nẵng vừa đúng khoang xe.
              </h1>
              <p className="mt-4 max-w-3xl font-body text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Điện máy pin Minh Hồng nhận đóng mới pin Lithium 48V, 60V, 72V, nâng cấp từ bình ắc quy
                chì sang pin nhẹ bền và kiểm tra phục hồi pin xe điện tại Đà Nẵng. Kiểm tra sơ bộ 0đ,
                chốt cấu hình minh bạch rồi mới thi công.
              </p>

              <div className="mt-7 hidden gap-3 sm:grid sm:grid-cols-3">
                {heroPoints.map((point) => (
                  <div key={point} className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                    {point}
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-row">
                <QuoteLink
                  service="DONG_PIN"
                  source="service-dong-pin-xe-dien"
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary sm:px-8 sm:text-lg"
                >
                  Tư vấn đóng pin xe
                </QuoteLink>
                <a
                  href={siteConfig.hotlineHref}
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-textMain transition-colors hover:border-primary hover:text-primary sm:px-8 sm:text-lg"
                >
                  Gọi {siteConfig.hotlineDisplay}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white shadow-[0_24px_80px_-48px_rgba(127,29,29,0.5)]">
              <div className="relative h-56 bg-slate-100 sm:h-96">
                <Image
                  src="/showcase/generated/product-battery-ebike-cells-v2.webp"
                  alt="Ảnh minh hoạ khối pin Lithium, cell và mạch BMS dùng cho xe đạp điện và xe máy điện."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                <div className="rounded-2xl bg-red-50 px-4 py-3">
                  <p className="text-xs font-semibold text-red-700">Điện áp phổ biến</p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900">48V / 60V / 72V</p>
                </div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3">
                  <p className="text-xs font-semibold text-slate-500">Kiểm tra trước</p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900">Miễn phí 0đ</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-14">
          <div className="mb-6 max-w-3xl">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Các cấu hình pin xe điện nhận đóng và phục hồi
            </h2>
            <p className="mt-2 font-body text-sm leading-6 text-slate-600 sm:text-base">
              Mỗi xe có kích thước hộc bình, công suất động cơ và nhu cầu quãng đường khác nhau. Dưới đây là 4 nhóm nhu cầu khách Đà Nẵng hỏi nhiều nhất.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {commonConfigs.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-48px_rgba(15,23,42,0.35)]"
              >
                <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-bold text-primary">
                  {item.badge}
                </span>
                <h3 className="mt-3 font-heading text-xl font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-2 font-body text-sm leading-6 text-slate-600">{item.details}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-5">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">
              So sánh nhanh: Ắc quy chì vs Pin Lithium đóng theo xe
            </h2>
            <p className="mt-1 font-body text-sm text-slate-600">
              Giúp bạn cân nhắc trước khi quyết định thay bình chì cũ hay chuyển sang pin Lithium.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left font-body text-sm">
              <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-bold">Tiêu chí</th>
                  <th className="px-6 py-4 font-bold">Ắc quy chì truyền thống</th>
                  <th className="px-6 py-4 font-bold text-primary">Pin Lithium đóng theo tải</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.criteria}
                    className={`border-b border-slate-100 last:border-b-0 ${index % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}
                  >
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900">{row.criteria}</th>
                    <td className="px-6 py-4 text-slate-600">{row.leadAcid}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{row.lithium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <ServiceGuidanceSection
          accent="red"
          faqs={serviceFaqs}
          priceFactors={priceFactors}
          quoteHref="/?service=DONG_PIN&source=service-dong-pin-xe-dien#quote"
          serviceName="Đóng pin xe điện Đà Nẵng"
          steps={guidanceSteps}
        />

        <ServiceLocalTrustSection
          accent="red"
          cases={localTrustCases}
          prepareItems={prepareItems}
          quoteHref="/?service=DONG_PIN&source=service-dong-pin-xe-dien#quote"
          serviceName="đóng pin xe điện"
        />

        <section className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-extrabold text-slate-900">
            Xem thêm dịch vụ liên quan tại Điện máy pin Minh Hồng
          </h2>
          <div className="mt-4 flex flex-wrap gap-3 font-body text-sm font-bold">
            <Link href="/dich-vu/dong-pin" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Tổng quan đóng pin Lithium Đà Nẵng
            </Link>
            <Link href="/dich-vu/dong-pin-may-khoan-da-nang" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Đóng pin máy khoan, máy mài Đà Nẵng
            </Link>
            <Link href="/bao-gia" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Bảng giá đóng pin tham khảo
            </Link>
            <Link href="/tra-cuu-bao-hanh" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Tra cứu bảo hành bằng SĐT
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
