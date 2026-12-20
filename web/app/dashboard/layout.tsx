import { Navigation } from "@/components/navigation";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="dashboard-shell"><a className="skip-link" href="#dashboard-main">Skip to content</a><Navigation dashboard /><main className="dashboard-content stack-32" id="dashboard-main"><p className="caption muted">YOUR MINIMII</p>{children}</main></div>;
}
