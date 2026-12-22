"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ScholarshipImagePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenChange = (nextOpen) => {
    setOpen(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100%-1.25rem)] max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0c1b33] p-0 shadow-2xl sm:max-w-lg"
      >
        <DialogTitle className="sr-only">
          Lukmaan IAS and City IAS Academy Scholarship Test — 30 Seats Completely Free
        </DialogTitle>
        <DialogDescription className="sr-only">
          Scholarship Test on 17th January 2027 across Aligarh, Delhi, and Lucknow for GS Foundation RCA Programme 2028-29.
        </DialogDescription>

        {/* Compact Top Bar so Close button never covers poster text on mobile */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0c1b33] px-3.5 py-2">
          <span className="truncate text-[11px] font-extrabold uppercase tracking-wider text-[#f7b863] sm:text-xs">
            Scholarship Test · 17 Jan 2027
          </span>
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            aria-label="Close scholarship announcement"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-[#e58d24]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Poster Image (clickable to /scholarship-test) */}
        <Link
          href="/scholarship-test"
          onClick={() => handleOpenChange(false)}
          className="block bg-white focus-visible:outline-3 focus-visible:outline-[#e58d24]"
        >
          <Image
            src="/scholarship-popup-updated.avif"
            alt="Lukmaan IAS in association with City IAS Academy — Residential Coaching for UPSC at Aligarh. 30 seats completely free through Scholarship Test on 10th Jan 2027."
            width={1024}
            height={1024}
            className="mx-auto h-auto max-h-[64dvh] w-full object-contain sm:max-h-[70dvh]"
            priority
          />
        </Link>

        {/* Mobile-friendly Single-Row Action Bar */}
        <div className="flex items-center gap-2 bg-[#0c1b33] p-3 sm:p-3.5">
          <Link
            href="/scholarship-test"
            onClick={() => handleOpenChange(false)}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#e58d24] px-4 py-2.5 text-xs font-extrabold text-[#0c1b33] shadow-md transition-colors hover:bg-[#d17a14] sm:text-sm"
          >
            <span>Register for Scholarship Test</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-white/25 px-3.5 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
