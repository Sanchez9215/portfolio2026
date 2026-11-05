import { redirect } from "next/navigation";

// Master prototype entry — opens on Software Overview; the shared Sidebar links
// every final screen (DHM, Software, All Requests) from there.
export default function XopsMasterPage() {
  redirect("/work/software-observability/xops-overview");
}
