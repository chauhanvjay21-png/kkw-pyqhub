# KKW Student Portal (multi-page)

Static pages for GitHub Pages / Render / any static host.

## Files to upload (student)

| File | Page |
|------|------|
| `index.html` | Home — landing, stats, campus events, notice ticker |
| `papers.html` | Full question-paper library |
| `supplementary.html` | Supplementary papers only |
| `members.html` | Our Members |

## Required: redeploy Apps Script

Upload / paste the updated **`code.gs`** into your Google Apps Script project, then:

1. **Deploy → Manage deployments → Edit (pencil)**
2. Version: **New version**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. **Deploy**

This version supports **JSONP** (`?callback=`) so notices / events / members / papers load on GitHub Pages without CORS errors.

## Publish notices (staff)

1. Open **Staff Portal** → **Notices**
2. Add title + message, Status = **Active**
3. Publish
4. Refresh student **Home** — ticker under the nav shows the notice (click opens full text)

Sheet name must be **`notice`** (existing).

## GitHub Pages steps

1. Put these 4 HTML files in the repo root (or `/docs`)
2. Settings → Pages → Deploy from branch
3. Open `https://<user>.github.io/<repo>/`

## Staff + backend (separate)

- `staff.html` — staff portal (host anywhere)
- `code.gs` — Apps Script (must match the web app URL inside the HTML files)

If you create a **new** deployment URL, update `APPS_SCRIPT_URL` in all 4 student HTML files (and staff.html).
