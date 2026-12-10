import { isAdmin } from "@/lib/auth";
import { getResolvedFeatureFlags } from "@/lib/feature-flags";
import { readAdminBadgeCounts } from "@/lib/admin-counts";
import { AdminShell } from "./AdminShell";
import "quill/dist/quill.snow.css";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ok = await isAdmin();

  if (!ok) {
    return (
      <div className="min-h-screen bg-background text-foreground">{children}</div>
    );
  }

  const [counts, flags] = await Promise.all([readAdminBadgeCounts(), getResolvedFeatureFlags()]);

  return (
    <AdminShell counts={counts} maintenanceOn={flags.maintenance_mode === true}>
      {children}
    </AdminShell>
  );
}
