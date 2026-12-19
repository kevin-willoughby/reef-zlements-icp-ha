# Reef Zlements ICP for Home Assistant

Brings your [Reef Zlements](https://icp.reef-zlements.com) ICP-OES test results into Home Assistant:
the latest value of every element, its set point and health, and your **full test history as long-term
statistics** so you can chart trends back to your first test.

> **Unofficial.** Reef Zlements has no public API, so this integration logs in like a browser and reads
> the results pages. If the site changes its layout it may break.

## Features
- One sensor per element per tank (alkalinity, pH, calcium, magnesium, trace elements, nutrients, pollutants...)
- Attributes: set point, desired level, health position, test date, barcode, `below_detection_limit`
- `< LOD` (below detection limit) results report `0` with `below_detection_limit: true`
- "Last test" date sensor, including how many tests are loaded / still backfilling
- Full history imported as long-term statistics (one row per real test; use the card or a statistics graph card with the
  `history_statistic_id` attribute)
- Pollutant sensors are disabled by default (enable them in the entity list if wanted)
- **No automatic polling.** A test is run about once a month, so the site is only contacted on first setup and when you
  press **Refresh** (a button on the card, also available as `button.reef_zlements_icp_refresh_results` for automations,
  e.g. a weekly check). Each finished test is fetched once and cached forever.

## Dashboard card (included)
The integration ships its own card and loads it automatically, so there is nothing extra to install:

```yaml
type: custom:reef-zlements-icp-card
# tank: Kev Reef   # only needed if you have several tanks
# title: ICP
```

- Latest results grouped as on the Reef Zlements site (Base, Macro, Trace, Nutrients, Pollutants)
- The site's own green / amber / red health bar for every element, with the target range underneath
- Change since the previous test; an "N outside" chip filters to elements outside their range
- Click an element for its previous test, a line graph of every past result (set-point range shaded,
  6 months / 1 year / all) and a table of past tests

After installing or updating, hard-refresh the browser once so the card loads.

## Install (HACS)
1. HACS > three-dot menu > **Custom repositories**
2. Add `https://github.com/kevin-willoughby/reef-zlements-icp-ha`, category **Integration**
3. Install **Reef Zlements ICP**, restart Home Assistant
4. Settings > Devices & services > **Add integration** > *Reef Zlements ICP*, then enter the email and
   password you use on icp.reef-zlements.com

The first run loads your newest test straight away and backfills older tests in the background
(roughly 2 seconds per test). History appears in the sensor graphs once that finishes.

## Notes
- Your password is stored in Home Assistant's config entry storage, like other cloud integrations.
- Requires Home Assistant 2024.12 or newer.
- **Multiple tanks:** each tank gets its own device, sensors and history, and the card shows a tab per tank. This is written to
  match how the site lists tanks but has only been tested with a single tank - please open an issue if a second tank doesn't show up.
- Card source is in `card/` (`npm install && npm run build` rebuilds the bundle into the integration).
