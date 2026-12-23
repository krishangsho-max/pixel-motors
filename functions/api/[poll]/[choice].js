import { DESIGNS, ROUND, visitorId, counts, yourPick, json } from "../_lib.js";

// One vote per visitor: first vote counts, later votes are ignored.
export async function onRequestPost({ request, env, params }) {
  if (params.poll !== "next-design" || !DESIGNS.includes(params.choice)) {
    return new Response(JSON.stringify({ error: "unknown poll or choice" }),
      { status: 400, headers: { "content-type": "application/json" } });
  }
  let vid = visitorId(request);
  const headers = {};
  if (!vid) {
    vid = crypto.randomUUID();
    headers["set-cookie"] = `pm_visitor=${vid}; Path=/; Max-Age=${60*60*24*365}; HttpOnly; Secure; SameSite=Lax`;
  }
  await env.DB.prepare(
    "INSERT OR IGNORE INTO votes (visitor_id, round, design_id) VALUES (?, ?, ?)"
  ).bind(vid, ROUND, params.choice).run();
  return json({ counts: await counts(env), yourPick: await yourPick(env, vid) }, headers);
}
