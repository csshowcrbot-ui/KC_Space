import { dataService } from "@/db";
import { HeroSection } from "@/components/home/HeroSection";
import { NowStatus } from "@/components/home/NowStatus";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { RecentWritings } from "@/components/home/RecentWritings";
import { NewsletterBox } from "@/components/shared/NewsletterBox";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  // 全面從資料庫中存取內容
  const [articles, projects, profile, heroButtons] = await Promise.all([
    dataService.getArticles(),
    dataService.getProjects(),
    dataService.getProfile(),
    dataService.getHeroButtons(),
  ]);

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* 1. 首頁 Hero 區塊 */}
      <HeroSection profile={profile} heroButtons={heroButtons} />

      {/* 2. 現況速覽 (Now Status) */}
      <NowStatus statusText={profile.nowStatus} updateSeason={profile.nowUpdateSeason} />

      {/* 3. 精選專案成果 (Featured Work) */}
      <FeaturedProjects projects={projects} />

      {/* 4. 最新深度文章 (Recent Writings) */}
      <RecentWritings articles={articles} />

      {/* 5. 電子報訂閱區塊 */}
      <div className="pt-6">
        <NewsletterBox />
      </div>
    </div>
  );
}
