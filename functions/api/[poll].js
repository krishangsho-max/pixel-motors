import { counts, yourPick, visitorId, json } from "./_lib.js";
export async function onRequestGet({ request, env, params }) {
  if (params.poll !== "next-design") return json({ error: "unknown poll" });
  return json({ counts: await counts(env), yourPick: await yourPick(env, visitorId(request)) });
}
