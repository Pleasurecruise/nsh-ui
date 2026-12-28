// The gallery's brand: NSH's mark (an arch of green glass over a
// bead, nsh.dev's logo, in its light and dark colorings) and the family's
// name, which the header follows with the product's: "NSH / UI".

import { Image, Text, View } from "nsh";
import logoDark from "../brand/nsh-logo-dark.svg";
import logoLight from "../brand/nsh-logo-light.svg";
import { scheme } from "../theme";
import { DISPLAY, SYSTEM, sites } from "./site";

/** The appearance a brand is drawn for: `dark` when given, else the shown one. */
const isDark = (dark?: boolean) => dark ?? scheme() === "dark";

/** NSH's mark, `size` points square, in the shown appearance's coloring (or `dark`'s). */
export function Logo(props: { size?: number; dark?: boolean }) {
  const s = props.size ?? 24;
  return (
    <Image
      src={isDark(props.dark) ? logoDark : logoLight}
      style={{ width: s, height: s }}
      accessible={false}
    />
  );
}

/**
 * The family's mark and name, "NSH", as the header shows it before the
 * product ("NSH / UI"): Figtree, semibold. `name`: false for the
 * mark alone (a narrow header).
 */
export function Brand(props: { scale?: number; dark?: boolean; name?: boolean }) {
  const k = props.scale ?? 1;
  const site = () => sites[isDark(props.dark) ? "dark" : "light"];
  return (
    <View class="flex-row items-center" style={{ gap: 9 * k }}>
      <Logo size={22 * k} dark={props.dark} />
      {props.name !== false ? (
        <Text style={{ fontFamily: DISPLAY, color: site().ink, fontSize: 16 * k, fontWeight: "650", letterSpacing: -0.16 * k }}>NSH</Text>
      ) : null}
    </View>
  );
}

/** The product's name, the second half of the header's brand. */
export const PRODUCT = "NSH UI";

/** The library's stage, marked in the header and the home page's footer (the site's: `STAGE` in `website/src/lib/site.ts`). */
export const STAGE = "Pre-alpha";

/** The stage as the header shows it, after the product's name. */
export function StageBadge() {
  const s = () => sites[scheme()];
  return (
    <View
      class="flex-row items-center"
      style={{ height: 20, paddingHorizontal: 7, borderWidth: 1, borderColor: s().border, borderRadius: 10 }}
    >
      <Text style={{ fontFamily: SYSTEM, color: s().muted, fontSize: 11, fontWeight: "500" }}>{STAGE}</Text>
    </View>
  );
}
