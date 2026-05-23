import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Admin Login",
    description: "Restricted area.",
    path: "/admin/login",
    noIndex: true,
  }),
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="container-tight flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-primary-foreground shadow-lg shadow-primary/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Admin sign-in</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Restricted area. Authorised personnel only.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
