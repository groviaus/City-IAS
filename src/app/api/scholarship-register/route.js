import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;
const ALLOWED_CENTRES = new Set(["Aligarh", "Delhi", "Lucknow"]);
const ALLOWED_MEDIA = new Set(["English", "Hindi"]);

/**
 * POST /api/scholarship-register
 * Server-side proxy that keeps SCHOLARSHIP_SHEET_URL private (no NEXT_PUBLIC_ prefix)
 * and forwards validated scholarship test registrations to Google Sheets Apps Script.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const mobile = String(body?.mobile || "").replace(/\D/g, "");
    const email = String(body?.email || "").trim().toLowerCase();
    const testMode = String(body?.testMode || "Offline").trim();
    const testCentre = String(body?.testCentre || "").trim();
    const medium = String(body?.medium || "").trim();
    const referenceId = String(body?.referenceId || "").trim();
    const programme = String(
      body?.programme ||
        "Lukmaan IAS x City IAS Academy — RCA Programme 2028-29"
    ).trim();
    const testDate = String(
      body?.testDate || "10 January 2027 (Sunday)"
    ).trim();
    const submittedAt = String(
      body?.submittedAt || new Date().toISOString()
    ).trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    if (!MOBILE_PATTERN.test(mobile)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid 10-digit Indian mobile number.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!ALLOWED_CENTRES.has(testCentre)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid test centre." },
        { status: 400 }
      );
    }

    if (!ALLOWED_MEDIA.has(medium)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select a valid medium of instruction.",
        },
        { status: 400 }
      );
    }

    const sheetUrl = process.env.SCHOLARSHIP_SHEET_URL;
    if (sheetUrl) {
      const formBody = new URLSearchParams({
        submittedAt,
        referenceId,
        name,
        mobile,
        email,
        testMode,
        testCentre,
        medium,
        programme,
        testDate,
      });

      const sheetRes = await fetch(sheetUrl, {
        method: "POST",
        body: formBody,
        redirect: "follow",
      });

      if (!sheetRes.ok) {
        return NextResponse.json(
          {
            success: false,
            message: "Unable to record registration right now. Please try again.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ success: true, referenceId });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid registration request." },
      { status: 400 }
    );
  }
}
