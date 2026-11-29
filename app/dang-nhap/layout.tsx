import { buildPrivateMetadata } from "@/lib/site";

export const metadata = buildPrivateMetadata({
  title: "Đăng Nhập Hệ Thống",
  description: "Đăng nhập tài khoản để quản lý yêu cầu tư vấn, dịch vụ.",
});

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
