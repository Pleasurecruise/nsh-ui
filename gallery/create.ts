// A look, put together from independent choices: a style (shape, size, how a
// control is drawn), a base (the grays and the surfaces), an accent, the
// charts' color, a radius, a font, and how buttons, fields, menus, icons and
// shadows are drawn. `compose` turns the choices into a theme file. Every
// choice's first option, `default`, leaves the matter to the style.
//
// Plain data and functions, no NSH: the gallery's theme studio, the website
// (`website/src/lib/theme-css.ts`) and the script that writes the registry's
// color themes (`website/scripts/registry.ts`) share it, and so does the MCP
// server, as the module that script builds from it (`mcp/look.mjs`).

import compact from "../registry/compact.json";
import crisp from "../registry/crisp.json";
import editorial from "../registry/editorial.json";
import market from "../registry/market.json";
import nsh from "../registry/nsh.json";
import sharp from "../registry/sharp.json";
import soft from "../registry/soft.json";

export type Vars = Record<string, string>;
export interface CssVars {
  theme?: Vars;
  light?: Vars;
  dark?: Vars;
}
export interface ThemeFile {
  name?: string;
  cssVars: CssVars;
}

export interface Option {
  id: string;
  label: string;
}

// ---------------------------------------------------------------- styles

export interface Style extends Option {
  /** What it is for, in a few words. */
  line: string;
  file: ThemeFile | null;
}

export const styles: Style[] = [
  { id: "classic", label: "Classic", line: "The library's own proportions", file: null },
  { id: "nsh", label: "NSH", line: "Large gray panels, capsules", file: nsh as ThemeFile },
  { id: "market", label: "Market", line: "Thin edges, solid ink selections", file: market as ThemeFile },
  { id: "soft", label: "Soft", line: "Filled fields, capsules, large corners", file: soft as ThemeFile },
  { id: "crisp", label: "Crisp", line: "Floating cards, tinted controls", file: crisp as ThemeFile },
  { id: "sharp", label: "Sharp", line: "Square corners and hairlines", file: sharp as ThemeFile },
  { id: "editorial", label: "Editorial", line: "Generous margins, large titles", file: editorial as ThemeFile },
];

// ---------------------------------------------------------------- bases

/** A base: the hue and the chroma of its grays, and how far its page is from white and black. */
interface Base extends Option {
  hue: number;
  chroma: number;
  /** The page's lightness in light; its cards are lighter. */
  page: number;
  /** The page's and the card's lightness in dark. */
  dark: [number, number];
  /** The hue and the chroma in dark, where they are others: a warm gray dimmed as it is turns olive. */
  night?: [number, number];
  /** Light values given as they are, in place of the ones worked out. */
  exact?: Vars;
}

const bases: Base[] = [
  { id: "neutral", label: "Neutral", hue: 0, chroma: 0, page: 1, dark: [0.145, 0.205] },
  { id: "zinc", label: "Zinc", hue: 286, chroma: 0.008, page: 1, dark: [0.141, 0.21] },
  { id: "slate", label: "Slate", hue: 257, chroma: 0.02, page: 0.984, dark: [0.17, 0.218] },
  {
    id: "ink",
    label: "Ink",
    hue: 265,
    chroma: 0.008,
    page: 0.985,
    dark: [0.145, 0.195],
    night: [268, 0.024],
    // longbridge.com's own grays.
    exact: { foreground: "#070a13", muted: "#f0f2f4", "muted-foreground": "#696e77", border: "#dbdde1", background: "#f9fafb" },
  },
  { id: "mist", label: "Mist", hue: 165, chroma: 0.01, page: 1, dark: [0.15, 0.19] },
  { id: "mauve", label: "Mauve", hue: 303, chroma: 0.02, page: 0.974, dark: [0.172, 0.218] },
  { id: "stone", label: "Stone", hue: 60, chroma: 0.008, page: 1, dark: [0.147, 0.21] },
  { id: "sand", label: "Sand", hue: 85, chroma: 0.022, page: 0.968, dark: [0.175, 0.215], night: [52, 0.012] },
];

const oklch = (l: number, c: number, h: number, alpha?: number) =>
  `oklch(${+l.toFixed(3)} ${+c.toFixed(4)} ${c === 0 ? 0 : h}${alpha === undefined ? "" : ` / ${alpha}%`})`;

/** Both appearances' grays, surfaces and lines, with the ink as the primary. */
function baseVars(b: Base): { light: Vars; dark: Vars } {
  const g = (l: number, k = 1) => oklch(l, b.chroma * k, b.hue);
  const [nh, nc] = b.night ?? [b.hue, b.chroma];
  const n = (l: number, k = 1) => oklch(l, nc * k, nh);
  const [page, card] = b.dark;
  const fill = card + 0.062;
  // Ink on a tint of the page: the more the page is off white, the darker the quiet text.
  const light: Vars = {
    background: g(b.page, b.page === 1 ? 0 : b.hue > 200 && b.hue < 290 ? 0.28 : 0.5),
    foreground: g(0.17, 1.2),
    card: b.page === 1 ? "oklch(1 0 0)" : g(b.id === "sand" ? 0.988 : 1, b.id === "sand" ? 0.4 : 0),
    "card-foreground": g(0.17, 1.2),
    popover: g(b.id === "sand" ? 0.988 : 1, b.id === "sand" ? 0.4 : 0),
    "popover-foreground": g(0.17, 1.2),
    primary: g(0.24, 1.6),
    "primary-foreground": g(0.985, 0.2),
    secondary: g(0.948, 0.7),
    "secondary-foreground": g(0.24, 1.6),
    muted: g(0.955, 0.6),
    "muted-foreground": g(0.515, 1.5),
    accent: g(0.938, 0.8),
    "accent-foreground": g(0.24, 1.6),
    border: g(0.908, 0.8),
    input: g(0.872, 1),
    ring: g(0.68, 1.6),
    sidebar: g(b.page === 1 ? 0.985 : b.page - 0.012, 0.6),
    "sidebar-foreground": g(0.17, 1.2),
    "sidebar-primary": g(0.24, 1.6),
    "sidebar-primary-foreground": g(0.985, 0.2),
    "sidebar-accent": g(0.93, 0.8),
    "sidebar-accent-foreground": g(0.24, 1.6),
    "sidebar-border": g(0.908, 0.8),
    "sidebar-ring": g(0.68, 1.6),
  };
  if (b.exact) {
    const { foreground, border } = b.exact;
    Object.assign(light, b.exact, { "card-foreground": foreground, "popover-foreground": foreground, "sidebar-foreground": foreground, "sidebar-border": border });
  }
  const dark: Vars = {
    background: n(page),
    foreground: n(0.97, 0.3),
    card: n(card),
    "card-foreground": n(0.97, 0.3),
    popover: n(card + 0.025),
    "popover-foreground": n(0.97, 0.3),
    primary: n(0.93, 0.5),
    "primary-foreground": n(0.2),
    secondary: n(fill),
    "secondary-foreground": n(0.97, 0.3),
    muted: n(fill),
    "muted-foreground": n(0.72, 1.1),
    accent: n(fill + 0.025, 1.1),
    "accent-foreground": n(0.97, 0.3),
    border: n(card + 0.085),
    input: n(card + 0.14),
    ring: n(0.56, 1.3),
    sidebar: n(page + 0.018),
    "sidebar-foreground": n(0.97, 0.3),
    "sidebar-primary": n(0.93, 0.5),
    "sidebar-primary-foreground": n(0.2),
    "sidebar-accent": n(fill),
    "sidebar-accent-foreground": n(0.97, 0.3),
    "sidebar-border": n(card + 0.06),
    "sidebar-ring": n(0.56, 1.3),
  };
  return { light, dark };
}

// ---------------------------------------------------------------- accents

/** An accent: its fill and the text on it, per appearance, and the charts' hue and strongest chroma. */
interface Accent extends Option {
  light: [string, string];
  dark: [string, string];
  hue: number;
  chroma: number;
  /** Too light on a light page to read as text: what is written in the primary takes the ink instead. */
  pale?: boolean;
  /** Chart colors of its own, in place of the ramp; a link's text per appearance, for a pale accent. */
  charts?: string[];
  link?: [string, string];
}

const WHITE = "#ffffff";
/** `l c h` for each appearance's fill; the text on it white or a near black of the hue. */
const accent = (id: string, label: string, hue: number, light: [number, number], dark: [number, number], inkOnLight = false): Accent => ({
  id,
  label,
  hue,
  chroma: light[1],
  pale: inkOnLight,
  light: [oklch(light[0], light[1], hue), inkOnLight ? oklch(0.22, 0.05, hue) : WHITE],
  dark: [oklch(dark[0], dark[1], hue), oklch(0.2, 0.04, hue)],
});

const accents: Accent[] = [
  accent("red", "Red", 25, [0.56, 0.21], [0.7, 0.17]),
  accent("orange", "Orange", 45, [0.56, 0.165], [0.75, 0.155]),
  accent("clay", "Clay", 38, [0.5, 0.125], [0.73, 0.105]),
  accent("amber", "Amber", 78, [0.8, 0.165], [0.83, 0.16], true),
  accent("lime", "Lime", 128, [0.84, 0.2], [0.87, 0.21], true),
  accent("emerald", "Emerald", 160, [0.51, 0.125], [0.77, 0.15]),
  accent("teal", "Teal", 188, [0.5, 0.09], [0.78, 0.125]),
  // The brand's own two colors, as they are: teal in light, mint in dark.
  { id: "longbridge", label: "Longbridge", hue: 190, chroma: 0.12, pale: true, light: ["#00b8b8", WHITE], dark: ["#00dbb6", "#070a13"], charts: ["#00b8b8", "#00dbb6", "#ff3874", "#ffb300", "#464f56"], link: ["#007a80", "#00dbb6"] },
  accent("sky", "Sky", 235, [0.53, 0.13], [0.77, 0.13]),
  accent("blue", "Blue", 262, [0.53, 0.22], [0.69, 0.16]),
  accent("violet", "Violet", 291, [0.53, 0.225], [0.74, 0.145]),
  accent("fuchsia", "Fuchsia", 322, [0.56, 0.235], [0.76, 0.17]),
  accent("rose", "Rose", 8, [0.56, 0.21], [0.74, 0.16]),
];

function accentVars(a: Accent): { light: Vars; dark: Vars } {
  const side = ([fill, text]: [string, string], ring: string, link?: string): Vars => ({
    primary: fill,
    "primary-foreground": text,
    ring,
    "sidebar-primary": fill,
    "sidebar-primary-foreground": text,
    "sidebar-ring": ring,
    ...(a.pale
      ? {
          "button-link-foreground": link ?? "var(--foreground)",
          "tabs-metric-selected-foreground": "var(--foreground)",
          "tabs-outline-selected-foreground": "var(--foreground)",
        }
      : {}),
  });
  return {
    light: side(a.light, oklch(0.7, a.chroma * 0.7, a.hue), a.link?.[0]),
    dark: side(a.dark, oklch(0.56, a.chroma * 0.65, a.hue), a.link?.[1]),
  };
}

/** Five steps of the accent's hue, light to deep: the pale ones and the deep ones less colored, as a real ramp is. */
function chartVars(a: Accent): { light: Vars; dark: Vars } {
  if (a.charts) {
    const own = Object.fromEntries(a.charts.map((c, i) => [`chart-${i + 1}`, c]));
    // The last is the ink's gray, which the dark page needs lighter.
    return { light: own, dark: { ...own, "chart-1": a.dark[0], "chart-5": "#a8aaad" } };
  }
  const ramp = (steps: [number, number][]): Vars =>
    Object.fromEntries(steps.map(([l, k], i) => [`chart-${i + 1}`, oklch(l, a.chroma * k, a.hue)]));
  return {
    light: ramp([[0.86, 0.35], [0.75, 0.65], [0.65, 0.9], [0.55, 0.95], [0.44, 0.75]]),
    dark: ramp([[0.88, 0.35], [0.79, 0.6], [0.7, 0.8], [0.6, 0.85], [0.5, 0.75]]),
  };
}

// ---------------------------------------------------------------- the rest

/** A choice whose options are tokens written over the style. */
interface Recipe extends Option {
  vars: CssVars;
}

const find = <T extends Option>(list: T[], id: string) => list.find((o) => o.id === id);

const DEFAULT: Recipe = { id: "default", label: "Default", vars: {} };
const both = (vars: Vars): CssVars => ({ light: vars, dark: vars });

const px = (n: number) => `${Math.max(0, n)}px`;

/** The controls' corners at the seed `r`, as the library derives them (`radius-md`). Numbers, not `var()`: NSH reads a
 * theme file's lengths by themselves, without the library's derived tokens. */
const controlRadii = (r: number): Vars => ({ "button-radius": px(r - 2), "toggle-radius": px(r - 2), "filter-chip-radius": px(r - 2) });

/** Without the corners a style gives its parts, so that they come from `radius` again. */
const withoutCorners = (vars: CssVars | undefined): CssVars | undefined =>
  vars && { ...vars, theme: Object.fromEntries(Object.entries(vars.theme ?? {}).filter(([name]) => !name.endsWith("radius"))) };

// A chosen radius is the seed of every corner, in place of the style's own (`compose`). At none, the parts that are
// round whatever the seed (a switch, a badge) go square too, as in Sharp.
const radius = (id: string, label: string, r: number): Recipe => ({
  id,
  label,
  vars: {
    theme:
      r === 0
        ? Object.fromEntries(Object.entries(find(styles, "sharp")?.file?.cssVars.theme ?? {}).filter(([name]) => name.endsWith("radius")))
        : { radius: px(r) },
  },
});

const radii: Recipe[] = [DEFAULT, radius("none", "None", 0), radius("small", "Small", 6), radius("medium", "Medium", 10), radius("large", "Large", 16)];

const fonts: (Recipe & { family: string })[] = [
  { ...DEFAULT, family: "" },
  { id: "system", label: "System", family: '-apple-system, system-ui, "Segoe UI", sans-serif', vars: {} },
  { id: "humanist", label: "Humanist", family: '"Avenir Next", Avenir, "Segoe UI", "Noto Sans", sans-serif', vars: {} },
  { id: "serif", label: "Serif", family: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif', vars: {} },
  { id: "mono", label: "Mono", family: 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace', vars: {} },
  // nsh.dev's face. An app ships its file; without it, the next of the list shows.
  { id: "figtree", label: "Figtree", family: 'Figtree, "Avenir Next", system-ui, sans-serif', vars: {} },
].map((f) => ({ ...f, vars: f.family ? { theme: { "font-sans": f.family } } : {} }));

const buttons: Recipe[] = [
  DEFAULT,
  // Its corners come from the look's radius (`compose`).
  { id: "rounded", label: "Rounded", vars: {} },
  { id: "pill", label: "Pill", vars: { theme: { "button-radius": "9999px", "toggle-radius": "9999px", "filter-chip-radius": "9999px" } } },
];

const fields: Recipe[] = [
  DEFAULT,
  { id: "outlined", label: "Outlined", vars: both({ "input-background": "transparent", "input-border": "var(--input)" }) },
  { id: "filled", label: "Filled", vars: { theme: { "input-shadow": "0" }, ...both({ "input-background": "var(--muted)", "input-border": "transparent" }) } },
];

const depths: Recipe[] = [
  DEFAULT,
  {
    id: "flat",
    label: "Flat",
    vars: { theme: { "card-shadow": "0", "input-shadow": "0", "button-outline-shadow": "0", "toggle-outline-shadow": "0", "checkbox-shadow": "0", "switch-shadow": "0", "radio-group-item-shadow": "0", "tabs-trigger-selected-shadow": "0" } },
  },
  {
    id: "raised",
    label: "Raised",
    vars: { theme: { "card-shadow": "3", "input-shadow": "1", "button-outline-shadow": "2", "toggle-outline-shadow": "2", "popover-shadow": "4", "tabs-trigger-selected-shadow": "2" } },
  },
];

const menus: Recipe[] = [
  DEFAULT,
  {
    id: "bold",
    label: "Bold",
    vars: both({
      "menu-item-focus": "var(--primary)",
      "menu-item-focus-foreground": "var(--primary-foreground)",
      "menu-item-description-focus-foreground": "var(--primary-foreground)",
      "menu-item-check-focus-foreground": "var(--primary-foreground)",
    }),
  },
];

/** Icons' lines, in units of the 24-unit box they are drawn in; Lucide's own are 2. */
const icons: Recipe[] = [
  DEFAULT,
  ...([["thin", "Thin", 1.5], ["regular", "Regular", 2], ["bold", "Bold", 2.5]] as const).map(
    ([id, label, width]): Recipe => ({ id, label, vars: { theme: { "icon-stroke-width": String(width) } } }),
  ),
];

// ---------------------------------------------------------------- choices

const own: Option = { id: "default", label: "Default" };

/** Every choice, in the order the studio lists them. New options go at a list's end: a look's code holds positions. */
export const axes = {
  style: { label: "Style", options: styles as Option[] },
  base: { label: "Base color", options: [own, ...bases] },
  accent: { label: "Accent", options: [own, ...accents] },
  chart: { label: "Charts", options: [{ id: "default", label: "As the accent" }, ...accents] },
  font: { label: "Font", options: fonts as Option[] },
  radius: { label: "Radius", options: radii as Option[] },
  button: { label: "Buttons", options: buttons as Option[] },
  field: { label: "Fields", options: fields as Option[] },
  depth: { label: "Depth", options: depths as Option[] },
  menu: { label: "Menu highlight", options: menus as Option[] },
  icon: { label: "Icon weight", options: icons as Option[] },
};

export type Axis = keyof typeof axes;
export type Choices = Record<Axis, string>;
export const axisNames = Object.keys(axes) as Axis[];

const plain: Choices = {
  style: "classic",
  base: "default",
  accent: "default",
  chart: "default",
  font: "default",
  radius: "default",
  button: "default",
  field: "default",
  depth: "default",
  menu: "default",
  icon: "default",
};

/** The ready-made looks: each a style, a base and an accent made for one another. */
export interface Look extends Option {
  choices: Choices;
}

const look = (id: string, label: string, choices: Partial<Choices>): Look => ({ id, label, choices: { ...plain, ...choices } });

export const looks: Look[] = [
  look("neutral", "Neutral", {}),
  look("nsh", "NSH", { style: "nsh", font: "figtree" }),
  look("longbridge", "Longbridge", { style: "market", base: "ink", accent: "longbridge" }),
  look("violet", "Violet", { style: "soft", base: "mauve", accent: "violet" }),
  look("blue", "Blue", { style: "crisp", base: "slate", accent: "blue", menu: "bold" }),
  look("paper", "Paper", { style: "editorial", base: "sand", accent: "clay", font: "serif" }),
  look("mono", "Mono", { style: "sharp", base: "zinc", font: "mono" }),
];

/** `files`' tokens in one, a later file's over an earlier one's. */
export function merge(files: (CssVars | null | undefined)[]): CssVars {
  const out: CssVars = {};
  for (const file of files) {
    for (const part of ["theme", "light", "dark"] as const) {
      const vars = file?.[part];
      if (vars && Object.keys(vars).length > 0) out[part] = { ...out[part], ...vars };
    }
  }
  return out;
}

/** The colors a base and an accent make together: a color theme of the registry. */
export function palette(base: string, accentId: string, chart = "default"): CssVars {
  const b = find(bases, base);
  const a = find(accents, accentId);
  const c = find(accents, chart === "default" ? accentId : chart);
  return merge([b && baseVars(b), a && accentVars(a), c && chartVars(c)]);
}

/** The theme `c` describes. */
export function compose(c: Choices): CssVars {
  const style = find(styles, c.style)?.file?.cssVars;
  const shape = merge(
    c.radius === DEFAULT.id ? [style] : [withoutCorners(style), find(radii, c.radius)?.vars],
  );
  const seed = parseFloat(shape.theme?.radius ?? "10px");
  return merge([
    shape,
    palette(c.base, c.accent, c.chart),
    c.button === "rounded" ? { theme: controlRadii(seed) } : find(buttons, c.button)?.vars,
    find(fields, c.field)?.vars,
    find(depths, c.depth)?.vars,
    find(menus, c.menu)?.vars,
    find(icons, c.icon)?.vars,
    find(fonts, c.font)?.vars,
  ]);
}

/** The densities, which go over any look. */
export const densities: { id: string; label: string; file: ThemeFile | null }[] = [
  { id: "default", label: "Default", file: null },
  { id: "compact", label: "Compact", file: compact as ThemeFile },
];

// ---------------------------------------------------------------- codes

const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

/** What a code holds, lowest bits first, with the bits each has. A code is one number written in base 62, so what
 * is at its default in the high bits costs no letters: the choices made most often come first. The order and the
 * widths are fixed; a new choice goes at the end, its default option first. 46 of a number's 53 safe bits are used. */
const fieldsOfCode: [Axis | "density", number][] = [
  ["style", 5],
  ["accent", 6],
  ["base", 5],
  ["font", 5],
  ["chart", 6],
  ["radius", 3],
  ["button", 3],
  ["field", 3],
  ["depth", 3],
  ["menu", 2],
  ["density", 2],
  ["icon", 3],
];

const optionsOf = (name: Axis | "density"): { id: string }[] => (name === "density" ? densities : axes[name].options);

/** The look `c`, with a density, as a short code for an address: `a`, the format's version, then the number. */
export function encode(c: Choices, density = "default"): string {
  let n = 0;
  let unit = 1;
  for (const [name, bits] of fieldsOfCode) {
    n += Math.max(0, optionsOf(name).findIndex((o) => o.id === (name === "density" ? density : c[name]))) * unit;
    unit *= 2 ** bits;
  }
  let digits = "";
  do {
    digits = DIGITS[n % 62] + digits;
    n = Math.floor(n / 62);
  } while (n > 0);
  return `a${digits}`;
}

/** What `code` holds, or null when it is no code of this version, or names an option this one does not have. */
export function decode(code: string): { choices: Choices; density: string } | null {
  if (!/^a[0-9A-Za-z]{1,8}$/.test(code)) return null;
  let n = 0;
  for (const digit of code.slice(1)) n = n * 62 + DIGITS.indexOf(digit);
  const choices = { ...plain };
  let density = "default";
  for (const [name, bits] of fieldsOfCode) {
    const option = optionsOf(name)[n % 2 ** bits];
    if (!option) return null;
    if (name === "density") density = option.id;
    else choices[name] = option.id;
    n = Math.floor(n / 2 ** bits);
  }
  return n === 0 ? { choices, density } : null;
}

/** The theme file `code` describes, its density included, or null when it is no code. */
export function themeOf(code: string): CssVars | null {
  const look = decode(code);
  return look && merge([compose(look.choices), densities.find((d) => d.id === look.density)?.file?.cssVars]);
}

/** Another look at random: `random` gives a number from 0 to 1, `keep` names the choices that stay. Details stay with the style more often than not. */
export function shuffle(now: Choices, keep: Axis[], random: () => number = Math.random): Choices {
  const pick = (list: Option[]) => list[Math.floor(random() * list.length)].id;
  const out = { ...now };
  for (const axis of axisNames) {
    if (keep.includes(axis)) continue;
    const { options } = axes[axis];
    const color = axis === "style" || axis === "base" || axis === "accent";
    out[axis] = color ? pick(axis === "style" ? options : options.slice(1)) : random() < 0.6 ? "default" : pick(options);
  }
  return out;
}

/** The colors that stand for an option: a base's grays, an accent's fill. */
export function swatch(axis: Axis, id: string, scheme: "light" | "dark"): string | null {
  if (axis === "base") {
    const b = find(bases, id);
    return b ? oklch(scheme === "dark" ? 0.6 : 0.62, b.chroma * 2, b.hue) : null;
  }
  if (axis === "accent" || axis === "chart") return find(accents, id)?.[scheme][0] ?? null;
  return null;
}
