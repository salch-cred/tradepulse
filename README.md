# Flevyo — World trade explorer

Open `index.html` in a modern browser. No install, keys, hosting or payment. Drag the globe to rotate it or switch to 2D. The animated arc is an illustrative connection, not a vessel position. Keep the JavaScript files alongside the HTML. The NGA World Port Index directory and World Bank economic data are embedded snapshots. Use tools/refresh_ports.py and tools/refresh_markets.py to rebuild them. Frankfurter supplies dated reference rates for supported currencies; rates may be cached. Enabling weather sends route endpoint coordinates and hub coordinates to Open-Meteo every 15 minutes, not your listings. Unknown ports use a country reference point. See https://open-meteo.com/en/terms before commercial use. MIT licensed.

## Vessel AIS

`traffic.html` displays filtered Fintraffic / Digitraffic marine reports (CC BY 4.0) on Leaflet and OpenStreetMap. Regional coverage only. Never use for navigation. No extrapolation.

## Photography

The 12 illustrative shipping photographs are from Pexels, not specific route locations. Each numeric WebP filename is the photo ID at `https://www.pexels.com/photo/ID/`.  [Pexels license](https://www.pexels.com/license/) applies instead of MIT. The moving ship is isolated from Pexels photo 1554646. Italiana and Manrope use the included OFL licenses. Hugeicons Free 4.5.2 icons are distributed under the included MIT notice.

## Quotes and shipments

Open `explorer.html#jobs`. Select a route before creating a quote. Enter whole-shipment charges and direct costs in one currency, to two decimals. Gross margin excludes unentered expenses. The customer PDF omits internal costs, contacts and notes. Job stages are manual. Export jobs separately: the unencrypted file includes contacts and costs, so keep it private. Browser storage is not a multi-user database. Test with `uv run --with playwright --with pymupdf python tools/test_jobs.py`.

## Cost and payment review

In Quotes & jobs select Review. Enter actual costs (blank = pending), a supplier invoice reference, customer due date in UTC and cumulative receipts. The review compares the current quote with actual costs. A repeated invoice reference across jobs is a warning, not proof of double billing. Review details are in private job backups, not customer quote PDFs. Reminder drafts are never sent automatically. Run `uv run --with playwright python tools/test_review.py`.

## Port calls

Open `explorer.html#calls` to plan up to 500 calls in UTC. Names are manually entered; use consistent port and berth labels for overlap detection. Departed calls release the slot. Overdue indicators use your device clock, not AIS. Export a separate port plan before switching devices. This is not a booking or dispatch system.

## Shipment worksheet

Keep `desk.js` beside `index.html`. Enter two quotes, marking included charges as zero. Unknown charges block comparison. Check the last free date against the carrier contract before estimating flat-rate calendar-day costs. Use Print / PDF for a record. Clear the worksheet between shipments; one worksheet per country pair and currency stays in browser storage, outside JSON backups.

## Student maintenance

No server, paid feeds or scheduled jobs are needed. Leave weather off for offline use. Test changes locally with Chrome installed: `uv run --with playwright python test_desk.py`. Check the public site after pushing main. Never commit private quotes. Review hosting and weather terms before commercial use.

## Try a real trade question

Can a supplier quote meet a buyer's budget after shipping? Select a port, inspect a sample request and compare a supplier price against the buyer's ceiling. Try a higher freight quote to see whether the deal still works. Keep units, currency and delivery terms consistent. Include only expenses not already covered by the supplier quote.

Add a request or offer of your own. Export JSON to back up your work before changing browser, moving the file or clearing storage. Local file storage varies by browser. Review exported files before sharing; they may include private quotes. Use only authorized, non-sensitive information.

## What the map means

This is a local opportunity board, not an AIS feed, customs database or public marketplace. Routes illustrate corridors, not navigation tracks. Samples are fictional. A match is a lead, not verification of a company, stock, price or contract. Confirm freight, taxes, insurance, permits and payment terms independently.

## First zero-cost pilot

Ask one importer and two exporters for permission to compare anonymized quotes for one product on one route. Record the quote dates, grade and Incoterms separately. Ask each participant whether the comparison changed their decision. Do not publish prices or contact details without consent.