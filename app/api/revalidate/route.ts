import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const secret =
    request.headers.get("x-webflow-secret") ?? url.searchParams.get("secret");

  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("cms", "max");
  revalidatePath("/", "layout");
  revalidatePath("/gallery", "layout");
  revalidatePath("/updates", "layout");

  return NextResponse.json({ revalidated: true });
}
