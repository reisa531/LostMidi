import { ApiError } from "@/lib/api/client";
import { getMidiByPublicId } from "@/lib/api/midi";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const headers = new Headers({ "Cache-Control": "no-store" });

  try {
    const { entry } = await getMidiByPublicId(id);
    const { search } = new URL(request.url);
    headers.set("Location", `/midis/${encodeURIComponent(entry.slug)}${search}`);
    return new Response(null, { status: 307, headers });
  } catch (error) {
    const missing = error instanceof ApiError && (error.status === 400 || error.status === 404);
    return new Response(null, { status: missing ? 404 : 503, headers });
  }
}
