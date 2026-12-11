<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Content pages are listed once in `src/lib/pages.ts`; header, footer, home tiles and prev/next read it. Why: adding a page means one entry plus one route file.
- Document text lives in `src/content/sectionNN.ts`, one file per public section, imported only by its content route; retain editorial audience metadata and source links instead of importing linked working drafts. Why: preserves approved wording and prevents hidden or unfinished material from entering the public bundle.
- Content routes render through `src/components/site/DocPage.tsx` and set head() with `pageHead` from `src/lib/seo.ts`. Why: one layout and one metadata shape for every chapter.
- The site uses one token theme; bands stay on the dark ground and `.paper-surface` (also `.book-paper`) marks a framed sheet that overrides the tokens for ink-on-paper, never a full-width band; components use semantic tokens only. Why: every page shares the home screen's ground-and-card palette.
- Paintings render through `HangingScroll` cut to one of the round shapes in its `shape` prop (circle, upright oval, capsule; `ReferencePanel` picks one per layout) with a single hairline outline and no mount, at one width; text uses `BookFrame` (the home painting scroll was removed at the user's request; do not re-add it). Why: the user asked for varied but harmonious round shapes, not ornate frames.

- ReferencePanel supplies center, horizontal-crossing and vertical-column compositions for home and chapter covers. Why: shared composition axes reproduce the supplied reference boards without duplicating page positioning.
- Adapt uploaded compiled websites into native shared presentation components; never execute their bundled app or import their routes, demo state, or business data. Why: reuse the visual theme without replacing approved content or the existing router.
- ThemeHome and ChapterShelf derive all reading links and chapter labels from sitePages. Why: the imported book-card compositions must retain the existing public reading order.
- WordColumn renders stacked labels as whitespace-delimited upright spans, while long descriptions use normal horizontal paragraphs. Why: vertical compositions stay readable without clipped or rotated Vietnamese words.
- Display headings use the uploaded sample site's display font (`PHH Display`) with the bundled Vietnamese-capable variable serif as fallback, and body text uses the bundled geometric sans (`Lexend Variable`) seen in the sample screens; reserve the imported calligraphy font for CJK decoration. Why: the user wants the sample site's typography kept as-is.
- Every band aligns to one content column: `.site-container` (home, header, footer), `.doc-container` (chapter pages) and the `--edge` offset for full-width panels; text boxes share the `.frame-box` ruled frame and repeated cards keep one size. Why: the user rejected misaligned blocks and mismatched frames.
- Custom CSS reads raw theme variables (`var(--primary)`), not the `--color-*` aliases. Why: the aliases resolve at the root and ignore `.paper-surface` overrides.
- Chapter text is laid out by `toBlocks` in `src/lib/docBlocks.ts` (pure classification of source paragraphs, each leaf keeps its `raw` string) and drawn by `DocBlocks`; content files stay plain paragraph lists. Why: richer layout without rewriting or dropping approved wording, checked by a test.
- Reference documents live in `src/content/reference/<slug>.ts` as structured blocks (headings, runs, lists, tables), are listed in `src/content/reference/index.ts`, load lazily in the `/tai-lieu/$slug` loader and render through `RefDocView`; the Tài liệu index links a title to its page with `page`, or to the source document with `url`. Why: long source documents with tables stay out of the shared bundle and keep the source structure word for word.
- Numbered headings inside reference pages use the body face (`--font-sans`), not the display face. Why: the display face draws digits as unreadable ornaments.
- The home opening screen (`ThemeHome`) is a title column plus one grid of six equal chapter cards inside `.site-container`; `ChapterShelf` keeps the hanging/rising books and is the one place repeated cards differ in position; the header is a transparent in-flow bar with slash-separated links. Why: the user rejected the overlapping, offset opening cards as misaligned.
- Reference pages get their group links and folder tabs from the grouped list built in the `/tai-lieu/$slug` loader; `RefDocView` only adds presentation classes (entry, article number, two-column list) and never rewrites block text. Why: tabs follow `referenceDocs` order and source wording stays word for word.
- Chính Giác Cung lives under `/chinh-giac-cung` (layout route with tabs and the account strip, one child route per activity); its link sits after `sitePages` in the header because it is an activity area, not a chapter. Why: chapters keep one reading order.
- Temple rules and catalogue are pure code in `src/lib/temple.ts` and `src/content/temple/data.ts`; fortune slips (`src/content/temple/fortunes.ts`) are imported only by `src/lib/temple.server.ts`. Why: slip tasks must not reach the browser before a slip is drawn.
- Every temple write goes through a server function in `src/lib/temple.functions.ts` that draws or prices on the server and then calls a service-role-only `temple_apply_*` SQL function; players have read-only access to their own rows. Why: turns, weekly limits and balances are enforced atomically and cannot be changed from the browser.
- Auth state comes from the single `AuthProvider` in `src/hooks/use-auth.tsx`; temple pages stay public and show a sign-in prompt, and the QTV page is checked by role on the server. Why: one listener, no redirect loops on SSR.
- Mật Vọng uses `/mat-vong` children, QTV-controlled membership, server-only case chapters and service-only `mv_action` transactions. Why: source clues, authors, prices, limits and rewards must not be controlled or exposed by the browser.
