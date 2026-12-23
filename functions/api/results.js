import { visitorId, counts, yourPick, json } from "./_lib.js";

export async function onRequestGet({ request, env }) {
  const vid = visitorId(request);
  return json({ counts: await counts(env), yourPick: await yourPick(env, vid) });
}
