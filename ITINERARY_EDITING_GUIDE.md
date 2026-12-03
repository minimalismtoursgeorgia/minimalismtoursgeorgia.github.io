# Tour Itinerary Documents — Editing & Customization Guide

All tour itineraries and downloadable PDFs on **Minimalism Tours Georgia** (`minimalismtoursgeorgia.github.io`) are wired for both **instant browser customization** and **permanent source-code updates**.

---

## 1. Quick On-the-Fly Adjustments (Directly in Browser — Zero Code)

Every tour has an interactive printable & editable sheet at:
- `https://minimalismtoursgeorgia.github.io/itinerary/<slug>/`
- Or jump straight into Edit Mode via `?edit=1`:
  - **8-Day Mestia & Svaneti Winter Tour:** `/itinerary/mestia-svaneti-winter-adventure/?edit=1`
  - **Snowshoe Tour in Georgia:** `/itinerary/snowshoe-tour-in-georgia/?edit=1`
  - **7-Day Svaneti Ski Touring Week:** `/itinerary/svaneti-ski-touring-expedition/?edit=1`

### How to adjust for a specific inquiry or season:
1. Click **Customize / Edit Text** (`✏️`) in the top bar.
2. Click any highlighted text (title, duration, departure city, lodging, pricing note, day-by-day plan, inclusions, or custom notes) and edit inline.
3. Use **`+ Add Day`** or **`− Remove Last Day`** if adjusting trip length (e.g., 5 days or 10 days).
4. Click **Print / Save as PDF** (`🖨️`) and select **Save as PDF** — all editing outlines and toolbars disappear automatically in A4 print view.
5. Click **`↺ Reset Default`** anytime to restore the clean universal template.

---

## 2. Permanent Website & Official PDF Updates

All permanent tour text lives in a single source of truth:
- **English & Core Data:** `src/data/tours.ts`
- **Translations:** `src/data/i18n-pl.ts`, `src/data/i18n-uk.ts`, `src/data/i18n-he.ts`, and `src/components/WinterCanvas.astro` (`ka` / 5-language winter overview)

After editing `src/data/tours.ts`, regenerate the static site and the downloadable PDFs in `public/docs/` with one command:

```bash
npm run build:with-pdfs
```

Then commit and push `main` — GitHub Actions automatically deploys both the updated pages and `public/docs/*.pdf` to `minimalismtoursgeorgia.github.io`.
