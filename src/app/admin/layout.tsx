import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Photo manager | Al Saif",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#f4f6f5] font-sans text-[#1d2320]">{children}</body>
    </html>
  );
}
