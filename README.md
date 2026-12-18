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
- Full history imported into each sensor's long-term statistics (use the statistics graph card)
- Pollutant sensors are disabled by default (enable them in the entity list if wanted)
- Polls every 6 hours; each finished test is fetched once and cached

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
