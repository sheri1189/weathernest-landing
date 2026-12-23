import { Download } from "lucide-react";
import { APK_URL } from "@/lib/site";

export function DownloadButton({ size = "md", label = "Download APK" }: { size?: "sm" | "md"; label?: string }) {
  const sizing = size === "sm" ? "px-4 py-2 text-sm" : "px-7 py-4 text-base";
  return (
    <a
      href={APK_URL}
      download
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-sun font-semibold whitespace-nowrap text-night transition-transform hover:-translate-y-0.5 active:translate-y-0 ${sizing}`}
    >
      <Download className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
      {label}
    </a>
  );
}
