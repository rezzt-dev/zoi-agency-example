import type { APIRoute } from "astro";
import { renderMarkSvg } from "@/lib/brand-image";

export const GET: APIRoute = async () =>
  new Response(await renderMarkSvg(64), { headers: { "Content-Type": "image/svg+xml" } });
