import { buildPrivateMetadata } from "@/lib/site";

export const metadata = buildPrivateMetadata({
  title: "Tài Khoản",
  description: "Theo dõi yêu cầu tư vấn, lịch sử dịch vụ và thông tin tài khoản khách hàng.",
});

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
