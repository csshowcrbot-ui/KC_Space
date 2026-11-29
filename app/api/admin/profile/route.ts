import { NextRequest, NextResponse } from "next/server";
import { dataService } from "@/db";
import { isAdminRequestAuthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [profile, socialLinks] = await Promise.all([
      dataService.getProfile(),
      dataService.getSocialLinks(),
    ]);
    return NextResponse.json({
      data: {
        ...profile,
        socialLinks,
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
    const { socialLinks, ...profileFields } = body;

    const updatedProfile = await dataService.updateProfile(profileFields);
    const savedLinks = Array.isArray(socialLinks)
      ? await dataService.saveSocialLinks(socialLinks)
      : await dataService.getSocialLinks();

    return NextResponse.json({
      data: {
        ...updatedProfile,
        socialLinks: savedLinks,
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
