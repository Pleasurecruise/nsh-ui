// The theme studio's choices: a row for each (its name, what is chosen and a
// drawing of it), which opens the list to choose from, with a lock that
// keeps the row through a shuffle. The rows are the site's, not the theme's,
// so the panel holds still while everything it shows changes.

import { Clipboard, reduceMotion, signal, Text, View, type JSX } from "nsh";
import { Select as BaseSelect } from "nsh/base";
import { Calendar, Check, ChevronsUpDown, Heart, Link, Lock, LockOpen, Package, Search, Settings, Shuffle, User, Volume2 } from "nsh-icon-lucide";
import { type Axis, axes, axisNames, familyOf, shownOption, shuffle, styles, swatch } from "../create";
import { choices, cssColor, lookCode, numberOf, raw, scheme, setChoice, setChoices, turn } from "../theme";
import { TURN } from "../morph";
import { lookUrl } from "../router";
import { Glyph, SampleGlyph, SiteGlyph } from "./icons";
import { DISPLAY, SYSTEM, site } from "./site";
import { focusRing, ink, SiteButton } from "./site-ui";

const locked = signal<Axis[]>([]);
const toggleLock = (axis: Axis) =>
  locked.set(locked().includes(axis) ? locked().filter((a) => a !== axis) : [...locked(), axis]);

/** What tells the icon sets apart, in words and in the icons they draw least alike. */
const iconLines: Record<string, string> = {
  lucide: "Round 2 px lines, the default",
  tabler: "Round 2 px lines, plainer shapes",
  phosphor: "Thin, light lines",
  remix: "Firm lines, square corners",
};
const iconSamples = [Search, User, Calendar, Heart, Package, Volume2, Settings];

/** The colors drawn here turn with the theme (`turn`). */
const turning = () => ({ transitionProperty: "background-color", transitionDuration: reduceMotion() ? 0 : TURN, transitionTimingFunction: "ease-out" as const });

/** A round of `color`, or, with none, of the theme's primary. */
function Dot(props: { color: string | null }) {
  return (
    <View
      class="rounded-full"
      style={{
        width: 16,
        height: 16,
        backgroundColor: props.color ?? cssColor("primary"),
        boxShadow: `inset 0 0 0 1px ${scheme() === "dark" ? "#ffffff26" : "#0000001f"}`,
        ...turning(),
      }}
    />
  );
}

/** What a row's choice looks like now, at the row's end. Called in a binding, so it follows the theme. */
function drawing(axis: Axis): JSX.Element {
  const line = () => site().muted;
  if (axis === "base") return <Dot color={swatch("base", choices().base, scheme()) ?? cssColor("muted-foreground")} />;
  if (axis === "accent") return <Dot color={null} />;
  if (axis === "chart") {
    return (
      <View class="flex-row items-end" style={{ gap: 2, height: 14 }}>
        {[1, 2, 3, 4].map((n) => (
          <View style={{ width: 3, height: 4 + n * 2.5, borderRadius: 1, backgroundColor: cssColor(`chart-${n + 1}`), ...turning() }} />
        ))}
      </View>
    );
  }
  if (axis === "heading" || axis === "font") {
    const family = (axis === "heading" && raw("font-heading")) || raw("font-sans") || SYSTEM;
    return <Text style={{ fontFamily: family, color: line(), fontSize: 14, fontWeight: axis === "heading" ? "650" : "400" }}>Aa</Text>;
  }
  // Three of them: one alone looks like a button that does what it shows.
  if (axis === "icon") {
    return (
      <View class="flex-row items-center gap-1.5">
        {iconSamples.slice(1, 4).map((icon) => (
          <Glyph icon={icon} size={15} class={ink(line())} />
        ))}
      </View>
    );
  }
  // A menu with a row lit: its own surface, on the page's.
  if (axis === "menu" || axis === "menuAccent") {
    return (
      <View
        class="justify-center"
        style={{ width: 22, height: 16, borderRadius: 4, borderWidth: 1, borderColor: cssColor("menu-border"), backgroundColor: cssColor("menu"), paddingHorizontal: 2.5 }}
      >
        <View style={{ height: 5, borderRadius: 1.5, backgroundColor: cssColor("menu-item-focus") }} />
      </View>
    );
  }
  return <View style={{ width: 16, height: 16, borderColor: line(), borderWidth: 1.5, borderRadius: Math.min(8, numberOf("card-radius") / 2) }} />;
}

function Row(props: { axis: Axis }) {
  const { axis } = props;
  const { label, options } = axes[axis];
  const value = () => choices()[axis];
  // A font's name in the font; Figtree by the name of the gallery's own file.
  const named = (id: string) => {
    const family = axis === "font" || axis === "heading" ? familyOf(id) : null;
    return id === "figtree" && family ? DISPLAY : (family ?? SYSTEM);
  };
  const lineOf = (id: string) => (axis === "style" ? styles.find((s) => s.id === id)?.line : axis === "icon" ? iconLines[id] : undefined);
  const isLocked = () => locked().includes(axis);
  const title = () => shownOption(axis, choices()).label;
  return (
    <View class="flex-row items-center gap-1">
      <View class="flex-1 min-w-0">
        <BaseSelect
          items={options.map((o) => ({ value: o.id, title: o.label }))}
          value={value()}
          onChange={(e) => e.value && turn(() => setChoice(axis, e.value!))}
          accessibilityLabel={label}
          cover={false}
          offset={4}
          popupClass="p-1"
          popupStyle={{ backgroundColor: site().card, borderWidth: 1, borderColor: site().border, borderRadius: 12, boxShadow: "0 12px 32px -8px #00000040", minWidth: 280 }}
          itemClass={`min-h-8 flex-row items-center px-2.5 ${axis === "icon" ? "py-2.5" : "py-1.5"}`}
          itemStyle={{ borderRadius: 8 }}
          renderItem={(entry) => (
            <View class="flex-1 gap-2">
              <View class="flex-row items-center gap-2.5">
                {swatch(axis, entry.value, scheme()) ? <Dot color={swatch(axis, entry.value, scheme())} /> : null}
                <View class="flex-1 gap-0.5">
                  <Text style={{ fontFamily: named(entry.value), color: site().ink, fontSize: 13.5 }}>{entry.title}</Text>
                  {lineOf(entry.value) ? <Text style={{ fontFamily: SYSTEM, color: site().muted, fontSize: 12 }}>{lineOf(entry.value)}</Text> : null}
                </View>
                <If when={entry.value === value()}>
                  <SiteGlyph icon={Check} size={14} class={ink(site().ink)} />
                </If>
              </View>
              {axis === "icon" ? (
                <View class="flex-row items-center justify-between">
                  {iconSamples.map((icon) => (
                    <SampleGlyph icon={icon} size={20} library={options.findIndex((o) => o.id === entry.value)} class={ink(site().ink)} />
                  ))}
                </View>
              ) : null}
            </View>
          )}
          trigger={
            <View
              class={`h-12 flex-row items-center gap-3 px-3 ${focusRing}`}
              style={{ borderRadius: 10, borderWidth: 1, borderColor: site().line, backgroundColor: site().card, cursor: "default" }}
              hoverStyle={{ borderColor: site().input }}
            >
              <View class="flex-1 min-w-0">
                <Text style={{ fontFamily: SYSTEM, color: site().muted, fontSize: 11.5, lineHeight: 15 }}>{label}</Text>
                <Text class="truncate" style={{ fontFamily: SYSTEM, color: site().ink, fontSize: 13.5, lineHeight: 18, fontWeight: "550" }}>{title()}</Text>
              </View>
              {(() => drawing(axis))()}
              <SiteGlyph icon={ChevronsUpDown} size={13} class={ink(site().faint)} />
            </View>
          }
        />
      </View>
      <View
        class={`size-8 items-center justify-center rounded-lg ${focusRing}`}
        style={{ cursor: "default" }}
        hoverStyle={{ backgroundColor: site().hover }}
        role="button"
        accessibilityLabel={`Keep ${label} when shuffling`}
        accessibilityState={{ selected: isLocked() }}
        onPress={() => toggleLock(axis)}
      >
        <SiteGlyph icon={isLocked() ? Lock : LockOpen} size={13} class={ink(isLocked() ? site().ink : site().faint)} />
      </View>
    </View>
  );
}

/** The rows, in groups: the style, the colors, the type, the details, the menus. */
export function LookPanel() {
  const groups: Axis[][] = [["style"], ["base", "accent", "chart"], ["heading", "font"], ["icon", "radius"], ["menu", "menuAccent"]];
  return (
    <View class="gap-4">
      {groups.map((group) => (
        <View class="gap-2">
          {group.map((axis) => (
            <Row axis={axis} />
          ))}
        </View>
      ))}
    </View>
  );
}

const linked = signal(false);

async function copyLink() {
  await Clipboard.writeText(lookUrl(lookCode()));
  linked.set(true);
  setTimeout(() => linked.set(false), 1600);
}

/** Shuffle what is not locked, and copy the look's address. */
export function LookActions(): JSX.Element {
  return (
    <View class="flex-row gap-2">
      <SiteButton
        size="md"
        variant="secondary"
        icon={Shuffle}
        label="Shuffle"
        onPress={() => locked().length < axisNames.length && turn(() => setChoices(shuffle(choices(), locked())))}
      />
      <SiteButton size="md" variant="secondary" icon={linked() ? Check : Link} label={linked() ? "Link copied" : "Copy link"} onPress={copyLink} />
    </View>
  );
}
