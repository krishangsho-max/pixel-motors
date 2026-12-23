import { DESIGNS, ROUND, visitorId, counts, json } from "./_lib.js";

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, {}); }
  const designId = body && body.designId;
  if (!DESIGNS.includes(designId)) return new Response(JSON.stringify({ error: "unknown design" }), { status: 400, headers: { "content-type": "application/json" } });

  let vid = visitorId(request);
  const headers = {};
  if (!vid) {
    vid = crypto.randomUUID();
    headers["set-cookie"] = `pm_visitor=${vid}; Path=/; Max-Age=${60*60*24*365}; HttpOnly; Secure; SameSite=Lax`;
  }
  await env.DB.prepare(
    `INSERT INTO votes (visitor_id, round, design_id, updated_at) VALUES (?, ?, ?, datetime('now'))
     ON CONFLICT(visitor_id, round) DO UPDATE SET design_id = excluded.design_id, updated_at = excluded.updated_at`
  ).bind(vid, ROUND, designId).run();

  return json({ counts: await counts(env), yourPick: designId }, headers);
}
