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
  const avatarUrl = profile?.avatarUrl?.trim();

  return (
    <section className="pt-8 pb-12 sm:pt-14 sm:pb-16">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-center justify-between gap-8 md:gap-12">
        {/* 左側：個人標題、簡介與行動按鈕 */}
        <div className="space-y-6 flex-1 text-center md:text-left">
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
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed whitespace-pre-line mx-auto md:mx-0">
              {bio}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed mx-auto md:mx-0">
              目前資料庫尚未設定個人簡介，請登入管理後台新增內容。
            </p>
          )}

          {/* 行動按鈕列（由後台資料庫動態維護） */}
          {heroButtons.length > 0 && (
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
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
                      target={
                        btn.url.startsWith("mailto:") ? undefined : "_blank"
                      }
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
                  <Link
                    key={btn.id}
                    href={btn.url || "/"}
                    className={className}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* 右側：個人形象照片（從資料庫讀取後台上傳的 avatarUrl） */}
        {avatarUrl && (
          <div className="flex-shrink-0 relative group">
            <div className="w-52 h-64 sm:w-64 sm:h-80 rounded-3xl overflow-hidden border-2 border-border/80 bg-surface shadow-xl relative transition-transform duration-500 group-hover:scale-[1.02]">
              <img
                src={avatarUrl}
                alt={name || "個人形象照"}
                className="w-full h-full object-cover object-top"
                loading="eager"
              />
            </div>
            {/* 柔和環境光暈 */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-accent/20 to-emerald-500/20 rounded-3xl blur-2xl -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        )}
      </div>
    </section>
  );
}
