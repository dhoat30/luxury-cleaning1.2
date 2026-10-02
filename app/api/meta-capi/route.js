import { NextResponse } from "next/server";

// HubSpot handles server-side lead syncing. Keep this endpoint inert so
// older browser sessions cannot continue forwarding lead events to Meta.
export async function POST() {
  return NextResponse.json({
    success: false,
    message: "Website Meta CAPI disabled; server-side leads are synced by HubSpot",
  });
}
