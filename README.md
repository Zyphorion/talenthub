# TalentHub — Phase 4 done (Supabase wired), one manual step left

## The one thing I could not do for you

I only ever saw a **truncated** version of your Supabase anon/publishable key in a screenshot
(`sb_publishable_TjN8vmOxOP7uFCD...`). I cannot guess or fabricate the missing characters — that's
a real credential, and a wrong key means the app silently fails to connect. So:

1. Open `.env` in this project.
2. Replace `PASTE_YOUR_FULL_ANON_KEY_HERE` with your real, full key from
   Supabase → Settings → API → "Publishable key".
3. The Project URL is already filled in correctly (`https://gnxcusilckurjjwmdpvp.supabase.co`) —
   that one I could reconstruct in full from your project reference, so no action needed there.

Nothing else needs editing. Once the key is in, run:

```bash
npm install
npm run dev
```

## What's actually wired now

- `src/lib/supabase.js` — Supabase client, reads the URL/key from environment variables only.
  Never hardcoded anywhere.
- `.env.example` — template showing the two required variable names, safe to commit.
- `.env` — your real values go here. Already in `.gitignore`, will not be committed.
- `ApplicationFormPage.jsx` — `handleSubmit` now does real work:
  1. Uploads the face photo to the `Photos` bucket.
  2. Uploads the body photo to the `Photos` bucket.
  3. Uploads the video to the `Videos` bucket, if a file was given (skipped if a link was pasted
     instead).
  4. Inserts one row into `applications`, mapping every form field to its matching column.
  5. Shows the existing "Submitting…" state while this runs, shows the existing inline error
     block if anything fails partway through, and only shows the success screen once the insert
     actually succeeds.

**Languages column note:** the `languages` array sent to Supabase combines your checkbox picks
(Amharic, English, etc.) with anything added through the "Others" modal into one flat list. The
literal word "Others" is filtered out before saving — only the real language names you typed are
stored.

**Guardian fields note:** `guardian_name`, `guardian_contact`, and `guardian_consent` are only
sent as real values when `is_minor` is true. Otherwise they're sent as `null`, matching the
schema.

## What I could not verify from here

I don't have network access to Supabase from this environment, and I don't have your real key
even if I did. So this code is correct by inspection and compiles cleanly, but **I have not
confirmed a real submission actually lands in your table.** That verification step is now on you,
same as every other phase:

1. Paste your real key into `.env`.
2. Run the app, fill out the entire form with test data, and submit it.
3. Go to Supabase → Table Editor → `applications` and confirm a new row appears with the right
   data in every column.
4. Go to Storage → `Photos` and `Videos` and confirm the uploaded files are actually there.
5. Only after all four of those check out, treat Phase 4 as done.

If the submit button shows an error instead of the success screen, read the error message in the
form itself first — it's pulled directly from Supabase's real error response, so it'll usually
tell you exactly what's wrong (missing bucket, RLS policy blocking the insert, wrong column name,
etc.) rather than a generic failure.
