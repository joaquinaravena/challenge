import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/supabase/client/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    try {
      // Exchange the code for a session
      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error("Error exchanging code for session:", error);
        return NextResponse.redirect(
          new URL(`/?error=${encodeURIComponent(error.message)}`, request.url)
        );
      }

      // Successful authentication, redirect to the intended page
      return NextResponse.redirect(new URL(next, request.url));
    } catch (error) {
      console.error("Error in auth callback:", error);
      return NextResponse.redirect(
        new URL(
          `/?error=${encodeURIComponent("Authentication failed")}`,
          request.url
        )
      );
    }
  }

  // No code provided, redirect to home
  return NextResponse.redirect(new URL("/", request.url));
}
