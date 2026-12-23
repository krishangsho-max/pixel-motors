export const DESIGNS = ["suv-2050","muscle-2035","city-pickup","limo-2050","night-drive"];
export const ROUND = "round-1";
export function visitorId(request) {
  const cookie = request.headers.get("cookie") || "";
  const m = cookie.match(/(?:^|;\s*)pm_visitor=([A-Za-z0-9-]{16,64})/);
  return m ? m[1] : null;
}
export async function counts(env) {
  const out = {};
  const { results } = await env.DB.prepare(
    "SELECT design_id, COUNT(*) AS n FROM votes WHERE round = ? GROUP BY design_id"
  ).bind(ROUND).all();
  for (const r of results) out[r.design_id] = r.n;
  return out;
}
export async function yourPick(env, vid) {
  if (!vid) return null;
  const row = await env.DB.prepare(
    "SELECT design_id FROM votes WHERE round = ? AND visitor_id = ?"
  ).bind(ROUND, vid).first();
  return row ? row.design_id : null;
}
export function json(data, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extraHeaders },
  });
}
