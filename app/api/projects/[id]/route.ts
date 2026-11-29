import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { dataService } from "@/db";
import { isAdminRequestAuthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const project = await dataService.getProjectById(params.id);
    if (!project) {
      return NextResponse.json({ error: "找不到該專案" }, { status: 404 });
    }
    return NextResponse.json({ data: project });
  } catch (error: any) {
    console.error("取得專案失敗:", error);
    return NextResponse.json(
      { error: error?.message || "取得專案失敗" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!(await isAdminRequestAuthorized(request))) {
      return NextResponse.json({ error: "未授權的操作" }, { status: 401 });
    }
    const body = await request.json();
    const saved = await dataService.saveProject({
      ...body,
      id: params.id,
    });
    revalidatePath("/", "layout");
    return NextResponse.json({ data: saved });
  } catch (error: any) {
    console.error("更新專案失敗:", error);
    return NextResponse.json(
      { error: error?.message || "更新專案失敗" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!(await isAdminRequestAuthorized(request))) {
      return NextResponse.json({ error: "未授權的操作" }, { status: 401 });
    }
    const success = await dataService.deleteProject(params.id);
    if (!success) {
      return NextResponse.json({ error: "找不到該專案以供刪除" }, { status: 404 });
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("刪除專案失敗:", error);
    return NextResponse.json(
      { error: error?.message || "刪除專案失敗" },
      { status: 500 }
    );
  }
}
