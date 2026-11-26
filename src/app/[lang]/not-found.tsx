import Link from "next/link";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

// Rendered inside the [lang] layout, which already sets the language.
// The text is bilingual because not-found pages do not receive route params.
export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-7xl font-extrabold text-leaf">404</p>
      <h1 className="mt-4 text-3xl font-bold">
        Page not found <span className="font-ar text-brand">· الصفحة غير موجودة</span>
      </h1>
      <p className="mt-3 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
      <p className="font-ar mt-1 max-w-md text-muted" dir="rtl">الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/en" className={buttonClass("brand")}>Home</Link>
        <Link href="/ar" className={`${buttonClass("outline")} font-ar`}>الرئيسية</Link>
      </div>
    </Container>
  );
}
