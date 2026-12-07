import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminTopBar, AdminTopBarView } from "@/components/admin/AdminTopBar";
import { Toaster } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Admin · AI Credit Shop", robots: { index: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <AdminNav />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<AdminTopBarView email="" />}>
            <AdminTopBar />
          </Suspense>
          <Suspense
            fallback={
              <div className="grid place-items-center py-32 text-white/40">
                <Loader2 className="size-6 animate-spin" />
              </div>
            }
          >
            {children}
          </Suspense>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
