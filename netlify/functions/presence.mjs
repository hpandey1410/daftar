// Live "online now" count. Each open browser checks in every two minutes;
// the count is the number of distinct browsers seen in the last few minutes.
// Every check-in is its own blob key (<time bucket>/<visitor>/<tab>), so simultaneous
// requests never overwrite each other.
import { getStore } from "@netlify/blobs";

const BUCKET_MS = 120_000;
// background tabs may be throttled to one timer a minute, so look back far
// enough that a late check-in does not drop someone who is still listening
const LIVE_BUCKETS = 3;
const VISITOR_ID = /^[a-z0-9-]{16,40}$/i;

async function presence(req) {
  if (req.method !== "POST") return new Response(null, { status: 405 });

  const body = await req.json().catch(() => null);
  const { id, tab } = body ?? {};
  if (![id, tab].every((v) => typeof v === "string" && VISITOR_ID.test(v))) {
    return new Response(null, { status: 400 });
  }

  const store = getStore({ name: "presence", consistency: "strong" });
  const now = Math.floor(Date.now() / BUCKET_MS);
  const isLive = (key) => Number(key.split("/")[0]) > now - LIVE_BUCKETS;

  if (!body.leaving) await store.set(`${now}/${id}/${tab}`, "1");

  const { blobs } = await store.list();
  const stale = blobs.filter(
    ({ key }) =>
      !isLive(key) || (body.leaving && key.endsWith(`/${id}/${tab}`))
  );
  await Promise.all(stale.map(({ key }) => store.delete(key)));

  const dropped = new Set(stale.map(({ key }) => key));
  const online = new Set(
    blobs
      .filter(({ key }) => !dropped.has(key))
      .map(({ key }) => key.split("/")[1])
  );
  // the listing can lag the write above, so always count the caller
  if (!body.leaving) online.add(id);

  return Response.json(
    { online: online.size },
    { headers: { "cache-control": "no-store" } }
  );
}

export default presence;

export const config = { path: "/api/presence" };
