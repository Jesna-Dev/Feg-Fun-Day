import { addWish, listWishes, publicWish, removeWish } from "../../lib-wishes";

export async function GET() {
  try {
    const list = await listWishes();
    return Response.json(list.map(publicWish), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json([], { headers: { "Cache-Control": "no-store" } });
  }
}

export async function POST(request: Request) {
  let body: { name?: unknown; text?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!name || !text) return Response.json({ error: "Name and wish are required" }, { status: 400 });
  if (name.length > 40 || text.length > 200)
    return Response.json({ error: "Name max 40 chars, wish max 200 chars" }, { status: 400 });

  try {
    const wish = await addWish(name, text);
    return Response.json({ wish: publicWish(wish), token: wish.token }, { status: 201 });
  } catch {
    return Response.json({ error: "Wishes can't be saved right now. Please try again later." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const token = request.headers.get("x-wish-token") ?? "";
  if (!id || !token) return Response.json({ error: "Missing id or token" }, { status: 400 });
  const result = await removeWish(id, token);
  if (result === "missing") return Response.json({ error: "Not found" }, { status: 404 });
  if (result === "forbidden") return Response.json({ error: "Not your wish" }, { status: 403 });
  return Response.json({ ok: true });
}
