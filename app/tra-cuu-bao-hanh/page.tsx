import JsonLd from "@/components/seo/JsonLd";
import { buildMarketingMetadata } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
import WarrantyLookupClient from "./WarrantyLookupClient";

export const metadata = buildMarketingMetadata({
  title: "Tra Cứu Bảo Hành",
  description:
    "Tra cứu nhanh trạng thái bảo hành Minh Hồng bằng số điện thoại, không cần đăng nhập hay nhớ mã phiếu.",
  path: "/tra-cuu-bao-hanh",
});

export default function WarrantyLookupPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Tra cứu bảo hành", path: "/tra-cuu-bao-hanh" },
        ])}
      />
      <WarrantyLookupClient />
    </>
  );
}
