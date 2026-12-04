import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = {
  _type?: string;
  slug?: { current?: string } | string;
};

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    if (!secret) {
      return new Response("Missing environment variable SANITY_REVALIDATE_SECRET", {
        status: 500,
      });
    }

    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      request,
      secret,
      true,
    );

    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }

    if (body?._type !== "post" && body?._type !== "category") {
      return NextResponse.json({ revalidated: false, ignored: true });
    }

    revalidateTag("post", "max");
    revalidateTag("category", "max");
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/sitemap.xml");

    const slug =
      typeof body.slug === "string" ? body.slug : body.slug?.current;
    if (slug) revalidatePath(`/blog/${slug}`);

    return NextResponse.json({
      revalidated: true,
      type: body._type,
      slug: slug ?? null,
    });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(message, { status: 500 });
  }
}
