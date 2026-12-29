// Written by `website/scripts/registry.ts` from `gallery/create.ts`: do not edit.
var compact_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "compact",
  type: "registry:style",
  title: "Compact",
  description: "Controls 28 points high instead of 32, for dense desktop windows.",
  cssVars: {
    theme: {
      "control-height": "28px"
    }
  }
};
var crisp_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "crisp",
  type: "registry:style",
  title: "Crisp",
  description: "White cards that float over a tinted page, tight corners, and secondary controls washed in the primary color.",
  cssVars: {
    theme: {
      radius: "8px",
      "button-radius": "6px",
      "input-radius": "6px",
      "toggle-radius": "6px",
      "filter-chip-radius": "6px",
      "card-radius": "12px",
      "card-shadow": "3",
      "card-padding": "24px",
      "badge-radius": "5px",
      "button-outline-shadow": "1",
      "toggle-outline-shadow": "1",
      "input-shadow": "1",
      "popover-shadow": "4",
      "tabs-trigger-selected-shadow": "2",
      "font-weight-semibold": "650"
    },
    light: {
      "card-border": "transparent",
      "button-secondary": "color-mix(in oklab, var(--primary) 9%, transparent)",
      "button-secondary-foreground": "color-mix(in oklab, var(--primary) 75%, var(--foreground))",
      "button-secondary-hover": "color-mix(in oklab, var(--primary) 15%, transparent)",
      "badge-secondary": "color-mix(in oklab, var(--primary) 9%, transparent)",
      "badge-secondary-foreground": "color-mix(in oklab, var(--primary) 75%, var(--foreground))",
      "badge-outline-border": "color-mix(in oklab, var(--primary) 35%, transparent)",
      "badge-outline-foreground": "color-mix(in oklab, var(--primary) 75%, var(--foreground))",
      "tabs-list": "color-mix(in oklab, var(--primary) 9%, transparent)",
      "tabs-trigger-foreground": "color-mix(in oklab, var(--primary) 35%, var(--foreground))",
      "tabs-trigger-selected-foreground": "color-mix(in oklab, var(--primary) 75%, var(--foreground))",
      "toggle-pressed": "color-mix(in oklab, var(--primary) 15%, transparent)",
      "toggle-pressed-foreground": "color-mix(in oklab, var(--primary) 75%, var(--foreground))",
      "slider-track": "color-mix(in oklab, var(--primary) 15%, transparent)",
      "select-trigger-hover": "color-mix(in oklab, var(--primary) 5%, transparent)",
      "input-background": "var(--card)",
      "button-outline": "var(--card)",
      "tabs-trigger-selected": "var(--card)"
    },
    dark: {
      "card-border": "color-mix(in oklab, var(--primary) 12%, transparent)",
      "button-secondary": "color-mix(in oklab, var(--primary) 14%, transparent)",
      "button-secondary-foreground": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
      "button-secondary-hover": "color-mix(in oklab, var(--primary) 22%, transparent)",
      "badge-secondary": "color-mix(in oklab, var(--primary) 14%, transparent)",
      "badge-secondary-foreground": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
      "badge-outline-border": "color-mix(in oklab, var(--primary) 35%, transparent)",
      "badge-outline-foreground": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
      "tabs-list": "color-mix(in oklab, var(--primary) 14%, transparent)",
      "tabs-trigger-foreground": "color-mix(in oklab, var(--primary) 35%, var(--foreground))",
      "tabs-trigger-selected-foreground": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
      "toggle-pressed": "color-mix(in oklab, var(--primary) 22%, transparent)",
      "toggle-pressed-foreground": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
      "slider-track": "color-mix(in oklab, var(--primary) 22%, transparent)",
      "select-trigger-hover": "color-mix(in oklab, var(--primary) 5%, transparent)",
      "input-background": "var(--background)",
      "button-outline": "var(--secondary)",
      "tabs-trigger-selected": "color-mix(in oklab, var(--primary) 30%, transparent)"
    }
  }
};
var editorial_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "editorial",
  type: "registry:style",
  title: "Editorial",
  description: "Set like a printed page: wide margins, large titles, outlines in ink and no shadows.",
  cssVars: {
    theme: {
      radius: "3px",
      "control-height": "36px",
      "card-padding": "28px",
      "card-gap": "24px",
      "card-header-gap": "8px",
      "card-title-font-size": "20px",
      "dialog-title-font-size": "24px",
      "dialog-padding": "32px",
      "font-weight-semibold": "600",
      "icon-stroke-width": "1.5",
      "field-group-gap": "20px",
      "button-padding-x-md": "20px",
      "badge-radius": "2px",
      "card-radius": "4px",
      "table-cell-padding-x": "4px",
      "card-shadow": "0",
      "input-shadow": "0",
      "button-outline-shadow": "0",
      "toggle-outline-shadow": "0",
      "checkbox-shadow": "0",
      "switch-shadow": "0",
      "radio-group-item-shadow": "0",
      "tabs-trigger-selected-shadow": "0",
      "popover-shadow": "2"
    },
    light: {
      "card-border": "var(--border)",
      "button-outline": "transparent",
      "button-outline-border": "var(--foreground)",
      "input-background": "transparent",
      "input-border": "color-mix(in oklab, var(--foreground) 35%, transparent)",
      "badge-secondary": "transparent",
      "tabs-list": "transparent",
      "tabs-list-border": "var(--border)",
      "tabs-trigger-selected": "var(--secondary)",
      "button-link-foreground": "var(--primary)"
    },
    dark: {
      "card-border": "var(--border)",
      "button-outline": "transparent",
      "button-outline-border": "var(--foreground)",
      "input-background": "transparent",
      "input-border": "color-mix(in oklab, var(--foreground) 35%, transparent)",
      "badge-secondary": "transparent",
      "tabs-list": "transparent",
      "tabs-list-border": "var(--border)",
      "tabs-trigger-selected": "var(--secondary)",
      "button-link-foreground": "var(--primary)"
    }
  }
};
var market_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "market",
  type: "registry:style",
  title: "Market",
  description: "A quote page's calm: white panels with a thin edge and no shadow, capsule buttons, and what is selected in solid ink.",
  cssVars: {
    theme: {
      radius: "8px",
      "button-radius": "9999px",
      "toggle-radius": "6px",
      "filter-chip-radius": "6px",
      "input-radius": "8px",
      "badge-radius": "6px",
      "card-radius": "12px",
      "card-padding": "18px",
      "card-gap": "18px",
      "card-header-gap": "4px",
      "dialog-radius": "16px",
      "popover-radius": "12px",
      "tabs-list-radius": "8px",
      "tabs-list-padding": "3px",
      "field-group-gap": "18px",
      "card-shadow": "0",
      "input-shadow": "0",
      "button-outline-shadow": "0",
      "toggle-outline-shadow": "0",
      "checkbox-shadow": "0",
      "switch-shadow": "0",
      "radio-group-item-shadow": "0",
      "tabs-trigger-selected-shadow": "0",
      "popover-shadow": "3"
    },
    light: {
      "card-border": "var(--border)",
      "input-background": "var(--card)",
      "tabs-list-border": "transparent",
      "tabs-trigger-selected": "var(--foreground)",
      "tabs-trigger-selected-foreground": "var(--background)",
      "tabs-line-indicator": "var(--foreground)",
      "tabs-line-border": "var(--border)",
      "toggle-pressed": "var(--foreground)",
      "toggle-pressed-foreground": "var(--background)",
      "tabs-outline-selected-border": "var(--foreground)",
      "tabs-outline-selected-foreground": "var(--foreground)",
      "table-head-foreground": "var(--muted-foreground)",
      "button-outline": "var(--card)"
    },
    dark: {
      "card-border": "var(--border)",
      "input-background": "var(--card)",
      "tabs-list-border": "transparent",
      "tabs-trigger-selected": "var(--foreground)",
      "tabs-trigger-selected-foreground": "var(--background)",
      "tabs-line-indicator": "var(--foreground)",
      "tabs-line-border": "var(--border)",
      "toggle-pressed": "var(--foreground)",
      "toggle-pressed-foreground": "var(--background)",
      "tabs-outline-selected-border": "var(--foreground)",
      "tabs-outline-selected-foreground": "var(--foreground)",
      "table-head-foreground": "var(--muted-foreground)",
      "button-outline": "var(--secondary)"
    }
  }
};
var nsh_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "nsh",
  type: "registry:style",
  title: "NSH",
  description: "NSH's own look, as on nsh.dev: large gray panels without an edge, capsules, medium-weight titles, and green kept for what matters.",
  cssVars: {
    theme: {
      radius: "14px",
      "control-height": "36px",
      "button-radius": "9999px",
      "toggle-radius": "9999px",
      "filter-chip-radius": "9999px",
      "input-radius": "14px",
      "checkbox-radius": "5px",
      "card-radius": "28px",
      "card-padding": "28px",
      "card-title-font-size": "18px",
      "font-weight-semibold": "500",
      "dialog-radius": "28px",
      "popover-radius": "16px",
      "menu-padding": "6px",
      "tabs-list-radius": "9999px",
      "tabs-list-padding": "3px",
      "tabs-metric-radius": "20px",
      "alert-radius": "16px",
      "toast-radius": "16px",
      "card-shadow": "0",
      "input-shadow": "0",
      "button-outline-shadow": "0",
      "toggle-outline-shadow": "0",
      "checkbox-shadow": "0",
      "switch-shadow": "0",
      "radio-group-item-shadow": "0",
      "tabs-trigger-selected-shadow": "0"
    },
    light: {
      background: "#ffffff",
      foreground: "#0e1412",
      card: "#f4f6f5",
      "card-foreground": "#0e1412",
      popover: "#ffffff",
      "popover-foreground": "#0e1412",
      primary: "#78e14a",
      "primary-foreground": "#0b2203",
      secondary: "#e6ebe8",
      "secondary-foreground": "#0e1412",
      muted: "#e9edeb",
      "muted-foreground": "#5a6560",
      accent: "#e1e7e4",
      "accent-foreground": "#0e1412",
      destructive: "#c22d2b",
      "destructive-foreground": "#ffffff",
      border: "#dfe4e1",
      input: "#ccd4d0",
      ring: "#6cc944",
      "chart-1": "#62dc2e",
      "chart-2": "#33bfff",
      "chart-3": "#945efc",
      "chart-4": "#ffc724",
      "chart-5": "#2b6eff",
      sidebar: "#fafbfa",
      "sidebar-foreground": "#0e1412",
      "sidebar-primary": "#78e14a",
      "sidebar-primary-foreground": "#0b2203",
      "sidebar-accent": "#e9edeb",
      "sidebar-accent-foreground": "#0e1412",
      "sidebar-border": "#dfe4e1",
      "sidebar-ring": "#6cc944",
      "card-border": "transparent",
      "checkbox-checked": "var(--foreground)",
      "checkbox-checked-foreground": "var(--background)",
      "radio-group-item-dot": "var(--foreground)",
      "slider-range": "var(--foreground)",
      "button-destructive": "var(--destructive)",
      "badge-destructive": "var(--destructive)",
      "button-link-foreground": "var(--foreground)",
      "tabs-metric-selected-foreground": "var(--foreground)",
      "tabs-metric-indicator": "var(--foreground)",
      "tabs-outline-selected-foreground": "var(--foreground)",
      "tabs-outline-selected-border": "var(--foreground)",
      "field-choice-card-checked-border": "var(--foreground)",
      "input-background": "#ffffff",
      checkbox: "#ffffff",
      "radio-group-item": "#ffffff",
      "button-outline": "#ffffff",
      "button-outline-border": "rgb(70 92 83 / 26%)",
      "toggle-outline": "#ffffff",
      "tabs-trigger-selected": "#ffffff",
      "switch-checked-thumb": "#ffffff",
      "switch-thumb": "#ffffff",
      "slider-thumb": "#ffffff"
    },
    dark: {
      background: "#0a0c0c",
      foreground: "#f2f5f3",
      card: "#141818",
      "card-foreground": "#f2f5f3",
      popover: "#1a1f1e",
      "popover-foreground": "#f2f5f3",
      primary: "#64e437",
      "primary-foreground": "#0b2203",
      secondary: "#242b29",
      "secondary-foreground": "#f2f5f3",
      muted: "#212726",
      "muted-foreground": "#98a39d",
      accent: "#2c3431",
      "accent-foreground": "#f2f5f3",
      destructive: "#ff8583",
      "destructive-foreground": "#3d0504",
      border: "#262d2b",
      input: "#37403d",
      ring: "#529a34",
      "chart-1": "#62dc2e",
      "chart-2": "#33bfff",
      "chart-3": "#a87cff",
      "chart-4": "#ffc724",
      "chart-5": "#5b8dff",
      sidebar: "#0d1010",
      "sidebar-foreground": "#f2f5f3",
      "sidebar-primary": "#64e437",
      "sidebar-primary-foreground": "#0b2203",
      "sidebar-accent": "#1c2220",
      "sidebar-accent-foreground": "#f2f5f3",
      "sidebar-border": "#262d2b",
      "sidebar-ring": "#529a34",
      "card-border": "transparent",
      "checkbox-checked": "var(--foreground)",
      "checkbox-checked-foreground": "var(--background)",
      "radio-group-item-dot": "var(--foreground)",
      "slider-range": "var(--foreground)",
      "button-destructive": "var(--destructive)",
      "badge-destructive": "var(--destructive)",
      "button-link-foreground": "var(--foreground)",
      "tabs-metric-selected-foreground": "var(--foreground)",
      "tabs-metric-indicator": "var(--foreground)",
      "tabs-outline-selected-foreground": "var(--foreground)",
      "tabs-outline-selected-border": "var(--foreground)",
      "field-choice-card-checked-border": "var(--foreground)",
      "input-background": "#1c2120",
      checkbox: "#1c2120",
      "radio-group-item": "#1c2120",
      "button-outline": "#202624",
      "button-outline-border": "rgb(214 232 224 / 16%)",
      "toggle-outline": "#202624",
      "tabs-trigger-selected": "#38423e",
      "switch-checked-thumb": "#ffffff",
      "switch-thumb": "#ffffff",
      "slider-thumb": "#ffffff"
    }
  }
};
var sharp_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "sharp",
  type: "registry:style",
  title: "Sharp",
  description: "Drawn with a ruler: no corner is round, nothing casts a shadow, and what is chosen turns to solid ink.",
  cssVars: {
    theme: {
      radius: "0px",
      "text-control": "13px",
      "icon-stroke-width": "2.5",
      "card-padding": "20px",
      "card-gap": "20px",
      "card-title-font-size": "14px",
      "badge-radius": "0px",
      "switch-radius": "0px",
      "avatar-radius": "0px",
      "progress-radius": "0px",
      "tabs-outline-radius": "0px",
      "scrollbar-thumb-radius": "0px",
      "checkbox-radius": "0px",
      "card-radius": "0px",
      "card-shadow": "0",
      "input-shadow": "0",
      "button-outline-shadow": "0",
      "toggle-outline-shadow": "0",
      "checkbox-shadow": "0",
      "switch-shadow": "0",
      "radio-group-item-shadow": "0",
      "tabs-trigger-selected-shadow": "0",
      "popover-shadow": "0",
      "dialog-shadow": "0",
      "toast-shadow": "0",
      "tabs-list-padding": "0px",
      "scale-active": "1",
      duration: "90"
    },
    light: {
      "card-border": "var(--input)",
      "tabs-list": "transparent",
      "tabs-list-border": "var(--input)",
      "tabs-trigger-selected": "var(--foreground)",
      "tabs-trigger-selected-foreground": "var(--background)",
      "toggle-pressed": "var(--foreground)",
      "toggle-pressed-foreground": "var(--background)",
      "menu-item-focus": "var(--foreground)",
      "menu-item-focus-foreground": "var(--background)",
      "menu-item-description-focus-foreground": "var(--background)",
      "input-background": "transparent"
    },
    dark: {
      "card-border": "var(--input)",
      "tabs-list": "transparent",
      "tabs-list-border": "var(--input)",
      "tabs-trigger-selected": "var(--foreground)",
      "tabs-trigger-selected-foreground": "var(--background)",
      "toggle-pressed": "var(--foreground)",
      "toggle-pressed-foreground": "var(--background)",
      "menu-item-focus": "var(--foreground)",
      "menu-item-focus-foreground": "var(--background)",
      "menu-item-description-focus-foreground": "var(--background)",
      "input-background": "transparent"
    }
  }
};
var soft_default = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "soft",
  type: "registry:style",
  title: "Soft",
  description: "Round and quiet: capsule buttons, fields filled instead of outlined, cards with large corners and no edge.",
  cssVars: {
    theme: {
      radius: "14px",
      "control-height": "36px",
      "button-radius": "9999px",
      "toggle-radius": "9999px",
      "filter-chip-radius": "9999px",
      "input-radius": "12px",
      "input-shadow": "0",
      "button-outline-shadow": "0",
      "toggle-outline-shadow": "0",
      "checkbox-shadow": "0",
      "radio-group-item-shadow": "0",
      "card-radius": "24px",
      "card-shadow": "2",
      "dialog-radius": "24px",
      "popover-radius": "16px",
      "menu-padding": "6px",
      "tabs-list-radius": "9999px",
      "tabs-list-padding": "3px",
      "tabs-metric-radius": "20px",
      "alert-radius": "18px",
      "toast-radius": "18px",
      "item-radius": "14px",
      "tooltip-radius": "10px",
      "scale-active": "0.96"
    },
    light: {
      "input-background": "var(--muted)",
      "input-border": "transparent",
      "card-border": "transparent",
      "button-outline": "var(--card)",
      "select-trigger-hover": "var(--accent)",
      checkbox: "var(--muted)",
      "radio-group-item": "var(--muted)",
      "toggle-pressed": "color-mix(in oklab, var(--primary) 14%, transparent)",
      "toggle-pressed-foreground": "var(--foreground)",
      "tabs-trigger-selected": "var(--card)"
    },
    dark: {
      "input-background": "var(--muted)",
      "input-border": "transparent",
      "card-border": "transparent",
      "button-outline": "transparent",
      "select-trigger-hover": "var(--accent)",
      checkbox: "var(--muted)",
      "radio-group-item": "var(--muted)",
      "toggle-pressed": "color-mix(in oklab, var(--primary) 14%, transparent)",
      "toggle-pressed-foreground": "var(--foreground)",
      "tabs-trigger-selected": "var(--accent)"
    }
  }
};

var styles = [
  { id: "classic", label: "Classic", line: "The library's own proportions", file: null },
  { id: "nsh", label: "NSH", line: "Large gray panels, capsules", file: nsh_default },
  { id: "market", label: "Market", line: "Thin edges, solid ink selections", file: market_default },
  { id: "soft", label: "Soft", line: "Filled fields, capsules, large corners", file: soft_default },
  { id: "crisp", label: "Crisp", line: "Floating cards, tinted controls", file: crisp_default },
  { id: "sharp", label: "Sharp", line: "Square corners and hairlines", file: sharp_default },
  { id: "editorial", label: "Editorial", line: "Generous margins, large titles", file: editorial_default }
];
var bases = [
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
    exact: { foreground: "#070a13", muted: "#f0f2f4", "muted-foreground": "#696e77", border: "#dbdde1", background: "#f9fafb" }
  },
  { id: "mist", label: "Mist", hue: 165, chroma: 0.01, page: 1, dark: [0.15, 0.19] },
  { id: "mauve", label: "Mauve", hue: 303, chroma: 0.02, page: 0.974, dark: [0.172, 0.218] },
  { id: "stone", label: "Stone", hue: 60, chroma: 0.008, page: 1, dark: [0.147, 0.21] },
  { id: "sand", label: "Sand", hue: 85, chroma: 0.022, page: 0.968, dark: [0.175, 0.215], night: [52, 0.012] }
];
var oklch = (l, c, h, alpha) => `oklch(${+l.toFixed(3)} ${+c.toFixed(4)} ${c === 0 ? 0 : h}${alpha === undefined ? "" : ` / ${alpha}%`})`;
function baseVars(b) {
  const g = (l, k = 1) => oklch(l, b.chroma * k, b.hue);
  const [nh, nc] = b.night ?? [b.hue, b.chroma];
  const n = (l, k = 1) => oklch(l, nc * k, nh);
  const [page, card] = b.dark;
  const fill = card + 0.062;
  const light = {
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
    "sidebar-ring": g(0.68, 1.6)
  };
  if (b.exact) {
    const { foreground, border } = b.exact;
    Object.assign(light, b.exact, { "card-foreground": foreground, "popover-foreground": foreground, "sidebar-foreground": foreground, "sidebar-border": border });
  }
  const dark = {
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
    "sidebar-ring": n(0.56, 1.3)
  };
  return { light, dark };
}
var WHITE = "#ffffff";
var accent = (id, label, hue, light, dark, inkOnLight = false) => ({
  id,
  label,
  hue,
  chroma: light[1],
  pale: inkOnLight,
  light: [oklch(light[0], light[1], hue), inkOnLight ? oklch(0.22, 0.05, hue) : WHITE],
  dark: [oklch(dark[0], dark[1], hue), oklch(0.2, 0.04, hue)]
});
var accents = [
  accent("red", "Red", 25, [0.56, 0.21], [0.7, 0.17]),
  accent("orange", "Orange", 45, [0.56, 0.165], [0.75, 0.155]),
  accent("clay", "Clay", 38, [0.5, 0.125], [0.73, 0.105]),
  accent("amber", "Amber", 78, [0.8, 0.165], [0.83, 0.16], true),
  accent("lime", "Lime", 128, [0.84, 0.2], [0.87, 0.21], true),
  accent("emerald", "Emerald", 160, [0.51, 0.125], [0.77, 0.15]),
  accent("teal", "Teal", 188, [0.5, 0.09], [0.78, 0.125]),
  { id: "longbridge", label: "Longbridge", hue: 190, chroma: 0.12, pale: true, light: ["#00b8b8", WHITE], dark: ["#00dbb6", "#070a13"], charts: ["#00b8b8", "#00dbb6", "#ff3874", "#ffb300", "#464f56"], link: ["#007a80", "#00dbb6"] },
  accent("sky", "Sky", 235, [0.53, 0.13], [0.77, 0.13]),
  accent("blue", "Blue", 262, [0.53, 0.22], [0.69, 0.16]),
  accent("violet", "Violet", 291, [0.53, 0.225], [0.74, 0.145]),
  accent("fuchsia", "Fuchsia", 322, [0.56, 0.235], [0.76, 0.17]),
  accent("rose", "Rose", 8, [0.56, 0.21], [0.74, 0.16])
];
function accentVars(a) {
  const side = ([fill, text], ring, link) => ({
    primary: fill,
    "primary-foreground": text,
    ring,
    "sidebar-primary": fill,
    "sidebar-primary-foreground": text,
    "sidebar-ring": ring,
    ...a.pale ? {
      "button-link-foreground": link ?? "var(--foreground)",
      "tabs-metric-selected-foreground": "var(--foreground)",
      "tabs-outline-selected-foreground": "var(--foreground)"
    } : {}
  });
  return {
    light: side(a.light, oklch(0.7, a.chroma * 0.7, a.hue), a.link?.[0]),
    dark: side(a.dark, oklch(0.56, a.chroma * 0.65, a.hue), a.link?.[1])
  };
}
function chartVars(a) {
  if (a.charts) {
    const own = Object.fromEntries(a.charts.map((c, i) => [`chart-${i + 1}`, c]));
    return { light: own, dark: { ...own, "chart-1": a.dark[0], "chart-5": "#a8aaad" } };
  }
  const ramp = (steps) => Object.fromEntries(steps.map(([l, k], i) => [`chart-${i + 1}`, oklch(l, a.chroma * k, a.hue)]));
  return {
    light: ramp([[0.86, 0.35], [0.75, 0.65], [0.65, 0.9], [0.55, 0.95], [0.44, 0.75]]),
    dark: ramp([[0.88, 0.35], [0.79, 0.6], [0.7, 0.8], [0.6, 0.85], [0.5, 0.75]])
  };
}
var find = (list, id) => list.find((o) => o.id === id);
var DEFAULT = { id: "default", label: "Default", vars: {} };
var px = (n) => `${Math.max(0, n)}px`;
var withoutCorners = (vars) => vars && { ...vars, theme: Object.fromEntries(Object.entries(vars.theme ?? {}).filter(([name]) => !name.endsWith("radius"))) };
var radius = (id, label, r) => ({
  id,
  label,
  vars: {
    theme: r === 0 ? Object.fromEntries(Object.entries(find(styles, "sharp")?.file?.cssVars.theme ?? {}).filter(([name]) => name.endsWith("radius"))) : { radius: px(r) }
  }
});
var radii = [{ ...DEFAULT, label: "As the style" }, radius("none", "None", 0), radius("small", "Small", 6), radius("medium", "Medium", 10), radius("large", "Large", 16)];
var fonts = [
  { id: "system", label: "System", family: '-apple-system, system-ui, "Segoe UI", sans-serif' },
  { id: "humanist", label: "Humanist", family: '"Avenir Next", Avenir, "Segoe UI", "Noto Sans", sans-serif' },
  { id: "serif", label: "Serif", family: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif' },
  { id: "mono", label: "Mono", family: 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace' },
  { id: "figtree", label: "Figtree", family: 'Figtree, "Avenir Next", system-ui, sans-serif' }
];
var fontVars = (name, id) => {
  const family = find(fonts, id)?.family;
  return family ? { theme: { [name]: family } } : {};
};
var icons = ["Lucide", "Tabler", "Phosphor", "Remix"].map((label, i) => ({
  id: label.toLowerCase(),
  label: label === "Remix" ? "Remix Icon" : label,
  vars: i === 0 ? {} : { theme: { "icon-library": String(i) } }
}));
var menus = [
  { id: "default", label: "Solid" },
  { id: "inverted", label: "Inverted", inverted: true },
  { id: "translucent", label: "Translucent", translucent: true },
  { id: "inverted-translucent", label: "Inverted translucent", inverted: true, translucent: true }
];
var menuAccents = [
  { id: "default", label: "Subtle" },
  { id: "bold", label: "Bold" }
];
var DESTRUCTIVE = { light: "oklch(0.577 0.245 27.325)", dark: "oklch(0.704 0.191 22.216)" };
function colorOf(look, side, name, seen = []) {
  const value = look[side]?.[name] ?? (name === "destructive" ? DESTRUCTIVE[side] : baseVars(bases[0])[side][name]);
  if (value === undefined || seen.includes(name))
    throw new Error(`no color ${name} for a menu`);
  return value.replace(/var\(--([a-z0-9-]+)\)/g, (_, ref) => colorOf(look, side, ref, [...seen, name]));
}
function menuVars(look, menu, bold) {
  const side = (here) => {
    const there = menu?.inverted ? here === "light" ? "dark" : "light" : here;
    const color = (name) => there === here ? `var(--${name})` : colorOf(look, there, name);
    const through = (name, percent) => `color-mix(in oklab, ${color(name)} ${percent}%, transparent)`;
    const vars = {};
    if (menu?.inverted) {
      Object.assign(vars, {
        menu: color("popover"),
        "menu-foreground": color("popover-foreground"),
        "menu-border": color("border"),
        "menu-muted-foreground": color("muted-foreground"),
        "menu-placeholder-foreground": color("muted-foreground"),
        "menu-separator": color("border"),
        "menu-item-focus": color("accent"),
        "menu-item-focus-foreground": color("accent-foreground"),
        "menu-item-description-focus-foreground": color("accent-foreground"),
        "menu-item-destructive-foreground": color("destructive"),
        "menu-item-destructive-focus": through("destructive", 20),
        "tree-item-selected": "var(--accent)",
        "tree-item-selected-foreground": "var(--accent-foreground)",
        "tree-item-chevron-foreground": "var(--muted-foreground)",
        "time-field-segment-focus": "var(--accent)",
        "time-field-segment-focus-foreground": "var(--accent-foreground)"
      });
    }
    if (menu?.translucent) {
      Object.assign(vars, {
        menu: through("popover", 72),
        "menu-border": through("popover-foreground", 12),
        "menu-separator": through("popover-foreground", 10),
        "menu-item-focus": through("popover-foreground", 10),
        "menu-item-focus-foreground": color("popover-foreground"),
        "menu-item-description-focus-foreground": color("popover-foreground")
      });
    }
    if (bold) {
      Object.assign(vars, {
        "menu-item-focus": color("primary"),
        "menu-item-focus-foreground": color("primary-foreground"),
        "menu-item-description-focus-foreground": color("primary-foreground"),
        "menu-shortcut-focus-foreground": color("primary-foreground"),
        "menu-item-check-focus-foreground": color("primary-foreground")
      });
    }
    return vars;
  };
  return { theme: menu?.translucent ? { "menu-backdrop-blur": "24px" } : {}, light: side("light"), dark: side("dark") };
}
var axes = {
  style: { label: "Style", options: styles },
  base: { label: "Base Color", options: [{ id: "default", label: "As the style" }, ...bases] },
  accent: { label: "Theme", options: [{ id: "default", label: "As the base color" }, ...accents] },
  chart: { label: "Chart Color", options: [{ id: "default", label: "As the theme" }, ...accents] },
  heading: { label: "Heading", options: [{ id: "default", label: "As the font" }, ...fonts] },
  font: { label: "Font", options: fonts },
  icon: { label: "Icon Library", options: icons },
  radius: { label: "Radius", options: radii },
  menu: { label: "Menu", options: menus },
  menuAccent: { label: "Menu Accent", options: menuAccents }
};
var axisNames = Object.keys(axes);
var plain = {
  style: "classic",
  base: "default",
  accent: "default",
  chart: "default",
  heading: "default",
  font: "system",
  icon: "lucide",
  radius: "default",
  menu: "default",
  menuAccent: "default"
};
var look = (id, label, choices) => ({ id, label, choices: { ...plain, ...choices } });
var looks = [
  look("neutral", "Neutral", {}),
  look("nsh", "NSH", { style: "nsh", font: "figtree" }),
  look("longbridge", "Longbridge", { style: "market", base: "ink", accent: "longbridge" }),
  look("violet", "Violet", { style: "soft", base: "mauve", accent: "violet" }),
  look("blue", "Blue", { style: "crisp", base: "slate", accent: "blue", menuAccent: "bold" }),
  look("paper", "Paper", { style: "editorial", base: "sand", accent: "clay", font: "serif" }),
  look("mono", "Mono", { style: "sharp", base: "zinc", font: "mono" })
];
function merge(files) {
  const out = {};
  for (const file of files) {
    for (const part of ["theme", "light", "dark"]) {
      const vars = file?.[part];
      if (vars && Object.keys(vars).length > 0)
        out[part] = { ...out[part], ...vars };
    }
  }
  return out;
}
function palette(base, accentId, chart = "default") {
  const b = find(bases, base);
  const a = find(accents, accentId);
  const c = find(accents, chart === "default" ? accentId : chart);
  return merge([b && baseVars(b), a && accentVars(a), c && chartVars(c)]);
}
function compose(c) {
  const style = find(styles, c.style)?.file?.cssVars;
  const shape = merge(c.radius === DEFAULT.id ? [style] : [withoutCorners(style), find(radii, c.radius)?.vars]);
  const look = merge([
    shape,
    palette(c.base, c.accent, c.chart),
    find(icons, c.icon)?.vars,
    c.font === plain.font ? null : fontVars("font-sans", c.font),
    fontVars("font-heading", c.heading)
  ]);
  return merge([look, menuVars(look, find(menus, c.menu), c.menuAccent === "bold")]);
}
var densities = [
  { id: "default", label: "Default", file: null },
  { id: "compact", label: "Compact", file: compact_default }
];
var DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var fieldsOfCode = [
  ["style", 5],
  ["accent", 6],
  ["base", 5],
  ["font", 5],
  ["chart", 6],
  ["radius", 3],
  ["density", 2],
  ["icon", 3],
  ["heading", 5],
  ["menu", 3],
  ["menuAccent", 2]
];
var fieldsOfFirst = [
  ["style", 5],
  ["accent", 6],
  ["base", 5],
  ["font", 5],
  ["chart", 6],
  ["radius", 3],
  [null, 3],
  [null, 3],
  [null, 3],
  ["menuAccent", 2],
  ["density", 2],
  [null, 3]
];
var fontsOfFirst = [{ id: plain.font }, ...fonts];
var optionsOf = (name) => name === "density" ? densities : axes[name].options;
function decode(code) {
  if (!/^[ab][0-9A-Za-z]{1,8}$/.test(code))
    return null;
  let n = 0;
  for (const digit of code.slice(1))
    n = n * 62 + DIGITS.indexOf(digit);
  const choices = { ...plain };
  let density = "default";
  const first = code[0] === "a";
  for (const [name, bits] of first ? fieldsOfFirst : fieldsOfCode) {
    if (name === null) {
      n = Math.floor(n / 2 ** bits);
      continue;
    }
    const option = (first && name === "font" ? fontsOfFirst : optionsOf(name))[n % 2 ** bits];
    if (!option)
      return null;
    if (name === "density")
      density = option.id;
    else
      choices[name] = option.id;
    n = Math.floor(n / 2 ** bits);
  }
  return n === 0 ? { choices, density } : null;
}
function themeOf(code) {
  const look = decode(code);
  return look && merge([compose(look.choices), densities.find((d) => d.id === look.density)?.file?.cssVars]);
}
export {
  themeOf
};
