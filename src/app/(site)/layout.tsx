import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="grow w-full flex flex-col overflow-x-clip">{children}</main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}