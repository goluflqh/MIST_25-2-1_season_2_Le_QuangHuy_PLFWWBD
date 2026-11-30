import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/QuoteLink";
import JsonLd from "@/components/seo/JsonLd";
import { ServiceGuidanceSection } from "@/components/service/ServiceGuidanceSection";
import { ServiceLocalTrustSection } from "@/components/service/ServiceLocalTrustSection";
import { buildMarketingMetadata, siteConfig } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/structured-data";

export const metadata = buildMarketingMetadata({
  title: "Đóng Pin Máy Khoan Đà Nẵng – Thay Cell Xả Cao, Sửa BMS, Test 0đ",
  description:
    "Nhận đóng pin máy khoan, máy mài, máy bắn vít, máy cắt cầm tay tại Đà Nẵng (12V, 18V, 21V). Đo nội trở cell xả cao 18650/21700, kiểm tra pin 0đ, bảo hành minh bạch.",
  path: "/dich-vu/dong-pin-may-khoan-da-nang",
});

const heroPoints = [
  "Đo nội trở cell xả cao 18650 / 21700",
  "Cân mạch BMS đúng dòng cắt, tránh ngắt tải",
  "Test máy trực tiếp và kiểm tra sơ bộ 0đ",
] as const;

const toolPacks = [
  {
    badge: "Nhỏ gọn / gia đình",
    details:
      "Thay cell cho máy khoan pin 12V, 14.4V hoặc máy bắn vít gọn nhẹ dùng gia đình, sửa chữa điện nước hằng ngày.",
    specs: ["3 cell / 4 cell / 5 cell", "Tận dụng vỏ cũ chắc chắn", "Kiểm tra lại sạc gốc"],
    title: "Pin máy khoan 12V – 16.8V",
  },
  {
    badge: "Phổ biến nhất cho thợ",
    details:
      "Đóng mới hoặc thay đồng bộ cell dòng xả cao cho khối 10 cell và 15 cell hệ 18V/21V (Makita, Bosch, DeWalt, Milwaukee, Dekton, chân pin phổ thông M21...).",
    specs: ["10 cell / 15 cell xả cao", "Hàn kẽm chắc, chịu rung", "BMS bảo vệ dòng xả lớn"],
    title: "Pin máy khoan, máy bắn vít 18V – 21V",
  },
  {
    badge: "Tải nặng công trình",
    details:
      "Dành cho máy mài góc, máy cắt, khoan bê tông, siết bu-lông đòi hỏi dòng xả tức thời cao để không bị sập nguồn khi ép tải.",
    specs: ["Cell 18650 / 21700 xả cao", "Mạch chịu tải lớn", "Test chạy thực tế trước bàn giao"],
    title: "Pin máy mài, máy cắt, siết bu-lông",
  },
  {
    badge: "Sửa tiết kiệm",
    details:
      "Kiểm tra pin sạc không vào, đèn báo lỗi, lệch áp cell hoặc hỏng mạch bảo vệ BMS để xử lý đúng phần hỏng thay vì bỏ vỏ pin zin.",
    specs: ["Kiểm tra sơ bộ 0đ", "Giữ vỏ zin bền chắc", "Báo rõ phương án trước khi làm"],
    title: "Thay cell lẻ, cân áp & sửa mạch BMS",
  },
] as const;

const warningSigns = [
  "Bóp cò máy khoan yếu lực, khoan vật liệu cứng hoặc siết vít nặng bị ngắt tải đột ngột.",
  "Sạc nhanh báo đèn xanh đầy pin nhưng vừa gắn vào máy chạy được vài phút đã hết.",
  "Pin để qua đêm tự tụt vạch hoặc cắm sạc không nhận, đèn sạc nhấp nháy báo lỗi.",
  "Vỏ pin nóng bất thường khi sạc xả hoặc có cell bị phồng, rỉ sét chân tiếp xúc.",
] as const;

const guidanceSteps = [
  {
    title: "Kiểm tra máy, vỏ pin và sạc",
    description:
      "Đo áp từng cell, kiểm tra nội trở, mạch BMS và test cả cục sạc để tìm đúng nguyên nhân yếu pin.",
  },
  {
    title: "Chọn cell xả cao phù hợp tải",
    description:
      "Tư vấn loại cell 18650/21700 và mạch xả tương xứng công việc (khoan nhẹ hay máy mài/cắt tải nặng).",
  },
  {
    title: "Hàn điểm, đóng vỏ & test tải",
    description:
      "Hàn cell chắc chắn, cân bằng áp, lắp gọn vào vỏ pin và chạy thử trực tiếp với máy trước khi bàn giao.",
  },
] as const;

const priceFactors = [
  "Số lượng cell trong khối pin (5 cell, 10 cell hay 15 cell) và chuẩn cell 18650 hoặc 21700.",
  "Dòng xả và dung lượng của loại cell khách chọn (nhu cầu gia đình khác với máy mài/khoan bê tông).",
  "Tình trạng mạch BMS, vỏ pin cũ còn dùng lại được hay cần thay vỏ/mạch mới.",
  "Xử lý cân cell/thay mạch hay đóng mới đồng bộ toàn bộ khối pin.",
] as const;

const serviceFaqs = [
  {
    question: "Đóng pin máy khoan tại Đà Nẵng giá khoảng bao nhiêu?",
    answer:
      "Mức tham khảo cho pin máy khoan/bắn vít thường khoảng 350.000–800.000 VNĐ và pin máy cắt/máy mài từ 500.000–1.200.000 VNĐ tùy số cell (5, 10 hay 15 cell) và dòng cell xả cao. Minh Hồng kiểm tra pin 0đ và báo giá rõ trước khi làm.",
  },
  {
    question: "Đi đóng pin máy khoan có cần mang theo máy và cục sạc không?",
    answer:
      "Nên mang theo cả thân máy và sạc đang dùng (nếu tiện) để kỹ thuật kiểm tra dòng sạc và test trực tiếp lực máy sau khi đóng xong.",
  },
  {
    question: "Pin mua trên mạng bị ngắt tải có đóng lại bằng vỏ cũ được không?",
    answer:
      "Phần lớn trường hợp vẫn giữ lại được vỏ nếu vỏ còn chắc chắn và thay ruột cell xả cao + mạch BMS tốt hơn bên trong để máy chạy khỏe và bền hơn hẳn.",
  },
  {
    question: "Pin máy khoan đóng tại Minh Hồng bảo hành thế nào?",
    answer:
      "Minh Hồng ghi rõ thời hạn bảo hành theo từng cấu hình cell và hỗ trợ tra cứu nhanh bằng số điện thoại ngay trên trang Tra cứu bảo hành.",
  },
] as const;

const localTrustCases = [
  {
    title: "Thợ lắp đặt cần pin 10–15 cell chạy cả buổi",
    situation:
      "Pin zin dùng lâu bị chai, mua pin rẻ bên ngoài thì bóp cò mạnh là ngắt, gián đoạn công việc.",
    decision: "giữ vỏ chắc chắn, đóng đồng bộ cell xả cao đồng đều nội trở và chọn BMS đủ dòng cắt.",
  },
  {
    title: "Máy mài / máy cắt pin nhanh sập nguồn",
    situation:
      "Thiết bị ăn dòng lớn khiến pin thường bị tụt áp nhanh và nóng mạch.",
    decision: "tư vấn cell xả cao phù hợp tải nặng, kiểm tra dây dẫn và test tải thực tế trước khi giao.",
  },
  {
    title: "Pin máy khoan gia đình lâu ngày không sạc vào",
    situation:
      "Để lâu pin tụt áp sâu dưới ngưỡng sạc, khách tưởng hỏng hẳn cả bộ.",
    decision: "kiểm tra sơ bộ 0đ để xem có kích/cân lại được hay cần thay cell mới tiết kiệm nhất.",
  },
] as const;

const prepareItems = [
  "Khối pin cũ (kèm thân máy và cục sạc nếu mang theo được).",
  "Loại máy sử dụng: máy khoan, bắn vít, máy mài, máy cắt hay siết bu-lông.",
  "Hãng máy hoặc chuẩn chân pin (Makita, Bosch, DeWalt, Dekton, M21...).",
  "Tần suất dùng (dùng gia đình hay làm công trình hằng ngày) và ngân sách dự kiến.",
] as const;

export default function PowerToolBatteryServicePage() {
  return (
    <>
      <JsonLd
        data={[
          buildServiceJsonLd("toolBattery"),
          buildBreadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Dịch vụ", path: "/dich-vu" },
            { name: "Đóng pin Lithium", path: "/dich-vu/dong-pin" },
            { name: "Đóng pin máy khoan Đà Nẵng", path: "/dich-vu/dong-pin-may-khoan-da-nang" },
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
            <li aria-current="page" className="font-semibold text-slate-800">Đóng pin máy khoan Đà Nẵng</li>
          </ol>
        </nav>

        <section className="relative mb-14 overflow-hidden rounded-[1.75rem] border border-red-100 bg-[linear-gradient(135deg,#fff7ed,#ffffff_54%,#fff1f2)] p-6 shadow-[0_30px_90px_-48px_rgba(15,23,42,0.42)] md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-sm font-semibold text-primary">
                Đóng pin dụng cụ cầm tay tại Đà Nẵng
              </span>
              <h1 className="mt-5 bg-linear-to-r from-red-800 via-primary to-orange-500 bg-clip-text font-heading text-3xl font-extrabold leading-tight text-transparent md:text-5xl">
                Đóng pin máy khoan, máy mài Đà Nẵng — cell xả cao, không ngắt tải.
              </h1>
              <p className="mt-4 max-w-3xl font-body text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Điện máy pin Minh Hồng nhận thay cell xả cao 18650/21700, đo nội trở, sửa mạch BMS và
                đóng pin máy khoan, bắn vít, máy mài, máy cắt cầm tay tại Đà Nẵng. Kiểm tra pin miễn phí
                0đ, báo đúng bệnh rồi mới làm.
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
                  source="service-dong-pin-may-khoan"
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary sm:px-8 sm:text-lg"
                >
                  Tư vấn đóng pin máy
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
                  src="/showcase/generated/product-battery-tool-packs-v2.webp"
                  alt="Ảnh minh hoạ các khối pin máy khoan, máy mài 18V và mạch BMS đang kiểm tra."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                <div className="rounded-2xl bg-red-50 px-4 py-3">
                  <p className="text-xs font-semibold text-red-700">Cấu hình phổ biến</p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900">5 / 10 / 15 cell</p>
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
              Các nhóm pin máy công cụ nhận thay cell & đóng mới
            </h2>
            <p className="mt-2 font-body text-sm leading-6 text-slate-600 sm:text-base">
              Tối ưu theo đúng tải của máy — tránh dùng cell dung lượng ảo dễ ngắt tải khi làm việc thật.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {toolPacks.map((pack) => (
              <article
                key={pack.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-48px_rgba(15,23,42,0.35)]"
              >
                <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-bold text-primary">
                  {pack.badge}
                </span>
                <h3 className="mt-3 font-heading text-xl font-extrabold text-slate-900">{pack.title}</h3>
                <p className="mt-2 font-body text-sm leading-6 text-slate-600">{pack.details}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pack.specs.map((spec) => (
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

        <section className="mb-14 rounded-[1.75rem] border border-amber-100 bg-amber-50/50 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            4 dấu hiệu pin máy khoan nên mang đi kiểm tra 0đ
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {warningSigns.map((sign) => (
              <li key={sign} className="flex gap-3 rounded-2xl border border-amber-100 bg-white p-4 font-body text-sm leading-6 text-slate-700">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </section>

        <ServiceGuidanceSection
          accent="red"
          faqs={serviceFaqs}
          priceFactors={priceFactors}
          quoteHref="/?service=DONG_PIN&source=service-dong-pin-may-khoan#quote"
          serviceName="Đóng pin máy khoan Đà Nẵng"
          steps={guidanceSteps}
        />

        <ServiceLocalTrustSection
          accent="red"
          cases={localTrustCases}
          prepareItems={prepareItems}
          quoteHref="/?service=DONG_PIN&source=service-dong-pin-may-khoan#quote"
          serviceName="đóng pin máy khoan"
        />

        <section className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-extrabold text-slate-900">
            Xem thêm dịch vụ liên quan tại Điện máy pin Minh Hồng
          </h2>
          <div className="mt-4 flex flex-wrap gap-3 font-body text-sm font-bold">
            <Link href="/dich-vu/dong-pin" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Tổng quan đóng pin Lithium Đà Nẵng
            </Link>
            <Link href="/dich-vu/dong-pin-xe-dien-da-nang" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-primary hover:text-primary">
              Đóng pin xe điện Đà Nẵng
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
