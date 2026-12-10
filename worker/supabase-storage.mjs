// Private Supabase Storage adapter used only by the standalone Cloudflare Worker.
export function supabaseStorage(env, fetcher = fetch) {
  const { SUPABASE_STORAGE_URL, SUPABASE_STORAGE_KEY, SUPABASE_STORAGE_BUCKET } = env;
  if (!SUPABASE_STORAGE_URL || !SUPABASE_STORAGE_KEY || !SUPABASE_STORAGE_BUCKET) return undefined;
  const origin = new URL(SUPABASE_STORAGE_URL);
  if (origin.protocol !== "https:" || !/^[a-z0-9]+\.supabase\.co$/.test(origin.host) ||
      origin.href !== origin.origin + "/" || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(SUPABASE_STORAGE_BUCKET)) {
    throw new Error("Invalid private storage configuration.");
  }
  const bucket = encodeURIComponent(SUPABASE_STORAGE_BUCKET);
  function objectKey(key) {
    const parts = key.split("/");
    if (parts.some(p => !/^[a-zA-Z0-9_.-]+$/.test(p) || p === "." || p === "..")) throw new Error("Invalid storage object key.");
    return parts.map(encodeURIComponent).join("/");
  }
  const send = async (path, init = {}, missing = false, probeHead = true) => {
    const headers = new Headers(init.headers);
    headers.set("apikey", SUPABASE_STORAGE_KEY);
    const response = await fetcher(origin.origin + "/storage/v1/object/" + path, { ...init, headers, redirect:"manual" });
    if (missing && response.status === 404) {
      await response.body?.cancel();
      return null;
    }
    if (missing && response.status === 400) {
      // Hosted Storage can wrap missing objects as HTTP 400. HEAD has no
      // error body, so disambiguate with a one-byte authenticated GET.
      if (init.method === "HEAD" && probeHead) {
        const probe = await send(path, {headers:{Range:"bytes=0-0"}}, true, false);
        if (!probe) return null;
        await probe.body?.cancel();
      } else if (init.method !== "HEAD") {
        const error = await response.json().catch(() => null);
        if (error?.code === "NoSuchKey" || error?.error === "NoSuchKey" ||
            (String(error?.statusCode) === "404" && /^object not found[.!]?$/i.test(error?.message ?? ""))) return null;
      }
    }
    if (!response.ok) {
      if (!response.bodyUsed) await response.body?.cancel();
      throw new Error("Private storage request failed: " + response.status);
    }
    return response;
  };
  const structured = body => ({ headers: { "content-type":"application/json" }, body:JSON.stringify(body) });
  const read = key => "authenticated/" + bucket + "/" + objectKey(key);
  return {
    async head(key) {
      const response = await send(read(key), { method:"HEAD" }, true);
      if (!response) return null;
      const length = response.headers.get("content-length");
      const etag = response.headers.get("etag");
      if (!/^\d+$/.test(length ?? "") || !etag) throw new Error("Missing private object metadata.");
      return { size:Number(length), httpEtag:etag };
    },
    async get(key, options) {
      const range = options?.range;
      const start = range?.offset;
      const end = range && start + range.length - 1;
      const response = await send(read(key), range ? { headers:{ Range:`bytes=${start}-${end}` } } : {}, true);
      if (!response) return null;
      if (range && (response.status !== 206 ||
          !response.headers.get("content-range")?.startsWith(`bytes ${start}-${end}/`))) {
        await response.body?.cancel();
        throw new Error("Unexpected private object byte range.");
      }
      return { body:response.body };
    },
    async put(key, file, options) {
      const response = await send(bucket + "/" + objectKey(key), {
        method:"POST", body:file,
        headers:{"content-type":options?.httpMetadata?.contentType || "application/octet-stream","x-upsert":"false"}
      });
      await response.body?.cancel();
    },
    async delete(keys) {
      keys = Array.isArray(keys) ? keys : [keys];
      if (!keys.length) return;
      keys.forEach(objectKey);
      const response = await send(bucket, {method:"DELETE",...structured({prefixes:keys})});
      await response.body?.cancel();
    },
    async list({ prefix = "", limit = 500, cursor } = {}) {
      const folder = prefix.replace(/\/$/, "");
      if (folder) objectKey(folder);
      const offset = cursor ? Number(cursor) : 0;
      const response = await send("list/" + bucket, {method:"POST",...structured({
        prefix:folder, limit, offset, sortBy:{column:"name",order:"asc"}
      })});
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error("Unexpected private object listing.");
      return {
        objects:rows.filter(row => row.id != null).map(row => ({
          key:(folder ? folder + "/" : "") + row.name,
          size:row.metadata?.size, uploaded:row.created_at, customMetadata:row.user_metadata
        })),
        truncated:rows.length === limit, cursor:String(offset + rows.length)
      };
    }
  };
}
