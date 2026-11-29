import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { dataService } from "@/db";
import { isAdminRequestAuthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [profile, socialLinks, heroButtons, skillGroups] = await Promise.all([
      dataService.getProfile(),
      dataService.getSocialLinks(),
      dataService.getHeroButtons(),
      dataService.getSkillGroups(),
    ]);
    return NextResponse.json({
      data: {
        ...profile,
        socialLinks,
        heroButtons,
        skillGroups,
      },
    });
  } catch (error: any) {
    console.error("取得個人檔案失敗:", error);
    return NextResponse.json(
      { error: error?.message || "取得個人檔案失敗" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdminRequestAuthorized(request))) {
      return NextResponse.json({ error: "未授權的操作" }, { status: 401 });
    }
    const body = await request.json();
    const { socialLinks, heroButtons, skillGroups, ...profileFields } = body;

    const updatedProfile = await dataService.updateProfile(profileFields);
    const savedLinks = Array.isArray(socialLinks)
      ? await dataService.saveSocialLinks(socialLinks)
      : await dataService.getSocialLinks();
    const savedHeroButtons = Array.isArray(heroButtons)
      ? await dataService.saveHeroButtons(heroButtons)
      : await dataService.getHeroButtons();
    const savedSkillGroups = Array.isArray(skillGroups)
      ? await dataService.saveSkillGroups(skillGroups)
      : await dataService.getSkillGroups();

    revalidatePath("/", "layout");

    return NextResponse.json({
      data: {
        ...updatedProfile,
        socialLinks: savedLinks,
        heroButtons: savedHeroButtons,
        skillGroups: savedSkillGroups,
      },
    });
  } catch (error: any) {
    console.error("更新個人檔案失敗:", error);
    return NextResponse.json(
      { error: error?.message || "更新個人檔案失敗" },
      { status: 500 }
    );
  }
}
