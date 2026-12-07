import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Admin login · AI Credit Shop", robots: { index: false } };

export default function LoginPage() {
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden px-4">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="absolute top-1/4 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-teal/15 blur-[120px]" />
      <Suspense>
        <LoginForm configured={isSupabaseConfigured} />
      </Suspense>
    </div>
  );
}
