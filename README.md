# Reef Zlements ICP for Home Assistant

Brings your [Reef Zlements](https://icp.reef-zlements.com) ICP-OES test results into Home Assistant: the latest value of
every element with its target range and the site's green / amber / red health bar, the change since your previous test,
and your **full test history** so you can see trends back to your first test. Includes its own dashboard card.

![Overview](docs/overview.png)

| Click an element for its trend | On a phone |
| --- | --- |
| ![Detail](docs/detail.png) | ![Phone](docs/phone.png) |

> **Unofficial.** Reef Zlements has no public API, so this integration logs in like a browser and reads the results
> pages. It is not affiliated with Reef Zlements, and if the site changes its layout it may stop working until updated.

## Requirements
- Home Assistant 2024.12 or newer, with the Marketplace (2026.11+) or [HACS](https://hacs.xyz) (older versions)
- An account on icp.reef-zlements.com with at least one completed (analysed) test

## Install
This integration is installed from its GitHub repository (it is not in the default catalogue).

**Home Assistant 2026.11 or newer - Marketplace** (the Marketplace replaced HACS in 2026.11)
1. **Settings > Marketplace**, then **Add from link** (top right).
2. Enter `https://github.com/kevin-willoughby/reef-zlements-icp-ha` (or `kevin-willoughby/reef-zlements-icp-ha`) and choose **Add**.
   Adding a custom repository asks you to connect the Marketplace to your GitHub account the first time.
3. Open **Reef Zlements ICP** and choose **Install**. Restart Home Assistant if it asks (a repair prompt can do it for you).
4. Continue at *Set up* below.

**Older Home Assistant - HACS**
1. HACS > three-dot menu > **Custom repositories**; add the URL above with category **Integration**.
2. Download **Reef Zlements ICP**, then restart Home Assistant.

**Set up**
- **Settings > Devices & services > Add integration > Reef Zlements ICP**, and enter the email and password you use on
  icp.reef-zlements.com.
- Hard-refresh your browser once (Ctrl/Cmd + Shift + R) so the dashboard card loads.

**Updating:** updates appear under Settings > Updates (custom repositories are checked about every 48 hours; you can also open the
repository's page in the Marketplace/HACS and update from there). Integration updates need a Home Assistant restart.

**First run:** your newest test appears immediately. Older tests are fetched in the background, about 2 seconds each, so
a 25-test history takes about a minute. The **Last test** sensor shows `history_backfill_remaining` while it runs.

## What you get
Everything below is created for each tank, grouped under a device called **ICP &lt;tank name&gt;**.

| Entity | What it is |
| --- | --- |
| `sensor.icp_<tank>_<element>` | One sensor per element (alkalinity, pH, calcium, magnesium, trace elements, nutrients...). State = latest value, unit set. |
| `sensor.icp_<tank>_last_test` | Date of the latest test. Attributes: barcode, tests loaded, backfill remaining. |
| `button.reef_zlements_icp_refresh_results` | Checks the site for new results (see [Refreshing](#refreshing)). |

Entity ids depend on your tank name and on any area prefix Home Assistant adds (for example `sensor.extension_icp_kev_reef_alkalinity`
if the device is in an area called Extension). Look yours up under Settings > Devices & services.

**Element sensor attributes:** `set_point` (text), `set_point_min`, `set_point_max`, `desired_level`, `desired_value`,
`previous_value`, `previous_test_date`, `health_position_pct`, `below_detection_limit`, `group`, `symbol`, `test_date`,
`barcode`, `tank`, `history_statistic_id`, `last_checked`.

**Good to know**
- A result of `< LOD` (below the detection limit) is reported as `0` with `below_detection_limit: true`.
- The **Pollutants** group (lead, mercury, tungsten...) is created but **disabled by default**. Enable the ones you want
  under the device's "disabled entities".
- The sensors deliberately have no `state_class`: the history lives in separate statistics (one row per real test) so the
  recorder cannot add a row every day with the same value.

## Refreshing
Tests are run about once a month, so there is **no automatic polling**. The site is only contacted on first setup and when you
press **Refresh** - the button in the card header, or `button.reef_zlements_icp_refresh_results` anywhere in Home Assistant.
The card shows when the site was last checked. A finished test never changes, so each one is fetched once and cached.

Example: check for new results every Monday morning, and get a notification when a new test appears.

```yaml
automation:
  - alias: ICP - check for new results weekly
    triggers:
      - trigger: time
        at: "09:00:00"
    conditions:
      - condition: time
        weekday: [mon]
    actions:
      - action: button.press
        target:
          entity_id: button.reef_zlements_icp_refresh_results

  - alias: ICP - new test arrived
    triggers:
      - trigger: state
        entity_id: sensor.icp_my_reef_last_test      # your Last test sensor
    conditions:
      - condition: template
        value_template: "{{ trigger.from_state.state not in ['unknown', 'unavailable'] }}"
    actions:
      - action: notify.notify                          # your notify service
        data:
          title: New ICP results
          message: "Results from {{ states('sensor.icp_my_reef_last_test') }} are in."
```

Example: alert when alkalinity is outside its target range after a new test.

```yaml
automation:
  - alias: ICP - alkalinity out of range
    triggers:
      - trigger: state
        entity_id: sensor.icp_my_reef_alkalinity       # your alkalinity sensor
    conditions:
      - condition: template
        value_template: >
          {% set e = 'sensor.icp_my_reef_alkalinity' %}
          {% set v = states(e) | float(none) %}
          {{ v is not none and (v < state_attr(e, 'set_point_min') or v > state_attr(e, 'set_point_max')) }}
    actions:
      - action: notify.notify
        data:
          message: "Alkalinity is {{ states('sensor.icp_my_reef_alkalinity') }}, outside {{ state_attr('sensor.icp_my_reef_alkalinity', 'set_point') }}"
```

## Dashboard card
The integration ships its own card and loads it automatically - there is nothing to install or add as a resource.

```yaml
type: custom:reef-zlements-icp-card
```

| Option | Default | Meaning |
| --- | --- | --- |
| `title` | `ICP` | Heading text (the tank name is added). |
| `tank` | first tank | Which tank to show first, if you have several. Tabs switch between tanks. |

What the card shows:
- Elements grouped as on the site (Base, Macro, Trace, Nutrients, Pollutants), with the site's own green / amber / red bar and the
  target range. The **N outside** chip filters to elements outside their range.
- On wide screens the columns are Element, Result, Previous, Change, Target, Health. On a phone each element stacks over a few lines.
- Click an element for its previous test, a line graph of every past result with the target range shaded
  (6 months / 1 year / all), and a table of past tests.

### Example dashboards
The card is responsive, so give it the full width. Easiest is a **panel** view (one card, edge to edge). Open your dashboard,
three-dot menu > **Edit dashboard** > three-dot menu > **Raw configuration editor**, and paste one of these.

**A. Full-width dashboard with just the ICP card (recommended)**

```yaml
title: Reef ICP
views:
  - title: ICP
    path: icp
    panel: true
    cards:
      - type: custom:reef-zlements-icp-card
```

**B. As one card among others (sections view)**

```yaml
title: Reef
views:
  - title: Reef
    path: reef
    type: sections
    max_columns: 4
    sections:
      - type: grid
        column_span: 4
        cards:
          - type: custom:reef-zlements-icp-card
            title: ICP
      - type: grid
        column_span: 2
        cards:
          - type: tile
            entity: sensor.icp_my_reef_alkalinity
          - type: tile
            entity: sensor.icp_my_reef_calcium
```

**C. Two tanks, each on its own view**

```yaml
title: Reef ICP
views:
  - title: Main tank
    path: main
    panel: true
    cards:
      - type: custom:reef-zlements-icp-card
        tank: Main Reef
  - title: Frag tank
    path: frag
    panel: true
    cards:
      - type: custom:reef-zlements-icp-card
        tank: Frag Tank
```

**D. Trend chart of one element with the built-in statistics card**

The card's own detail view already does this, but you can also chart history with Home Assistant's standard card. The history is stored
as external statistics; find the id in **Developer tools > States**, open an element sensor and copy its `history_statistic_id`
attribute (it looks like `reef_zlements_icp:1a2b3c4d_my_reef_alkalinity`).

```yaml
type: statistics-graph
title: Alkalinity
entities:
  - reef_zlements_icp:1a2b3c4d_my_reef_alkalinity
stat_types:
  - mean
period: day
days_to_show: 1200
chart_type: bar
```

## Troubleshooting
| Problem | What to do |
| --- | --- |
| "Custom element doesn't exist: reef-zlements-icp-card" | Restart Home Assistant (the card is registered at startup), then hard-refresh the browser. On the phone app, force-close and reopen it. |
| "Invalid email or password" | Check you can sign in at icp.reef-zlements.com with the same details. If your password changes later, Home Assistant will ask you to re-enter it. |
| "Could not reach icp.reef-zlements.com" | The site may be down or slow; try again later. |
| No results / empty card | You need at least one **completed** test (its barcode becomes clickable on the site). Press **Refresh**. |
| A new test is not showing | There is no automatic polling - press **Refresh** on the card. |
| History graph is short or empty | Wait for the first backfill to finish (see `history_backfill_remaining` on the Last test sensor), or press Refresh to retry a failed backfill. |
| Duplicate rows in the history after upgrading from v1.0 | Update to v1.1 or newer and restart; the old per-sensor statistics are cleared once and rebuilt. |
| A second tank does not appear | Multiple tanks are written for but only tested with one - please open an issue. |

To get debug logs, add this to `configuration.yaml` and restart:

```yaml
logger:
  logs:
    custom_components.reef_zlements_icp: debug
```

## Privacy and limits
- Your email and password are stored in Home Assistant's config entry storage, like other cloud integrations, and are only sent to
  icp.reef-zlements.com.
- Because it reads web pages, a site redesign can break it. Issues and pull requests are welcome.

## Uninstall
Settings > Devices & services > Reef Zlements ICP > three-dot menu > **Delete**, then remove it from the Marketplace/HACS and restart.
Imported history statistics can be removed in Developer tools > Statistics.

## Development
The dashboard card source is in `card/` (Lit + TypeScript). `cd card && npm install && npm run build` rebuilds the bundle into
`custom_components/reef_zlements_icp/www/`; the built file is committed so HACS users need no build step.
