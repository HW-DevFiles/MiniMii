import type { Metadata } from "next";
import { ClosetDashboard } from "@/components/closet";
export const metadata: Metadata = { title: "Characters" };
export default function Characters() {
  return <><h1>Your personal closet.</h1><p className="muted">Find your familiar face. Try a look. Make it yours in the Mac app.</p><ClosetDashboard /></>;
}
