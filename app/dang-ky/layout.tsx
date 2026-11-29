import { buildPrivateMetadata } from "@/lib/site";

export const metadata = buildPrivateMetadata({
  title: "Đăng Ký Tài Khoản",
  description: "Trở thành đối tác và khách hàng thành viên của Minh Hồng để nhận ưu đãi.",
});

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
