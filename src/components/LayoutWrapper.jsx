"use client";

import { usePathname } from "next/navigation";
import Header from "@/app/home/Header/page";
import Footer from "@/app/home/Footer/page";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const isStandalonePage =
    pathname.startsWith("/admin") || pathname.startsWith("/scholarship-test");

  if (isStandalonePage) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
