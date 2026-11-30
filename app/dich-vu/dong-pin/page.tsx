import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/QuoteLink";
import JsonLd from "@/components/seo/JsonLd";
import { ServiceGuidanceSection } from "@/components/service/ServiceGuidanceSection";
import { ServiceLocalTrustSection } from "@/components/service/ServiceLocalTrustSection";
import { ServicePreviewCatalog } from "@/components/service/ServicePreviewCatalog";
import { batteryPreviewItems } from "@/lib/service-previews";
import { buildMarketingMetadata, siteConfig } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/structured-data";

export const metadata = buildMarketingMetadata({
  title: "Đóng Pin Lithium Đà Nẵng – Xe Điện, Máy Khoan, Test 0đ",
  description:
    "Điện máy pin Minh Hồng tại Đà Nẵng chuyên đóng pin Lithium, pin đóng xe điện, máy khoan, loa kéo, thay cell và sửa mạch BMS. Kiểm tra pin 0đ, tra cứu bảo hành bằng SĐT.",
  path: "/dich-vu/dong-pin",
});

const heroPoints = [
  "Đo nội trở và dòng xả trước khi chốt cell",
  "Tư vấn theo tải thật, không làm quá tay",
  "Bàn giao rõ cách dùng và cách sạc xả",
] as const;

const features = [
  {
    description: "Đóng mới hoặc phục hồi cho xe đạp điện, xe máy điện và các nhu cầu đi lại hằng ngày.",
    iconPath:
      "M5 17a2 2 0 114 0m6 0a2 2 0 114 0M7 17h6l2-5H9l-2 5zm8-5h2l2-4h-4",
    title: "Pin xe điện",
  },
  {
    description: "Cân cấu hình cho máy khoan, máy cắt, máy mài và các bộ dụng cụ cần dòng xả ổn định.",
    iconPath:
      "M14.7 6.3l3 3m-9.4 9.4l-3-3m9.4-9.4L7.5 13.5a2.121 2.121 0 000 3l.5.5a2.121 2.121 0 003 0l7.2-7.2a2.121 2.121 0 000-3l-.5-.5a2.121 2.121 0 00-3 0z",
    title: "Pin máy công cụ",
  },
  {
    description: "Ưu tiên độ bền, độ ổn định và thời gian sử dụng thật cho loa kéo và thiết bị di động.",
    iconPath:
      "M11 5L6 9H3v6h3l5 4V5zm5.5 3.5a6 6 0 010 7m-2.5-5a3 3 0 010 3",
    title: "Loa kéo & thiết bị di động",
  },
  {
    description: "Nhận làm bộ pin theo kích thước, đầu cắm, điện áp hoặc yêu cầu vận hành riêng.",
    iconPath:
      "M13 10V3L4 14h7v7l9-11h-7z",
    title: "Bộ pin theo thông số riêng",
  },
] as const;

const benefits = [
  "Nói rõ cell, mạch, phương án lắp và mức chi phí trước khi làm.",
  "Ưu tiên cấu hình phù hợp với thiết bị và ngân sách thật thay vì chạy theo thông số quá tay.",
  "Kiểm tra lại đầu ra, độ ổn định và tình trạng sạc xả trước khi bàn giao.",
  "Giữ đầu mối hỗ trợ nếu khách cần tinh chỉnh hoặc hỏi thêm trong quá trình sử dụng.",
] as const;

const guidanceSteps = [
  {
    title: "Hỏi thiết bị và tải dùng",
    description: "Xác nhận điện áp, dòng xả, thời gian dùng mong muốn và tình trạng bộ pin cũ nếu có.",
  },
  {
    title: "Kiểm tra cell, mạch, vỏ",
    description: "Đo tình trạng thật để biết nên phục hồi, thay cell hay đóng mới cả bộ.",
  },
  {
    title: "Báo phương án phù hợp",
    description: "Chốt cấu hình, linh kiện và chi phí sau khi khách hiểu rõ ưu nhược điểm.",
  },
] as const;

const priceFactors = [
  "Loại cell, dung lượng Ah, dòng xả và độ đồng đều của cell.",
  "Mạch BMS, đầu sạc, đầu xả, vỏ pin và mức chống rung/chống nước.",
  "Bộ pin cần phục hồi một phần hay đóng mới toàn bộ.",
  "Yêu cầu thời gian dùng, độ bền và ngân sách khách muốn giữ.",
] as const;

const serviceFaqs = [
  {
    question: "Có được kiểm tra tình trạng pin miễn phí trước khi chốt sửa hay đóng mới không?",
    answer:
      "Có. Minh Hồng kiểm tra sơ bộ tình trạng cell, điện áp, nội trở và mạch BMS miễn phí (0đ), báo rõ phần nên phục hồi hay cần đóng mới trước khi khách quyết định.",
  },
  {
    question: "Có thể báo giá cố định ngay qua tin nhắn không?",
    answer:
      "Chỉ có thể báo mức tham khảo. Pin cần kiểm tra điện áp, cell, BMS và tải dùng trước khi chốt giá chính xác theo đúng thiết bị.",
  },
  {
    question: "Xe đạp điện, xe máy điện đang dùng ắc quy chì có chuyển sang đóng pin Lithium được không?",
    answer:
      "Được, sau khi đo kích thước khoang pin, kiểm tra công suất động cơ và chọn mạch BMS cùng bộ sạc tương thích để đảm bảo an toàn và độ bền.",
  },
  {
    question: "Pin máy khoan bị yếu có nhất thiết phải đóng lại toàn bộ cell không?",
    answer:
      "Không bắt buộc. Kỹ thuật sẽ đo độ đồng đều nội trở từng cell; nếu chỉ lệch áp hoặc hỏng mạch BMS có thể xử lý tiết kiệm hơn, còn nếu cell đã chai đều thì nên thay đồng bộ để pin bền.",
  },
  {
    question: "Sau khi đóng pin tại Minh Hồng có tra cứu bảo hành online được không?",
    answer:
      "Có. Khách hàng có thể vào mục Tra cứu bảo hành trên website và nhập số điện thoại đã ghi trên phiếu để xem nhanh trạng thái và thời hạn bảo hành.",
  },
  {
    question: "Nếu bảng giá trên web thay đổi thì sao?",
    answer:
      "Trang web hiển thị theo dữ liệu báo giá đang được bật từ dashboard quản trị, nên Minh Hồng có thể cập nhật khi vật tư hoặc cấu hình thay đổi.",
  },
] as const;

const specializedBatteryLinks = [
  {
    badge: "Tìm nhiều nhất",
    description:
      "Tư vấn đóng mới, phục hồi hoặc nâng cấp từ ắc quy chì lên pin Lithium 48V, 60V, 72V vừa đúng khoang xe.",
    href: "/dich-vu/dong-pin-xe-dien-da-nang",
    title: "Đóng pin xe điện Đà Nẵng",
  },
  {
    badge: "Cho thợ & xưởng",
    description:
      "Thay cell xả cao 18650/21700, đo nội trở và cân mạch BMS cho máy khoan, máy mài, máy bắn vít 12V, 18V, 21V.",
    href: "/dich-vu/dong-pin-may-khoan-da-nang",
    title: "Đóng pin máy khoan Đà Nẵng",
  },
] as const;

const localTrustCases = [
  {
    title: "Xe điện dùng đi làm hằng ngày",
    situation:
      "Khách cần quãng đường ổn định, sạc dễ và bộ pin vừa đúng khoang xe đang có.",
    decision: "đo điện áp, hỏi quãng đường, cân dung lượng và BMS đủ dòng trước khi đóng.",
  },
  {
    title: "Máy khoan, máy mài cần dòng xả cao",
    situation:
      "Bộ pin phải chịu tải đột ngột, rung khi làm việc và cần vỏ cầm chắc tay.",
    decision: "ưu tiên cell đồng đều, mạch bảo vệ phù hợp và kiểm tra lại đầu ra trước bàn giao.",
  },
  {
    title: "Bộ pin theo kích thước riêng",
    situation:
      "Thiết bị cần đúng điện áp, đầu cắm, kích thước hoặc thời gian dùng không theo mẫu phổ thông.",
    decision: "chốt thông số, cách đặt cell và phụ kiện trước khi làm để tránh sửa đi sửa lại.",
  },
] as const;

const prepareItems = [
  "Ảnh thiết bị hoặc bộ pin cũ, nếu còn giữ được.",
  "Điện áp, dung lượng Ah/Wh hoặc thông số ghi trên tem.",
  "Lỗi đang gặp: chai pin, sạc không vào, tụt áp hoặc cần dùng lâu hơn.",
  "Thời gian dùng mong muốn và ngân sách dự kiến.",
] as const;

export default function BatteryServicePage() {
  return (
    <>
      <JsonLd
        data={[
          buildServiceJsonLd("battery"),
          buildBreadcrumbJsonLd([
            { name: "Trang chủ", path: "/" },
            { name: "Dịch vụ", path: "/dich-vu" },
            { name: "Đóng pin Lithium", path: "/dich-vu/dong-pin" },
          ]),
          buildFaqJsonLd(serviceFaqs),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <section className="relative mb-14 overflow-hidden rounded-[1.75rem] border border-red-100 bg-[linear-gradient(135deg,#fff7ed,#ffffff_54%,#fff1f2)] p-6 shadow-[0_30px_90px_-48px_rgba(15,23,42,0.42)] md:p-10">
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-center">
          <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-sm font-semibold text-primary">
            Đóng pin Lithium
          </span>
          <h1 className="mt-5 bg-linear-to-r from-red-800 via-primary to-orange-500 bg-clip-text font-heading text-3xl font-extrabold leading-tight text-transparent md:text-6xl">
            Đóng pin Lithium Đà Nẵng đúng tải, bền để dùng thật.
          </h1>
          <p className="mt-4 max-w-3xl font-body text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Điện máy pin Minh Hồng nhận đóng mới, làm pin đóng và phục hồi pin Lithium tại Đà Nẵng
            cho xe đạp điện, xe máy điện, máy khoan, máy mài, loa kéo và bộ pin theo thông số riêng.
            Kiểm tra pin 0đ trước khi làm, nói rõ linh kiện và hỗ trợ tra cứu bảo hành bằng SĐT.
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
              source="service-dong-pin"
              className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary sm:px-8 sm:text-lg"
            >
              Tư vấn
            </QuoteLink>
            <a
              href={siteConfig.hotlineHref}
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-textMain transition-colors hover:border-primary hover:text-primary sm:px-8 sm:text-lg"
            >
              Gọi ngay
            </a>
          </div>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white shadow-[0_24px_80px_-48px_rgba(127,29,29,0.5)]">
            <div className="relative h-56 bg-slate-100 sm:h-96">
              <Image
                src="/showcase/generated/hero-battery-workbench-v2.webp"
                alt="Bàn kỹ thuật đóng pin Lithium với cell, mạch BMS và pin máy công cụ."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 p-4">
              <div className="rounded-2xl bg-red-50 px-4 py-3">
                <p className="text-xs font-semibold text-red-700">Kiểm tra</p>
                <p className="mt-1 font-heading text-lg font-bold text-slate-900">Cell & BMS</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold text-slate-500">Tư vấn</p>
                <p className="mt-1 font-heading text-lg font-bold text-slate-900">Theo tải thật</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-14 grid gap-5 md:grid-cols-2" aria-labelledby="specialized-battery-heading">
        <div className="md:col-span-2">
          <h2 id="specialized-battery-heading" className="font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Xem hướng dẫn chi tiết theo từng dòng thiết bị
          </h2>
          <p className="mt-2 font-body text-sm leading-6 text-slate-600 sm:text-base">
            Chọn đúng nhóm thiết bị bạn đang cần làm để xem cấu hình phổ biến, lưu ý kỹ thuật và thông tin cần chuẩn bị.
          </p>
        </div>
        {specializedBatteryLinks.map((item) => (
          <article
            key={item.href}
            className="flex flex-col justify-between rounded-[1.75rem] border border-red-100 bg-white p-6 shadow-[0_18px_60px_-45px_rgba(127,29,29,0.28)]"
          >
            <div>
              <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-bold text-primary">
                {item.badge}
              </span>
              <h3 className="mt-3 font-heading text-xl font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
            <Link
              href={item.href}
              className="mt-5 inline-flex items-center font-body text-sm font-bold text-primary hover:text-red-700"
            >
              Xem trang chi tiết →
            </Link>
          </article>
        ))}
      </section>

      <ServicePreviewCatalog
        accent="red"
        eyebrow="Mẫu cấu hình tham khảo"
        title="Các giải pháp pin tiêu biểu"
        description="Dưới đây là những cấu hình khách hỏi nhiều. Minh Hồng sẽ vẫn cân lại cell, mạch và mức tải theo đúng thiết bị thực tế trước khi chốt."
        items={batteryPreviewItems}
      />

      <section className="mb-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-[1.9rem] border border-slate-200 bg-white p-6 shadow-[0_22px_70px_-50px_rgba(15,23,42,0.32)]"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-primary">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d={feature.iconPath}
                />
              </svg>
            </div>
            <h2 className="mt-5 font-body text-lg font-semibold text-slate-900">{feature.title}</h2>
            <p className="mt-2 font-body text-sm leading-7 text-slate-600">{feature.description}</p>
          </article>
        ))}
      </section>

      <ServiceGuidanceSection
        accent="red"
        faqs={serviceFaqs}
        priceFactors={priceFactors}
        quoteHref="/?service=DONG_PIN&source=service-dong-pin-guidance#quote"
        serviceName="Đóng pin Lithium"
        steps={guidanceSteps}
      />

      <ServiceLocalTrustSection
        accent="red"
        cases={localTrustCases}
        prepareItems={prepareItems}
        quoteHref="/?service=DONG_PIN&source=service-dong-pin-local-trust#quote"
        serviceName="đóng pin Lithium"
      />

      <section className="relative overflow-hidden rounded-[2.25rem] bg-slate-900 px-6 py-10 text-white md:px-10 md:py-12">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-primary/12 to-transparent"></div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-[0.92fr_1fr] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-extrabold md:text-4xl">
              Cách Minh Hồng làm dịch vụ đóng pin
            </h2>
            <p className="mt-4 font-body text-base leading-7 text-slate-300 md:text-lg">
              Tập trung vào độ ổn định, khả năng dùng lâu và mức cấu hình đủ hợp lý cho từng
              thiết bị, thay vì đẩy khách vào một bài toán quá tay.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <QuoteLink
                service="DONG_PIN"
                source="service-dong-pin"
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-red-500"
              >
                Gửi nhu cầu đóng pin
              </QuoteLink>
              <Link
                href="/bao-gia"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 font-bold text-white transition-colors hover:bg-white/15"
              >
                Xem bảng giá tham khảo
              </Link>
            </div>
          </div>

          <ul className="space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 font-body text-slate-200">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base leading-7">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>
    </>
  );
}
