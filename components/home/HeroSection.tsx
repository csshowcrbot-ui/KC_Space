import Link from "next/link";
import { ArrowRight, ExternalLink, Compass } from "lucide-react";
import type { SiteProfileItem, HeroButtonItem } from "@/db/schema";

interface HeroSectionProps {
  profile?: SiteProfileItem | null;
  heroButtons?: HeroButtonItem[];
}

export function HeroSection({ profile, heroButtons = [] }: HeroSectionProps) {
  const name = profile?.name?.trim();
  const title = profile?.title?.trim();
  const bio = profile?.bio?.trim();

  return (
    <section className="pt-8 pb-12 sm:pt-14 sm:pb-16">
      <div className="space-y-6">
        {/* 身分徽章（由資料庫讀取） */}
        {title && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface text-xs font-medium text-muted-foreground shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{title}</span>
          </div>
        )}

        {/* 標題與引言 */}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.2] max-w-2xl">
          {name ? `哈囉，我是 ${name}。` : "KC Space · 數位花園"}
        </h1>

        {bio ? (
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed whitespace-pre-line">
            {bio}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            目前資料庫尚未設定個人簡介，請登入管理後台新增內容。
          </p>
        )}

        {/* 行動按鈕列（由後台資料庫動態維護） */}
        {heroButtons.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {heroButtons.map((btn) => {
              const isExternal =
                btn.url.startsWith("http://") ||
                btn.url.startsWith("https://") ||
                btn.url.startsWith("mailto:");
              const isPrimary = btn.variant === "primary";
              const className = isPrimary
                ? "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent-hover active:scale-[0.98] transition-all shadow-sm group"
                : "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-surface text-foreground font-medium text-sm hover:bg-muted active:scale-[0.98] transition-all group";

              const content = (
                <>
                  {!isPrimary && (
                    <Compass className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span>{btn.label}</span>
                  {isExternal ? (
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  ) : (
                    isPrimary && (
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )
                  )}
                </>
              );

              if (isExternal) {
                return (
                  <a
                    key={btn.id}
                    href={btn.url}
                    target={btn.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      btn.url.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className={className}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link key={btn.id} href={btn.url || "/"} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
