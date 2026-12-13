"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useRegistrationDialog } from "./GlobalRegistrationDialog";

export default function AutoRegistrationPopup() {
  const pathname = usePathname();
  const { openDialog } = useRegistrationDialog();

  useEffect(() => {
    if (
      pathname === "/" ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/scholarship-test")
    ) {
      return;
    }

    // Check if user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem("registrationPopupShown");

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        openDialog(); // Open without pre-selected course
        sessionStorage.setItem("registrationPopupShown", "true");
      }, 7000); // 7 seconds delay

      return () => clearTimeout(timer);
    }
  }, [openDialog, pathname]);

  return null; // This component doesn't render anything visible
}
