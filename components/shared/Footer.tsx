import Link from "next/link";
import { dataService } from "@/db";
import { SocialIcon } from "./Icons";
import type { SocialLinkItem } from "@/db/schema";

export async function Footer() {
  let socialLinks: SocialLinkItem[] = [];
  try {
    socialLinks = await dataService.getSocialLinks();
  } catch {
    socialLinks = [];
  }

  return (
    <footer className="w-full border-t border-border mt-auto py-12 bg-background transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} KC Space. 保持克制，持續思考與輸出。
          </p>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground/75">
            <span>本站建構於 Next.js 14, Tailwind CSS 與 Edge Network.</span>
            <span>·</span>
            <Link href="/admin" className="hover:text-accent transition-colors underline">
              後台維護
            </Link>
          </div>
        </div>

        {/* 社群與聯絡連結（比照關於我之圖示＋文字按鈕樣式，由後台資料庫動態維護） */}
        {socialLinks.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socialLinks.map((link) => {
              const isExternal = !link.url.startsWith("mailto:");
              return (
                <a
                  key={link.id}
                  href={link.url || "#"}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-border bg-surface text-xs font-semibold text-foreground hover:border-accent hover:text-accent transition-colors shadow-xs"
                  aria-label={link.label}
                  title={link.label}
                >
                  <SocialIcon type={link.icon} className="w-3.5 h-3.5 text-accent" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </footer>
  );
}
