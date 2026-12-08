# Academic library backend

The existing Sites R2 bucket (`BUCKET`) still holds original bytes. D1 (`DB`) holds structured metadata, the current revision pointer, publication state, and bilingual announcements. No deployment step moves or overwrites the old objects under `published/`.

- The owner account manages uploads, descriptions, course/group labels, replacements, visibility, and bilingual announcements at `/admin`.
- The resource URL `/files/:id` is stable when the original is replaced. Prior originals remain owner-only in the resource’s Version history. Unpublishing blocks the resource URL and previews; publishing again restores the same URL.
- Old uploads remain readable. **Sync older uploads** registers them in the catalog without modifying or copying their bytes; it is safe to rerun. D1 entries take precedence, including unpublished entries.
- The current 25 MiB upload ceiling remains in force. A submission token prevents repeat attempts using the same token from creating new resources. A stale editor must reload before saving over a changed resource.
- Site access stays private. WhatsApp and Discord are separate integration phases; neither is connected by this release. Clients must not reuse the browser-only owner endpoints as bot webhooks.
- The additive Drizzle migration is in `drizzle/`. In a disposable development setup, apply it before testing new owner workflows. Run `node --test tests/*.test.mjs` for SQLite-backed route tests with a disposable object store.
- Save both D1 records and R2 bytes before changing storage. A code-only restore does not restore either data store. Do not roll back to a release from before the D1 catalog if unpublished legacy files must stay hidden, since an older Worker cannot honor that visibility state.
