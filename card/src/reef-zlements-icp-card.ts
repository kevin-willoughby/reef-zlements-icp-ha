// Lovelace card for the reef_zlements_icp integration.
//
//   type: custom:reef-zlements-icp-card
//   tank: Kev Reef        # optional - only needed if you have several tanks
//   title: ICP            # optional
//
// It finds the integration's element sensors itself (they carry set_point_min / set_point_max / previous_value
// attributes). Click an element for its previous test and a line graph of all past results (from the long-term
// statistics the integration imports).
import { LitElement, html, css, svg, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

interface HassState {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}
interface Hass {
  states: Record<string, HassState | undefined>;
  callWS: <T = any>(msg: Record<string, unknown>) => Promise<T>;
  callService: (domain: string, service: string, data?: Record<string, unknown>) => Promise<unknown>;
}
interface CardConfig {
  type: string;
  tank?: string;
  title?: string;
}

type Status = "ok" | "warn" | "bad" | "low" | "unknown";

interface Elem {
  id: string;
  name: string;
  symbol: string;
  group: string;
  tank: string;
  unit: string;
  value: number | null;
  lod: boolean;
  min: number | null;
  max: number | null;
  desired: number | null;
  setPoint: string;
  prevValue: number | null;
  prevDate: string | null;
  testDate: string;
  barcode: string;
  gradient: string | null; // the site's own green/amber/red bar
  histId: string; // external statistic holding this element's test history
  lastChecked: string | null;
  healthPct: number | null; // pointer position on that bar (0-100)
}

interface Point {
  t: number; // ms
  v: number;
}

const GROUP_ORDER = ["Base Parameters", "Organics", "Macro Elements", "Trace Element", "Nutrients", "Pollutants"];

function statusOf(v: number | null, min: number | null, max: number | null, lod = false): Status {
  if (v === null || min === null || max === null) return "unknown";
  if (v >= min && v <= max) return "ok";
  if (lod && v < min) return "low"; // not detected, but the target is above zero
  const width = max - min || Math.abs(max) || 1;
  const dist = v < min ? min - v : v - max;
  return dist / width <= 0.25 ? "warn" : "bad";
}

// The site's bar, e.g. "90deg, red, red 0%, yellow 20%, green 45%, yellow 80%, red 100%, red".
function safeGradient(g: unknown): string | null {
  return typeof g === "string" && /^[\w\s%.,()#-]+$/.test(g) && g.includes("%") ? g : null;
}

function gradientStatus(gradient: string, pct: number): Status {
  const parts = gradient.split(",").map((x) => x.trim()).filter((x) => x && !/deg$/.test(x));
  const stops = parts.map((p, i) => {
    const m = p.match(/^(\w+)(?:\s+([\d.]+)%)?$/);
    const color = m ? m[1] : "";
    const at = m && m[2] !== undefined ? Number(m[2]) : i === 0 ? 0 : 100;
    return { color, at };
  });
  const status = (c: string): Status => (c === "green" ? "ok" : c === "yellow" ? "warn" : c === "red" ? "bad" : "unknown");
  let before = stops[0], after = stops[stops.length - 1];
  for (const st of stops) if (st.at <= pct) before = st;
  for (let i = stops.length - 1; i >= 0; i--) if (stops[i].at > pct) after = stops[i];
  if (before.at > pct) return status(before.color);
  if (after.at <= pct) return status(after.color);
  return pct - before.at <= after.at - pct ? status(before.color) : status(after.color);
}

// Health status: the site's own bar if we have it (so dot and bar always agree), else the set point range.
function elemStatus(e: Elem): Status {
  if (e.gradient && e.healthPct !== null) return gradientStatus(e.gradient, e.healthPct);
  return statusOf(e.value, e.min, e.max, e.lod);
}

function fmt(v: number | null, digits = 5): string {
  if (v === null || Number.isNaN(v)) return "-";
  return String(parseFloat(v.toPrecision(digits)));
}

function fmtDate(iso: string | number, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }): string {
  const d = typeof iso === "number" ? new Date(iso) : new Date(iso.length <= 10 ? iso + "T12:00:00" : iso);
  return d.toLocaleDateString(undefined, opts);
}

// friendly_name is "<device name> <entity name>", e.g. "ICP Kev Reef Alkalinity"; the device is "ICP <tank>".
function cleanName(friendly: unknown, tank: unknown, id: string): string {
  if (!friendly) return id;
  const f = String(friendly);
  const prefix = `ICP ${tank ?? ""} `;
  return tank && f.startsWith(prefix) ? f.slice(prefix.length) : f;
}

function num(x: unknown): number | null {
  return typeof x === "number" && Number.isFinite(x) ? x : null;
}

@customElement("reef-zlements-icp-card")
export class ReefZlementsIcpCard extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;
  @state() private _tank?: string;
  @state() private _selected?: string; // entity id in detail view
  @state() private _collapsed = new Set<string>(["Pollutants"]);
  @state() private _onlyOut = false;
  @state() private _range: "6m" | "1y" | "all" = "all";
  @state() private _series: Point[] | null = null;
  @state() private _seriesError = "";
  @state() private _hover: number | null = null;
  @state() private _showAll = false;
  @state() private _refreshing = false;
  @state() private _refreshError = "";
  @state() private _hostW = 800;
  private _seriesFor?: string;
  private _ro?: ResizeObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this._ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0].contentRect.width);
      if (w && Math.abs(w - this._hostW) > 8) this._hostW = w;
    });
    this._ro.observe(this);
  }

  disconnectedCallback(): void {
    this._ro?.disconnect();
    super.disconnectedCallback();
  }

  setConfig(config: CardConfig): void {
    this._config = config;
    if (config.tank) this._tank = config.tank;
  }

  getCardSize(): number {
    return 12;
  }

  static getStubConfig(): CardConfig {
    return { type: "custom:reef-zlements-icp-card" };
  }

  // ------------------------------------------------------------- data
  private _elements(): Elem[] {
    const out: Elem[] = [];
    if (!this.hass) return out;
    for (const [id, st] of Object.entries(this.hass.states)) {
      if (!st || !id.startsWith("sensor.")) continue;
      const a = st.attributes;
      if (a.below_detection_limit === undefined || a.set_point === undefined || !a.group) continue;
      const v = st.state === "unknown" || st.state === "unavailable" ? null : Number(st.state);
      out.push({
        id,
        name: cleanName(a.friendly_name, a.tank, id),
        symbol: String(a.symbol ?? ""),
        group: String(a.group),
        tank: String(a.tank ?? ""),
        unit: String(a.unit_of_measurement ?? ""),
        value: v === null || Number.isNaN(v) ? null : v,
        lod: !!a.below_detection_limit,
        min: num(a.set_point_min),
        max: num(a.set_point_max),
        desired: num(a.desired_value),
        setPoint: String(a.set_point ?? ""),
        prevValue: num(a.previous_value),
        prevDate: a.previous_test_date ?? null,
        testDate: String(a.test_date ?? ""),
        barcode: String(a.barcode ?? ""),
        gradient: safeGradient(a.health_gradient),
        histId: String(a.history_statistic_id ?? id),
        lastChecked: a.last_checked ?? null,
        healthPct: num(a.health_position_pct),
      });
    }
    return out;
  }

  private _tanks(all: Elem[]): string[] {
    return [...new Set(all.map((e) => e.tank))].sort();
  }

  // ------------------------------------------------------------- history
  private async _loadSeries(id: string): Promise<void> {
    if (!this.hass || this._seriesFor === id) return;
    this._seriesFor = id;
    this._series = null;
    this._seriesError = "";
    try {
      const res = await this.hass.callWS<Record<string, Array<{ start: number; mean: number | null }>>>({
        type: "recorder/statistics_during_period",
        start_time: "2015-01-01T00:00:00Z",
        statistic_ids: [id],
        period: "day",
        types: ["mean"],
      });
      if (this._seriesFor !== id) return;
      this._series = (res[id] ?? [])
        .filter((r) => r.mean !== null)
        .map((r) => ({ t: r.start, v: r.mean as number }))
        .sort((a, b) => a.t - b.t);
    } catch (err) {
      if (this._seriesFor === id) this._seriesError = String((err as Error)?.message ?? err);
    }
  }

  private _refreshEntity(): string | undefined {
    return Object.values(this.hass?.states ?? {}).find(
      (st) => st && st.entity_id.startsWith("button.") && st.attributes.icp_refresh,
    )?.entity_id;
  }

  private async _refresh(): Promise<void> {
    const id = this._refreshEntity();
    if (!id || !this.hass || this._refreshing) return;
    this._refreshing = true;
    this._refreshError = "";
    try {
      await this.hass.callService("button", "press", { entity_id: id });
      this._seriesFor = undefined; // reload history next time a detail view opens
    } catch (err) {
      this._refreshError = String((err as Error)?.message ?? err);
    } finally {
      this._refreshing = false;
    }
  }

  private _refreshButton(lastChecked: string | null): TemplateResult | typeof nothing {
    if (!this._refreshEntity()) return nothing;
    return html`<button class="refresh" ?disabled=${this._refreshing} @click=${() => this._refresh()}
      title="Check the Reef Zlements site for new results">${this._refreshing ? "Checking…" : "↻ Refresh"}</button>
      ${lastChecked ? html`<span class="sub checked">checked ${fmtDate(lastChecked, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>` : nothing}
      ${this._refreshError ? html`<span class="sub err">${this._refreshError}</span>` : nothing}`;
  }

  private _open(e: Elem): void {
    this._selected = e.id;
    this._hover = null;
    this._showAll = false;
    this._loadSeries(e.histId);
  }

  private _back(): void {
    this._selected = undefined;
    this._seriesFor = undefined;
    this._series = null;
  }

  // ------------------------------------------------------------- render
  protected render(): TemplateResult {
    const all = this._elements();
    if (!this._config || !this.hass) return html``;
    if (!all.length) {
      return html`<ha-card><div class="empty">No Reef Zlements ICP sensors found. Install and set up the
        <b>Reef Zlements ICP</b> integration (v0.1.1 or newer).</div></ha-card>`;
    }
    const tanks = this._tanks(all);
    const tank = this._tank && tanks.includes(this._tank) ? this._tank : tanks[0];
    const elems = all.filter((e) => e.tank === tank);

    if (this._selected) {
      const sel = elems.find((e) => e.id === this._selected);
      if (sel) return html`<ha-card>${this._detail(sel)}</ha-card>`;
    }
    return html`<ha-card>${this._overview(elems, tanks, tank)}</ha-card>`;
  }

  private _overview(elems: Elem[], tanks: string[], tank: string): TemplateResult {
    const statuses = elems.map((e) => elemStatus(e));
    const outside = statuses.filter((s) => s === "warn" || s === "bad" || s === "low").length;
    const inRange = statuses.filter((s) => s === "ok").length;
    const testDate = elems[0]?.testDate;

    const groups = new Map<string, Elem[]>();
    for (const e of elems) {
      if (this._onlyOut) {
        const s = elemStatus(e);
        if (s === "ok" || s === "unknown") continue;
      }
      if (!groups.has(e.group)) groups.set(e.group, []);
      groups.get(e.group)!.push(e);
    }
    const ordered = [...groups.keys()].sort((a, b) => {
      const ia = GROUP_ORDER.indexOf(a), ib = GROUP_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });

    return html`
      <div class="head">
        <div>
          <div class="title">${this._config?.title ?? "ICP"} · ${tank}</div>
          <div class="sub">${testDate ? "Tested " + fmtDate(testDate) : ""}</div>
        </div>
        <div class="chips">
          ${this._refreshButton(elems[0]?.lastChecked ?? null)}
          <span class="chip ok">${inRange} in range</span>
          <button class="chip ${outside ? "warn" : "ok"} ${this._onlyOut ? "on" : ""}"
            @click=${() => (this._onlyOut = !this._onlyOut)}
            title="Show only elements outside their set point range">${outside} outside</button>
        </div>
      </div>
      ${tanks.length > 1
        ? html`<div class="tabs">${tanks.map((t) => html`<button class=${t === tank ? "on" : ""}
            @click=${() => (this._tank = t)}>${t}</button>`)}</div>`
        : nothing}
      <div class="row colhead"><span></span><span class="namehead">Element</span><span class="targetcol">Target</span><span class="barhead">Health</span>
        <span class="valhead">Result</span><span class="prevcol">Previous</span><span class="deltacell">Change</span></div>
      <div class="cols">${ordered.map((g) => {
        const rows = groups.get(g)!.sort((a, b) => a.name.localeCompare(b.name));
        const collapsed = this._collapsed.has(g) && !this._onlyOut;
        return html`
          <div class="group" @click=${() => this._toggle(g)}>
            <span class="chev">${collapsed ? "▸" : "▾"}</span>${g}<span class="count">${rows.length}</span>
          </div>
          ${collapsed ? nothing : rows.map((e) => this._row(e))}`;
      })}</div>
    `;
  }

  private _toggle(g: string): void {
    const next = new Set(this._collapsed);
    next.has(g) ? next.delete(g) : next.add(g);
    this._collapsed = next;
  }

  private _delta(e: Elem): TemplateResult | typeof nothing {
    if (e.value === null || e.prevValue === null) return nothing;
    const d = e.value - e.prevValue;
    if (Math.abs(d) < 1e-9) return html`<span class="delta">=</span>`;
    return html`<span class="delta">${d > 0 ? "▲" : "▼"} ${fmt(Math.abs(d), 3)}</span>`;
  }

  private _bar(e: Elem): TemplateResult | typeof nothing {
    if (e.gradient && e.healthPct !== null) {
      const p = Math.max(0, Math.min(100, e.healthPct));
      return html`<div class="hbar" style="background-image:linear-gradient(${e.gradient})">
        <div class="pin" style="left:${p}%"></div></div>`;
    }
    if (e.min === null || e.max === null || e.value === null) return nothing;
    const width = e.max - e.min || Math.abs(e.max) || 1;
    const lo = e.min - width * 0.6, hi = e.max + width * 0.6;
    const pct = (x: number) => Math.max(0, Math.min(100, ((x - lo) / (hi - lo)) * 100));
    return html`<div class="bar"><div class="band" style="left:${pct(e.min)}%;width:${pct(e.max) - pct(e.min)}%"></div>
      <div class="mark ${elemStatus(e)}" style="left:${pct(e.value)}%"></div></div>`;
  }

  private _row(e: Elem): TemplateResult {
    const s = elemStatus(e);
    return html`
      <div class="row" @click=${() => this._open(e)}>
        <span class="dot ${s}"></span>
        <span class="name">${e.name}<span class="sym">${e.symbol}</span>
          <span class="target">${e.setPoint ? "Target " + e.setPoint : ""}</span></span>
        <span class="targetcol">${e.setPoint}</span>
        ${this._bar(e)}
        <span class="val">${e.lod ? "< LOD" : fmt(e.value)}<span class="unit"> ${e.lod ? "" : e.unit}</span></span>
        <span class="prevcol ${e.prevValue === null ? "none" : ""}" title=${e.prevDate ? "Previous test " + fmtDate(e.prevDate) : ""}>${e.prevValue === null ? "" :
          e.lod && e.prevValue === 0 ? "< LOD" : fmt(e.prevValue) + " " + e.unit}<span class="pd">${e.prevDate ? " · " + fmtDate(e.prevDate, { day: "numeric", month: "short" }) : ""}</span></span>
        <span class="deltacell">${this._delta(e)}</span>
      </div>`;
  }

  // ------------------------------------------------------------- detail
  private _inRange(points: Point[]): Point[] {
    if (this._range === "all" || !points.length) return points;
    const last = points[points.length - 1].t;
    const days = this._range === "6m" ? 183 : 365;
    return points.filter((p) => p.t >= last - days * 86400000);
  }

  private _detail(e: Elem): TemplateResult {
    const s = elemStatus(e);
    const pts = this._series ? this._inRange(this._series) : [];
    const prevDelta = e.value !== null && e.prevValue !== null ? e.value - e.prevValue : null;
    return html`
      <div class="detail"><div class="dhead">
        <button class="back" @click=${() => this._back()} title="Back">‹</button>
        <div>
          <div class="title">${e.name} <span class="sym">${e.symbol}</span></div>
          <div class="sub">${e.group} · tested ${fmtDate(e.testDate)}</div>
        </div>
      </div>
      <div class="dgrid">
        <div class="dleft">
          <div class="big">
            <span class="dot ${s} lg"></span>
            <span class="bigval">${e.lod ? "< LOD" : fmt(e.value)}</span><span class="bigunit">${e.lod ? "" : e.unit}</span>
          </div>
          <div class="detailbar">${this._bar(e)}<div class="barlabels"><span>low</span><span>${e.setPoint ? "target " + e.setPoint : ""}</span><span>high</span></div></div>
          <div class="facts">
            <div><span class="k">Set point</span><span>${e.setPoint || "-"}</span></div>
            ${e.desired !== null ? html`<div><span class="k">Desired</span><span>${fmt(e.desired)} ${e.unit}</span></div>` : nothing}
            <div><span class="k">Previous test</span><span>${e.prevValue === null ? "-" :
              html`${fmt(e.prevValue)} ${e.unit} <span class="sub">(${e.prevDate ? fmtDate(e.prevDate) : ""})</span>`}</span></div>
            ${prevDelta !== null ? html`<div><span class="k">Change</span><span>${prevDelta > 0 ? "▲" : prevDelta < 0 ? "▼" : "="}
              ${fmt(Math.abs(prevDelta), 3)} ${e.unit}</span></div>` : nothing}
          </div>
        </div>
        <div class="dright">
          <div class="rangebtns">
            ${(["6m", "1y", "all"] as const).map((r) => html`<button class=${this._range === r ? "on" : ""}
              @click=${() => { this._range = r; this._hover = null; }}>${r === "6m" ? "6 months" : r === "1y" ? "1 year" : "All"}</button>`)}
          </div>
          ${this._seriesError
            ? html`<div class="empty">Couldn't load history: ${this._seriesError}</div>`
            : this._series === null
              ? html`<div class="empty">Loading history…</div>`
              : pts.length < 2
                ? html`<div class="empty">Not enough history yet (${pts.length} test${pts.length === 1 ? "" : "s"}).
                    The integration is still backfilling, or statistics aren't imported.</div>`
                : this._chart(e, pts)}
        </div>
      </div>
      ${pts.length >= 2 ? this._table(e, pts) : nothing}
      </div>
    `;
  }

  private _chart(e: Elem, pts: Point[]): TemplateResult {
    const wide = this._hostW >= 820;
    const W = Math.max(320, wide ? this._hostW - 380 - 32 - 40 : this._hostW - 40), H = wide ? 360 : 270, L = 52, R = 14, T = 12, B = 30;
    const vs = pts.map((p) => p.v);
    let lo = Math.min(...vs), hi = Math.max(...vs);
    const dataSpan = hi - lo || Math.abs(hi) || 1;
    if (e.min !== null && e.max !== null) {
      const bandSpan = e.max - e.min;
      if (bandSpan <= dataSpan * 6) { lo = Math.min(lo, e.min); hi = Math.max(hi, e.max); }
      else { lo = Math.min(lo, e.min); hi = Math.max(hi, Math.min(e.max, hi + dataSpan * 2)); }
    }
    const pad = (hi - lo || 1) * 0.1;
    lo -= pad; hi += pad;
    if (vs.every((v) => v >= 0) && lo < 0) lo = 0;
    const t0 = pts[0].t, t1 = pts[pts.length - 1].t || t0 + 1;
    const x = (t: number) => L + ((t - t0) / (t1 - t0 || 1)) * (W - L - R);
    const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
    const yticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4);
    const xticks = Array.from({ length: 5 }, (_, i) => t0 + ((t1 - t0) * i) / 4);
    const path = pts.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
    const hv = this._hover !== null ? pts[this._hover] : pts[pts.length - 1];
    const hs = statusOf(hv.v, e.min, e.max, e.lod && hv.v === 0);
    const clampY = (v: number) => Math.max(T, Math.min(H - B, y(v)));

    return html`
      <div class="hover"><span class="dot ${hs}"></span><b>${fmt(hv.v)} ${e.unit}</b>
        <span class="sub"> · ${fmtDate(hv.t)}</span></div>
      <svg viewBox="0 0 ${W} ${H}" class="chart" @pointermove=${(ev: PointerEvent) => this._onMove(ev, pts, x, W)}
        @pointerleave=${() => (this._hover = null)}>
        ${e.min !== null && e.max !== null
          ? svg`<rect x=${L} y=${clampY(e.max)} width=${W - L - R} height=${Math.max(0, clampY(e.min) - clampY(e.max))} class="bandrect"/>`
          : nothing}
        ${yticks.map((v) => svg`<line x1=${L} x2=${W - R} y1=${y(v)} y2=${y(v)} class="grid"/>
          <text x=${L - 6} y=${y(v) + 4} class="ytxt" text-anchor="end">${fmt(v, 3)}</text>`)}
        ${xticks.map((t, i) => svg`<text x=${x(t)} y=${H - 8} class="xtxt"
          text-anchor=${i === 0 ? "start" : i === xticks.length - 1 ? "end" : "middle"}>${fmtDate(t, { month: "short", year: "2-digit" })}</text>`)}
        ${e.desired !== null && e.desired >= lo && e.desired <= hi
          ? svg`<line x1=${L} x2=${W - R} y1=${y(e.desired)} y2=${y(e.desired)} class="desired"/>` : nothing}
        <path d=${path} class="line"/>
        ${pts.map((p, i) => svg`<circle cx=${x(p.t)} cy=${y(p.v)} r=${i === (this._hover ?? pts.length - 1) ? 5 : 3}
          class="pt ${statusOf(p.v, e.min, e.max)}"/>`)}
        ${this._hover !== null ? svg`<line x1=${x(pts[this._hover].t)} x2=${x(pts[this._hover].t)} y1=${T} y2=${H - B} class="cross"/>` : nothing}
      </svg>
      <div class="legend"><span class="swatch band"></span>Set point range${e.desired !== null ? html` <span class="swatch des"></span>Desired` : nothing}</div>`;
  }

  private _onMove(ev: PointerEvent, pts: Point[], x: (t: number) => number, W: number): void {
    const svgEl = ev.currentTarget as SVGSVGElement;
    const rect = svgEl.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * W;
    let best = 0, bd = Infinity;
    pts.forEach((p, i) => { const d = Math.abs(x(p.t) - px); if (d < bd) { bd = d; best = i; } });
    this._hover = best;
  }

  private _table(e: Elem, pts: Point[]): TemplateResult {
    const rows = [...pts].reverse();
    const shown = this._showAll ? rows : rows.slice(0, 10);
    return html`
      <div class="tbl">
        <div class="trow thead"><span></span><span>Test date</span><span class="tval">Result</span><span class="tprev">Previous</span><span class="delta">Change</span></div>
        ${shown.map((p) => {
          const idx = pts.indexOf(p);
          const prev = idx > 0 ? pts[idx - 1].v : null;
          const d = prev === null ? null : p.v - prev;
          return html`<div class="trow"><span class="dot ${statusOf(p.v, e.min, e.max)}"></span>
            <span class="tdate">${fmtDate(p.t)}</span>
            <span class="tval">${fmt(p.v)} ${e.unit}</span>
            <span class="tprev">${prev === null ? "" : fmt(prev) + " " + e.unit}</span>
            <span class="delta">${d === null ? "" : Math.abs(d) < 1e-9 ? "=" : (d > 0 ? "▲ " : "▼ ") + fmt(Math.abs(d), 3)}</span></div>`;
        })}
        ${rows.length > 10 ? html`<button class="more" @click=${() => (this._showAll = !this._showAll)}>
          ${this._showAll ? "Show fewer" : `Show all ${rows.length} tests`}</button>` : nothing}
      </div>`;
  }

  static styles = css`
    :host { display: block; }
    ha-card { display: block; container-type: inline-size; padding: 12px 16px 16px; --ok: var(--success-color, #43a047); --warn: var(--warning-color, #ffa600); --bad: var(--error-color, #db4437); --low: #5c9ce6; }
    .group { break-after: avoid; break-inside: avoid; }
    .row { break-inside: avoid; }
    .detail { max-width: 980px; }
    .tprev { display: none; text-align: right; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .thead { color: var(--secondary-text-color); font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; display: none !important; }
    .empty { padding: 24px 8px; color: var(--secondary-text-color); text-align: center; }
    .head, .dhead { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 8px; }
    .dhead { justify-content: flex-start; }
    .title { font-size: 1.25rem; font-weight: 500; }
    .sub { color: var(--secondary-text-color); font-size: .85rem; font-weight: 400; }
    .chips { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: flex-end; }
    .refresh { border: 1px solid var(--primary-color); background: none; color: var(--primary-color); border-radius: 14px; padding: 3px 12px; cursor: pointer; font-family: inherit; font-size: .8rem; }
    .refresh:disabled { opacity: .6; cursor: default; }
    .checked { margin-right: 6px; }
    .err { color: var(--error-color, #db4437); }
    .chip { border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); border-radius: 14px; padding: 3px 10px; font-size: .8rem; font-family: inherit; }
    button.chip { cursor: pointer; }
    .chip.ok { border-color: var(--ok); } .chip.warn { border-color: var(--warn); }
    .chip.on { background: var(--warn); color: #000; }
    .tabs, .rangebtns { display: flex; gap: 6px; margin: 6px 0; }
    .tabs button, .rangebtns button, .more { border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); border-radius: 14px; padding: 3px 12px; cursor: pointer; font-family: inherit; font-size: .8rem; }
    .tabs button.on, .rangebtns button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    .group { margin-top: 10px; padding: 6px 0; font-weight: 500; border-bottom: 1px solid var(--divider-color); cursor: pointer; user-select: none; }
    .group .chev { display: inline-block; width: 1.1em; color: var(--secondary-text-color); }
    .group .count { color: var(--secondary-text-color); font-weight: 400; font-size: .8rem; margin-left: 8px; }
    .row { display: grid; grid-template-columns: 12px minmax(130px, 1.7fr) minmax(70px, 1fr) minmax(70px, auto) 58px; align-items: center; gap: 10px; padding: 8px 2px; cursor: pointer; border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 50%, transparent); }
    .row:hover { background: color-mix(in srgb, var(--primary-color) 7%, transparent); }
    .name { min-width: 0; overflow-wrap: break-word; line-height: 1.25; font-weight: 600; }
    .sym { white-space: nowrap; }
    .target { display: block; color: var(--secondary-text-color); font-size: .7rem; margin-top: 1px; font-weight: 400; }
    .hbar { position: relative; height: 8px; border-radius: 4px; }
    .pin { position: absolute; top: -4px; width: 4px; height: 16px; margin-left: -2px; border-radius: 2px; background: var(--primary-text-color); box-shadow: 0 0 0 1.5px var(--card-background-color, #fff); }
    .detailbar { margin: 10px 4px 6px; }
    .detailbar .hbar { height: 12px; border-radius: 6px; }
    .detailbar .pin { top: -5px; height: 22px; width: 5px; margin-left: -2.5px; }
    .barlabels { display: flex; justify-content: space-between; color: var(--secondary-text-color); font-size: .7rem; margin-top: 8px; }
    .sym { color: var(--primary-color); font-size: .75rem; margin-left: 6px; font-weight: 500; }
    .val { text-align: right; font-variant-numeric: tabular-nums; font-weight: 500; white-space: nowrap; }
    .unit { color: var(--secondary-text-color); font-weight: 400; font-size: .8rem; }
    .deltacell { text-align: right; }
    .delta { color: var(--secondary-text-color); font-size: .75rem; font-variant-numeric: tabular-nums; margin-left: auto; }
    .dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; background: var(--disabled-text-color, #999); }
    .dot.ok { background: var(--ok); } .dot.warn { background: var(--warn); } .dot.bad { background: var(--bad); } .dot.low { background: var(--low); }
    .dot.lg { width: 16px; height: 16px; }
    .bar { position: relative; height: 6px; border-radius: 3px; background: color-mix(in srgb, var(--divider-color) 70%, transparent); }
    .bar .band { position: absolute; top: 0; bottom: 0; background: color-mix(in srgb, var(--ok) 35%, transparent); border-radius: 3px; }
    .bar .mark { position: absolute; top: -3px; width: 4px; height: 12px; margin-left: -2px; border-radius: 2px; background: var(--disabled-text-color, #999); }
    .mark.ok { background: var(--ok); } .mark.warn { background: var(--warn); } .mark.bad { background: var(--bad); } .mark.low { background: var(--low); }
    .back { border: none; background: none; font-size: 2rem; line-height: 1; cursor: pointer; color: var(--primary-text-color); padding: 0 8px 4px 0; }
    .big { display: flex; align-items: baseline; gap: 10px; margin: 6px 0 2px; }
    .bigval { font-size: 2.4rem; font-weight: 500; font-variant-numeric: tabular-nums; }
    .bigunit { color: var(--secondary-text-color); }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px 16px; margin: 8px 0 10px; }
    .facts .k { display: block; color: var(--secondary-text-color); font-size: .75rem; }
    .chart { width: 100%; height: auto; touch-action: none; }
    .bandrect { fill: color-mix(in srgb, var(--ok) 20%, transparent); }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .ytxt, .xtxt { fill: var(--secondary-text-color); font-size: 11px; }
    .line { fill: none; stroke: var(--primary-color); stroke-width: 2; stroke-linejoin: round; }
    .pt { fill: var(--primary-color); stroke: var(--card-background-color, #fff); stroke-width: 1.5; }
    .pt.ok { fill: var(--ok); } .pt.warn { fill: var(--warn); } .pt.bad { fill: var(--bad); } .pt.low { fill: var(--low); }
    .desired { stroke: var(--ok); stroke-dasharray: 4 4; stroke-width: 1; }
    .cross { stroke: var(--secondary-text-color); stroke-dasharray: 3 3; stroke-width: 1; }
    .hover { margin: 4px 0; min-height: 1.4em; display: flex; align-items: center; gap: 8px; }
    .legend { display: flex; align-items: center; gap: 6px; color: var(--secondary-text-color); font-size: .75rem; }
    .swatch { display: inline-block; width: 14px; height: 8px; margin-left: 8px; }
    .swatch.band { background: color-mix(in srgb, var(--ok) 35%, transparent); margin-left: 0; }
    .swatch.des { border-top: 1px dashed var(--ok); height: 0; }
    .tbl { margin-top: 12px; }
    .trow { display: grid; grid-template-columns: 12px 1fr auto 70px; gap: 10px; align-items: center; padding: 5px 2px; border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 50%, transparent); }
    .tval { font-variant-numeric: tabular-nums; font-weight: 500; text-align: right; }
    .more { margin-top: 8px; }
    .targetcol, .prevcol, .colhead { display: none; }
    .pd { display: none; }
    .colhead { color: var(--secondary-text-color); font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; cursor: default; border-bottom: 1px solid var(--divider-color); }
    .colhead:hover { background: none; }
    .colhead .targetcol, .colhead .prevcol { font-size: .75rem; }
    .valhead { text-align: right; }
    .targetcol { color: var(--secondary-text-color); font-size: .85rem; }
    .prevcol { text-align: right; color: var(--secondary-text-color); font-size: .9rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    @container (min-width: 820px) {
      .detail { max-width: none; }
      .dgrid { display: grid; grid-template-columns: 380px minmax(0, 1fr); gap: 32px; align-items: start; }
      .dleft .facts { grid-template-columns: 1fr 1fr; }
      .dright .rangebtns { margin-top: 0; }
      .trow { grid-template-columns: 12px 1fr 170px 170px 100px; gap: 16px; }
      .tprev { display: block; }
      .thead { display: grid !important; }
      /* wide order: Element | Result | Previous | Change | Target | Health (DOM order is kept for the narrow layout) */
      .row { grid-template-columns: 12px minmax(220px, 1.1fr) 150px 150px 90px minmax(130px, .8fr) minmax(200px, 1.6fr); gap: 16px; }
      .name, .namehead { order: 1; }
      .val, .valhead { order: 2; }
      .prevcol { order: 3; }
      .deltacell { order: 4; text-align: right; }
      .targetcol { order: 5; padding-left: 24px; }
      .row .bar, .row .hbar, .barhead { order: 6; }
      .targetcol, .prevcol { display: block; }
      .colhead { display: grid; padding: 10px 2px 6px; }
      .target { display: none; }
      .row .bar { display: block; }
      .name { white-space: nowrap; }
    }
    /* phone / narrow card: name, value and change on one line, the health bar full width underneath */
    @container (max-width: 560px) {
      .row { grid-template-columns: 12px minmax(0, 1fr) auto 64px; column-gap: 10px; row-gap: 8px; padding: 10px 2px; }
      .row .hbar, .row .bar { grid-column: 2 / -1; order: 9; }
      .val { text-align: right; line-height: 1.15; }
      .prevcol { display: block; grid-column: 2 / -1; order: 8; text-align: left; font-size: .75rem; margin-top: -2px; }
      .prevcol::before { content: "Previous "; }
      .prevcol .pd { display: inline; }
      .prevcol.none { display: none; }
      .val .unit { display: block; font-size: .72rem; }
      .row { grid-template-columns: 12px minmax(0, 1fr) auto auto; }
      .head { flex-wrap: wrap; }
    }
  `;
}

declare global {
  interface Window { customCards?: Array<Record<string, unknown>>; }
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "reef-zlements-icp-card",
  name: "Reef Zlements ICP",
  description: "Latest ICP results by group; click an element for the previous test and a trend line.",
});
